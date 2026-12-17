/* Chessdy: офлайн-режим. При изменении файлов увеличьте номер версии. */
const C='chessdy-v3';
const CORE=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
const CDN=['https://cdnjs.cloudflare.com/ajax/libs/chess.js/0.10.3/chess.min.js','https://cdnjs.cloudflare.com/ajax/libs/peerjs/1.5.4/peerjs.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all([
  ...CORE.map(u=>c.add(u).catch(()=>{})),
  ...CDN.map(u=>fetch(u,{mode:'no-cors'}).then(r=>c.put(u,r)).catch(()=>{}))])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.pathname.endsWith('.mp4'))return;
  const put=res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res};
  if(u.origin===location.origin){
    if(r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html')){
      e.respondWith(fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(put).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));return}
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>res.ok?put(res):res)));return}
  if(/cdnjs\.cloudflare\.com|jsdelivr\.net|gstatic\.com/.test(u.hostname)){
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(put)))}});
