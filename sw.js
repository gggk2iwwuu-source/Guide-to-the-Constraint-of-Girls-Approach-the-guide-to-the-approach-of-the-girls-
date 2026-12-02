// Service Worker — سجل القيود (تحديث الإصدار يمسح النسخ القديمة)
const VER = 'sijil-girls-v1';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(VER)
      .then(c => Promise.allSettled(CORE.map(u => c.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== VER).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === location.origin;
  const fonts = /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)
    || (url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/'))
    || (url.hostname === 'cdnjs.cloudflare.com' && url.pathname.includes('/xlsx/'));
  if (!sameOrigin && !fonts) return; // بقية الطلبات (Firestore وغيره) تمرّ مباشرة

  // الصفحة: الشبكة أولاً (لتصل التحديثات) ثم النسخة المحفوظة عند انقطاع الإنترنت
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(r => {
          if (r && r.ok) { const cp = r.clone(); caches.open(VER).then(c => c.put('index.html', cp)); }
          return r;
        })
        .catch(() => caches.match('index.html').then(r => r || caches.match('./')))
    );
    return;
  }

  // بقية الملفات والخطوط: من الذاكرة فوراً مع تحديثها في الخلفية
  e.respondWith(
    caches.match(req).then(cached => {
      const net = fetch(req)
        .then(r => {
          if (r && (r.ok || r.type === 'opaque')) { const cp = r.clone(); caches.open(VER).then(c => c.put(req, cp)); }
          return r;
        })
        .catch(() => cached);
      return cached || net;
    })
  );
});
