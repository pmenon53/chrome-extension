# Tasks: Personal Productivity Dashboard Chrome Extension

> Atomic implementation tasks derived from the PRD, ordered by phase dependency.
> Each task is self-contained and verifiable before the next begins.

---

## Phase 0: Project Setup

> No dependencies. Must complete before all other phases.

- [x] **T0.1** Create the root project folder `productivity-dashboard/`
- [x] **T0.2** Create `/assets` subfolder inside `productivity-dashboard/`
- [x] **T0.3** Add placeholder icon files: `icon-16.png`, `icon-48.png`, `icon-128.png` in `/assets` (any solid-color PNG is fine for scaffolding)

---

## Phase 1: Extension Scaffolding & New Tab Override

> Depends on: Phase 0

### manifest.json
- [x] **T1.1** Create `manifest.json` with `manifest_version: 3`, `name`, `version`, and `description`
- [x] **T1.2** Add `permissions` array: `["storage", "tabs", "webNavigation", "unlimitedStorage"]`
- [x] **T1.3** Add `host_permissions`: `["<all_urls>"]`
- [x] **T1.4** Add `chrome_url_overrides` pointing `newtab` to `newtab.html`
- [x] **T1.5** Add `icons` field referencing all three asset sizes
- [x] **T1.6** Add `background.service_worker` field pointing to `background.js` (empty stub for now)

### Base HTML/CSS/JS files
- [x] **T1.7** Create `newtab.html` with full HTML5 boilerplate; link Tailwind CSS via CDN; add Phosphor Icons or Heroicons via CDN
- [x] **T1.8** Create `newtab.css` with base styles: `body` as full-screen, dark fallback background color, `margin: 0`
- [x] **T1.9** Create `newtab.js` with a `DOMContentLoaded` event listener (empty body for now)
- [x] **T1.10** Create `background.js` as an empty service worker stub
- [x] **T1.11** In `newtab.html`, add a centered semi-transparent glass-morphism card `div` (the main content container) with placeholder text
- [x] **T1.12** Add glass-morphism CSS to `newtab.css`: `backdrop-filter: blur`, `background: rgba(255,255,255,0.1)`, `border-radius`, `box-shadow`

**Verify:** Load unpacked extension at `chrome://extensions` → new tab shows centered card on dark background.

---

## Phase 2: Clock, Greeting & Name Storage

> Depends on: Phase 1

### Live Clock
- [x] **T2.1** Add a `<div id="clock">` element inside the content card in `newtab.html`
- [x] **T2.2** In `newtab.js`, write `updateClock()` that formats current time as 12-hour (with AM/PM)
- [x] **T2.3** Call `updateClock()` on load and set `setInterval(updateClock, 1000)` to tick every second

### Greeting
- [x] **T2.4** Add a `<div id="greeting">` element below the clock in `newtab.html`
- [x] **T2.5** Write `getGreetingPhrase()` in `newtab.js` returning `"Good morning"` (5–11), `"Good afternoon"` (12–16), or `"Good evening"` (17–4) based on `new Date().getHours()`

### Name Onboarding
- [x] **T2.6** Add a hidden name-prompt overlay `<div id="name-prompt">` with a text input and submit button to `newtab.html`
- [x] **T2.7** On `DOMContentLoaded`, call `chrome.storage.local.get("userName")` in `newtab.js`
- [x] **T2.8** If `userName` is falsy, show `#name-prompt` overlay; otherwise render greeting with stored name
- [x] **T2.9** On name form submit: save `userName` to `chrome.storage.local`, hide overlay, call `renderGreeting(userName)`
- [x] **T2.10** Write `renderGreeting(name)` that sets `#greeting` text to `"${getGreetingPhrase()}, ${name}"`

**Verify:** First new tab shows name prompt → enter name → greeting appears and persists on reload.

---

## Phase 3: Daily Focus & Task List

> Depends on: Phase 2

### Daily Focus
- [x] **T3.1** Add a `<div id="focus-section">` to the content card in `newtab.html` containing:
  - A large `<input id="focus-input">` with placeholder `"What is your main focus today?"`
  - A submit button `<button id="focus-submit">`
  - A hidden `<p id="focus-display">` for showing the saved focus
