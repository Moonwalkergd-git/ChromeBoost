// ChromeBoost optional extension starter.
// This initial build intentionally requests no broad tab permissions.
// Tab management can be added later with optional permissions and clear user consent.
chrome.runtime.onInstalled.addListener(() => {
  console.info("ChromeBoost Companion installed. No tabs are accessed by default.");
});
