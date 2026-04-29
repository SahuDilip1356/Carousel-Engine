const CHROME_STORAGE_KEY = 'newTabOverrideEnabled';
const DEFAULT_TAB_URL = 'chrome://new-tab-page';

if (chrome?.storage?.local) {
  chrome?.storage?.local?.get(CHROME_STORAGE_KEY, (result) => {
    const isNewTabOverrideEnabled = result[CHROME_STORAGE_KEY];

    if (isNewTabOverrideEnabled === false) {
      chrome.tabs.update({url: DEFAULT_TAB_URL});
    }
  });
}
