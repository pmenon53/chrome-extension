

Here is a detailed Product Requirements Document (PRD) perfectly formatted for an AI coding
assistant (like Cursor, GitHub Copilot, or ChatGPT). It is structured logically with a modern tech
stack (Manifest V3) and broken down into sequential phases so the AI can build, test, and verify
one step at a time.
You can copy everything from the title below and paste it directly into your AI tool.
PRD: Personal Productivity Dashboard Chrome Extension
## 1. Overview
We are building a Google Chrome Extension (Manifest V3) that replaces the default "New Tab"
page with a personal productivity dashboard. The goal is to provide a calm, focused environment
that greets the user, tracks their main daily focus, manages simple tasks, and blocks distracting
websites when "Focus Mode" is active.
## 2. Tech Stack & Architecture
Manifest Version: Manifest V3 (MV3)
Frontend: HTML5, Vanilla JavaScript (ES6+), and CSS3 (Tailwind CSS via CDN for rapid
styling).
## Storage:
chrome.storage.local
(for settings, tasks, focus, and base64 wallpaper image data).
## Background Processing: Service Worker (
background.js
) for handling the Focus Mode site-
blocking logic.
Icons/Assets: Phosphor Icons or Heroicons (via CDN) for lightweight UI elements.
## 3. Core Features & Requirements
A. Core UI / New Tab Override
The extension must override the default Chrome new tab page.
The UI should be a full-screen background image with a centered, minimalist glass-morphism
or semi-transparent content container.
## B. Time & Greeting
Live Clock: 12-hour or 24-hour format (updates every minute without page refresh).
Greeting: "Good morning / afternoon / evening, [Name]".
Time of day logic: Morning (5 AM - 12 PM), Afternoon (12 PM - 5 PM), Evening (5 PM - 5 AM).
## C. Daily Focus
Show workings

Prompt: If no focus is set for the current calendar day, prompt the user with a large input field:
"What is your main focus today?"
State: Once entered, display the focus prominently on the dashboard.
Reset Logic: Store a timestamp/date string. If the current date does not match the stored
date, clear the focus and show the prompt again.
D. Task List (Todo)
Simple checklist positioned in the bottom right or left corner.
Actions: Add a new task, mark as done (strikethrough), and delete.
Data must persist across new tabs using
chrome.storage.local
## .
## E. Settings & Customization
A gear icon in the corner opens a Settings Modal.
## Settings Options:
## Update User Name.
Upload Wallpaper (convert image to Base64 and store in
chrome.storage.local
## ).
Manage Blocklist (Add/Remove domains to block, e.g.,
instagram.com
## ,
youtube.com
## ).
F. Focus Mode (Site Blocker)
A prominent toggle switch on the dashboard to enable/disable "Focus Mode".
When active, navigating to any domain on the Blocklist should instantly redirect the user.
Redirection: Instead of an error page, redirect the blocked tab to a local extension page
## (
blocked.html
) that says "Get back to work. Your focus today is: [Daily Focus]".
- Implementation Phases (AI Instructions)
AI Assistant: Please implement this project step-by-step following the phases below. Wait for my
confirmation after completing each phase before moving to the next.
## Phase 1: Extension Scaffolding & New Tab Override
## 1. Create
manifest.json
with MV3 configuration.
- Request necessary permissions:
storage
## ,
tabs
## ,
webNavigation
## (or
declarativeNetRequest
## ),
and
host_permissions
## (
## <all_urls>
## ).
- Set up the
chrome_url_overrides
to point to
newtab.html
## .
## 4. Create
newtab.html
## ,
newtab.css
(or Tailwind setup), and
newtab.js
## .
- Add a placeholder background and basic centered text to verify the new tab override works.
Phase 2: The Dashboard UI (Clock, Greeting, & Name Storage)
- Add a live, ticking digital clock to
newtab.html
## .

- Add a dynamic greeting based on the user's local system time.
## 3. Check
chrome.storage.local
for a
userName
## .
## 4. If
userName
is null, show a temporary input asking for their name. Once submitted, save it and
show the greeting.
## Phase 3: Daily Focus & Simple Task List
- Daily Focus: Implement logic to check the current date against a stored
focusDate
## .
If a new day, clear the
currentFocus
## .
Create the UI to ask for the focus and to display it once set.
- Task List: Create a simple HTML structure for the to-do list.
Add an input field for new tasks.
Render tasks from
chrome.storage.local
## .
Add event listeners to toggle task completion status and delete tasks.
## Phase 4: Settings Modal & Custom Wallpaper
- Create a hidden modal in
newtab.html
toggled by a settings icon.
- Settings Inputs: Add fields to update the user's name and manage an array of blocked URLs.
- Wallpaper Upload: Add a file input accepting images.
Write a JS function using
FileReader
to convert the uploaded image to a Base64 string.
Save the Base64 string to
chrome.storage.local
and instantly update the
document.body.style.backgroundImage
## .
(Note: Handle storage limits by compressing the image via HTML Canvas if necessary,
though
storage.local
allows up to 5MB natively and can be unlimited with the
unlimitedStorage
permission).
## Phase 5: Focus Mode & Site Blocking Background Worker
## 1. Create
background.js
and register it as a service worker in the manifest.
- Add a "Focus Mode" toggle switch to the dashboard and save its boolean state to storage.
## 3. Create
blocked.html
and
blocked.js
. This page should read the
currentFocus
from storage
and display it prominently.
## 4. In
background.js
, set up a listener (using
chrome.tabs.onUpdated
or
chrome.webNavigation.onBeforeNavigate
## ).
- If Focus Mode is
true
and the URL matches a domain in the user's custom blocklist array,
use
chrome.tabs.update
to redirect that specific tab to
chrome-extension://[id]/blocked.html
## .
## 5. File Structure Reference
text

 Tips for using this with your AI:
- Prompt the AI: Copy the entire PRD above and say: "I want to build a Chrome Extension. Here
is the PRD. Please act as a senior software engineer and guide me through building this. Let's
start with Phase 1."
- Go Phase by Phase: Do not let the AI write all the code at once. Test Phase 1 in your browser
(by going to
chrome://extensions
, enabling Developer Mode, and loading the unpacked
folder) before asking the AI to write the code for Phase 2.
- Unlimited Storage: I added a note in Phase 4 for the AI, but make sure the AI includes
"unlimitedStorage"
in the
permissions
array in the
manifest.json
. High-res wallpapers can
easily exceed Chrome's default 5MB local storage limit!
Let me know if you need any adjustments to the features or if you want to add anything else! ✨
## 1/productivity-dashboard
2│── manifest.json
3│── background.js
4│── newtab.html
5│── newtab.js
6│── newtab.css
7│── blocked.html
8│── blocked.js
9│── blocked.css
## 10└── /assets
11    ├── icon-16.png
12    ├── icon-48.png
13    └── icon-128.png