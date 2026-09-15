# 🍅 Pomodoro Timer

> Productivity timer tool using the Pomodoro technique — focus, break, repeat.

A Manifest V3 Chrome extension built with React: circular dial timer, quick
presets, custom durations, light/dark themes, and background completion
notifications.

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

- Timer state is stored in `chrome.storage.local`; settings (theme, auto-open)
  live in `chrome.storage.sync`.
- While running, an absolute `endTime` is stored and a `chrome.alarms` alarm is
  scheduled for completion, so the timer survives the popup closing and the MV3
  service worker being suspended.
- The popup ticks locally once per second; the background service worker only
  handles completion, the toolbar badge, and notifications.

## 📄 License

MIT
