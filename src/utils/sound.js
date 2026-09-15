// Synthesized completion sounds built with the Web Audio API. There are no
// binary assets, so the same module plays the sound in the offscreen document
// (real playback) and in the popup (live preview).

const A4_FREQUENCY = 440;
const SEMITONES = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

export const DEFAULT_SOUND_PRESET = 'chime';
export const DEFAULT_SOUND_VOLUME = 0.7;

// 'C6' / 'F#5' -> Hz.
const noteToFrequency = (note) => {
  const match = /^([A-G])(#?)(-?\d)$/.exec(note || '');
  if (!match) return A4_FREQUENCY;
  const [, letter, sharp, octave] = match;
  const midi = (Number(octave) + 1) * 12 + SEMITONES[letter] + (sharp ? 1 : 0);
  return A4_FREQUENCY * 2 ** ((midi - 69) / 12);
};

// A voice is one note; harmonics are extra partials layered on the fundamental
// so bells/chimes ring metallically instead of sounding like a pure sine.
//   note      scientific pitch notation
//   at        seconds after the start of the preset
//   dur       seconds until the voice fully decays
//   gain      peak gain (0-1)
//   type      oscillator waveform (default 'sine')
//   attack    seconds to ramp up (default 8ms)
//   harmonics [{ ratio, gain, decay }] — decay scales the voice duration
export const SOUND_PRESETS = [
  {
    id: 'chime',
    label: 'Chime',
    durationMs: 1400,
    voices: [
      {
        note: 'C6',
        at: 0,
        dur: 1.3,
        gain: 0.9,
        harmonics: [
          { ratio: 2, gain: 0.22 },
          { ratio: 3.01, gain: 0.07 },
        ],
      },
      {
        note: 'E6',
        at: 0.12,
        dur: 1.2,
        gain: 0.85,
        harmonics: [
          { ratio: 2, gain: 0.2 },
          { ratio: 3.01, gain: 0.06 },
        ],
      },
      {
        note: 'G6',
        at: 0.24,
        dur: 1.15,
        gain: 0.8,
        harmonics: [{ ratio: 2, gain: 0.18 }],
      },
    ],
  },
  {
    id: 'bell',
    label: 'Bell',
    durationMs: 2300,
    voices: [
      {
        note: 'A5',
        at: 0,
        dur: 2.2,
        gain: 0.9,
        attack: 0.012,
        harmonics: [
          { ratio: 2.76, gain: 0.3, decay: 0.6 },
          { ratio: 5.4, gain: 0.12, decay: 0.4 },
          { ratio: 8.9, gain: 0.05, decay: 0.3 },
        ],
      },
    ],
  },
  {
    id: 'marimba',
    label: 'Marimba',
    durationMs: 1000,
    voices: [
      {
        note: 'C5',
        at: 0,
        dur: 0.7,
        gain: 0.85,
        attack: 0.005,
        harmonics: [{ ratio: 4, gain: 0.1, decay: 0.3 }],
      },
      {
        note: 'G5',
        at: 0.16,
        dur: 0.8,
        gain: 0.8,
        attack: 0.005,
        harmonics: [{ ratio: 4, gain: 0.1, decay: 0.3 }],
      },
    ],
  },
  {
    id: 'digital',
    label: 'Digital',
    durationMs: 600,
    voices: [
      {
        note: 'A5',
        at: 0,
        dur: 0.14,
        gain: 0.35,
        type: 'square',
        attack: 0.004,
      },
      {
        note: 'A5',
        at: 0.2,
        dur: 0.16,
        gain: 0.35,
        type: 'square',
        attack: 0.004,
      },
    ],
  },
];

export const getSoundPreset = (id) =>
  SOUND_PRESETS.find((preset) => preset.id === id) || SOUND_PRESETS[0];

export const clampVolume = (volume) => {
  const value = Number(volume);
  if (!Number.isFinite(value)) return DEFAULT_SOUND_VOLUME;
  return Math.min(1, Math.max(0, value));
};

let audioContext = null;

const getAudioContext = () => {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioContext) audioContext = new AudioContextClass();
  return audioContext;
};

// Plays a preset and resolves with the preset's duration once it has finished,
// so callers (the offscreen document) can hold the document open long enough.
export const playSound = async (presetId, volume = DEFAULT_SOUND_VOLUME) => {
  const preset = getSoundPreset(presetId);
  const level = clampVolume(volume);
  const context = getAudioContext();

  if (!context || level <= 0 || preset.voices.length === 0) {
    return preset.durationMs;
  }

  if (context.state === 'suspended') {
    try {
      await context.resume();
    } catch (error) {
      // Playback may stay suspended; nothing else to do but try the notes.
      void error;
    }
  }

  const master = context.createGain();
  master.gain.setValueAtTime(level, context.currentTime);
  master.connect(context.destination);

  const startAt = context.currentTime + 0.02;

  preset.voices.forEach((voice) => {
    const voiceStart = startAt + (voice.at || 0);
    const attack = voice.attack ?? 0.008;
    const peak = Math.max(0.0001, voice.gain ?? 1);
    const frequency = noteToFrequency(voice.note);

    const playOscillator = (oscFrequency, oscGain, releaseAt) => {
      const oscillator = context.createOscillator();
      oscillator.type = voice.type || 'sine';
      oscillator.frequency.setValueAtTime(oscFrequency, voiceStart);

      // Exponential ramps cannot touch 0, so both ends sit just above it.
      const envelope = context.createGain();
      envelope.gain.setValueAtTime(0.0001, voiceStart);
      envelope.gain.exponentialRampToValueAtTime(
        Math.max(0.0001, oscGain),
        voiceStart + attack
      );
      envelope.gain.exponentialRampToValueAtTime(0.0001, releaseAt);

      oscillator.connect(envelope);
      envelope.connect(master);
      oscillator.start(voiceStart);
      oscillator.stop(releaseAt + 0.05);
    };

    const release = voiceStart + (voice.dur ?? 1);
    playOscillator(frequency, peak, release);

    (voice.harmonics || []).forEach((harmonic) => {
      playOscillator(
        frequency * harmonic.ratio,
        peak * harmonic.gain,
        voiceStart + (voice.dur ?? 1) * (harmonic.decay ?? 1)
      );
    });
  });

  return new Promise((resolve) => {
    window.setTimeout(() => {
      try {
        master.disconnect();
      } catch (error) {
        void error;
      }
      resolve(preset.durationMs);
    }, preset.durationMs + 150);
  });
};
