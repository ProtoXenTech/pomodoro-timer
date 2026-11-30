import { getTimerProgressColor } from './themeColors';
import { DEFAULT_SOUND_PRESET, DEFAULT_SOUND_VOLUME } from './sound';

// Storage keys and backends.
// Timer state changes frequently, so it lives in `local`.
// Settings change rarely, so they live in `sync` (synced across devices).
export const STATE_KEY = 'pomodoroState';
export const SETTINGS_KEY = 'settings';
export const STATE_STORAGE = 'local';
export const SETTINGS_STORAGE = 'sync';

export const MIN_DURATION = 1;
export const MAX_DURATION = 180;
export const DEFAULT_DURATION = 25;

export const DEFAULT_STATE = {
  duration: DEFAULT_DURATION,
  timeRemaining: DEFAULT_DURATION * 60,
  isRunning: false,
  endTime: null,
};

export const DEFAULT_SETTINGS = {
  autoOpenPopupOnComplete: true,
  theme: 'dark',
  soundEnabled: true,
  soundVolume: DEFAULT_SOUND_VOLUME,
  soundPreset: DEFAULT_SOUND_PRESET,
};

export const clampDuration = (minutes) =>
  Math.min(MAX_DURATION, Math.max(MIN_DURATION, Math.floor(minutes)));

export const formatTime = (seconds) => {
  const safeSeconds = Math.max(0, Math.floor(seconds || 0));
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export const calculateTimeFromAngle = (angle, maxMinutes = 60) => {
  // Convert angle (0-360) to minutes (0-maxMinutes)
  const normalizedAngle = angle < 0 ? angle + 360 : angle;
  const minutes = Math.round((normalizedAngle / 360) * maxMinutes);
  return Math.max(0, Math.min(maxMinutes, minutes));
};

export const calculateProgress = (timeRemaining, totalTime) => {
  if (totalTime === 0) return 0;
  return Math.max(0, Math.min(1, timeRemaining / totalTime));
};

// Seconds left, derived from an absolute end time while running so the value
// stays correct when the popup or the service worker is suspended.
export const getRemainingSeconds = (state, now = Date.now()) => {
  if (!state) return 0;
  if (state.isRunning && state.endTime) {
    return Math.max(0, Math.round((state.endTime - now) / 1000));
  }
  return Math.max(0, Math.floor(state.timeRemaining || 0));
};

export const updateBadge = (timeRemaining, totalSeconds) => {
  if (typeof chrome === 'undefined' || !chrome.action?.setBadgeText) return;
  if (timeRemaining > 0) {
    const mins = Math.floor(timeRemaining / 60);
    const secs = timeRemaining % 60;
    const text = mins > 0 ? `${mins}m` : `${secs}s`;
    const progress = totalSeconds ? timeRemaining / totalSeconds : 1;
    chrome.action.setBadgeText({ text });
    chrome.action.setBadgeBackgroundColor({
      color: getTimerProgressColor(progress),
    });
  } else {
    chrome.action.setBadgeText({ text: '' });
  }
};

const normalizeState = (state) => ({ ...DEFAULT_STATE, ...(state || {}) });

export const loadTimerState = async () => {
  try {
    if (typeof chrome === 'undefined' || !chrome.storage?.local) {
      return { ...DEFAULT_STATE };
    }
    const local = await chrome.storage.local.get([STATE_KEY]);
    let state = local[STATE_KEY];

    // Migrate legacy state written to sync by older versions.
    if (!state && chrome.storage.sync) {
      const sync = await chrome.storage.sync.get([STATE_KEY]);
      state = sync[STATE_KEY];
      if (state) {
        await chrome.storage.local.set({ [STATE_KEY]: state });
        await chrome.storage.sync.remove([STATE_KEY]);
      }
    }

    const merged = normalizeState(state);
    return { ...merged, timeRemaining: getRemainingSeconds(merged) };
  } catch (error) {
    console.error('Error loading timer state:', error);
    return { ...DEFAULT_STATE };
  }
};

export const saveTimerState = async (state) => {
  try {
    if (typeof chrome === 'undefined' || !chrome.storage?.local) return;
    await chrome.storage.local.set({ [STATE_KEY]: normalizeState(state) });
  } catch (error) {
    console.error('Error saving timer state:', error);
  }
};

export const loadSettings = async () => {
  try {
    if (typeof chrome === 'undefined' || !chrome.storage?.sync) {
      return { ...DEFAULT_SETTINGS };
    }
    const result = await chrome.storage.sync.get([SETTINGS_KEY]);
    return { ...DEFAULT_SETTINGS, ...(result[SETTINGS_KEY] || {}) };
  } catch (error) {
    console.error('Error loading settings:', error);
    return { ...DEFAULT_SETTINGS };
  }
};

export const saveSettings = async (settings) => {
  try {
    if (typeof chrome === 'undefined' || !chrome.storage?.sync) return;
    const current = await loadSettings();
    await chrome.storage.sync.set({
      [SETTINGS_KEY]: { ...current, ...settings },
    });
  } catch (error) {
    console.error('Error saving settings:', error);
  }
};
