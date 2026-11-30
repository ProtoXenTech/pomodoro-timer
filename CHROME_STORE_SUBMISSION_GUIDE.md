# Chrome Web Store — Gold Standard Submission Guide

This guide walks you through every step to submit **Pomodoro Timer** to the Google Chrome Web Store Developer Dashboard and pass the review process smoothly.

---

## 📋 Prerequisites Checklist

Before you begin:
1. **Google Account:** Ensure you are logged into the Google Account you wish to use as your developer account.
2. **One-Time Developer Fee:** Google charges a one-time registration fee of **$5 USD** for new Chrome Web Store developer accounts.
3. **Production ZIP File:** `pomodoro-timer-v1.0.0.zip` (already created via `npm run package`).
4. **Visual Assets:** Located in `store-assets/` (already pre-generated to exact pixel dimensions).

---

## 🚀 Step-by-Step Submission Walkthrough

### Step 1: Open Chrome Developer Dashboard
1. Navigate to: [https://chrome.google.com/webstore/devconsole](https://chrome.google.com/webstore/devconsole)
2. If this is your first time:
   - Accept the Developer Agreement.
   - Pay the one-time $5 registration fee.
   - Verify your developer email address.

---

### Step 2: Upload the Extension Package
1. Click the **"+ New Item"** button in the upper-right corner.
2. Drag and drop or browse to select:
   ```text
   pomodoro-timer/pomodoro-timer-v1.0.0.zip
   ```
3. The dashboard will automatically parse `manifest.json` and create the draft item.

---

### Step 3: Fill in Store Listing Details
*(Refer to `STORE_LISTING.md` for exact copy-paste text)*

1. **Extension Name:** `Pomodoro Timer`
2. **Summary (Short Description):**
   ```text
   Clean Pomodoro focus timer with an interactive circular dial, custom intervals, Web Audio chimes, and desktop notifications.
   ```
3. **Detailed Description:**
   - Copy the formatted text from `STORE_LISTING.md` Section 2 and paste it into the editor.
4. **Icons & Visual Assets:**
   - **Icon (128x128):** Upload `store-assets/icon-128.png`.
   - **Screenshots (1280x800):** Upload all 4 screenshots:
     - `store-assets/screenshot-1-running.png`
     - `store-assets/screenshot-2-sound.png`
     - `store-assets/screenshot-3-custom.png`
     - `store-assets/screenshot-4-light.png`
   - **Small Promo Tile (440x280):** Upload `store-assets/promo-tile-small-440x280.png`.
   - **Marquee Promo Tile (1400x560):** Upload `store-assets/promo-marquee-1400x560.png`.
5. **Category:**
   - Select **Productivity**.
6. **Language:**
   - Select **English (United States)**.
7. **Homepage URL:**
   - `https://buildpress.dev`

---

### Step 4: Complete the Privacy Practices Tab
*(Critical: Incomplete or incorrect answers here are the #1 cause of submission rejection!)*

1. **Single Purpose:**
   - Copy and paste:
     ```text
     Pomodoro Timer provides a Pomodoro technique focus timer with a circular dial, customizable countdown intervals, synthesized audio chimes, and background completion notifications.
     ```
2. **Permission Justifications:**
   - For **`storage`**:
     ```text
     Required to persist the active timer countdown state across popup closures and synchronize user settings (theme, sound preset, volume) across the user's Chrome browsers.
     ```
   - For **`notifications`**:
     ```text
     Required to display a desktop notification when a Pomodoro focus or break interval completes, alerting the user even if they are working in another tab or application.
     ```
   - For **`alarms`**:
     ```text
     Required to accurately schedule timer completion and periodically update the badge timer while the Manifest V3 background service worker is idle or suspended.
     ```
   - For **`offscreen`**:
     ```text
     Required strictly to play synthesized Web Audio completion alerts when the popup is closed. Under Manifest V3, service workers lack DOM and AudioContext APIs, requiring an audio-only offscreen document.
     ```
3. **Data Usage Disclosures:**
   - Under **"Data collection"**: Check **"No, I am not collecting or using data"**.
   - Under **"Certification"**: Check the box confirming you adhere to the Chrome Web Store Developer Program Policies.
4. **Privacy Policy Link:**
   - Enter your public privacy policy URL (e.g. `https://buildpress.dev/privacy` or your hosted GitHub Pages URL).

---

### Step 5: Distribution & Pricing
1. **Visibility:** Select **Public**.
2. **Regions:** Select **All regions** (or your target countries).
3. **Pricing:** Select **Free**.

---

### Step 6: Submit for Review
1. Click the **"Submit for Review"** button in the top right.
2. In the confirmation dialog, review the summary.
3. Click **Submit**.

---

## ⏱ What to Expect After Submission

- **Review Duration:** Typically **24 to 72 hours** (automated checks + human review). Because Pomodoro Timer requests zero host permissions (`<all_urls>`), uses clean MV3 APIs, and collects zero user data, it qualifies for the fastest review queue.
- **Review Status Notifications:** Google will email your developer account address once the review is approved or if any questions arise.
- **Live on Chrome Web Store:** Once approved, the extension is instantly published globally.
