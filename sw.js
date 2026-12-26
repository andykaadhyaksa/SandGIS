/* Sand GIS service worker — v6.2 (offline penuh: pustaka CDN ikut di-cache) */
const VERSION = 'sandgis-v6.8z102-20261226';
const LIB_CACHE = 'sandgis-lib-v1';            /* pustaka CDN: tetap disimpan antar-versi aplikasi */
const CORE = [
  './', './index.html', './manifest-v5.webmanifest',
  './icons/icon-v5-180.png', './icons/icon-v5-192.png', './icons/icon-v5-512.png',
  './icons/icon-v5-apple-180.png', './icons/icon-v5-maskable-192.png', './icons/icon-v5-maskable-512.png',
  './icons/favicon-v5-32.png', './icons/favicon-v5-48.png'
];
/* Pustaka yang dipakai index.html. Diunduh saat instalasi agar aplikasi langsung bisa dipakai offline. */
const LIBS = [
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js',
  'https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js',
  'https://cdn.jsdelivr.net/npm/shpjs@4/dist/shp.js',
  'https://cdn.jsdelivr.net/npm/dxf-parser@1.1.2/dist/dxf-parser.min.js',
  'https://cdn.jsdelivr.net/npm/geotiff@2.1.3/dist-browser/geotiff.js',
  'https://cdn.jsdelivr.net/npm/georaster@1.6.0/dist/georaster.browser.bundle.min.js',
  'https://cdn.jsdelivr.net/npm/georaster-layer-for-leaflet@3.10.0/dist/georaster-layer-for-leaflet.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
  'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js',
  'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
  'https://cdn.jsdelivr.net/npm/topojson-client@3',
  'https://cdn.jsdelivr.net/npm/xlsx-js-style/dist/xlsx.bundle.js',
  'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js',
  'https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/sql-wasm.js',
  'https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/sql-wasm.wasm',
  'https://cdn.jsdelivr.net/npm/proj4@2.11.0/dist/proj4.js',
  'https://cdnjs.cloudflare.com/ajax/libs/maplibre-gl/4.7.1/maplibre-gl.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/maplibre-gl/4.7.1/maplibre-gl.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'
];
const LIB_HOSTS = ['cdn.jsdelivr.net', 'cdnjs.cloudflare.com', 'unpkg.com'];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await Promise.all(CORE.map((u) => c.add(new Request(u, { cache: 'reload' })).catch(() => {})));
    /* Pustaka: unduhan gagal tidak membatalkan instalasi (dicoba lagi saat dipakai) */
    const lc = await caches.open(LIB_CACHE);
    await Promise.all(LIBS.map(async (u) => {
      try {
        if (await lc.match(u)) return;
        const res = await fetch(u, { mode: 'cors', credentials: 'omit' });
        if (res && (res.ok || res.type === 'opaque')) await lc.put(u, res);
      } catch (err) {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== LIB_CACHE && k !== 'sandgis-share').map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function putCache(name, req, res) {
  if (!res || !(res.ok || res.type === 'opaque')) return;
  const copy = res.clone();
  caches.open(name).then((c) => c.put(req, copy)).catch(() => {});
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  /* Terima file .sandgis yang dibagikan dari WhatsApp/Files (Web Share Target) */
  if (req.method === 'POST' && new URL(req.url).pathname.endsWith('/share-target')) {
    e.respondWith((async () => {
      try {
        const fd = await req.formData();
        const f = fd.get('file');
        if (f && f.text) {
          const txt = await f.text();
          const c = await caches.open('sandgis-share');
          await c.put('shared-file', new Response(txt, { headers: { 'Content-Type': 'text/plain' } }));
        }
      } catch (err) {}
      return Response.redirect('./?shared=1', 303);
    })());
    return;
  }
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  /* Pustaka CDN: cache dulu (alamat berversi), perbarui di belakang layar. Offline tetap jalan. */
  if (LIB_HOSTS.indexOf(url.hostname) !== -1) {
    e.respondWith(
      caches.open(LIB_CACHE).then((c) => c.match(req, { ignoreVary: true }).then((hit) => {
        const net = fetch(req).then((res) => { putCache(LIB_CACHE, req, res); return res; });
        if (hit && !(req.mode === 'cors' && hit.type === 'opaque')) { net.catch(() => {}); return hit; }
        return net;
      }))
    );
    return;
  }
  if (url.origin !== self.location.origin) return; /* tile peta & layanan lain: langsung ke jaringan */

  /* Halaman, manifest, dan sw: jaringan dulu supaya selalu versi terbaru; cache untuk offline */
  if (req.mode === 'navigate' || /\.webmanifest$/.test(url.pathname) || /\/sw\.js$/.test(url.pathname)) {
    e.respondWith(
      fetch(req).then((res) => { if (res && res.ok) putCache(VERSION, req, res); return res; })
        .catch(() => caches.match(req, { ignoreSearch: req.mode === 'navigate' })
          .then((r) => r || caches.match('./index.html')).then((r) => r || caches.match('./')))
    );
    return;
  }

  /* Ikon (nama berversi): cache dulu */
  if (url.pathname.indexOf('/icons/') !== -1) {
    e.respondWith(caches.match(req).then((r) => r || fetch(req).then((res) => { if (res && res.ok) putCache(VERSION, req, res); return res; })));
    return;
  }

  /* Lainnya (satu origin): tampilkan cache, perbarui di belakang layar */
  e.respondWith(
    caches.match(req).then((r) => {
      const net = fetch(req).then((res) => { if (res && res.ok) putCache(VERSION, req, res); return res; }).catch(() => r);
      return r || net;
    })
  );
});
