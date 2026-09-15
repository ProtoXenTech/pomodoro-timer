# 🍅 Pomodoro Timer

> Productivity timer tool using the Pomodoro technique — focus, break, repeat.

A Manifest V3 Chrome extension built with React: circular dial timer, quick
presets, custom durations, light/dark themes, a configurable completion chime,
and background completion notifications.

## 🛠 Tech Stack

| Category | Technology                     |
| -------- | ------------------------------ |
| UI       | React 18                       |
| Build    | Webpack 5 + Babel              |
| Styling  | SCSS                           |
| Platform | Chrome Extension (Manifest V3) |

## 🚀 Getting Started

```bash
npm install
npm run build     # production build into dist/
```

Then load it in Chrome:

1. Open `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked** and select the `dist/` folder

### Development

```bash
npm start         # rebuilds dist/ on change (webpack --watch)
npm run lint
npm run format
```

## ⏱ How it works

- Timer state is stored in `chrome.storage.local`; settings (theme, auto-open,
  sound) live in `chrome.storage.sync`.
- While running, an absolute `endTime` is stored and a `chrome.alarms` alarm is
  scheduled for completion, so the timer survives the popup closing and the MV3
  service worker being suspended.
- The popup ticks locally once per second; the background service worker only
  handles completion, the toolbar badge, and notifications.

## 🔔 Completion sound

Completion sounds are synthesized with the Web Audio API — there are no audio
files to bundle. Four presets are available (Chime, Bell, Marimba, Digital)
with an on/off toggle and volume slider in the popup.

Because MV3 service workers have no DOM, the background delegates playback to a
hidden **offscreen document** (`src/offscreen/`) that owns the `AudioContext`.
This means the sound plays even when the popup is closed. The document closes
itself as soon as playback finishes.

Settings live in `chrome.storage.sync`:

| Key            | Default | Meaning                             |
| -------------- | ------- | ----------------------------------- |
| `soundEnabled` | `true`  | Play a sound on completion          |
| `soundVolume`  | `0.7`   | Playback volume (0–1)               |
| `soundPreset`  | `chime` | Preset id from `src/utils/sound.js` |

> Requires Chrome 116+ (uses the `chrome.offscreen` API and
> `runtime.getContexts()` to detect an existing document). Sound is skipped
> silently on older versions; the notification still appears.

## 📄 License

MIT
