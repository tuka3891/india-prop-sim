// sw.js (v6)
const CACHE_NAME = 'india-prop-sim-v29';
const STATIC_ASSETS = [
  './',
  './index.html',
  './portal.html',
  './login.html',
  './dashboard.html',
  './dashboard.css',
  './dashboard.js',
  './app-guard.js',
  './supabase-client.js',
  './terminal-sync.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

// १. नवीन Service Worker लगेच सक्रिय करा आणि ताज्या फाईल्स कॅश करा
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        STATIC_ASSETS.map((asset) =>
          cache.add(new Request(asset, { cache: 'reload' })).catch(() => {})
        )
      )
    )
  );
});

// २. जुन्या सर्व आवृत्त्यांचा (v1 ते v5) कॅश आपोआप डिलीट करा
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

// ३. APK फाईल आणि Supabase रिक्वेस्ट्सना कॅशमधून पूर्णपणे वगळा
self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);

  // APK डाउनलोड, Supabase API आणि POST/PUT/DELETE थेट ब्राउझरवरूनच जाऊ द्या
  if (
    req.method !== 'GET' ||
    url.pathname.toLowerCase().endsWith('.apk') ||
    url.hostname.includes('supabase.co') ||
    url.hostname.includes('supabase.in')
  ) {
    return;
  }

  // आपल्या साइटच्या पानांसाठी Network-First (ताजी फाईल आधी, ऑफलाइन असल्यासच कॅश)
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then((networkRes) => {
          if (networkRes && networkRes.ok) {
            const copy = networkRes.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return networkRes;
        })
        .catch(() => caches.match(req))
    );
  }
});