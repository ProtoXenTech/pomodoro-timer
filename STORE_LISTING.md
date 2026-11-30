# Chrome Web Store — Store Listing & Metadata

Use this document to quickly copy and paste all required fields into the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole).

---

## 1. Product Details

### Extension Name (Max 45 chars)
```text
Pomodoro Timer
```

### Short Description (Max 132 chars)
```text
Clean Pomodoro focus timer with an interactive circular dial, custom intervals, Web Audio chimes, and desktop notifications.
```
*(Character count: 124 characters — within the strict 132 char limit)*

### Category
- **Primary Category:** `Productivity`
- **Secondary Category (if prompted):** `Workflow & Planning`

---

## 2. Detailed Description (Formatted for Web Store)

Paste the following formatted description into the "Detailed Description" textarea:

```text
Pomodoro Timer is a clean, modern focus clock built with the Pomodoro Technique to help you stay in flow, avoid burnout, and accomplish more each day.

Featuring an intuitive circular visual dial, synthesized completion chimes, customizable session lengths, and desktop notifications, Pomodoro Timer stays out of your way while keeping your focus sharp.

━━━━━━━━━━━━━━━━━━━━━━━━━━
✨ KEY FEATURES
━━━━━━━━━━━━━━━━━━━━━━━━━━

⏱️ INTERACTIVE CIRCULAR DIAL
• Click or drag anywhere along the dial to instantly set your focus or break duration.
• Real-time color-coded circular progress bar (Green → Amber → Red) that shows your session progress at a glance.
• Live toolbar badge countdown so you can monitor remaining time without opening the popup.

⚡ ONE-CLICK QUICK PRESETS & CUSTOM DURATIONS
• Instant 1-click presets: 5m (quick break), 15m (long break), 25m (standard Pomodoro), 45m, and 60m deep focus.
• Flexible custom duration field: set any interval between 1 and 180 minutes.
• Seamless keyboard navigation: adjust durations with Arrow keys, start/pause with Space or Enter.

🔔 SYNTHESIZED WEB AUDIO COMPLETION CHIMES
• 4 pleasant synthesized sound presets: Chime, Bell, Marimba, and Digital.
• 100% Web Audio API synthesis — zero external MP3s, zero network overhead.
• Precise volume control slider and mute toggle.
• Audio plays reliably in the background via Manifest V3 offscreen audio even when the popup is closed.

🎨 ADAPTIVE LIGHT & DARK MODES
• Dark Glassmorphism: Sleek, high-contrast dark theme designed to reduce eye strain during late-night work sessions.
• Clean Light Mode: Crisp, bright theme for daytime productivity.
• FOUC-free instant theme loading with zero layout jumps.

🔒 PRIVACY-FIRST & 100% OFFLINE
• No data collection: Zero telemetry, zero analytics tracking, zero third-party scripts.
• 100% Offline: Operates entirely on your device with no remote server connections.
• Principle of Least Privilege: Requests only the 4 essential permissions required for timers and alerts.

━━━━━━━━━━━━━━━━━━━━━━━━━━
🚀 HOW TO USE
━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Click the Pomodoro Timer extension icon in your Chrome toolbar.
2. Select a quick preset (e.g. 25m) or drag the circular dial to your target focus time.
3. Click "Start". Minimize the popup and dive into your work!
4. When time expires, a pleasant chime plays and a desktop notification alerts you that it's time for a well-deserved break.

━━━━━━━━━━━━━━━━━━━━━━━━━━
🔒 PRIVACY & PERMISSIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━

Pomodoro Timer values your privacy:
• No user data is ever collected, monitored, or transmitted.
• Works fully offline without an internet connection.
• Your preferences (theme, audio volume, presets) sync securely across your Chrome instances using Chrome's built-in storage.

Developed and published with care by ProtoXen (https://protoxen.com/).
Support & feedback: https://protoxen.com/
```

---

## 3. Visual Assets Upload Checklist

All required visual assets are pre-generated and located in `store-assets/`:

| Asset Type | File Path | Required Dimensions | Purpose |
| :--- | :--- | :--- | :--- |
| **Extension Icon** | `store-assets/icon-128.png` | 128 x 128 px PNG | Extension icon on store listing |
| **Screenshot 1** | `store-assets/screenshot-1-running.png` | 1280 x 800 px PNG | Circular dial & running timer showcase |
| **Screenshot 2** | `store-assets/screenshot-2-sound.png` | 1280 x 800 px PNG | Web Audio sound preset selector |
| **Screenshot 3** | `store-assets/screenshot-3-custom.png` | 1280 x 800 px PNG | Custom duration configuration |
| **Screenshot 4** | `store-assets/screenshot-4-light.png` | 1280 x 800 px PNG | High-contrast light theme |
| **Small Promo Tile** | `store-assets/promo-tile-small-440x280.png` | 440 x 280 px PNG | Search results & category wall |
| **Marquee Promo Tile**| `store-assets/promo-marquee-1400x560.png` | 1400 x 560 px PNG | Featured carousel placement |

---

## 4. Privacy Practices Tab (Copy & Paste for CWS Review)

### Single Purpose Description
```text
Pomodoro Timer provides a Pomodoro technique focus timer with a circular dial, customizable countdown intervals, synthesized audio chimes, and background completion notifications.
```

### Permission Justifications

| Requested Permission | Paste this Justification |
| :--- | :--- |
| **`storage`** | `Required to persist the active timer countdown state across popup closures and synchronize user settings (theme, sound preset, volume) across the user's Chrome browsers.` |
| **`notifications`** | `Required to display a desktop notification when a Pomodoro focus or break interval completes, alerting the user even if they are working in another tab or application.` |
| **`alarms`** | `Required to accurately schedule timer completion and periodically update the badge timer while the Manifest V3 background service worker is idle or suspended.` |
| **`offscreen`** | `Required strictly to play synthesized Web Audio completion alerts when the popup is closed. Under Manifest V3, service workers lack DOM and AudioContext APIs, requiring an audio-only offscreen document.` |

### Data Usage Declarations (Checkboxes)
- **Do you collect personal data?** ➔ **No** (Uncheck all personal data categories)
- **Do you sell user data?** ➔ **No**
- **Do you use or transfer data for purposes unrelated to the item's core functionality?** ➔ **No**
- **Do you use or transfer data for creditworthiness or lending purposes?** ➔ **No**

### Privacy Policy URL
```text
https://github.com/ProtoXenTech/pomodoro-timer/blob/main/PRIVACY.md
```
*(Or your public GitHub raw URL to `PRIVACY_POLICY.md`)*

---

## 5. Distribution Settings

- **Visibility:** `Public`
- **Pricing:** `Free`
- **Regions:** `All regions` (Global distribution)
