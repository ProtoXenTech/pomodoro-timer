<div align="center">

# 🍅 Pomodoro Timer

<p align="center">
  <strong>Stay in flow with an interactive circular focus clock, synthesized audio alerts, and zero distractions.</strong>
</p>

[![Latest Release](https://img.shields.io/github/v/release/ProtoXenTech/pomodoro-timer?style=flat-square&color=16a34a&label=Release)](https://github.com/ProtoXenTech/pomodoro-timer/releases/latest)
[![CI Pipeline](https://img.shields.io/github/actions/workflow/status/ProtoXenTech/pomodoro-timer/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/ProtoXenTech/pomodoro-timer/actions)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-38bdf8?style=flat-square&logo=googlechrome&logoColor=white)](https://developer.chrome.com/docs/extensions/mv3/intro/)
[![React 18](https://img.shields.io/badge/React-18.2-61dafb?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Webpack 5](https://img.shields.io/badge/Webpack-5.88-8dd6f9?style=flat-square&logo=webpack&logoColor=black)](https://webpack.js.org/)
[![Chrome 116+](https://img.shields.io/badge/Chrome-116%2B-4ade80?style=flat-square&logo=googlechrome&logoColor=white)](https://google.com/chrome)
[![License: MIT](https://img.shields.io/badge/License-MIT-f43f5e?style=flat-square)](LICENSE)
[![Zero Telemetry](https://img.shields.io/badge/Privacy-100%25%20Offline-10b981?style=flat-square)](PRIVACY.md)

<br />

<a href="https://github.com/ProtoXenTech/pomodoro-timer/releases/latest">
  <img src="https://img.shields.io/badge/⚡_Download_Extension_ZIP-v1.0.0-16a34a?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Download Release ZIP" height="36" />
</a>

<br /><br />

<img src="assets/banner.png" alt="Pomodoro Timer Hero Banner" width="100%" />

</div>

---

## 📥 Quick Download & Installation (No Build Required)

For end users who just want to install the extension directly in Google Chrome, Brave, Edge, or any Chromium browser:

1. **Download the ZIP Package**:
   - Download the latest **[`pomodoro-timer-v1.0.0.zip`](https://github.com/ProtoXenTech/pomodoro-timer/releases/latest)** directly from our [Releases Page](https://github.com/ProtoXenTech/pomodoro-timer/releases/latest).
2. **Extract the ZIP Archive**:
   - Unzip the downloaded archive to a permanent folder on your computer (e.g. `Downloads/pomodoro-timer`).
3. **Load in Chrome**:
   - In Chrome, open `chrome://extensions/` in the address bar.
   - Toggle **Developer mode** on (top-right switch).
   - Click **Load unpacked** (top-left button).
   - Select the unzipped folder containing `manifest.json`.
4. **Pin to Toolbar**:
   - Click the puzzle icon in Chrome's top bar and pin **Pomodoro Timer** for 1-click access!

---

---

## 📖 Overview

**Pomodoro Timer** is a modern, privacy-first Google Chrome extension engineered for deep work sessions and healthy break intervals. Built with **React 18** and Google's **Manifest V3** standard, it delivers a tactile circular dial, instant one-click duration presets, Web Audio sound synthesis, and desktop notifications without external dependencies or background battery drain.

- 🎯 **Single Purpose:** Clean, focused time management using the Pomodoro technique.
- 🔒 **Zero Telemetry:** 100% client-side operation with zero tracking, zero analytics, and zero outbound network calls.
- ⚡ **Lightweight & Fast:** 89 KB production bundle size with instant wakeup.

---

## ✨ Features

### ⏱️ Interactive Circular Dial
Click or drag anywhere on the dial to set your focus duration in real time. The color-coded progress circle smoothly transitions as time elapses (**Green** ➔ **Amber** ➔ **Red**), keeping you aware of your flow state at a glance.

### ⚡ One-Click Quick Presets & Custom Durations
Jump straight into productivity with standard intervals (**5m**, **15m**, **25m**, **45m**, **60m**), or enter any custom duration from **1 to 180 minutes**.

### 🔔 Synthesized Web Audio Chimes
Enjoy clean, pleasant completion alerts without bulky MP3 files:
- **4 Presets:** *Chime*, *Bell*, *Marimba*, and *Digital*.
- **Pure Web Audio API:** Generated mathematically in real time with custom harmonics.
- **Offscreen Document Integration:** Audio plays reliably in background service worker contexts even after the popup is closed.
- **Full Volume Control:** Integrated volume slider and one-click mute toggle.

### 🎨 High-Contrast Light & Dark Themes
- **Dark Mode:** Deep glassmorphism with subtle glowing ambient accents, optimized for night sessions.
- **Light Mode:** Crisp, clean high-contrast styling for bright environments.
- **Instant Pre-load:** Zero layout shifts or flashes of unstyled content (FOUC).

### 🏷️ Live Toolbar Badge Countdown
Monitor your remaining minutes or seconds directly from the browser toolbar icon without opening the popup.

---

## 📸 Screenshots

<div align="center">
  <table>
    <tr>
      <td width="50%">
        <img src="assets/screenshots/screenshot-running.png" alt="Active Focus Timer" />
        <p align="center"><em>Active Pomodoro session with circular progress dial</em></p>
      </td>
      <td width="50%">
        <img src="assets/screenshots/screenshot-sound.png" alt="Web Audio Sound Presets" />
        <p align="center"><em>Synthesized Web Audio completion sound panel</em></p>
      </td>
    </tr>
    <tr>
      <td width="50%">
        <img src="assets/screenshots/screenshot-custom.png" alt="Custom Intervals" />
        <p align="center"><em>Flexible custom duration selection (1–180m)</em></p>
      </td>
      <td width="50%">
        <img src="assets/screenshots/screenshot-light.png" alt="Light Theme" />
        <p align="center"><em>High-contrast light mode with glass styling</em></p>
      </td>
    </tr>
  </table>
</div>

---

## ⌨️ Keyboard Shortcuts

Pomodoro Timer is fully accessible and controllable via keyboard:

| Key | Action |
| :--- | :--- |
| `Space` or `Enter` | Start or pause the timer |
| `ArrowUp` / `ArrowRight` | Increase duration by 1 minute |
| `ArrowDown` / `ArrowLeft` | Decrease duration by 1 minute |
| `Tab` | Navigate between dial, presets, controls, and sound settings |

---

## 🛠️ Architecture & Under the Hood

Pomodoro Timer adheres to the latest Chrome Extension Manifest V3 specifications:

```
┌─────────────────┐       chrome.storage.local        ┌────────────────────────────┐
│                 │ <───────────────────────────────> │                            │
│  Popup Window   │                                   │ Background Service Worker  │
│   (React 18)    │ ──────── chrome.runtime ────────> │        (index.js)          │
│                 │          sendMessage(...)         │                            │
└─────────────────┘                                   └─────────────┬──────────────┘
                                                                    │
                                                            chrome.alarms API
                                                                    │
                                                                    ▼
                                                      ┌────────────────────────────┐
                                                      │     Offscreen Document     │
                                                      │  (Web Audio Synthesizer)   │
                                                      └────────────────────────────┘
```

1. **State Persistence (`chrome.storage.local`):** The running countdown and end timestamp survive popup closures and background service worker suspensions.
2. **Settings Sync (`chrome.storage.sync`):** Themes and sound preferences automatically sync across your Chrome devices.
3. **Background Lifecycles (`chrome.alarms`):** Timer expiration is driven by absolute wall-clock alarms, ensuring 100% accuracy even if the browser idles or sleeps.
4. **Offscreen Audio (`chrome.offscreen`):** Solves MV3 service worker audio limitations by opening an ephemeral, zero-overhead document that executes synthesized audio notes and closes immediately.

## 📂 Repository Structure

```
pomodoro-timer/
├── extension/                 # Standalone Chrome Extension (Unpacked)
│   ├── manifest.json          # Chrome Manifest V3 configuration
│   ├── background.js          # Background Service Worker (Alarms, Notifications)
│   ├── popup.html             # Action popup HTML
│   ├── popup.js               # Compiled React popup application
│   ├── offscreen.html         # Offscreen audio synthesis document
│   ├── offscreen.js           # Web Audio synthesizer worker
│   ├── theme-init.js          # Zero-FOUC theme initializer
│   └── assets/                # Extension icons (16px, 32px, 48px, 128px, 256px, 512px)
├── src/                       # React 18 Source Code & SCSS
│   ├── components/            # PomodoroTimer & Popup components
│   ├── utils/                 # Audio synthesis, timer calculations & themes
│   ├── offscreen/             # Offscreen audio source
│   ├── popup.js               # React entry point
│   └── index.js               # Service worker source
├── public/                    # Static extension assets & manifest template
├── scripts/                   # Automated build & packaging scripts
│   ├── package-extension.js   # Extension validator & ZIP packager
│   ├── generate_store_assets.py # Chrome Web Store asset generator
│   └── generate_repo_assets.py  # GitHub hero banner & logo generator
├── store-assets/              # Pre-generated Chrome Web Store promo tiles & screenshots
├── assets/                    # Repository visual assets (Hero banner, logo, screenshots)
├── tests/                     # Manifest & extension unit tests
├── PRIVACY.md                 # Public Privacy Policy
├── STORE_LISTING.md           # Chrome Web Store metadata & permission justifications
└── CHROME_STORE_SUBMISSION_GUIDE.md # Step-by-step submission guide
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- Google Chrome (version 116 or higher)

### Installation & Build

```bash
# Clone the repository
git clone https://github.com/ProtoXenTech/pomodoro-timer.git
cd pomodoro-timer

# Install dependencies
npm install

# Build extension and package release ZIP
npm run build
```

### Load Unpacked in Chrome

1. Open Google Chrome and navigate to `chrome://extensions/`.
2. Toggle **Developer mode** on (top-right corner).
3. Click **Load unpacked** (top-left).
4. Select the `extension/` directory inside this repository.
5. Pin **Pomodoro Timer** to your Chrome toolbar!

### Development Mode

```bash
# Watch mode with automatic rebuilds
npm start

# Run unit tests
npm test

# Run code style and lint checks
npm run lint

# Format codebase with Prettier
npm run format

# Package for Chrome Web Store
npm run package
```

---

## 📦 Chrome Web Store Submission

This repository includes a production-ready Chrome Web Store submission package:

- **Release Archive:** `pomodoro-timer-v1.0.0.zip` (generated via `npm run package`)
- **Store Listing Copy:** [STORE_LISTING.md](STORE_LISTING.md) (copy-paste text, keywords, and descriptions)
- **Step-by-Step Walkthrough:** [CHROME_STORE_SUBMISSION_GUIDE.md](CHROME_STORE_SUBMISSION_GUIDE.md)
- **Pre-generated Visual Assets:** [store-assets/](store-assets/) (icons, 4 screenshots, small promo tile, marquee banner)

---

## 🔒 Privacy & Permissions

Pomodoro Timer requests only the minimum required permissions under the Principle of Least Privilege:

| Permission | Justification |
| :--- | :--- |
| `storage` | Saves timer countdown state locally and synchronizes user theme & sound preferences. |
| `notifications` | Alerts you when your work session or break period finishes. |
| `alarms` | Schedules accurate completion timers across Manifest V3 worker lifecycles. |
| `offscreen` | Synthesizes Web Audio completion chimes in the background. |

Read the full [Privacy Policy](PRIVACY.md).

---

## 📄 License

This project is open-source and available under the MIT License.

Published and maintained with care by **[ProtoXen](https://protoxen.com/)**.