- [x] **T3.2** On `DOMContentLoaded`, call `chrome.storage.local.get(["currentFocus", "focusDate"])`
- [x] **T3.3** Write `isTodaysFocus(focusDate)` — returns `true` if `focusDate` equals `new Date().toDateString()`
- [x] **T3.4** If `currentFocus` exists and `isTodaysFocus()` is true → hide input, show `#focus-display` with text
- [x] **T3.5** If no focus or date mismatch → clear `currentFocus` and `focusDate` from storage, show input field
- [x] **T3.6** On focus form submit: save `{ currentFocus: value, focusDate: new Date().toDateString() }` to storage; hide input; show `#focus-display`

### Task List
- [x] **T3.7** Add a `<div id="task-section">` (positioned bottom-right) to `newtab.html` containing:
  - `<input id="task-input">` with placeholder `"Add a task..."`
  - `<button id="task-add-btn">`
  - `<ul id="task-list">`
- [x] **T3.8** Define task object shape: `{ id: Date.now(), text: string, completed: boolean }`
- [x] **T3.9** Write `loadTasks()` — reads `tasks` array from `chrome.storage.local`, calls `renderTasks()`
- [x] **T3.10** Write `renderTasks(tasks)` — clears `#task-list`, iterates array, appends `<li>` with task text, a complete checkbox, and a delete button
- [x] **T3.11** Apply `text-decoration: line-through` to completed tasks in `newtab.css`
- [x] **T3.12** Write `addTask(text)` — pushes new task object to array, saves to storage, re-renders
- [x] **T3.13** Attach `addTask` to `#task-add-btn` click and `Enter` keydown on `#task-input`
- [x] **T3.14** Write `toggleTask(id)` — flips `completed` boolean on matching task, saves to storage, re-renders
- [x] **T3.15** Write `deleteTask(id)` — filters task out of array, saves to storage, re-renders
- [x] **T3.16** Call `loadTasks()` inside `DOMContentLoaded`

**Verify:** Focus prompt appears on first load; tasks add/complete/delete and survive tab reload.

---

## Phase 4: Settings Modal & Custom Wallpaper

> Depends on: Phase 3

### Settings Icon & Modal Shell
- [x] **T4.1** Add a gear icon button `<button id="settings-btn">` (bottom-right corner) to `newtab.html` using Phosphor/Heroicons
- [x] **T4.2** Add a hidden modal `<div id="settings-modal">` with a backdrop overlay and a close (×) button to `newtab.html`
- [x] **T4.3** In `newtab.js`, add click listener on `#settings-btn` to show modal; add listeners for backdrop click and close button to hide modal

### Update Name Setting
- [x] **T4.4** Inside the modal, add a labeled text input `#settings-name-input` pre-populated with stored `userName`
- [x] **T4.5** Add a save button; on click call `chrome.storage.local.set({ userName })`, update `#greeting` via `renderGreeting()`

### Wallpaper Upload
- [x] **T4.6** Inside the modal, add `<input type="file" id="wallpaper-input" accept="image/*">`
- [x] **T4.7** Write `handleWallpaperUpload(file)` — uses `FileReader.readAsDataURL` to get Base64 string
- [x] **T4.8** If Base64 string exceeds 4MB, compress via `HTMLCanvasElement` (draw image, call `canvas.toDataURL("image/jpeg", 0.7)`)
- [x] **T4.9** Save compressed/raw Base64 to `chrome.storage.local` under key `wallpaper`
- [x] **T4.10** Write `applyWallpaper(base64)` — sets `document.body.style.backgroundImage = \`url(\${base64})\``
- [x] **T4.11** Call `applyWallpaper` immediately after saving and on `DOMContentLoaded` if `wallpaper` key exists in storage

