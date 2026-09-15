import {
  STATE_KEY,
  STATE_STORAGE,
  SETTINGS_KEY,
  SETTINGS_STORAGE,
  DEFAULT_STATE,
  DEFAULT_SETTINGS,
  getRemainingSeconds,
  clampDuration,
  updateBadge,
  loadTimerState,
  saveTimerState,
} from './utils/timerUtils';

// Fires once when the timer should complete.
const ALARM_NAME = 'pomodoroTimer';
// Ticks once a minute to refresh the toolbar badge while running.
const BADGE_ALARM_NAME = 'pomodoroBadge';
// Hidden document that owns the AudioContext for the completion sound.
const OFFSCREEN_DOCUMENT_PATH = 'offscreen.html';

// ---------- state helpers ----------

const getState = async () => {
  const result = await chrome.storage[STATE_STORAGE].get([STATE_KEY]);
  return { ...DEFAULT_STATE, ...(result[STATE_KEY] || {}) };
};

const setState = async (partial) => {
  const current = await getState();
  const next = { ...current, ...partial };
  await chrome.storage[STATE_STORAGE].set({ [STATE_KEY]: next });
  return next;
};

const clearAlarms = () => {
  chrome.alarms.clear(ALARM_NAME);
  chrome.alarms.clear(BADGE_ALARM_NAME);
};

const getSettings = async () => {
  const result = await chrome.storage[SETTINGS_STORAGE].get([SETTINGS_KEY]);
  return { ...DEFAULT_SETTINGS, ...(result[SETTINGS_KEY] || {}) };
};

// ---------- completion sound ----------

// Cached create promise so concurrent calls cannot race into a second document.
let creatingOffscreen = null;

const ensureOffscreenDocument = async () => {
  if (!chrome.offscreen || !chrome.offscreen.createDocument) return false;

  const offscreenUrl = chrome.runtime.getURL(OFFSCREEN_DOCUMENT_PATH);
  // getContexts is the supported way to detect an existing document
  // (`offscreen.hasDocument` only landed in Chrome 150).
  const contexts = await chrome.runtime.getContexts({
    contextTypes: ['OFFSCREEN_DOCUMENT'],
    documentUrls: [offscreenUrl],
  });
  if (contexts.length > 0) return true;

  if (!creatingOffscreen) {
    creatingOffscreen = chrome.offscreen
      .createDocument({
        url: OFFSCREEN_DOCUMENT_PATH,
        reasons: ['AUDIO_PLAYBACK'],
        justification: 'Play the Pomodoro completion sound.',
      })
      .finally(() => {
        creatingOffscreen = null;
      });
  }

  try {
    await creatingOffscreen;
    return true;
  } catch (error) {
    console.error('Failed to open offscreen document:', error);
    return false;
  }
};

// The offscreen listener may not be registered the instant createDocument
// resolves, so a failed send is retried once.
const sendOffscreenPlayback = async (preset, volume) => {
  const message = {
    target: 'offscreen',
    type: 'PLAY_SOUND',
    preset,
    volume,
  };

  try {
    return await chrome.runtime.sendMessage(message);
  } catch (error) {
    await new Promise((resolve) => setTimeout(resolve, 80));
    return chrome.runtime.sendMessage(message);
  }
};

const playCompletionSound = async (settings) => {
  if (settings.soundEnabled === false) return;

  const preset = settings.soundPreset || DEFAULT_SETTINGS.soundPreset;
  const volume = Number(settings.soundVolume ?? DEFAULT_SETTINGS.soundVolume);
  if (!(volume > 0)) return;

  try {
    if (!(await ensureOffscreenDocument())) return;
    // The notification and badge already signal completion, so a playback
    // failure is logged rather than surfaced.
    await sendOffscreenPlayback(preset, volume);
  } catch (error) {
    console.error('Failed to play completion sound:', error);
  }
};

// ---------- timer operations ----------

const startTimer = async (seconds) => {
  const requested = Math.floor(Number(seconds));
  let total = requested;
  if (!Number.isFinite(total) || total <= 0) {
    const current = await getState();
    total = (current.duration || DEFAULT_STATE.duration) * 60;
  }

  const endTime = Date.now() + total * 1000;
  clearAlarms();
  await setState({ isRunning: true, endTime, timeRemaining: total });
  // Absolute `when` avoids rounding through delayInMinutes.
  chrome.alarms.create(ALARM_NAME, { when: endTime });
  chrome.alarms.create(BADGE_ALARM_NAME, { periodInMinutes: 1 });
  updateBadge(total, total);
};

