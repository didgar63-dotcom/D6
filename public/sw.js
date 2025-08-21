// Simple cache-first service worker for luxury build
const CACHE = 'didgar-lux-cache-v1';
const OFFLINE_URL = '/';

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll([OFFLINE_URL]);
  })());
  self.skipWaiting();
});

self.addEventListener('activate', event => { event.waitUntil(self.clients.claim()); });

self.addEventListener('fetch', event => {
  const { request } = event;
  if(request.method !== 'GET') return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(request);
    if(cached) return cached;
    try{
      const resp = await fetch(request);
      if(resp && resp.status === 200){ cache.put(request, resp.clone()); }
      return resp;
    }catch(err){
      return cache.match(OFFLINE_URL);
    }
  })());
});
