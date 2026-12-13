# My WorkSpace

> **Your Browser. Your WorkSpace.**

A clean, fast, and customizable Chrome Manifest V3 New Tab extension designed with a minimalist monochrome UI.

**Source Code:** [github.com/akashs278/my_workspace/releases/tag/V1.0.0](https://github.com/akashs278/my_workspace/releases/tag/V1.0.0)

---

## Features

- **Live Date & Time**: Compact date and clock pills centered above the search bar.
- **Search Bar with Engine Selector**:
  - Press `/` anywhere on the page to focus the search bar.
  - Click the menu button (`≡`) on the left of the search input to switch between **Google**, **DuckDuckGo**, **Bing**, **Brave Search**, **YouTube**, **GitHub**, and **Perplexity**.
  - Includes a quick clear button (`×`) while typing.
- **Dynamic Shortcut Sections**:
  - Default sections include **Social Media**, **AI**, **Developer**, and a full-width **Localhosts** row (`:3000`, `:5173`, `:8000`, `:5500`, `:8080`, `:4200`).
  - Sections automatically resize to fit the number of items inside them and adapt tile columns smoothly across screen sizes.
  - Drag section headers directly on the dashboard to rearrange sections.
  - Click the edit icon (`✎`) on any section to add, edit, delete, or reorder shortcuts via drag-and-drop or `Up`/`Down` arrow keys.
- **Customizable Google Apps Launcher**:
  - Open the grid menu in the header for quick access to Google services in a 5-column launcher.
  - Add (`+`), edit, delete, and reorder apps inside the launcher.
- **Settings, Themes & Backups**:
  - **Appearance**: Toggle between **Light** and **Dark** themes from the header or Settings.
  - **Sections**: Add new sections, rename them, toggle full-width row layout, reorder, or delete sections.
  - **Backup & Restore**: Export your layout, Google Apps, search engine preference, and theme to `my-workspace-backup.json`, restore from a backup file, or reset to defaults.

---

## Project Structure

```text
my_workspace/
├── My WorkSpace.pdf              # UI/UX reference design
├── README.md
└── my-workspace/                 # Chrome extension root
    ├── manifest.json             # Manifest V3 configuration
    ├── newtab.html               # New Tab page markup & dialogs
    ├── style.css                 # Responsive light/dark theme & layout styles
    ├── script.js                 # Dashboard logic, drag-and-drop, storage & backups
    └── assets/
        └── icons/
            ├── icon.svg          # Vector brand icon
            ├── icon16.png
            ├── icon32.png
            ├── icon48.png
            └── icon128.png
```

---

## Installation (Chrome / Chromium)

1. Clone the repository (or download the source from [GitHub](https://github.com/akashs278/my_workspace/releases/tag/V1.0.0)):
   ```bash
   git clone https://github.com/akashs278/my_workspace.git
   ```
2. Open `chrome://extensions` in your browser.
3. Enable **Developer mode** (toggle in the top-right corner).
4. Click **Load unpacked** and select the `my-workspace/` directory.
5. Open a new tab to launch **My WorkSpace**.

---

## Source Files

- [`my-workspace/manifest.json`](my-workspace/manifest.json) — Manifest V3 configuration and icon declarations
- [`my-workspace/newtab.html`](my-workspace/newtab.html) — New Tab markup and modal dialogs
- [`my-workspace/style.css`](my-workspace/style.css) — Light/Dark themes, responsive auto-sizing sections, and typography
- [`my-workspace/script.js`](my-workspace/script.js) — Search engine selector, drag-and-drop, shortcuts, storage, and backups

---

## Permissions

Declared in [`my-workspace/manifest.json`](my-workspace/manifest.json):

- `storage` — Saves your sections, shortcuts, Google Apps, theme, and selected search engine locally (`chrome.storage.local`).
- `bookmarks` — Allows reading browser bookmarks for bookmark views/syncing.
- `favicon` — Displays site favicons via Chrome's `/_favicon/` API.
- `chrome_url_overrides.newtab` — Replaces the default browser New Tab page with `newtab.html`.
