(() => {
  'use strict';

  const MY_UPLOADS_CATEGORY = 'My Uploads';
  const CATEGORIES = ['All', 'Nature', 'City', 'Animals', 'Technology', MY_UPLOADS_CATEGORY];

  const THEME_STORAGE_KEY = 'gallery-theme';
  const DB_NAME = 'gallery-db';
  const DB_VERSION = 1;
  const DB_STORE = 'uploads';

  const ALLOWED_MIME_TYPES = new Set([
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'image/avif',
  ]);
  const MAX_FILE_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB

  const FILTER_FADE_MS = 180;
  const MAX_STAGGER_DELAY_MS = 120;
  const HIGHLIGHT_DURATION_MS = 1800;
  const TOAST_DURATION_MS = 3000;
  const SWIPE_THRESHOLD_PX = 50;
  const BACK_TO_TOP_OFFSET_PX = 360;

  const BUILT_IN_IMAGES = [
    // Nature
    {
      id: 'builtin-1',
      src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=85',
      thumb: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=640&q=75',
      title: 'Alpine Lake at Sunset',
      category: 'Nature',
      isUpload: false,
    },
    {
      id: 'builtin-2',
      src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=85',
      thumb: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=640&q=75',
      title: 'Sunlit Forest Trail',
      category: 'Nature',
      isUpload: false,
    },
    {
      id: 'builtin-3',
      src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1600&q=85',
      thumb: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=640&q=75',
      title: 'Misty Mountain Ridge',
      category: 'Nature',
      isUpload: false,
    },
    {
      id: 'builtin-4',
      src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=85',
      thumb: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=640&q=75',
      title: 'Mountain Valley Overlook',
      category: 'Nature',
      isUpload: false,
    },

    // City
    {
      id: 'builtin-5',
      src: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1600&q=85',
      thumb: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=640&q=75',
      title: 'Downtown Riverfront Skyline',
      category: 'City',
      isUpload: false,
    },
    {
      id: 'builtin-6',
      src: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1600&q=85',
      thumb: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=640&q=75',
      title: 'Golden Hour Cityscape',
      category: 'City',
      isUpload: false,
    },
    {
      id: 'builtin-7',
      src: 'https://images.unsplash.com/photo-1519010470956-6d877008eaa4?auto=format&fit=crop&w=1600&q=85',
      thumb: 'https://images.unsplash.com/photo-1519010470956-6d877008eaa4?auto=format&fit=crop&w=640&q=75',
      title: 'Urban Night Lights',
      category: 'City',
      isUpload: false,
    },
    {
      id: 'builtin-8',
      src: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1600&q=85',
      thumb: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=640&q=75',
      title: 'Urban Avenue Perspective',
      category: 'City',
      isUpload: false,
    },

    // Animals
    {
      id: 'builtin-9',
      src: 'https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&w=1600&q=85',
      thumb: 'https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&w=640&q=75',
      title: 'Stag at the Forest Edge',
      category: 'Animals',
      isUpload: false,
    },
    {
      id: 'builtin-10',
      src: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=1600&q=85',
      thumb: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=640&q=75',
      title: 'Red Fox in the Snow',
      category: 'Animals',
      isUpload: false,
    },
    {
      id: 'builtin-11',
      src: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=1600&q=85',
      thumb: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=640&q=75',
      title: 'Lion in the Savanna',
      category: 'Animals',
      isUpload: false,
    },
    {
      id: 'builtin-12',
      src: 'https://images.unsplash.com/photo-1551085254-e96b210db58a?auto=format&fit=crop&w=1600&q=85',
      thumb: 'https://images.unsplash.com/photo-1551085254-e96b210db58a?auto=format&fit=crop&w=640&q=75',
      title: 'Birds on a Branch',
      category: 'Animals',
      isUpload: false,
    },

    // Technology
    {
      id: 'builtin-13',
      src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=85',
      thumb: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=640&q=75',
      title: 'Developer Laptop Workspace',
      category: 'Technology',
      isUpload: false,
    },
    {
      id: 'builtin-14',
      src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=85',
      thumb: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=640&q=75',
      title: 'Circuit Board Close-Up',
      category: 'Technology',
      isUpload: false,
    },
    {
      id: 'builtin-15',
      src: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&q=85',
      thumb: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=640&q=75',
      title: 'Digital Security Architecture',
      category: 'Technology',
      isUpload: false,
    },
    {
      id: 'builtin-16',
      src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=85',
      thumb: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=640&q=75',
      title: 'Collaborative Tech Studio',
      category: 'Technology',
      isUpload: false,
    },
  ];

  const state = {
    activeCategory: 'All',
    uploads: [], // Gallery item objects built from IndexedDB records (newest first).
    filteredImages: [],
    objectUrls: new Map(),
    newlyAddedIds: new Set(),
    preloadedUrls: new Set(),
    dbInstance: null,
    storageAvailable: true,
    isImporting: false,
    dragDepth: 0,
    lightboxOpen: false,
    currentIndex: 0,
    lastFocusedElement: null,
    filterTimerId: null,
    lightboxLoadToken: 0,
    touchStartX: 0,
    touchStartY: 0,
    touchTracking: false,
  };

  const elements = {
    addImagesBtn: document.getElementById('add-images-btn'),
    importFolderBtn: document.getElementById('import-folder-btn'),
    fileInput: document.getElementById('file-input'),
    themeToggle: document.getElementById('theme-toggle'),
    themeToggleLabel: document.querySelector('.theme-toggle-label'),
    filterBar: document.getElementById('filter-bar'),
    clearUploadsWrap: document.getElementById('clear-uploads-wrap'),
    clearUploadsBtn: document.getElementById('clear-uploads-btn'),
    clearUploadsConfirm: document.getElementById('clear-uploads-confirm'),
    clearUploadsText: document.getElementById('clear-uploads-text'),
    clearCancelBtn: document.getElementById('clear-cancel-btn'),
    clearConfirmBtn: document.getElementById('clear-confirm-btn'),
    resultsCount: document.getElementById('results-count'),
    importProgress: document.getElementById('import-progress'),
    importProgressText: document.getElementById('import-progress-text'),
    galleryGrid: document.getElementById('gallery-grid'),
    backToTop: document.getElementById('back-to-top'),
    dropOverlay: document.getElementById('drop-overlay'),
    toastContainer: document.getElementById('toast-container'),
    lightbox: document.getElementById('lightbox'),
    lightboxStage: document.getElementById('lightbox-stage'),
    lightboxImageWrap: document.getElementById('lightbox-image-wrap'),
    lightboxImage: document.getElementById('lightbox-image'),
    lightboxFallback: document.getElementById('lightbox-fallback'),
    lightboxTitle: document.getElementById('lightbox-title'),
    lightboxCategory: document.getElementById('lightbox-category'),
    lightboxCounter: document.getElementById('lightbox-counter'),
    lightboxDelete: document.getElementById('lightbox-delete'),
    lightboxDeleteConfirm: document.getElementById('lightbox-delete-confirm'),
    lightboxDeleteCancel: document.getElementById('lightbox-delete-cancel'),
    lightboxDeleteConfirmBtn: document.getElementById('lightbox-delete-confirm-btn'),
    lightboxDownload: document.getElementById('lightbox-download'),
    lightboxClose: document.getElementById('lightbox-close'),
    lightboxPrev: document.getElementById('lightbox-prev'),
    lightboxNext: document.getElementById('lightbox-next'),
    lightboxThumbnails: document.getElementById('lightbox-thumbnails'),
  };

  /* ---------- Utilities ---------- */

  function createSvgIcon(paths, size = 16) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    paths.forEach(([tag, attrs]) => {
      const node = document.createElementNS(svgNS, tag);
      Object.entries(attrs).forEach(([key, value]) => {
        node.setAttribute(key, String(value));
      });
      svg.appendChild(node);
    });

    return svg;
  }

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function generateUploadId() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      return window.crypto.randomUUID();
    }
    return `upload-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }

  function stripExtension(filename) {
    if (!filename) return 'Untitled image';
    const lastDot = filename.lastIndexOf('.');
    return lastDot > 0 ? filename.slice(0, lastDot) : filename;
  }

  function getExtensionFromMime(mimeType) {
    const map = {
      'image/jpeg': 'jpg',
      'image/png': 'png',
      'image/webp': 'webp',
      'image/gif': 'gif',
      'image/avif': 'avif',
    };
    return map[mimeType] || 'png';
  }

  function slugifyFilename(title, extension) {
    const base = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    return `${base || 'image'}.${extension}`;
  }

  function nextFrame() {
    return new Promise((resolve) => window.requestAnimationFrame(resolve));
  }

  /* ---------- Toasts & Progress ---------- */

  function showToast(message, type = 'info') {
    if (!elements.toastContainer || !message) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    const dot = document.createElement('span');
    dot.className = 'toast-dot';
    dot.setAttribute('aria-hidden', 'true');

    const text = document.createElement('span');
    text.textContent = message;

    toast.append(dot, text);
    elements.toastContainer.appendChild(toast);

    window.requestAnimationFrame(() => {
      toast.classList.add('is-visible');
    });

    window.setTimeout(() => {
      toast.classList.remove('is-visible');
      if (prefersReducedMotion()) {
        toast.remove();
        return;
      }
      toast.addEventListener('transitionend', () => toast.remove(), { once: true });
      window.setTimeout(() => {
        if (toast.isConnected) toast.remove();
      }, 400);
    }, TOAST_DURATION_MS);
  }

  function setImportProgress(visible, text = '') {
    if (!elements.importProgress) return;
    elements.importProgress.hidden = !visible;
    if (visible && elements.importProgressText) {
      elements.importProgressText.textContent = text;
    }
  }

  /* ---------- IndexedDB Storage Helpers ---------- */

  function openDatabase() {
    if (state.dbInstance) {
      return Promise.resolve(state.dbInstance);
    }

    if (!('indexedDB' in window)) {
      return Promise.reject(new Error('IndexedDB unavailable'));
    }

    return new Promise((resolve, reject) => {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains(DB_STORE)) {
          db.createObjectStore(DB_STORE, { keyPath: 'id' });
        }
      };

      request.onsuccess = (event) => {
        state.dbInstance = event.target.result;
        resolve(state.dbInstance);
      };

      request.onerror = () => {
        reject(request.error || new Error('Failed to open database'));
      };

      request.onblocked = () => {
        reject(new Error('Database open blocked'));
      };
    });
  }

  async function dbGetAllUploads() {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, 'readonly');
      const store = tx.objectStore(DB_STORE);
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async function dbPutUpload(record) {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, 'readwrite');
      const store = tx.objectStore(DB_STORE);
      const req = store.put(record);
      req.onsuccess = () => resolve(record);
      req.onerror = () => reject(req.error);
      tx.onabort = () => reject(tx.error || req.error || new Error('Write aborted'));
    });
  }

  async function dbDeleteUpload(id) {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, 'readwrite');
      const store = tx.objectStore(DB_STORE);
      const req = store.delete(id);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  async function dbClearUploads() {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, 'readwrite');
      const store = tx.objectStore(DB_STORE);
      const req = store.clear();
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  function registerObjectUrl(id, blob) {
    const existing = state.objectUrls.get(id);
    if (existing) {
      URL.revokeObjectURL(existing);
    }
    const url = URL.createObjectURL(blob);
    state.objectUrls.set(id, url);
    return url;
  }

  function revokeObjectUrl(id) {
    const url = state.objectUrls.get(id);
    if (url) {
      URL.revokeObjectURL(url);
      state.objectUrls.delete(id);
    }
  }

  function revokeAllObjectUrls() {
    state.objectUrls.forEach((url) => URL.revokeObjectURL(url));
    state.objectUrls.clear();
  }

  function recordToGalleryItem(record) {
    const objectUrl = registerObjectUrl(record.id, record.blob);
    return {
      id: record.id,
      name: record.name,
      type: record.type,
      size: record.size,
      lastModified: record.lastModified || 0,
      addedAt: record.addedAt,
      category: MY_UPLOADS_CATEGORY,
      title: stripExtension(record.name),
      src: objectUrl,
      thumb: objectUrl,
      blob: record.blob,
      isUpload: true,
    };
  }

  async function loadSavedUploads() {
    try {
      const records = await dbGetAllUploads();
      records.sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
      state.uploads = records.map(recordToGalleryItem);
      state.storageAvailable = true;
    } catch (err) {
      state.storageAvailable = false;
      showToast('Local storage is unavailable in this browser mode.', 'warning');
    }
  }

  /* ---------- Validation & File Processing ---------- */

  function getFileSignature(name, size, lastModified) {
    return `${name}::${size}::${lastModified || 0}`;
  }

  function validateFile(file) {
    if (!file || !ALLOWED_MIME_TYPES.has(file.type)) {
      return { ok: false, reason: 'unsupported' };
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      return { ok: false, reason: 'too-large' };
    }
    if (file.size === 0) {
      return { ok: false, reason: 'unsupported' };
    }
    return { ok: true };
  }

  function makeClipboardFilename(file) {
    const ext = getExtensionFromMime(file.type);
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const datePart = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    const timePart = `${pad(now.getHours())}-${pad(now.getMinutes())}-${pad(now.getSeconds())}`;
    return `Screenshot ${datePart} ${timePart}.${ext}`;
  }

  function isQuotaError(error) {
    return Boolean(
      error &&
        (error.name === 'QuotaExceededError' ||
          error.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
          error.code === 22 ||
          error.code === 1014)
    );
  }

  function buildImportSummaryToast(stats) {
    const parts = [];
    if (stats.added > 0) {
      parts.push(`${stats.added} ${stats.added === 1 ? 'image' : 'images'} added`);
    }
    if (stats.duplicates > 0) {
      parts.push(
        `Skipped ${stats.duplicates} ${stats.duplicates === 1 ? 'duplicate' : 'duplicates'}`
      );
    }
    if (stats.unsupported > 0) {
      parts.push(
        stats.unsupported === 1
          ? 'Unsupported file skipped'
          : `${stats.unsupported} unsupported files skipped`
      );
    }
    if (stats.tooLarge > 0) {
      parts.push(
        stats.tooLarge === 1
          ? '1 file over 15 MB skipped'
          : `${stats.tooLarge} files over 15 MB skipped`
      );
    }
    if (stats.quotaHit) {
      parts.push('Storage quota reached');
    } else if (stats.errors > 0) {
      parts.push(`${stats.errors} failed to save`);
    }

    if (parts.length === 0) return;

    const tone = stats.quotaHit || stats.errors > 0
      ? 'error'
      : stats.added > 0
        ? 'success'
        : 'warning';
    showToast(parts.join(' · '), tone);
  }

  async function importFiles(rawFiles, options = {}) {
    const files = Array.from(rawFiles || []);
    if (files.length === 0) return;

    if (state.isImporting) {
      showToast('Please wait for the current import to finish.', 'info');
      return;
    }

    if (!state.storageAvailable) {
      showToast('Cannot save images: IndexedDB is unavailable in this browser.', 'error');
      return;
    }

    state.isImporting = true;
    const isClipboard = Boolean(options.fromClipboard);

    const existingSignatures = new Set(
      state.uploads.map((item) => getFileSignature(item.name, item.size, item.lastModified))
    );

    const stats = {
      added: 0,
      duplicates: 0,
      unsupported: 0,
      tooLarge: 0,
      errors: 0,
      quotaHit: false,
    };
    const newlyAddedItems = [];

    try {
      for (let i = 0; i < files.length; i += 1) {
        const file = files[i];
        if (files.length > 1) {
          setImportProgress(true, `Adding ${i + 1} of ${files.length}...`);
          await nextFrame();
        }

        const validation = validateFile(file);
        if (!validation.ok) {
          if (validation.reason === 'too-large') {
            stats.tooLarge += 1;
          } else {
            stats.unsupported += 1;
          }
          continue;
        }

        const useClipboardName = isClipboard && (!file.name || file.name === 'image.png');
        const resolvedName = useClipboardName ? makeClipboardFilename(file) : file.name;
        const lastModified = file.lastModified || 0;
        const signature = getFileSignature(resolvedName, file.size, lastModified);

        if (existingSignatures.has(signature)) {
          stats.duplicates += 1;
          continue;
        }

        const record = {
          id: generateUploadId(),
          name: resolvedName,
          type: file.type,
          size: file.size,
          lastModified,
          addedAt: Date.now() + i, // Preserve relative order when adding multiple files at once.
          category: MY_UPLOADS_CATEGORY,
          blob: new Blob([file], { type: file.type }),
        };

        try {
          await dbPutUpload(record);
          existingSignatures.add(signature);
          const galleryItem = recordToGalleryItem(record);
          newlyAddedItems.push(galleryItem);
          state.newlyAddedIds.add(galleryItem.id);
          stats.added += 1;
        } catch (err) {
          if (isQuotaError(err)) {
            stats.quotaHit = true;
            break;
          }
          stats.errors += 1;
        }
      }
    } finally {
      state.isImporting = false;
      setImportProgress(false);
    }

    if (newlyAddedItems.length > 0) {
      const openItemId =
        state.lightboxOpen && state.filteredImages[state.currentIndex]
          ? state.filteredImages[state.currentIndex].id
          : null;

      newlyAddedItems.reverse();
      state.uploads = [...newlyAddedItems, ...state.uploads];

      // Switch to My Uploads if user is currently on a built-in category filter.
      if (state.activeCategory !== 'All' && state.activeCategory !== MY_UPLOADS_CATEGORY) {
        state.activeCategory = MY_UPLOADS_CATEGORY;
      }

      refreshGalleryState();

      if (openItemId) {
        const syncedIndex = state.filteredImages.findIndex((item) => item.id === openItemId);
        if (syncedIndex !== -1) {
          state.currentIndex = syncedIndex;
          elements.lightboxCounter.textContent = `${state.currentIndex + 1} / ${state.filteredImages.length}`;
          renderLightboxThumbnails();
          updateActiveThumbnail();
        }
      }

      // Clear newly-added highlight after brief visual feedback.
      const addedIds = newlyAddedItems.map((item) => item.id);
      window.setTimeout(() => {
        addedIds.forEach((id) => state.newlyAddedIds.delete(id));
        addedIds.forEach((id) => {
          const card = elements.galleryGrid.querySelector(`[data-id="${CSS.escape(id)}"]`);
          if (card) card.classList.remove('is-newly-added');
        });
      }, HIGHLIGHT_DURATION_MS);
    }

    buildImportSummaryToast(stats);
  }

  async function removeUpload(id) {
    try {
      await dbDeleteUpload(id);
    } catch (err) {
      showToast('Could not delete image from local storage.', 'error');
      return false;
    }

    revokeObjectUrl(id);
    state.uploads = state.uploads.filter((item) => item.id !== id);
    state.newlyAddedIds.delete(id);
    refreshGalleryState();
    showToast('Image deleted', 'info');
    return true;
  }

  async function removeAllUploads() {
    if (state.uploads.length === 0) return;

    try {
      await dbClearUploads();
    } catch (err) {
      showToast('Could not clear uploads from local storage.', 'error');
      return;
    }

    const removedCount = state.uploads.length;
    revokeAllObjectUrls();
    state.uploads = [];
    state.newlyAddedIds.clear();
    hideClearUploadsConfirm();
    refreshGalleryState();
    showToast(
      removedCount === 1 ? '1 upload cleared' : `${removedCount} uploads cleared`,
      'info'
    );
  }

  /* ---------- Theme ---------- */

  function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark'
      ? 'dark'
      : 'light';
  }

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }

    if (elements.themeToggle) {
      elements.themeToggle.setAttribute('aria-pressed', String(isDark));
      elements.themeToggle.setAttribute(
        'aria-label',
        isDark ? 'Switch to light theme' : 'Switch to dark theme'
      );
    }

    if (elements.themeToggleLabel) {
      elements.themeToggleLabel.textContent = isDark ? 'Light mode' : 'Dark mode';
    }

    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch (e) {
      // Ignore storage access errors.
    }
  }

  function initTheme() {
    applyTheme(getCurrentTheme());
    if (elements.themeToggle) {
      elements.themeToggle.addEventListener('click', () => {
        applyTheme(getCurrentTheme() === 'dark' ? 'light' : 'dark');
      });
    }
  }

  /* ---------- Filtering & State Sync ---------- */

  function getAllImages() {
    return [...state.uploads, ...BUILT_IN_IMAGES];
  }

  function getFilteredImages(category) {
    if (category === 'All') {
      return getAllImages();
    }
    if (category === MY_UPLOADS_CATEGORY) {
      return state.uploads.slice();
    }
    return BUILT_IN_IMAGES.filter((item) => item.category === category);
  }

  function renderFilterBar() {
    const fragment = document.createDocumentFragment();

    CATEGORIES.forEach((category) => {
      const count = getFilteredImages(category).length;
      const isActive = category === state.activeCategory;

      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'filter-btn';
      button.dataset.category = category;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));

      const label = document.createElement('span');
      label.textContent = category;

      const badge = document.createElement('span');
      badge.className = 'filter-count';
      badge.textContent = String(count);

      button.append(label, badge);
      fragment.appendChild(button);
    });

    elements.filterBar.innerHTML = '';
    elements.filterBar.appendChild(fragment);
    updateClearUploadsVisibility();
  }

  function updateClearUploadsVisibility() {
    const show =
      state.activeCategory === MY_UPLOADS_CATEGORY && state.uploads.length > 0;
    elements.clearUploadsWrap.hidden = !show;
    if (show && elements.clearUploadsText) {
      elements.clearUploadsText.textContent = `Delete all ${state.uploads.length}?`;
    }
    if (!show) {
      hideClearUploadsConfirm();
    }
  }

  function showClearUploadsConfirm() {
    elements.clearUploadsBtn.hidden = true;
    elements.clearUploadsConfirm.hidden = false;
    elements.clearCancelBtn.focus();
  }

  function hideClearUploadsConfirm() {
    elements.clearUploadsConfirm.hidden = true;
    elements.clearUploadsBtn.hidden = false;
  }

  function refreshGalleryState() {
    state.filteredImages = getFilteredImages(state.activeCategory);
    renderFilterBar();
    renderGallery(state.filteredImages);
  }

  function setCategoryFilter(category) {
    if (!CATEGORIES.includes(category) || category === state.activeCategory) {
      return;
    }

    state.activeCategory = category;
    state.filteredImages = getFilteredImages(category);
    renderFilterBar();

    if (state.filterTimerId !== null) {
      window.clearTimeout(state.filterTimerId);
      state.filterTimerId = null;
    }

    elements.galleryGrid.classList.add('is-filtering');

    state.filterTimerId = window.setTimeout(() => {
      renderGallery(state.filteredImages);
      state.filterTimerId = null;
      void elements.galleryGrid.offsetWidth;
      elements.galleryGrid.classList.remove('is-filtering');
    }, FILTER_FADE_MS);
  }

  /* ---------- Gallery Rendering ---------- */

  function closeAllCardConfirms() {
    const openConfirms = elements.galleryGrid.querySelectorAll('.card-confirm:not([hidden])');
    openConfirms.forEach((confirmEl) => {
      confirmEl.hidden = true;
    });
  }

  function createGalleryCard(item, index) {
    const card = document.createElement('article');
    card.className = 'gallery-card';
    card.dataset.id = item.id;
    card.dataset.index = String(index);

    if (state.newlyAddedIds.has(item.id)) {
      card.classList.add('is-newly-added');
    }

    const delay = Math.min(index * 16, MAX_STAGGER_DELAY_MS);
    card.style.setProperty('--stagger-delay', `${delay}ms`);

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'card-trigger';
    trigger.dataset.index = String(index);
    trigger.setAttribute('aria-label', `View ${item.title} (${item.category})`);

    const media = document.createElement('div');
    media.className = 'card-media is-loading';

    const img = document.createElement('img');
    img.className = 'card-image';
    img.alt = `${item.title} — ${item.category} photography`;
    img.loading = 'lazy';
    img.decoding = 'async';

    const fallback = document.createElement('div');
    fallback.className = 'card-fallback';
    fallback.hidden = true;
    const fallbackIcon = createSvgIcon(
      [
        ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2, ry: 2, 'stroke-width': 1.5 }],
        ['circle', { cx: 8.5, cy: 8.5, r: 1.5, 'stroke-width': 1.5 }],
        ['polyline', { points: '21 15 16 10 5 21', 'stroke-width': 1.5 }],
      ],
      28
    );
    const fallbackText = document.createElement('span');
    fallbackText.textContent = 'Image unavailable';
    fallback.append(fallbackIcon, fallbackText);

    img.addEventListener('load', () => {
      media.classList.remove('is-loading', 'is-error');
      media.classList.add('is-loaded');
      fallback.hidden = true;
    });

    img.addEventListener('error', () => {
      media.classList.remove('is-loading', 'is-loaded');
      media.classList.add('is-error');
      fallback.hidden = false;
    });

    img.src = item.thumb;

    if (img.complete && img.naturalWidth > 0) {
      media.classList.remove('is-loading');
      media.classList.add('is-loaded');
    }

    const overlay = document.createElement('div');
    overlay.className = 'card-overlay';

    const title = document.createElement('span');
    title.className = 'card-title';
    title.textContent = item.title;

    const category = document.createElement('span');
    category.className = 'card-category';
    category.textContent = item.category;

    overlay.append(title, category);
    media.append(img, fallback);
    trigger.append(media, overlay);
    card.appendChild(trigger);

    if (item.isUpload) {
      const badge = document.createElement('span');
      badge.className = 'card-badge';
      badge.textContent = 'Uploaded';
      card.appendChild(badge);
    }

    const topActions = document.createElement('div');
    topActions.className = 'card-top-actions';

    const expandBadge = document.createElement('span');
    expandBadge.className = 'card-icon-btn card-expand';
    expandBadge.setAttribute('aria-hidden', 'true');
    expandBadge.appendChild(
      createSvgIcon(
        [
          ['polyline', { points: '15 3 21 3 21 9' }],
          ['polyline', { points: '9 21 3 21 3 15' }],
          ['line', { x1: 21, y1: 3, x2: 14, y2: 10 }],
          ['line', { x1: 3, y1: 21, x2: 10, y2: 14 }],
        ],
        14
      )
    );
    topActions.appendChild(expandBadge);

    if (item.isUpload) {
      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'card-icon-btn card-delete-btn';
      deleteBtn.dataset.deleteId = item.id;
      deleteBtn.setAttribute('aria-label', `Delete ${item.title}`);
      deleteBtn.title = 'Delete';
      deleteBtn.appendChild(
        createSvgIcon(
          [
            ['polyline', { points: '3 6 5 6 21 6' }],
            ['path', { d: 'M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6' }],
            ['path', { d: 'M10 11v6' }],
            ['path', { d: 'M14 11v6' }],
          ],
          14
        )
      );
      topActions.appendChild(deleteBtn);

      const confirmOverlay = document.createElement('div');
      confirmOverlay.className = 'card-confirm';
      confirmOverlay.hidden = true;

      const confirmText = document.createElement('p');
      confirmText.textContent = 'Delete this image?';

      const confirmActions = document.createElement('div');
      confirmActions.className = 'card-confirm-actions';

      const cancelBtn = document.createElement('button');
      cancelBtn.type = 'button';
      cancelBtn.className = 'btn-xs btn-xs-lightbox';
      cancelBtn.dataset.confirmCancel = 'true';
      cancelBtn.textContent = 'Cancel';

      const confirmBtn = document.createElement('button');
      confirmBtn.type = 'button';
      confirmBtn.className = 'btn-xs btn-xs-danger';
      confirmBtn.dataset.confirmDeleteId = item.id;
      confirmBtn.textContent = 'Delete';

      confirmActions.append(cancelBtn, confirmBtn);
      confirmOverlay.append(confirmText, confirmActions);
      card.appendChild(confirmOverlay);
    }

    card.appendChild(topActions);
    return card;
  }

  function renderEmptyState() {
    const empty = document.createElement('div');
    empty.className = 'empty-state';

    if (state.activeCategory === MY_UPLOADS_CATEGORY) {
      const icon = createSvgIcon(
        [
          ['path', { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'stroke-width': 1.5 }],
          ['polyline', { points: '17 8 12 3 7 8', 'stroke-width': 1.5 }],
          ['line', { x1: 12, y1: 3, x2: 12, y2: 15, 'stroke-width': 1.5 }],
        ],
        36
      );
      const message = document.createElement('p');
      message.textContent =
        'No images yet. Paste (Ctrl+V), drag and drop, or use Add images.';

      const uploadBtn = document.createElement('button');
      uploadBtn.type = 'button';
      uploadBtn.className = 'btn btn-primary';
      uploadBtn.textContent = 'Add images';
      uploadBtn.addEventListener('click', () => elements.fileInput.click());

      empty.append(icon, message, uploadBtn);
      return empty;
    }

    const message = document.createElement('p');
    message.textContent = `No images found in "${state.activeCategory}".`;

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'btn btn-primary';
    resetBtn.textContent = 'Show all images';
    resetBtn.addEventListener('click', () => setCategoryFilter('All'));

    empty.append(message, resetBtn);
    return empty;
  }

  function updateResultsCount(count) {
    const label = count === 1 ? 'image' : 'images';
    elements.resultsCount.textContent = `Showing ${count} ${label}`;
  }

  function renderGallery(items) {
    elements.galleryGrid.innerHTML = '';
    updateResultsCount(items.length);

    if (items.length === 0) {
      elements.galleryGrid.appendChild(renderEmptyState());
      return;
    }

    const fragment = document.createDocumentFragment();
    items.forEach((item, index) => {
      fragment.appendChild(createGalleryCard(item, index));
    });
    elements.galleryGrid.appendChild(fragment);
  }

  /* ---------- Lightbox ---------- */

  function getLightboxFocusableElements() {
    return Array.from(
      elements.lightbox.querySelectorAll('button:not([disabled]):not([hidden])')
    ).filter((el) => el.offsetParent !== null);
  }

  function hideLightboxDeleteConfirm() {
    elements.lightboxDeleteConfirm.hidden = true;
    const current = state.filteredImages[state.currentIndex];
    elements.lightboxDelete.hidden = !(current && current.isUpload);
  }

  function showLightboxDeleteConfirm() {
    elements.lightboxDelete.hidden = true;
    elements.lightboxDeleteConfirm.hidden = false;
    elements.lightboxDeleteCancel.focus();
  }

  function preloadImage(url) {
    if (!url || url.startsWith('blob:') || state.preloadedUrls.has(url)) return;
    state.preloadedUrls.add(url);
    const img = new Image();
    img.src = url;
  }

  function preloadAdjacentImages() {
    const total = state.filteredImages.length;
    if (total <= 1) return;
    const prevIndex = (state.currentIndex - 1 + total) % total;
    const nextIndex = (state.currentIndex + 1) % total;
    preloadImage(state.filteredImages[prevIndex].src);
    preloadImage(state.filteredImages[nextIndex].src);
  }

  function renderLightboxThumbnails() {
    const items = state.filteredImages;
    elements.lightboxThumbnails.innerHTML = '';

    if (items.length <= 1) {
      elements.lightboxThumbnails.hidden = true;
      return;
    }

    elements.lightboxThumbnails.hidden = false;
    const fragment = document.createDocumentFragment();

    items.forEach((item, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lightbox-thumb';
      btn.dataset.index = String(index);
      btn.setAttribute('aria-label', `Go to ${item.title}`);

      const img = document.createElement('img');
      img.src = item.thumb;
      img.alt = '';
      img.loading = 'lazy';

      btn.appendChild(img);
      fragment.appendChild(btn);
    });

    elements.lightboxThumbnails.appendChild(fragment);
  }

  function updateActiveThumbnail() {
    const buttons = elements.lightboxThumbnails.querySelectorAll('.lightbox-thumb');
    buttons.forEach((btn) => {
      const isActive = Number(btn.dataset.index) === state.currentIndex;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-current', isActive ? 'true' : 'false');
      if (isActive && typeof btn.scrollIntoView === 'function') {
        btn.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'nearest',
          inline: 'center',
        });
      }
    });
  }

  function updateLightboxContent() {
    const total = state.filteredImages.length;
    if (total === 0) {
      closeLightbox();
      return;
    }

    const item = state.filteredImages[state.currentIndex];
    const token = ++state.lightboxLoadToken;

    elements.lightboxTitle.textContent = item.title;
    elements.lightboxCategory.textContent = item.category;
    elements.lightboxCounter.textContent = `${state.currentIndex + 1} / ${total}`;

    hideLightboxDeleteConfirm();

    const hasMultiple = total > 1;
    elements.lightboxPrev.hidden = !hasMultiple;
    elements.lightboxNext.hidden = !hasMultiple;

    updateActiveThumbnail();

    elements.lightboxImageWrap.classList.remove('is-loaded', 'is-error');
    elements.lightboxImageWrap.classList.add('is-loading');
    elements.lightboxFallback.hidden = true;

    const loader = new Image();
    loader.onload = () => {
      if (token !== state.lightboxLoadToken) return;
      if (!item.isUpload) {
        state.preloadedUrls.add(item.src);
      }
      elements.lightboxImage.src = item.src;
      elements.lightboxImage.alt = `${item.title} — ${item.category} photography`;
      elements.lightboxImageWrap.classList.remove('is-loading', 'is-error');
      elements.lightboxImageWrap.classList.add('is-loaded');
      preloadAdjacentImages();
    };
    loader.onerror = () => {
      if (token !== state.lightboxLoadToken) return;
      elements.lightboxImage.removeAttribute('src');
      elements.lightboxImage.alt = `${item.title} — image unavailable`;
      elements.lightboxImageWrap.classList.remove('is-loading', 'is-loaded');
      elements.lightboxImageWrap.classList.add('is-error');
      elements.lightboxFallback.hidden = false;
      preloadAdjacentImages();
    };
    loader.src = item.src;
  }

  function openLightbox(index, triggerEl) {
    if (state.filteredImages.length === 0) return;

    const safeIndex = Math.max(0, Math.min(index, state.filteredImages.length - 1));
    state.currentIndex = safeIndex;
    state.lastFocusedElement = triggerEl || document.activeElement;
    state.lightboxOpen = true;

    elements.lightbox.hidden = false;
    document.body.classList.add('lightbox-open');
    renderLightboxThumbnails();
    updateLightboxContent();

    window.requestAnimationFrame(() => {
      elements.lightbox.classList.add('is-open');
      elements.lightboxClose.focus();
    });
  }

  function closeLightbox() {
    if (!state.lightboxOpen) return;

    state.lightboxOpen = false;
    state.lightboxLoadToken += 1;
    hideLightboxDeleteConfirm();
    elements.lightbox.classList.remove('is-open');
    elements.lightbox.hidden = true;
    document.body.classList.remove('lightbox-open');

    if (
      state.lastFocusedElement &&
      typeof state.lastFocusedElement.focus === 'function' &&
      state.lastFocusedElement.isConnected
    ) {
      state.lastFocusedElement.focus();
    }
    state.lastFocusedElement = null;
  }

  function goToSlide(index) {
    const total = state.filteredImages.length;
    if (total === 0) return;
    const nextIndex = ((index % total) + total) % total;
    if (nextIndex === state.currentIndex) return;
    state.currentIndex = nextIndex;
    updateLightboxContent();
  }

  function navigateLightbox(delta) {
    if (state.filteredImages.length <= 1) return;
    goToSlide(state.currentIndex + delta);
  }

  function triggerBlobDownload(blob, filename) {
    const tempUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = tempUrl;
    link.download = filename;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(tempUrl), 1000);
  }

  async function downloadCurrentImage() {
    const item = state.filteredImages[state.currentIndex];
    if (!item) return;

    if (item.isUpload && item.blob) {
      triggerBlobDownload(item.blob, item.name || slugifyFilename(item.title, 'png'));
      showToast('Download started', 'success');
      return;
    }

    try {
      const response = await fetch(item.src, { mode: 'cors' });
      if (!response.ok) throw new Error('Download failed');
      const blob = await response.blob();
      const ext = getExtensionFromMime(blob.type);
      triggerBlobDownload(blob, slugifyFilename(item.title, ext));
      showToast('Download started', 'success');
    } catch (err) {
      window.open(item.src, '_blank', 'noopener,noreferrer');
      showToast('Opened image in a new tab', 'info');
    }
  }

  async function deleteCurrentLightboxImage() {
    const item = state.filteredImages[state.currentIndex];
    if (!item || !item.isUpload) return;

    const deleted = await removeUpload(item.id);
    if (!deleted) return;

    if (state.filteredImages.length === 0) {
      closeLightbox();
      return;
    }

    state.currentIndex = Math.min(state.currentIndex, state.filteredImages.length - 1);
    renderLightboxThumbnails();
    updateLightboxContent();
  }

  function handleFocusTrap(event) {
    if (event.key !== 'Tab') return;

    const focusable = getLightboxFocusableElements();
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function handleKeydown(event) {
    if (state.lightboxOpen) {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (!elements.lightboxDeleteConfirm.hidden) {
          hideLightboxDeleteConfirm();
          elements.lightboxDelete.focus();
          return;
        }
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        navigateLightbox(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        navigateLightbox(1);
      } else if (event.key === 'Tab') {
        handleFocusTrap(event);
      }
      return;
    }

    if (event.key === 'Escape') {
      closeAllCardConfirms();
      if (!elements.clearUploadsConfirm.hidden) {
        hideClearUploadsConfirm();
      }
    }
  }

  function handleTouchStart(event) {
    if (!state.lightboxOpen || event.touches.length !== 1) return;
    state.touchStartX = event.touches[0].clientX;
    state.touchStartY = event.touches[0].clientY;
    state.touchTracking = true;
  }

  function handleTouchEnd(event) {
    if (!state.lightboxOpen || !state.touchTracking) return;
    state.touchTracking = false;

    const touch = event.changedTouches[0];
    if (!touch) return;

    const deltaX = touch.clientX - state.touchStartX;
    const deltaY = touch.clientY - state.touchStartY;

    if (Math.abs(deltaX) < SWIPE_THRESHOLD_PX || Math.abs(deltaX) < Math.abs(deltaY)) {
      return;
    }

    navigateLightbox(deltaX < 0 ? 1 : -1);
  }

  /* ---------- Upload Input Methods ---------- */

  function isTypingInEditableElement(target) {
    if (!target) return false;
    const tag = target.tagName;
    return (
      tag === 'INPUT' ||
      tag === 'TEXTAREA' ||
      tag === 'SELECT' ||
      Boolean(target.isContentEditable)
    );
  }

  function handlePaste(event) {
    if (isTypingInEditableElement(event.target)) return;

    const items = event.clipboardData && event.clipboardData.items;
    if (!items) return;

    const imageFiles = [];
    for (let i = 0; i < items.length; i += 1) {
      const item = items[i];
      if (item.kind === 'file' && item.type.startsWith('image/')) {
        const file = item.getAsFile();
        if (file) imageFiles.push(file);
      }
    }

    if (imageFiles.length === 0) return;

    event.preventDefault();
    importFiles(imageFiles, { fromClipboard: true });
  }

  function hasFileTransfer(event) {
    const types = event.dataTransfer && event.dataTransfer.types;
    return Boolean(types && Array.from(types).includes('Files'));
  }

  function hideDropOverlay() {
    state.dragDepth = 0;
    elements.dropOverlay.hidden = true;
  }

  function initDragAndDrop() {
    window.addEventListener('dragenter', (event) => {
      if (!hasFileTransfer(event)) return;
      event.preventDefault();
      state.dragDepth += 1;
      elements.dropOverlay.hidden = false;
    });

    window.addEventListener('dragover', (event) => {
      if (!hasFileTransfer(event)) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = 'copy';
    });

    window.addEventListener('dragleave', (event) => {
      if (!hasFileTransfer(event)) return;
      event.preventDefault();
      state.dragDepth = Math.max(0, state.dragDepth - 1);
      if (state.dragDepth === 0) {
        elements.dropOverlay.hidden = true;
      }
    });

    window.addEventListener('drop', (event) => {
      if (!hasFileTransfer(event)) return;
      event.preventDefault();
      hideDropOverlay();
      const files = event.dataTransfer && event.dataTransfer.files;
      if (files && files.length > 0) {
        importFiles(files);
      }
    });

    window.addEventListener('blur', hideDropOverlay);
    window.addEventListener('dragend', hideDropOverlay);
  }

  async function handleFolderImport() {
    if (typeof window.showDirectoryPicker !== 'function') return;

    try {
      const dirHandle = await window.showDirectoryPicker({ mode: 'read' });
      const files = [];

      for await (const entry of dirHandle.values()) {
        if (entry.kind !== 'file') continue;
        try {
          const file = await entry.getFile();
          files.push(file);
        } catch (err) {
          // Skip unreadable files inside the folder.
        }
      }

      if (files.length === 0) {
        showToast('No files found in the selected folder.', 'info');
        return;
      }

      await importFiles(files);
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      showToast('Could not read the selected folder.', 'error');
    }
  }

  function initUploadControls() {
    if (typeof window.showDirectoryPicker === 'function') {
      elements.importFolderBtn.hidden = false;
      elements.importFolderBtn.addEventListener('click', handleFolderImport);
    }

    elements.addImagesBtn.addEventListener('click', () => {
      elements.fileInput.click();
    });

    elements.fileInput.addEventListener('change', (event) => {
      const files = event.target.files;
      if (files && files.length > 0) {
        importFiles(files);
      }
      // Reset input so choosing the same file again triggers validation/duplicate check.
      event.target.value = '';
    });

    document.addEventListener('paste', handlePaste);
    initDragAndDrop();
  }

  /* ---------- Back to Top ---------- */

  function updateBackToTopVisibility() {
    if (!elements.backToTop) return;
    const shouldShow = window.scrollY > BACK_TO_TOP_OFFSET_PX;
    if (shouldShow) {
      elements.backToTop.hidden = false;
      window.requestAnimationFrame(() => {
        elements.backToTop.classList.add('is-visible');
      });
    } else {
      elements.backToTop.classList.remove('is-visible');
      if (prefersReducedMotion()) {
        elements.backToTop.hidden = true;
      }
    }
  }

  function initBackToTop() {
    if (!elements.backToTop) return;

    elements.backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
    });

    elements.backToTop.addEventListener('transitionend', (event) => {
      if (
        event.propertyName === 'opacity' &&
        !elements.backToTop.classList.contains('is-visible')
      ) {
        elements.backToTop.hidden = true;
      }
    });

    window.addEventListener('scroll', updateBackToTopVisibility, { passive: true });
    updateBackToTopVisibility();
  }

  /* ---------- Event Wiring ---------- */

  function bindEvents() {
    elements.filterBar.addEventListener('click', (event) => {
      const btn = event.target.closest('.filter-btn');
      if (!btn || !btn.dataset.category) return;
      setCategoryFilter(btn.dataset.category);
    });

    elements.clearUploadsBtn.addEventListener('click', showClearUploadsConfirm);
    elements.clearCancelBtn.addEventListener('click', () => {
      hideClearUploadsConfirm();
      elements.clearUploadsBtn.focus();
    });
    elements.clearConfirmBtn.addEventListener('click', removeAllUploads);

    elements.galleryGrid.addEventListener('click', (event) => {
      const deleteBtn = event.target.closest('[data-delete-id]');
      if (deleteBtn) {
        closeAllCardConfirms();
        const card = deleteBtn.closest('.gallery-card');
        const confirmEl = card && card.querySelector('.card-confirm');
        if (confirmEl) {
          confirmEl.hidden = false;
          const cancel = confirmEl.querySelector('[data-confirm-cancel]');
          if (cancel) cancel.focus();
        }
        return;
      }

      const cancelBtn = event.target.closest('[data-confirm-cancel]');
      if (cancelBtn) {
        const confirmEl = cancelBtn.closest('.card-confirm');
        const card = cancelBtn.closest('.gallery-card');
        if (confirmEl) confirmEl.hidden = true;
        const deleteTrigger = card && card.querySelector('[data-delete-id]');
        if (deleteTrigger) deleteTrigger.focus();
        return;
      }

      const confirmDeleteBtn = event.target.closest('[data-confirm-delete-id]');
      if (confirmDeleteBtn) {
        const id = confirmDeleteBtn.dataset.confirmDeleteId;
        if (id) removeUpload(id);
        return;
      }

      const trigger = event.target.closest('.card-trigger');
      if (!trigger) return;
      const index = Number(trigger.dataset.index);
      if (Number.isNaN(index)) return;
      openLightbox(index, trigger);
    });

    elements.lightbox.addEventListener('click', (event) => {
      if (event.target.dataset.lightboxClose === 'true') {
        closeLightbox();
      }
    });

    elements.lightboxThumbnails.addEventListener('click', (event) => {
      const thumb = event.target.closest('.lightbox-thumb');
      if (!thumb) return;
      const index = Number(thumb.dataset.index);
      if (Number.isNaN(index)) return;
      goToSlide(index);
    });

    elements.lightboxDelete.addEventListener('click', showLightboxDeleteConfirm);
    elements.lightboxDeleteCancel.addEventListener('click', () => {
      hideLightboxDeleteConfirm();
      elements.lightboxDelete.focus();
    });
    elements.lightboxDeleteConfirmBtn.addEventListener('click', deleteCurrentLightboxImage);
    elements.lightboxDownload.addEventListener('click', downloadCurrentImage);

    elements.lightboxClose.addEventListener('click', closeLightbox);
    elements.lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
    elements.lightboxNext.addEventListener('click', () => navigateLightbox(1));

    elements.lightboxStage.addEventListener('touchstart', handleTouchStart, {
      passive: true,
    });
    elements.lightboxStage.addEventListener('touchend', handleTouchEnd, {
      passive: true,
    });

    document.addEventListener('keydown', handleKeydown);
    window.addEventListener('beforeunload', revokeAllObjectUrls);
  }

  async function init() {
    initTheme();
    initUploadControls();
    initBackToTop();
    bindEvents();
    await loadSavedUploads();
    refreshGalleryState();
  }

  init();
})();
