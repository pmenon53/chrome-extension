document.addEventListener('DOMContentLoaded', () => {
  // Clock
  updateClock();
  setInterval(updateClock, 1000);

  // Name / greeting
  chrome.storage.local.get('userName', ({ userName }) => {
    if (!userName) {
      showNamePrompt();
    } else {
      renderGreeting(userName);
    }
  });
  document.getElementById('name-submit').addEventListener('click', submitName);
  document.getElementById('name-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') submitName();
  });

  // Search
  document.getElementById('search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const query = document.getElementById('search-input').value.trim();
    if (!query) return;
    window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
  });

  // Daily focus
  loadFocus();
  document.getElementById('focus-submit').addEventListener('click', submitFocus);
  document.getElementById('focus-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') submitFocus();
  });

  // Task list
  loadTasks();
  document.getElementById('task-add-btn').addEventListener('click', () => {
    const text = document.getElementById('task-input').value.trim();
    if (text) addTask(text);
  });
  document.getElementById('task-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const text = document.getElementById('task-input').value.trim();
      if (text) addTask(text);
    }
  });

  // Wallpaper — T4.11: apply stored wallpaper on load
  chrome.storage.local.get('wallpaper', ({ wallpaper }) => {
    if (wallpaper) applyWallpaper(wallpaper);
  });

  // Focus Mode toggle — T5.2: reflect stored state on load
  chrome.storage.local.get('focusMode', ({ focusMode }) => {
    document.getElementById('focus-mode-toggle').checked = !!focusMode;
  });
  // T5.3: save on every change
  document.getElementById('focus-mode-toggle').addEventListener('change', (e) => {
    chrome.storage.local.set({ focusMode: e.target.checked });
  });

  // Settings modal — T4.3
  document.getElementById('settings-btn').addEventListener('click', openSettings);
  document.getElementById('settings-close').addEventListener('click', closeSettings);
  document.getElementById('settings-backdrop').addEventListener('click', closeSettings);

  // Settings: name save — T4.5
  document.getElementById('settings-name-save').addEventListener('click', saveSettingsName);
  document.getElementById('settings-name-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') saveSettingsName();
  });

  // Settings: wallpaper upload — T4.6
  document.getElementById('wallpaper-input').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) handleWallpaperUpload(file);
  });

  // Settings: blocklist add — T4.15
  document.getElementById('blocklist-add-btn').addEventListener('click', () => {
    const domain = document.getElementById('blocklist-input').value.trim();
    if (domain) addDomain(domain);
  });
  document.getElementById('blocklist-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const domain = document.getElementById('blocklist-input').value.trim();
      if (domain) addDomain(domain);
    }
  });
});

// ─── Clock ───────────────────────────────────────────────

function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  document.getElementById('clock').textContent = `${hours}:${minutes} ${ampm}`;
}

// ─── Greeting ────────────────────────────────────────────

function getGreetingPhrase() {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return 'Good morning';
  if (h >= 12 && h < 17) return 'Good afternoon';
  return 'Good evening';
}

function renderGreeting(name) {
  document.getElementById('greeting').textContent = `${getGreetingPhrase()}, ${name}`;
}

function showNamePrompt() {
  document.getElementById('name-prompt').classList.remove('hidden');
  document.getElementById('name-input').focus();
}

function submitName() {
  const name = document.getElementById('name-input').value.trim();
  if (!name) return;
  chrome.storage.local.set({ userName: name }, () => {
    document.getElementById('name-prompt').classList.add('hidden');
    renderGreeting(name);
  });
}

// ─── Daily Focus ─────────────────────────────────────────

function isTodaysFocus(focusDate) {
  return focusDate === new Date().toDateString();
}

function loadFocus() {
  chrome.storage.local.get(['currentFocus', 'focusDate'], ({ currentFocus, focusDate }) => {
    if (currentFocus && isTodaysFocus(focusDate)) {
      showFocusDisplay(currentFocus);
    } else {
      chrome.storage.local.remove(['currentFocus', 'focusDate']);
      showFocusInput();
    }
  });
}

function showFocusInput() {
  document.getElementById('focus-input-wrapper').classList.remove('hidden');
  document.getElementById('focus-display').classList.add('hidden');
}

function showFocusDisplay(text) {
  document.getElementById('focus-display').textContent = text;
  document.getElementById('focus-display').classList.remove('hidden');
  document.getElementById('focus-input-wrapper').classList.add('hidden');
}

function submitFocus() {
  const value = document.getElementById('focus-input').value.trim();
  if (!value) return;
  chrome.storage.local.set(
    { currentFocus: value, focusDate: new Date().toDateString() },
    () => showFocusDisplay(value)
  );
}

// ─── Task List ───────────────────────────────────────────

function loadTasks() {
  chrome.storage.local.get('tasks', ({ tasks }) => {
    renderTasks(tasks || []);
  });
}

function saveTasks(tasks, callback) {
  chrome.storage.local.set({ tasks }, callback);
}

