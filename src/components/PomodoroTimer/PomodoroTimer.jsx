import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  formatTime,
  calculateTimeFromAngle,
  calculateProgress,
  getRemainingSeconds,
  clampDuration,
  loadTimerState,
  loadSettings,
  saveSettings,
  STATE_KEY,
  SETTINGS_KEY,
  MIN_DURATION,
  MAX_DURATION,
  DEFAULT_DURATION,
} from '../../utils/timerUtils';
import { getTimerProgressColor, getThemeColors } from '../../utils/themeColors';
import {
  SOUND_PRESETS,
  DEFAULT_SOUND_PRESET,
  DEFAULT_SOUND_VOLUME,
  getSoundPreset,
  playSound,
} from '../../utils/sound';
import './PomodoroTimer.scss';

// Fire-and-forget message with runtime.lastError handled.
const sendMessage = (message) =>
  new Promise((resolve) => {
    if (typeof chrome === 'undefined' || !chrome.runtime?.sendMessage) {
      resolve(null);
      return;
    }
    chrome.runtime.sendMessage(message, (response) => {
      if (chrome.runtime.lastError) {
        console.error(chrome.runtime.lastError.message);
        resolve(null);
        return;
      }
      resolve(response || null);
    });
  });

const PomodoroTimer = () => {
  const [duration, setDuration] = useState(DEFAULT_DURATION); // minutes
  const [timeRemaining, setTimeRemaining] = useState(DEFAULT_DURATION * 60); // seconds
  const [isRunning, setIsRunning] = useState(false);
  const [endTime, setEndTime] = useState(null); // absolute ms while running
  const [customDuration, setCustomDuration] = useState(''); // for input field
  const [isCustomActive, setIsCustomActive] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [autoOpenPopup, setAutoOpenPopup] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [soundVolume, setSoundVolume] = useState(DEFAULT_SOUND_VOLUME);
  const [soundPreset, setSoundPreset] = useState(DEFAULT_SOUND_PRESET);
  const [soundPanelOpen, setSoundPanelOpen] = useState(false);
  const durationDebounceRef = useRef(null);
  const volumeDebounceRef = useRef(null);
  const svgRef = useRef(null);

  // Keep the inline theme-init script (localStorage) in sync with the real theme.
  const applyTheme = useCallback((nextTheme) => {
    document.documentElement.setAttribute('data-theme', nextTheme);
    try {
      localStorage.setItem('theme', nextTheme);
    } catch (error) {
      // localStorage can be unavailable; the attribute above still applies.
      void error;
    }
  }, []);

  // Load saved state and preferences on mount.
  useEffect(() => {
    let cancelled = false;

    const loadState = async () => {
      const state = await loadTimerState();
      if (cancelled) return;

      const remaining = getRemainingSeconds(state);
      setDuration(state.duration);
      setTimeRemaining(remaining);
      setIsRunning(state.isRunning && remaining > 0);
      setEndTime(state.isRunning && remaining > 0 ? state.endTime : null);
      setCustomDuration('');
      setIsCustomActive(false);

      try {
        const settings = await loadSettings();
        if (cancelled) return;
        setTheme(settings.theme);
        setAutoOpenPopup(settings.autoOpenPopupOnComplete);
        setSoundEnabled(settings.soundEnabled !== false);
        setSoundVolume(
          Number.isFinite(settings.soundVolume)
            ? settings.soundVolume
            : DEFAULT_SOUND_VOLUME
        );
        setSoundPreset(settings.soundPreset || DEFAULT_SOUND_PRESET);
        applyTheme(settings.theme);
      } catch (error) {
        console.error('Failed to load settings:', error);
      }
    };

    loadState();
    return () => {
      cancelled = true;
    };
  }, [applyTheme]);

  // Listen for state/settings updates from the background script.
  useEffect(() => {
    const handleStorageChange = (changes, namespace) => {
      if (namespace === 'local' && changes[STATE_KEY]) {
        const newState = changes[STATE_KEY].newValue;
        if (!newState) return;
        setDuration(newState.duration);
        setIsRunning(newState.isRunning);
        setEndTime(newState.endTime || null);
        setTimeRemaining(getRemainingSeconds(newState));
      }

      if (namespace === 'sync' && changes[SETTINGS_KEY]) {
        const newSettings = changes[SETTINGS_KEY].newValue;
        if (!newSettings) return;
        setTheme(newSettings.theme || 'dark');
        setAutoOpenPopup(newSettings.autoOpenPopupOnComplete !== false);
        setSoundEnabled(newSettings.soundEnabled !== false);
        if (Number.isFinite(newSettings.soundVolume)) {
          setSoundVolume(newSettings.soundVolume);
        }
        if (newSettings.soundPreset) {
          setSoundPreset(newSettings.soundPreset);
        }
        applyTheme(newSettings.theme || 'dark');
      }
    };

    if (typeof chrome !== 'undefined' && chrome.storage?.onChanged) {
      chrome.storage.onChanged.addListener(handleStorageChange);
      return () => {
        chrome.storage.onChanged.removeListener(handleStorageChange);
      };
    }
  }, [applyTheme]);

  // Tick locally while the popup is open; the background only owns the alarm.
  useEffect(() => {
    if (!isRunning || !endTime) return undefined;

    const tick = () => {
      const remaining = Math.max(0, Math.round((endTime - Date.now()) / 1000));
      setTimeRemaining(remaining);
      if (remaining <= 0) {
        setIsRunning(false);
        setEndTime(null);
      }
    };

    tick();
    const intervalId = setInterval(tick, 1000);
    return () => clearInterval(intervalId);
  }, [isRunning, endTime]);

  const clearPendingDuration = useCallback(() => {
    if (durationDebounceRef.current) {
      clearTimeout(durationDebounceRef.current);
      durationDebounceRef.current = null;
    }
  }, []);

  useEffect(() => clearPendingDuration, [clearPendingDuration]);

  const clearPendingVolume = useCallback(() => {
    if (volumeDebounceRef.current) {
      clearTimeout(volumeDebounceRef.current);
      volumeDebounceRef.current = null;
    }
  }, []);

  useEffect(() => clearPendingVolume, [clearPendingVolume]);

  const sendSetDuration = useCallback((minutes) => {
    sendMessage({ action: 'setDuration', duration: minutes });
  }, []);

  // Debounced duration write (dial drag / typing).
  const schedulePersistDuration = useCallback(
    (minutes) => {
      clearPendingDuration();
      durationDebounceRef.current = setTimeout(() => {
        durationDebounceRef.current = null;
        sendSetDuration(minutes);
      }, 300);
    },
    [clearPendingDuration, sendSetDuration]
  );

  const applyLocalDuration = useCallback((minutes) => {
    setDuration(minutes);
    setTimeRemaining(minutes * 60);
    setIsRunning(false);
    setEndTime(null);
  }, []);

  const handleStart = useCallback(async () => {
    // Never let a debounced duration write cancel the timer we're starting.
    clearPendingDuration();

    const startSeconds = timeRemaining === 0 ? duration * 60 : timeRemaining;

    setTimeRemaining(startSeconds);
    setIsRunning(true);
    setEndTime(Date.now() + startSeconds * 1000);

    const response = await sendMessage({
      action: 'startTimer',
      timeRemaining: startSeconds,
    });

    if (!response || !response.success) {
      setIsRunning(false);
      setEndTime(null);
    }
  }, [duration, timeRemaining, clearPendingDuration]);

  const handleStop = useCallback(async () => {
    clearPendingDuration();

    const remaining = endTime
      ? Math.max(0, Math.round((endTime - Date.now()) / 1000))
      : timeRemaining;

    await sendMessage({ action: 'stopTimer' });
    setIsRunning(false);
    setEndTime(null);
    setTimeRemaining(remaining);
  }, [endTime, timeRemaining, clearPendingDuration]);

  const handleReset = useCallback(async () => {
    clearPendingDuration();

    await sendMessage({ action: 'resetTimer' });
    setIsRunning(false);
    setEndTime(null);
    setTimeRemaining(duration * 60);
  }, [duration, clearPendingDuration]);

  const handleCircleClick = useCallback(
    (event) => {
      if (isRunning) return; // Don't allow time changes while running

      const svg = svgRef.current;
      if (!svg) return;

      const rect = svg.getBoundingClientRect();
      const x = event.clientX - (rect.left + rect.width / 2);
      const y = event.clientY - (rect.top + rect.height / 2);

      let angle = Math.atan2(y, x) * (180 / Math.PI) + 90;
      if (angle < 0) angle += 360;

      const maxMinutes = Math.max(60, duration);
      const newDuration = clampDuration(
        calculateTimeFromAngle(angle, maxMinutes) || MIN_DURATION
      );

      applyLocalDuration(newDuration);
      setCustomDuration('');
      setIsCustomActive(false);
      schedulePersistDuration(newDuration);
    },
    [isRunning, duration, applyLocalDuration, schedulePersistDuration]
  );

  const handleDialKeyDown = useCallback(
    (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (isRunning) handleStop();
        else handleStart();
        return;
      }

      if (isRunning) return;
      if (
        ['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft'].includes(event.key)
      ) {
        event.preventDefault();
        const delta =
          event.key === 'ArrowUp' || event.key === 'ArrowRight' ? 1 : -1;
        const next = clampDuration(duration + delta);
        applyLocalDuration(next);
        setCustomDuration('');
        setIsCustomActive(false);
        schedulePersistDuration(next);
      }
    },
    [
      isRunning,
      duration,
      applyLocalDuration,
      schedulePersistDuration,
      handleStart,
      handleStop,
    ]
  );

  const handleQuickSelect = useCallback(
    (minutes) => {
      if (isRunning) return;
      applyLocalDuration(minutes);
      setCustomDuration('');
      setIsCustomActive(false);
      clearPendingDuration();
      sendSetDuration(minutes);
    },
    [isRunning, applyLocalDuration, clearPendingDuration, sendSetDuration]
  );

  const handleCustomDurationChange = useCallback(
    (event) => {
      const value = event.target.value;
      if (value !== '' && !/^\d+$/.test(value)) return;

      setCustomDuration(value);

      if (value === '') {
        setIsCustomActive(false);
        return;
      }

      setIsCustomActive(true);
      const minutes = parseInt(value, 10);
      if (minutes >= MIN_DURATION && minutes <= MAX_DURATION) {
        applyLocalDuration(minutes);
        schedulePersistDuration(minutes);
      }
    },
    [applyLocalDuration, schedulePersistDuration]
  );

  const handleCustomDurationBlur = useCallback(() => {
    // Flush (not cancel) any pending write so a quick blur doesn't lose the value.
    clearPendingDuration();

    const minutes = parseInt(customDuration, 10);
    if (customDuration === '' || Number.isNaN(minutes)) {
      setIsCustomActive(false);
      return;
    }

    const clamped = clampDuration(minutes);
    if (clamped !== minutes) setCustomDuration(String(clamped));
    applyLocalDuration(clamped);
    sendSetDuration(clamped);
  }, [
    customDuration,
    clearPendingDuration,
    applyLocalDuration,
    sendSetDuration,
  ]);

  const handleCustomDurationFocus = useCallback((event) => {
    event.target.select(); // Auto-select all text when focused
  }, []);

  const toggleTheme = useCallback(async () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    applyTheme(newTheme);
    await saveSettings({ theme: newTheme });
  }, [theme, applyTheme]);

  const toggleAutoOpenPopup = useCallback(async () => {
    const next = !autoOpenPopup;
    setAutoOpenPopup(next);
    await saveSettings({ autoOpenPopupOnComplete: next });
  }, [autoOpenPopup]);

  // Play a short preview whenever the user changes a sound preference; the
  // click/drag is the user gesture the Web Audio API requires.
  const previewSound = useCallback(
    (preset, volume) => {
      if (!soundEnabled) return;
      playSound(preset, volume);
    },
    [soundEnabled]
  );

  const toggleSound = useCallback(async () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    await saveSettings({ soundEnabled: next });
    if (next) previewSound(soundPreset, soundVolume);
  }, [soundEnabled, soundPreset, soundVolume, previewSound]);

  const handlePresetChange = useCallback(
    async (presetId) => {
      setSoundPreset(presetId);
      await saveSettings({ soundPreset: presetId });
      previewSound(presetId, soundVolume);
    },
    [soundVolume, previewSound]
  );

  // Debounce so dragging the slider doesn't fire (or persist) a sound per pixel.
  const handleVolumeChange = useCallback(
    (event) => {
      const value = Number(event.target.value);
      setSoundVolume(value);

      clearPendingVolume();
      volumeDebounceRef.current = setTimeout(() => {
        volumeDebounceRef.current = null;
        saveSettings({ soundVolume: value });
        if (soundEnabled) playSound(soundPreset, value);
      }, 250);
    },
    [soundEnabled, soundPreset, clearPendingVolume]
  );

  const totalSeconds = duration * 60;
  const progress = calculateProgress(timeRemaining, totalSeconds);
  const timerColor = getTimerProgressColor(progress, theme);
  const themeColors = getThemeColors(theme);
  const formattedTime = formatTime(timeRemaining);

  return (
    <div className="pomodoro-container">
      <div className="pomodoro-header">
        <h3>Pomodoro Timer</h3>
      </div>

      <div className="timer-display">
        <svg
          ref={svgRef}
          width="220"
          height="220"
          viewBox="0 0 220 220"
          className="timer-svg"
          onClick={handleCircleClick}
          onKeyDown={handleDialKeyDown}
          role="slider"
          tabIndex={isRunning ? -1 : 0}
          aria-label="Timer duration dial"
          aria-valuemin={MIN_DURATION}
          aria-valuemax={Math.max(60, duration)}
          aria-valuenow={duration}
          aria-disabled={isRunning}
          style={{ cursor: isRunning ? 'default' : 'pointer' }}
        >
          <circle
            cx="110"
            cy="110"
            r="100"
            fill="none"
            stroke={themeColors.DIAL_TRACK}
            strokeWidth="8"
            className="dial-track"
          />
          <circle
            cx="110"
            cy="110"
            r="100"
            fill="none"
            stroke={timerColor}
            strokeWidth="8"
            strokeDasharray={`${2 * Math.PI * 100}`}
            strokeDashoffset={`${2 * Math.PI * 100 * (1 - progress)}`}
            strokeLinecap="round"
            transform="rotate(-90 110 110)"
            className="progress-circle"
          />
          <text
            x="110"
            y="110"
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={theme === 'light' ? '32' : '28'}
            fontWeight="bold"
            fill={themeColors.PRIMARY}
            style={
              themeColors.TEXT_SHADOW && themeColors.TEXT_SHADOW !== 'none'
                ? { textShadow: themeColors.TEXT_SHADOW }
                : undefined
            }
          >
            {formattedTime}
          </text>
        </svg>
      </div>

      <div className="timer-controls">
        {isRunning ? (
          <button onClick={handleStop} className="btn btn-stop">
            Stop
          </button>
        ) : (
          <button onClick={handleStart} className="btn btn-start">
            {timeRemaining === 0 ? 'Restart' : 'Start'}
          </button>
        )}
        <button onClick={handleReset} className="btn btn-reset">
          Reset
        </button>
      </div>

      <div className="quick-select">
        <div className="quick-select-label">Quick Set</div>
        <div className="quick-select-buttons">
          {[5, 15, 25, 45, 60].map((mins) => (
            <button
              key={mins}
              onClick={() => handleQuickSelect(mins)}
              className={`quick-btn ${duration === mins && !isCustomActive ? 'active' : ''}`}
              disabled={isRunning}
            >
              {mins}m
            </button>
          ))}
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={3}
            value={customDuration}
            onChange={handleCustomDurationChange}
            onBlur={handleCustomDurationBlur}
            onFocus={handleCustomDurationFocus}
            placeholder="Custom"
            aria-label={`Custom duration in minutes (${MIN_DURATION}-${MAX_DURATION})`}
            className={`quick-btn quick-btn-input ${isCustomActive ? 'active custom-active' : ''}`}
            disabled={isRunning}
          />
        </div>
      </div>

      <div className="sound-settings">
        <button
          type="button"
          className="sound-settings-toggle"
          onClick={() => setSoundPanelOpen((open) => !open)}
          aria-expanded={soundPanelOpen}
          aria-controls="sound-settings-panel"
        >
          <span className="sound-settings-title">Sound</span>
          <span className="sound-settings-summary">
            {soundEnabled ? getSoundPreset(soundPreset).label : 'Muted'}
          </span>
          <svg
            className={`chevron ${soundPanelOpen ? 'open' : ''}`}
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>

        {soundPanelOpen && (
          <div className="sound-settings-panel" id="sound-settings-panel">
            <div
              className="sound-presets"
              role="radiogroup"
              aria-label="Completion sound"
            >
              {SOUND_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  role="radio"
                  aria-checked={soundPreset === preset.id}
                  className={`sound-preset ${soundPreset === preset.id ? 'active' : ''}`}
                  onClick={() => handlePresetChange(preset.id)}
                  disabled={!soundEnabled}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <label className="sound-volume">
              <span className="sound-volume-label">Volume</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={soundVolume}
                onChange={handleVolumeChange}
                disabled={!soundEnabled}
                aria-label="Completion sound volume"
              />
              <span className="sound-volume-value">
                {Math.round(soundVolume * 100)}%
              </span>
            </label>
          </div>
        )}
      </div>

      <div className="pomodoro-footer">
        <div className="status">
          Status:{' '}
          <span className={`status-${isRunning ? 'running' : 'stopped'}`}>
            {isRunning ? 'Running' : 'Stopped'}
          </span>
        </div>

        <button
          className="sound-toggle"
          onClick={toggleSound}
          aria-label={
            soundEnabled ? 'Mute completion sound' : 'Unmute completion sound'
          }
          aria-pressed={soundEnabled}
          title={`Completion sound: ${soundEnabled ? 'On' : 'Muted'}`}
        >
          <svg
            className="icon"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            {soundEnabled ? (
              <>
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </>
            ) : (
              <>
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </>
            )}
          </svg>
          <span className="toggle-indicator">
            {soundEnabled ? 'ON' : 'OFF'}
          </span>
        </button>

        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          aria-pressed={theme === 'light'}
          title={`Current: ${theme} mode. Click to switch to ${theme === 'dark' ? 'light' : 'dark'} mode.`}
        >
          <svg
            className={`icon ${theme === 'dark' ? 'sun-icon' : 'moon-icon'}`}
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            {theme === 'dark' ? (
              <g>
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </g>
            ) : (
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            )}
          </svg>
        </button>

        <button
          className="auto-open-toggle"
          onClick={toggleAutoOpenPopup}
          aria-label={
            autoOpenPopup ? 'Disable auto-open popup' : 'Enable auto-open popup'
          }
          aria-pressed={autoOpenPopup}
          title={`Auto-open popup when timer completes: ${autoOpenPopup ? 'Enabled' : 'Disabled'}`}
        >
          <svg
            className="icon"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
            <polyline points="10 17 15 12 10 7" />
            <line x1="15" y1="12" x2="3" y2="12" />
          </svg>
          <span className="toggle-indicator">
            {autoOpenPopup ? 'ON' : 'OFF'}
          </span>
        </button>
      </div>
    </div>
  );
};

export default PomodoroTimer;
