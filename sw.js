// ==========================================
// CA Study Tracker — Service Worker v2.0
// FIX: Proper offline caching + background sync
// ==========================================

const CACHE_NAME   = 'ca-study-v2.0';
const OFFLINE_URL  = './offline.html';

// All local assets that must work offline
const STATIC_ASSETS = [
  './',
  './index.html',
  './offline.html',
  './style.css',
  './app.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

// ---- INSTALL: pre-cache all static assets ----
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        // Cache local assets first (guaranteed to succeed)
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => {
        // Try to cache Google Fonts — silently fail if offline at install time
        return caches.open(CACHE_NAME).then(cache =>
          cache.add('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap')
            .catch(() => { /* Fonts are optional — app works without them */ })
        );
      })
      .then(() => self.skipWaiting()) // Activate immediately, don't wait for old SW to die
  );
});

// ---- ACTIVATE: delete old caches ----
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(k => k !== CACHE_NAME)
          .map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim()) // Take control of all open tabs immediately
  );
});

// ---- FETCH: smart caching strategies per resource type ----
self.addEventListener('fetch', event => {
  // Only handle GET requests
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // --- Strategy 1: Network-first for HTML navigation ---
  // If offline, serve the offline fallback page
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then(res => {
          // Fresh response from network — update the cache too
          const clone = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
          return res;
        })
        .catch(() =>
          // Offline: try cached version first, then offline.html
          caches.match(event.request)
            .then(cached => cached || caches.match(OFFLINE_URL))
        )
    );
    return;
  }

  // --- Strategy 2: Stale-while-revalidate for Google Fonts ---
  // Serve cached font immediately, update in background
  if (url.hostname.includes('fonts.googleapis.com') || url.hostname.includes('fonts.gstatic.com')) {
    event.respondWith(
      caches.open(CACHE_NAME).then(cache =>
        cache.match(event.request).then(cached => {
          const networkFetch = fetch(event.request).then(res => {
            cache.put(event.request, res.clone());
            return res;
          }).catch(() => cached); // If network fails, fall back to cached
          return cached || networkFetch;
        })
      )
    );
    return;
  }

  // --- Strategy 3: Cache-first for all other static assets (JS, CSS, images) ---
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      // Not in cache — fetch from network and cache it
      return fetch(event.request).then(res => {
        if (res && res.status === 200 && res.type !== 'opaque') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
        }
        return res;
      }).catch(() => {
        // For image failures return a transparent 1x1 PNG
        if (event.request.destination === 'image') {
          return new Response(
            '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"></svg>',
            { headers: { 'Content-Type': 'image/svg+xml' } }
          );
        }
      });
    })
  );
});

// ---- BACKGROUND SYNC: flush saved-offline logs when back online ----
self.addEventListener('sync', event => {
  if (event.tag === 'sync-logs') {
    event.waitUntil(syncOfflineLogs());
  }
});

async function syncOfflineLogs() {
  // Open the IndexedDB "offline-queue" store and process pending items
  // This is the pattern for when you add cloud sync later.
  // Currently it just notifies all clients that we're back online.
  const clients = await self.clients.matchAll({ type: 'window' });
  clients.forEach(client => {
    client.postMessage({ type: 'SYNC_COMPLETE', message: 'Back online! Data is up to date.' });
  });
}

// ---- PUSH NOTIFICATIONS (optional — fires if you add push later) ----
self.addEventListener('push', event => {
  const data = event.data ? event.data.json() : {};
  event.waitUntil(
    self.registration.showNotification(data.title || 'CA Study Tracker', {
      body: data.body || 'Time to study!',
      icon: './icons/icon-192.png',
      badge: './icons/icon-192.png',
      tag: 'ca-study-reminder',
      renotify: true,
    })
  );
});

// ---- NOTIFICATION CLICK: focus or open the app ----
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true })
      .then(clients => {
        // If app is already open, focus it
        const existing = clients.find(c => c.url.includes('index.html') || c.url.endsWith('/'));
        if (existing) return existing.focus();
        // Otherwise open a new window
        return self.clients.openWindow('./index.html');
      })
  );
});

// ---- MESSAGE HANDLER: receive commands from the main app ----
self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  if (event.data && event.data.type === 'CACHE_URLS') {
    // Allow the app to request additional URLs be cached at runtime
    caches.open(CACHE_NAME).then(cache =>
      cache.addAll(event.data.urls || [])
    );
  }
});
