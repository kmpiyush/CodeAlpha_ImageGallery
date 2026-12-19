# Image Gallery

- **Live Demo:** https://kmpiyush.github.io/CodeAlpha_ImageGallery/
- **Repository:** https://github.com/kmpiyush/CodeAlpha_ImageGallery

A clean, responsive photography gallery built with plain HTML, CSS, and vanilla JavaScript. No frameworks, libraries, or build steps are required.

## Description

This web app showcases 16 curated photographs across four categories (`Nature`, `City`, `Animals`, and `Technology`) alongside a **My Uploads** feature that lets you save your own screenshots and images directly in the browser. It combines a minimal, distraction-free layout with smooth category filtering, an accessible full-screen lightbox viewer, skeleton shimmer loading states, graceful error fallbacks, and persistent light/dark themes.

## Features

- **Clean Single-Column Header & Favicon**:
  - Minimal single-column header with the gallery title, muted subtitle, and action buttons (`Add images`, `Import from folder` when supported, `Dark mode` toggle).
  - Custom blue picture-frame favicon bundle in `assets/favicon/` (`favicon.svg`, `favicon-32x32.png`, `favicon-16x16.png`, `apple-touch-icon.png`, and multi-size `favicon.ico`).
- **My Uploads (Local Browser Storage)** — Save personal images and screenshots alongside the built-in gallery, displayed newest first in both **All** and **My Uploads**, with a subtle `"Uploaded"` badge and filenames used as titles.
  - **Add images button**: Multi-file picker accepting `image/*`.
  - **Drag and drop**: Drop image files anywhere on the page via a full-screen drop overlay.
  - **Clipboard paste (`Ctrl+V` / `Cmd+V`)**: Paste screenshots directly (such as `Win+Shift+S` or Print Screen captures) when not typing in an input field.
  - **Import from folder** *(Chrome/Edge)*: Uses the File System Access API (`showDirectoryPicker`) to import new images from a selected folder (e.g., `Screenshots` or `Downloads`). Automatically hidden in browsers that do not support the API.
  - **Validation & Deduplication**: Accepts `JPEG`, `PNG`, `WebP`, `GIF`, and `AVIF` up to `15 MB` each; skips unsupported, oversized, and duplicate files (`name + size + lastModified`).
  - **Delete & Clear All**: Trash button on each uploaded card (always visible on touch devices), delete button inside the lightbox for uploaded items, and a **Clear all uploads** button in the **My Uploads** view—all using custom inline confirmations (no `window.confirm`).
- **Privacy Note**: All uploaded images are stored **locally in your browser only** as `Blob` records inside IndexedDB (`gallery-db` / `uploads`). Images are never uploaded to any server, and clearing browser site data removes them. (`localStorage` is used only for the light/dark theme preference.)
- **Sticky Translucent Filter Bar**:
  - Stays pinned while scrolling with a subtle frosted background and thin bottom border.
  - 40px pill buttons with live counts per category (`All`, `Nature`, `City`, `Animals`, `Technology`, `My Uploads`), active `#2563eb` state, smooth 200ms transitions, and `Showing N images`.
- **Responsive Gallery Grid**:
  - 1 column on mobile, 2 on tablet, 3 on desktop, and 4 on wide desktop screens.
  - Consistent 4:3 aspect ratio (`object-fit: cover`), 24px spacing, 12px border radius, soft hover shadows, `scale(1.04)` zoom, bottom gradient overlay, expand icon, staggered fade-in (`<= 300ms` total), and skeleton shimmer loading states.
- **Accessible Lightbox Viewer**:
  - Dark translucent backdrop (`rgba(0, 0, 0, 0.9)`) with fade and scale-in animation.
  - Top-left counter pill, circular Prev/Next/Close/Download buttons, Delete button for uploaded images, centered title and category below the image, and a bottom thumbnail strip on tablet/desktop.
  - Downloads uploaded images directly from their stored `Blob`; remote images are fetched and downloaded as blobs, falling back to opening in a new tab if blocked by CORS.
  - Preloads adjacent remote images for instant navigation.
  - Supports `ArrowLeft`, `ArrowRight`, `Escape`, backdrop click, touch swipe, body scroll lock, focus trapping, focus restoration, and full ARIA attributes.
- **Feedback, Dark Mode & Accessibility**:
  - Auto-dismissing bottom-center toast notifications (`aria-live="polite"`), batch import progress indicator, and brief highlight on newly added images.
  - Refined dark theme (`#0f172a` background, `#1e293b` cards, `#334155` borders, `#e2e8f0` text) persisted in `localStorage`.
  - Floating **Back to top** button, `focus-visible` outlines, and full `prefers-reduced-motion` support.

## How to Run

1. Open the `CodeAlpha_ImageGallery` folder.
2. Double-click `index.html` to open it directly in any modern browser.
   - Alternatively, serve it locally with a static server (such as VS Code Live Server).

*Note: An internet connection is required to load the Unsplash images and the optional Inter font. Your uploaded images work offline once saved in IndexedDB. On some browsers, the File System Access API (`Import from folder`) requires `localhost` or HTTPS.*

## Tech Used

- **HTML5** — Semantic markup and ARIA accessibility attributes
- **CSS3** — CSS Grid, custom properties, 8px spacing scale, sticky backdrop blur, shimmer keyframes, and responsive breakpoints
- **Vanilla JavaScript (ES6+)** — Promise-wrapped IndexedDB helpers, File System Access API, Clipboard & Drag-and-Drop APIs, object URL lifecycle management, modular DOM rendering, lightbox controls, and toast notifications
- **Unsplash** — Built-in high-resolution photography
