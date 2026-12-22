'use strict';
// Cache only the verified app shell. Private snapshots never enter Cache Storage.
const ROOT = new URL(self.registration.scope);
const FAMILY = 'lucent-shell:' + encodeURIComponent(ROOT.pathname) + ':';
const CACHE = FAMILY + '11ed1429973169c2-2';
const SHELL = {"./app.css?v=78f3803027f7fb64":"ePOAMCf3+2Qus45x79VxgSlgkS+3NwfGN33TVJn8KFw=","./app.js?v=11ed1429973169c2":"Ee0UKZcxacJurAnKT4O3uwClrQ1lbFUjY/Ae5q0cB7Q=","./icon.svg":"w4pT4SYtOJkWjHnrQTPLW8noT4SThg8BJnbkYj358KU=","./icons/apple-touch-icon.png":"eKqqKGoVF4eEiLOKKniPEzC10dWbLCckEe/3UBcTy3g=","./icons/icon-192.png":"O2Ya/q3DGAl8ugNHdDWutajmUVLeZy4hD7LToztWxpM=","./icons/icon-32.png":"GGQuqjQMqO3riv80yyAiX6Hb+mQCONJI3zr4Jd3KvGU=","./icons/icon-512.png":"Vw3ISv1Yp2Wjhs/yKvGF5iZJXPskpyUFxlSr3t8LCvQ=","./icons/maskable-512.png":"KIAMNWO6gqmoQRMZT3g5mlbsqv7iQp46z2jPqBRXfg4=","./index.html":"OdrlheMXG3sz2YAwwigsVE9e4pCbba1gdnGQoj3YwpI=","./manifest.webmanifest":"P7HHebDr8nXiTnURfGhWWJyQlHemqWeU9Ge+lnjtHZQ=","./sync/sync.css?v=1f1009c430ab9e86":"HxAJxDCrnoawhM0Kv79w9eTOv2BJE6jc3CQAgzRKkLM=","./sync/sync.js?v=f3cc5fbcb15f71f8":"88xfvLFfcfgFW1FeRluUQDJ0LkZQ7fdXRZNGL8IH2n0="};
const href = name => new URL(name, ROOT).href;
const urls = new Map(Object.entries(SHELL).map(([file, digest]) => [href(file), digest]));
const hrefPath = new URL('schedule.html',ROOT).pathname;
const INDEX = href('./index.html');
const b64 = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes)));

self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  // Verify every file before accepting an update (including mixed CDN rollouts).
  try {
    const assets = await Promise.all([...urls].map(async ([url, expected]) => {
      const request = new Request(url, {cache:'reload', credentials:'omit', redirect:'error'});
      const response = await fetch(request);
      if (!response.ok || response.type === 'opaque' || response.redirected) throw Error('Resource unavailable');
      const bytes = await response.clone().arrayBuffer();
      if (b64(await crypto.subtle.digest('SHA-256', bytes)) !== expected) throw Error('Release mismatch');
      return [request, response];
    }));
    await Promise.all(assets.map(([req, res]) => cache.put(req, res)));
    await self.skipWaiting();
  } catch (err) {
    await caches.delete(CACHE);
    throw err;
  }
})()));
// Existing documents keep their state until the next navigation.
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (key.startsWith(FAMILY) && key !== CACHE) await caches.delete(key);
  }
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  const r = event.request;
  if (r.method !== 'GET' || r.headers.has('Authorization') || r.headers.has('Range')) return;
  const u = new URL(r.url);
  if (u.origin !== ROOT.origin || !u.pathname.startsWith(ROOT.pathname)) return;
  const path = r.mode === 'navigate' && (u.pathname === ROOT.pathname || u.pathname === hrefPath || u.pathname === new URL(INDEX).pathname)
    ? INDEX : u.href;
  if (!urls.has(path)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return (await cache.match(path, {ignoreVary:true})) || fetch(r);
  })());
});
