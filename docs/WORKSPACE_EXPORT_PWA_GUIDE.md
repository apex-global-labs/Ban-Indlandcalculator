# Workspace, Export and PWA Guide

Status: Shipped via merged PR #32 and deployed on GitHub Pages. Post-merge Core CI and the 32-route / 5-asset / 32-sitemap public smoke passed in run 47624183565. The usage and data-boundary notes below describe the released implementation; physical-device and feature-specific manual acceptance remains separately qualified.

## Local Workspace

1. Open the Bengali or English homepage.
2. Select **Enable local workspace**.
3. Calculate normally. While enabled, successful calculations are added to local History.
4. Enter a project name and choose **Save current calculation** to keep a reusable project.
5. Open a saved project to restore its calculator and input values. Use the Favorites control to pin frequently used projects.

### Storage and privacy boundaries

- Workspace is opt-in. No project/history record is written until the user enables it.
- Records are stored in IndexedDB in the current browser profile on the current device.
- There is no account, server upload, or cross-device synchronization.
- Clearing this site's browser data may erase the records.
- Delete saved projects individually or clear History from the Workspace controls.
- The service worker caches public HTML, styles, scripts, manifest and icon only. It does not cache calculator form inputs or Workspace records.

## Export and backup

- **CSV:** exports project/history rows. User-supplied text is escaped and formula-prefixed values are neutralized for spreadsheet safety.
- **JSON Backup:** downloads a versioned backup of projects, history and favorites.
- **Restore JSON:** reads only a user-selected backup file, validates its schema and size (maximum 5 MB), and imports records without overwriting existing entries.
- **Print / Save PDF:** opens the browser print dialog with a Workspace-focused print layout. Choose the browser's **Save as PDF** destination to create a PDF. This is a browser print workflow, not a direct PDF download API.

Keep a JSON backup before clearing browser data or moving to another device.

## Installable and offline web app

- The manifest and service-worker registration are linked from the public pages.
- The service worker precaches the homepage, public pages, calculator routes, styles, scripts, manifest and icon on first successful online installation.
- After that cache completes, the precached calculator routes can open offline. An uncached navigation falls back to the offline page.
- The service worker handles same-origin GET requests only. It does not cache POST requests, third-party font requests, calculator inputs or Workspace data.
- On supported Chromium browsers, an **Install app** button appears when the browser provides an install prompt. If no button appears, use the browser's own install menu.
- On iPhone/iPad Safari, use Share → Add to Home Screen where available; Safari does not expose the same `beforeinstallprompt` event.

## Known validation limits

- Browser automation covers IndexedDB save/restore, favorites, CSV/JSON export, print invocation, service-worker scope and offline navigation.
- Browser automation and touch emulation are not physical Android/iPhone, keyboard hardware, NVDA or VoiceOver evidence.
- PWA installation and offline behavior must be rechecked on the deployed HTTPS origin after merge. No production installability or offline PASS is claimed while PR #32 is Draft.