### Blocklist Management
- [x] **T4.12** Inside the modal, add a text input `#blocklist-input` (placeholder: `instagram.com`) and an "Add" button
- [x] **T4.13** Add `<ul id="blocklist-display">` to render current blocked domains
- [x] **T4.14** Write `loadBlocklist()` — reads `blocklist` array from storage, renders each domain as `<li>` with a remove (×) button
- [x] **T4.15** Write `addDomain(domain)` — trims, lowercases, pushes to array, deduplicates, saves to storage, re-renders
- [x] **T4.16** Write `removeDomain(domain)` — filters domain out, saves to storage, re-renders
- [x] **T4.17** Call `loadBlocklist()` whenever the settings modal opens

**Verify:** Settings modal opens/closes; name updates persist; wallpaper applies immediately and survives reload; domains can be added and removed from blocklist.

---

## Phase 5: Focus Mode & Site Blocking

> Depends on: Phase 4 (requires `blocklist` and `currentFocus` in storage)

### Focus Mode Toggle (Dashboard)
- [x] **T5.1** Add a toggle switch `<input type="checkbox" id="focus-mode-toggle">` with label `"Focus Mode"` to the content card in `newtab.html`
- [x] **T5.2** On `DOMContentLoaded`, read `focusMode` (boolean) from storage and set toggle checked state
- [x] **T5.3** On toggle change, save `{ focusMode: checked }` to `chrome.storage.local`

### Blocked Page
- [x] **T5.4** Create `blocked.html` — full-page layout with a heading `"Get back to work."` and a `<p id="focus-text">` placeholder
- [x] **T5.5** Create `blocked.css` — centered layout, strong typography, calm but firm visual style
- [x] **T5.6** Create `blocked.js` — on load, read `currentFocus` from `chrome.storage.local`, set `#focus-text` to `"Your focus today is: ${currentFocus}"`

### Service Worker — Site Blocking Logic
- [x] **T5.7** In `background.js`, register a `chrome.webNavigation.onBeforeNavigate` listener
- [x] **T5.8** In the listener callback, call `chrome.storage.local.get(["focusMode", "blocklist"])` 
- [x] **T5.9** Write `isDomainBlocked(url, blocklist)` — extracts hostname from URL using `new URL(url).hostname`, checks if any blocklist entry matches (strip `www.` prefix before comparing)
- [x] **T5.10** If `focusMode === true` and `isDomainBlocked()` returns true: call `chrome.tabs.update(tabId, { url: chrome.runtime.getURL("blocked.html") })`
- [x] **T5.11** Guard against redirect loops: skip the listener if the navigating URL already starts with `chrome-extension://`

### Final Manifest Check
- [x] **T5.12** Confirm `manifest.json` has `"webNavigation"` in `permissions` (added in T1.2)
- [x] **T5.13** Confirm `"unlimitedStorage"` is in `permissions` (added in T1.2)

**Verify:** Enable Focus Mode → navigate to a blocklisted domain → redirected to `blocked.html` showing today's focus. Disable Focus Mode → same domain loads normally.

---

## Dependency Map

```
Phase 0 (Folder Setup)
    └── Phase 1 (Scaffolding + Manifest)
            └── Phase 2 (Clock + Greeting + Name)
                    └── Phase 3 (Daily Focus + Tasks)
                            └── Phase 4 (Settings Modal + Wallpaper + Blocklist)
                                    └── Phase 5 (Focus Mode + Site Blocking)
```

---

## File Checklist

```
productivity-dashboard/
├── manifest.json        ← T1.1–T1.6, T5.12–T5.13
├── newtab.html          ← T1.7, T2.1, T2.4, T2.6, T3.1, T3.7, T4.1–T4.2, T4.4, T4.6, T4.12, T5.1
├── newtab.css           ← T1.8, T1.12, T3.11
├── newtab.js            ← T1.9, T2.2–T2.10, T3.2–T3.16, T4.3–T4.17, T5.2–T5.3
├── background.js        ← T1.10, T5.7–T5.11
├── blocked.html         ← T5.4
├── blocked.css          ← T5.5
├── blocked.js           ← T5.6
└── assets/
    ├── icon-16.png      ← T0.3
    ├── icon-48.png      ← T0.3
    └── icon-128.png     ← T0.3
```