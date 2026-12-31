// sw.js
const CACHE_NAME = 'india-prop-sim-v3';
const STATIC_ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './login.html',
  './dashboard.html',
  './dashboard.css',
  './dashboard.js',
  './app-guard.js',
  './supabase-client.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);

  // 1. Supabase API आणि सर्व POST/PUT/DELETE रिक्वेस्ट्स नेहमी थेट नेटवर्कवरून (कधीही कॅश नको)
  if (
    req.method !== 'GET' ||
    url.hostname.includes('supabase.co') ||
    url.hostname.includes('supabase.in')
  ) {
    event.respondWith(fetch(req));
    return;
  }

  // 2. आपल्या साइटच्या फाईल्ससाठी Network-First (इंटरनेट असेल तर नवीन कोड, नसल्यास कॅश)
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(req)
        .then((networkRes) => {
          const copy = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          return networkRes;
        })
        .catch(() => caches.match(req))
    );
  }
});