function renderTasks(tasks) {
  const completed = tasks.filter((t) => t.completed).length;
  document.getElementById('task-count').textContent =
    tasks.length === 0 ? '' : `${completed}/${tasks.length}`;

  const list = document.getElementById('task-list');
  list.innerHTML = '';
  tasks.forEach((task) => {
    const li = document.createElement('li');
    li.className = 'task-item';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.className = 'task-checkbox';
    checkbox.addEventListener('change', () => toggleTask(task.id));

    const span = document.createElement('span');
    span.textContent = task.text;
    span.className = 'task-text' + (task.completed ? ' completed' : '');

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'task-delete';
    deleteBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 256 256"><path d="M205.7,194.3a8.1,8.1,0,0,1,0,11.4,8.2,8.2,0,0,1-11.4,0L128,139.3l-66.3,66.4a8.2,8.2,0,0,1-11.4,0,8.1,8.1,0,0,1,0-11.4L116.7,128,50.3,61.7A8.1,8.1,0,0,1,61.7,50.3L128,116.7l66.3-66.4a8.1,8.1,0,0,1,11.4,11.4L139.3,128Z"/></svg>';
    deleteBtn.addEventListener('click', () => deleteTask(task.id));

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}

function addTask(text) {
  chrome.storage.local.get('tasks', ({ tasks }) => {
    const updated = [...(tasks || []), { id: Date.now(), text, completed: false }];
    saveTasks(updated, () => {
      document.getElementById('task-input').value = '';
      renderTasks(updated);
    });
  });
}

function toggleTask(id) {
  chrome.storage.local.get('tasks', ({ tasks }) => {
    const updated = (tasks || []).map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    saveTasks(updated, () => renderTasks(updated));
  });
}

function deleteTask(id) {
  chrome.storage.local.get('tasks', ({ tasks }) => {
    const updated = (tasks || []).filter((t) => t.id !== id);
    saveTasks(updated, () => renderTasks(updated));
  });
}

// ─── Settings Modal ──────────────────────────────────────

// T4.3 — open modal, pre-populate name, reload blocklist
function openSettings() {
  chrome.storage.local.get('userName', ({ userName }) => {
    document.getElementById('settings-name-input').value = userName || '';
  });
  loadBlocklist(); // T4.17
  document.getElementById('settings-modal').classList.remove('hidden');
}

function closeSettings() {
  document.getElementById('settings-modal').classList.add('hidden');
}

// T4.5 — save updated name and refresh greeting
function saveSettingsName() {
  const name = document.getElementById('settings-name-input').value.trim();
  if (!name) return;
  chrome.storage.local.set({ userName: name }, () => {
    renderGreeting(name);
    closeSettings();
  });
}

// ─── Wallpaper ───────────────────────────────────────────

// T4.7 — read file then always compress to keep storage size manageable
function handleWallpaperUpload(file) {
  const label = document.querySelector('.wallpaper-btn');
  label.textContent = 'Processing…';

  const reader = new FileReader();
  reader.onload = (e) => {
    compressImage(e.target.result, (compressed) => saveAndApplyWallpaper(compressed, label));
  };
  reader.readAsDataURL(file);
}

// T4.8 — always compress to JPEG 80% quality, cap at 1920px on the longest side
function compressImage(dataUrl, callback) {
  const img = new Image();
  img.onload = () => {
    const MAX = 1920;
    const ratio = Math.min(MAX / img.width, MAX / img.height, 1);
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.width * ratio);
    canvas.height = Math.round(img.height * ratio);
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
    callback(canvas.toDataURL('image/jpeg', 0.8));
  };
  img.src = dataUrl;
}

// T4.9 — persist then apply; surface storage errors visibly
function saveAndApplyWallpaper(base64, label) {
  chrome.storage.local.set({ wallpaper: base64 }, () => {
    if (chrome.runtime.lastError) {
      console.error('Wallpaper save failed:', chrome.runtime.lastError.message);
      if (label) label.textContent = 'Save failed — image too large?';
      return;
    }
    applyWallpaper(base64);
    if (label) label.textContent = 'Wallpaper saved ✓';
    setTimeout(() => { if (label) label.textContent = 'Choose image'; }, 2500);
  });
}

// T4.10 — set background image on body
function applyWallpaper(base64) {
  document.body.style.backgroundImage = `url(${base64})`;
}

// ─── Blocklist ───────────────────────────────────────────

// T4.14
function loadBlocklist() {
  chrome.storage.local.get('blocklist', ({ blocklist }) => {
    renderBlocklist(blocklist || []);
  });
}

function renderBlocklist(blocklist) {
  const ul = document.getElementById('blocklist-display');
  ul.innerHTML = '';
  blocklist.forEach((domain) => {
    const li = document.createElement('li');
    li.className = 'blocklist-item';

    const span = document.createElement('span');
    span.textContent = domain;

    const removeBtn = document.createElement('button');
    removeBtn.className = 'blocklist-remove';
    removeBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 256 256"><path d="M205.7,194.3a8.1,8.1,0,0,1,0,11.4,8.2,8.2,0,0,1-11.4,0L128,139.3l-66.3,66.4a8.2,8.2,0,0,1-11.4,0,8.1,8.1,0,0,1,0-11.4L116.7,128,50.3,61.7A8.1,8.1,0,0,1,61.7,50.3L128,116.7l66.3-66.4a8.1,8.1,0,0,1,11.4,11.4L139.3,128Z"/></svg>';
    removeBtn.addEventListener('click', () => removeDomain(domain));

    li.appendChild(span);
    li.appendChild(removeBtn);
    ul.appendChild(li);
  });
}

// T4.15 — normalise domain, deduplicate, then save
function addDomain(raw) {
  const domain = raw.toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '').trim();
  if (!domain) return;
  chrome.storage.local.get('blocklist', ({ blocklist }) => {
    const list = blocklist || [];
    if (list.includes(domain)) return;
    const updated = [...list, domain];
    chrome.storage.local.set({ blocklist: updated }, () => {
      document.getElementById('blocklist-input').value = '';
      renderBlocklist(updated);
    });
  });
}

// T4.16
function removeDomain(domain) {
  chrome.storage.local.get('blocklist', ({ blocklist }) => {
    const updated = (blocklist || []).filter((d) => d !== domain);
    chrome.storage.local.set({ blocklist: updated }, () => renderBlocklist(updated));
  });
}
