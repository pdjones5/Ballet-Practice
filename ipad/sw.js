/*
  Service worker: makes the iPad app work with no internet (same approach as the soccer app).

  How it works: on install it downloads every file in ASSETS into a cache, the tracker included
  (vendor/mediapipe, about 17 MB), so one open with Wi-Fi is enough. After that, every request is answered
  from the cache first, and only goes to the network if the file isn't cached.

  IMPORTANT: when you change any file the iPad page uses and deploy, bump VERSION below,
  and APP_VERSION in index.html to match (it's shown at the bottom of the page).
  The browser only notices an update when this file's bytes change.
  The new version is picked up the next time the app is opened (sometimes the time after).

  The tracker (about 17 MB) is kept in its own cache named after TRACKER below, so an app update downloads
  only the small app files (a few hundred KB), not the tracker again. Change TRACKER only when vendor/mediapipe
  itself changes.

  Only the app's own files pass through here. His videos never do.
*/
const VERSION = 'ipad-19';
const CACHE = 'ballet-' + VERSION;
const TRACKER = 'ballet-tracker-mediapipe-0.10.35-lite';

const ASSETS = [
  './',
  'index.html',
  'analysis.js',
  'tests.js',
  'manifest.webmanifest',
  'icon-180.png', 'icon-192.png', 'icon-512.png',
  '../tv/content/skills.js',
  '../tv/js/library.js',
  '../tv/js/figure.js'
];
const TRACKER_FILES = [
  '../vendor/mediapipe/vision_bundle.mjs',
  '../vendor/mediapipe/vision_wasm_internal.js',
  '../vendor/mediapipe/vision_wasm_internal.wasm',
  '../vendor/mediapipe/pose_landmarker_lite.task'
];

// Always download fresh copies when saving a new version (not ones the browser kept for a few minutes).
function freshRequests(urls) {
  return urls.map((url) => new Request(url, { cache: 'reload' }));
}

// The tracker is only downloaded if this exact tracker isn't saved already.
function saveTracker() {
  return caches.open(TRACKER).then((cache) => Promise.all(TRACKER_FILES.map((url) =>
    cache.match(url).then((have) => have || cache.add(new Request(url, { cache: 'reload' })))
  )));
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(freshRequests(ASSETS)))
      .then(saveTracker)
      .then(() => self.skipWaiting())
  );
});

// Delete caches from older versions.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(
        names.filter((n) => n.startsWith('ballet-') && n !== CACHE && n !== TRACKER).map((n) => caches.delete(n))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      // Not saved yet: get it from the internet, and save a copy for next time.
      return fetch(req).then((res) => {
        if (res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => {
        if (req.mode === 'navigate') return caches.match('./');
        return Response.error();
      });
    })
  );
});
