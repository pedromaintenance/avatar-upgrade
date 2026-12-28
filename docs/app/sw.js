'use strict';
const VERSION='avatar-upgrade-portal-v2';
const STATIC=['./','./index.html','./style.css','./app.js','./manifest.webmanifest','./icon-e2.svg','./icon-e2-192.png','./icon-e2-512.png','./icon-e2-maskable-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(VERSION).then(cache=>cache.addAll(STATIC)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('avatar-upgrade-portal-')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url),scope=new URL(self.registration.scope);
 if(event.request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 // Do not cache configuration, Apps Script, Google login, or any records.
 if(url.pathname===new URL('./config.json',scope).pathname)return;
 const allowed=STATIC.some(p=>new URL(p,scope).pathname===url.pathname);
 if(!allowed)return;
 event.respondWith(fetch(event.request).catch(()=>caches.match(event.request,{ignoreSearch:true}).then(r=>r||Response.error())));
});
