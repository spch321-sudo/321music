/* 321音樂靈修 Service Worker —— 網路優先，離線可讀文章 */
var VER = '2026.1129.5-st1205-eco1230-up1230-hub1230-td1230-gp1230-tp1230-srch1231';
var V = 'mus321-' + VER;
var PFX = 'mus321-';
var SHELL = ['./', './index.html', './eco321.js', './app.js', './data-example.js', './data-standard.js', './data-spirit.js', './data-king.js', './data-glory.js', './data-system.js', './data-heal.js', './data-peace.js', './data-thanks.js', './data-praise.js', './data-shepherd.js', './data-sleep.js', './data-home.js', './data-child.js', './data-kingdom.js', './data-shine.js', './data-love.js', './data-faith.js', './data-hope.js', './en.js', './sc.js', './videos.js', './audio.js', './manifest.json', './cover.jpg', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(V).then(function (c) {
    return Promise.all(SHELL.map(function (u) { return fetch(new Request(u, { cache: 'reload' })).then(function (r) { if (r && r.ok) return c.put(u, r); })['catch'](function () { }); }));
  }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf(PFX) === 0 && k !== V; }).map(function (k) { return caches['delete'](k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request; if (r.method !== 'GET') return;
  var u = new URL(r.url); if (u.origin !== self.location.origin) return;
  if (/version\.json$/.test(u.pathname)) { e.respondWith(fetch(u.pathname + '?t=' + Date.now(), { cache: 'no-store' })['catch'](function () { return new Response('{}', { headers: { 'Content-Type': 'application/json' } }); })); return; }
  if (/\/audio\/[^/]+\.mp3$/.test(u.pathname)) return;
  var nav = r.mode === 'navigate';
  e.respondWith(fetch(r, { cache: 'no-cache' }).then(function (resp) {
    if (resp && resp.ok) { var cp = resp.clone(); caches.open(V).then(function (c) { c.put(nav ? './index.html' : r, cp); }); }
    return resp;
  })['catch'](function () {
    return caches.match(r, { ignoreSearch: true }).then(function (h) { return h || (nav ? caches.match('./index.html') : Response.error()); });
  }));
});
