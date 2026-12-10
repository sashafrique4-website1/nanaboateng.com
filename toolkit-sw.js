// Keeps the toolkit opening when the connection is weak.
var C='pwc-toolkit-v1';
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(['/toolkit','/toolkit-icon-192.png'])}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname!=='/toolkit')return;
  e.respondWith(fetch(e.request).then(function(r){var cp=r.clone();caches.open(C).then(function(c){c.put('/toolkit',cp)});return r}).catch(function(){return caches.match('/toolkit')}))});
