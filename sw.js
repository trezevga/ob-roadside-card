
self.addEventListener('install', event => {
  event.waitUntil(caches.open('ob-v1').then(cache => cache.addAll([
    './','./index.html','./styles.css','./manifest.webmanifest',
    './contact.vcf','./assets/icon-192.png','./assets/icon-512.png','./assets/logo.png'
  ]).catch(()=>{})));
});
self.addEventListener('fetch', event => {
  event.respondWith(caches.match(event.request).then(res => res || fetch(event.request)));
});
