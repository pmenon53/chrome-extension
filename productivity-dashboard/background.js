// T5.7 — listen for navigations before they complete
chrome.webNavigation.onBeforeNavigate.addListener((details) => {
  // T5.11 — skip non-main-frame navigations and the blocked page itself
  if (details.frameId !== 0) return;
  if (details.url.startsWith('chrome-extension://')) return;

  // T5.8 — read focus mode state and blocklist
  chrome.storage.local.get(['focusMode', 'blocklist'], ({ focusMode, blocklist }) => {
    if (!focusMode || !blocklist || blocklist.length === 0) return;

    // T5.10 — redirect matching tabs to the blocked page
    if (isDomainBlocked(details.url, blocklist)) {
      chrome.tabs.update(details.tabId, {
        url: chrome.runtime.getURL('blocked.html'),
      });
    }
  });
});

// T5.9 — extract hostname, strip www., check against blocklist
function isDomainBlocked(url, blocklist) {
  try {
    const hostname = new URL(url).hostname.replace(/^www\./, '');
    return blocklist.some((domain) => domain.replace(/^www\./, '') === hostname);
  } catch {
    return false;
  }
}
