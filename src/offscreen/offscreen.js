import { playSound } from '../utils/sound';

// The MV3 service worker has no DOM and therefore no AudioContext, so the
// background delegates completion sounds to this offscreen document.
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message?.target !== 'offscreen' || message?.type !== 'PLAY_SOUND') {
    return false;
  }

  playSound(message.preset, message.volume)
    .then((durationMs) => {
      sendResponse({ success: true, durationMs });
      // Self-clean so a document never outlives its sound, even if the
      // service worker is suspended before it can close us.
      window.setTimeout(() => window.close(), 200);
    })
    .catch((error) => {
      console.error('Offscreen sound playback failed:', error);
      sendResponse({ success: false });
      window.close();
    });

  return true; // Keep the channel open for the async response.
});
