document.addEventListener('DOMContentLoaded', () => {
  // T5.6 — read today's focus from storage and display it
  chrome.storage.local.get('currentFocus', ({ currentFocus }) => {
    const el = document.getElementById('focus-text');
    el.textContent = currentFocus
      ? `Your focus today is: ${currentFocus}`
      : 'Open a new tab to set your focus for today.';
  });

  // Navigate to the new tab page instead of history.back() —
  // history.back() re-triggers the block since the blocked site
  // was never committed to the tab's history.
  document.getElementById('go-back').addEventListener('click', () => {
    window.location.href = chrome.runtime.getURL('newtab.html');
  });
});
