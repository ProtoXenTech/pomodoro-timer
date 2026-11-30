# Privacy Policy for Pomodoro Timer

**Last updated:** November 30, 2026

BuildPress ("we", "our", or "us") operates the **Pomodoro Timer** Chrome extension. We respect your privacy and are committed to protecting it through our adherence to this privacy policy.

---

## 1. Zero Data Collection

Pomodoro Timer is designed from the ground up as a **privacy-first, client-only utility**:

- **No Personal Data Collected:** We do not collect, transmit, store, or sell any personally identifiable information (PII) such as your name, email address, IP address, browsing history, or keystrokes.
- **No Analytics or Telemetry:** Pomodoro Timer contains zero third-party analytics SDKs, tracking pixels, or diagnostic beacons (e.g., Google Analytics, Mixpanel, Sentry).
- **No Remote Network Requests:** The extension operates 100% locally on your machine. It makes zero outbound network requests to external servers.

---

## 2. Local Storage and Sync Usage

Pomodoro Timer uses Google Chrome's built-in extension storage APIs strictly for its core functionality:

- **`chrome.storage.local`:** Stores your active timer state (countdown duration, remaining seconds, start time, pause state) locally within your browser.
- **`chrome.storage.sync`:** Stores your user preferences (such as selected theme: light/dark, sound presets, volume level, and auto-open behavior). If you have Chrome Sync enabled, Google synchronizes these preferences across your own logged-in Chrome browsers. We do not have access to this data.

---

## 3. Extension Permissions & Justifications

Pomodoro Timer requests only the minimum necessary permissions under the Principle of Least Privilege:

| Permission | Purpose & Justification |
| :--- | :--- |
| **`storage`** | Required to save timer countdown state locally and persist user settings (sound choices, theme). |
| **`notifications`** | Required to display a system notification when a focus or break interval completes, alerting you even when the extension popup is closed. |
| **`alarms`** | Required to reliably schedule timer completion and update the badge timer while the background service worker is idle or suspended. |
| **`offscreen`** | Required strictly to play synthesized Web Audio completion alerts when the popup is closed. Under Chrome Manifest V3, background service workers lack DOM and AudioContext APIs, requiring an offscreen document for audio synthesis. No network or DOM access occurs. |

We request **no host permissions**, **no tab permissions**, and **no webRequest permissions**.

---

## 4. Third-Party Services

Pomodoro Timer does not integrate with, transmit data to, or share data with any third-party advertising or analytics networks.

---

## 5. Changes to This Privacy Policy

If we ever update this policy, we will post the revised version with an updated revision date. Any changes will adhere strictly to our zero-data collection guarantee.

---

## 6. Contact Us

If you have questions or concerns about this privacy policy or the extension, please reach out:

- **Developer:** BuildPress
- **Email:** [hello@buildpress.dev](mailto:hello@buildpress.dev)
- **Website:** [https://buildpress.dev](https://buildpress.dev)
- **Source Code Repository:** [https://github.com/buildpress/pomodoro-timer](https://github.com/buildpress/pomodoro-timer)
