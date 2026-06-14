# Personal Productivity Dashboard — Chrome Extension

A minimalist Google Chrome Extension (Manifest V3) that overrides the default **New Tab** page with a beautiful, calm, and functional personal productivity dashboard. 

The dashboard greets you by name, displays a live clock, tracks your main focus for the day, manages your tasks, and includes a **Focus Mode** site blocker to keep you away from distracting websites.

---

## ✨ Features

* **New Tab Override**: Greets you with a beautiful, clean UI featuring glassmorphism layout cards overlaying a customizable background.
* **Live Clock & Dynamic Greeting**: Displays a real-time 12-hour digital clock (updating every second) accompanied by a personalized greeting matching the time of day ("Good morning", "Good afternoon", "Good evening").
* **Daily Focus Setting**: Prompts you every morning with *"What is your main focus today?"* to encourage daily intention. The focus resets automatically every calendar day.
* **Minimalist To-Do Checklist**:
  * Easily add, complete, and delete tasks.
  * Displays a completion fraction (e.g., `2/5` tasks done).
  * Task data is saved instantly and persists across all new tabs.
* **Focus Mode (Site Blocker)**:
  * Toggle Focus Mode directly from the main dashboard.
  * Uses a background service worker (`background.js`) to intercept navigation attempts to domains on your blocklist.
  * Redirects you to a custom, local `blocked.html` warning screen showing your daily focus, helping you stay on task.
* **Custom Wallpaper Uploader & Compressor**:
  * Upload custom images to use as your background.
  * To avoid Chrome's storage limits, it dynamically downscales and compresses uploaded images using an HTML Canvas (maximum 1920px width, 80% JPEG quality) and stores the resulting Base64 string in local storage.
* **Settings Modal**:
  * Toggled via a gear icon on the dashboard.
  * Update your name.
  * Manage your website blocklist (add/remove domains easily, normalized to match subdomains automatically).
  * Upload/reset the custom wallpaper.
* **100% Offline & Private**: Uses `chrome.storage.local` to store all configurations, wallpaper data, names, and tasks. No remote servers are contacted, ensuring complete data privacy.

---

## 🛠️ Technology Stack

* **Manifest Version**: Manifest V3 (MV3)
* **Frontend**: HTML5, Vanilla JavaScript (ES6+), CSS3
* **CSS Framework**: Tailwind CSS (loaded lightweight via CDN)
* **Storage**: `chrome.storage.local` (storage size extended using the `unlimitedStorage` permission)
* **Background Worker**: Extension Service Worker API (`background.js` matching `chrome.webNavigation`)

---

## 📂 Repository File Structure

```
chrome extension/
├── Build Chrome extension PRD.md    # Product Requirement Document
├── tasks.md                         # Task checklist
├── README.md                        # Project documentation (this file)
└── productivity-dashboard/          # Main extension directory
    ├── manifest.json                # MV3 extension configurations & permissions
    ├── background.js                # Site blocker service worker
    ├── newtab.html                  # New tab dashboard page markup
    ├── newtab.js                    # Clock, greetings, todo list & settings logic
    ├── newtab.css                   # Custom styles & animations
    ├── blocked.html                 # Redirect warning page layout
    ├── blocked.js                   # Redirect page logic (retrieves daily focus)
    ├── blocked.css                  # Redirect page styles
    └── assets/                      # App icon assets
        ├── icon-16.png
        ├── icon-48.png
        └── icon-128.png
```

---

## 💻 How to Install and Run the Extension

Because this is a custom local Chrome Extension, you load it using Chrome's **Developer Mode**:

### Step 1: Open Chrome Extension Settings
Open Google Chrome and navigate to the Extensions page by typing this into your URL bar:
```
chrome://extensions
```

### Step 2: Enable Developer Mode
In the top right corner of the page, toggle the **Developer mode** switch to **ON**.

### Step 3: Load the Unpacked Extension
1. Click the **Load unpacked** button in the top left corner of the screen.
2. A file selection dialog will open. Navigate to the folder where you cloned this repository.
3. Select the **`productivity-dashboard`** directory (the folder containing `manifest.json`) and click **Select Folder** / **Open**.

### Step 4: Verify & Try It Out!
* The extension is now active! Open a **New Tab** (`Ctrl + T` or `Cmd + T`).
* You will be greeted by the onboarding name input prompt.
* Open the **Settings Modal** (via the gear icon in the corner) to customize your name, add websites (e.g. `youtube.com` or `facebook.com`) to the blocklist, and upload a wallpaper.
* Turn on the **Focus Mode** toggle switch and try to navigate to one of the blocked websites to test the redirect screen.