const pauseTimer = async () => {
  const state = await getState();
  const remaining = getRemainingSeconds(state);
  clearAlarms();
  await setState({ isRunning: false, endTime: null, timeRemaining: remaining });
  updateBadge(remaining, state.duration * 60);
};

const resetTimer = async () => {
  const state = await getState();
  const total = (state.duration || DEFAULT_STATE.duration) * 60;
  clearAlarms();
  await setState({ isRunning: false, endTime: null, timeRemaining: total });
  updateBadge(total, total);
};

const setDuration = async (minutes) => {
  const requested = Math.floor(Number(minutes));
  const duration = Number.isFinite(requested)
    ? clampDuration(requested)
    : DEFAULT_STATE.duration;
  const total = duration * 60;
  clearAlarms();
  await setState({
    duration,
    isRunning: false,
    endTime: null,
    timeRemaining: total,
  });
  updateBadge(total, total);
};

// Runs once even if the completion alarm and startup init fire together.
let completing = false;
const completeTimer = async () => {
  if (completing) return;
  completing = true;

  try {
    const state = await getState();
    if (!state.isRunning) return; // Already completed elsewhere.

    clearAlarms();
    await setState({ isRunning: false, endTime: null, timeRemaining: 0 });
    updateBadge(0);

    chrome.notifications.create({
      type: 'basic',
      iconUrl: 'icons/icon-48.png',
      title: 'Timer Complete!',
      message: 'Your Pomodoro session has ended.',
    });

    const settings = await getSettings();
    await playCompletionSound(settings);

    if (settings.autoOpenPopupOnComplete !== false && chrome.action.openPopup) {
      // Needs Chrome 127+; silently no-op on older versions.
      chrome.action.openPopup().catch(() => {});
    }
  } finally {
    completing = false;
  }
};

const refreshBadge = async () => {
  const state = await getState();
  updateBadge(getRemainingSeconds(state), state.duration * 60);
};

// Re-arm alarms on a real browser start / extension install using the absolute
// end time (alarms survive worker suspension on their own).
// Deduplicated so startup + install cannot both complete a timer.
let initInFlight = null;
const initializeTimer = () => {
  if (initInFlight) return initInFlight;

  initInFlight = (async () => {
    try {
      const state = await loadTimerState();
      if (!state.isRunning) {
        updateBadge(0);
        return;
      }

      const remaining = getRemainingSeconds(state);
      if (remaining > 0) {
        await saveTimerState({ ...state, timeRemaining: remaining });
        clearAlarms();
        chrome.alarms.create(ALARM_NAME, {
          when: Date.now() + remaining * 1000,
        });
        chrome.alarms.create(BADGE_ALARM_NAME, { periodInMinutes: 1 });
        updateBadge(remaining, state.duration * 60);
      } else {
        // Finished while nothing was listening.
        await completeTimer();
      }
    } catch (error) {
      console.error('Error initializing timer:', error);
    } finally {
      initInFlight = null;
    }
  })();

  return initInFlight;
};

// ---------- event wiring ----------

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === ALARM_NAME) {
    completeTimer();
  } else if (alarm.name === BADGE_ALARM_NAME) {
    refreshBadge();
  }
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  switch (request.action) {
    case 'startTimer':
      startTimer(request.timeRemaining);
      break;
    case 'stopTimer':
      pauseTimer();
      break;
    case 'resetTimer':
      resetTimer();
      break;
    case 'setDuration':
      setDuration(request.duration);
      break;
    default:
      return false;
  }
  sendResponse({ success: true });
  return false;
});

// Seed defaults only when missing so updates never wipe user data.
const seedDefaults = async () => {
  const [localState, syncState, syncSettings] = await Promise.all([
    chrome.storage.local.get([STATE_KEY]),
    chrome.storage.sync.get([STATE_KEY]),
    chrome.storage.sync.get([SETTINGS_KEY]),
  ]);

  if (!localState[STATE_KEY]) {
    const legacy = syncState[STATE_KEY];
    await chrome.storage.local.set({
      [STATE_KEY]: legacy
        ? { ...DEFAULT_STATE, ...legacy }
        : { ...DEFAULT_STATE },
    });
    if (legacy) {
      await chrome.storage.sync.remove([STATE_KEY]);
    }
  }

  if (!syncSettings[SETTINGS_KEY]) {
    await chrome.storage.sync.set({ [SETTINGS_KEY]: { ...DEFAULT_SETTINGS } });
  }
};

chrome.runtime.onInstalled.addListener(async () => {
  await seedDefaults();
  await initializeTimer();
});
chrome.runtime.onStartup.addListener(initializeTimer);
