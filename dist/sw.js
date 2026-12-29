// Service Worker 模板：build-content.mjs 会填入版本号与预缓存清单。
// 策略：静态重资源（字体/图标/第三方库）缓存优先；网页与脚本数据有网优先拉新、断网自动回退本地缓存。
const CACHE_NAME = 'final-review-uuqd2p';
const PRECACHE = [
 "./",
 "index.html",
 "manifest.webmanifest",
 "content/data.json",
 "styles/app.css",
 "src/components/pomodoro.js",
 "src/components/slide-drawer.js",
 "src/dates.js",
 "src/diet-data.js",
 "src/fsrs.js",
 "src/icons.js",
 "src/main.js",
 "src/quiz.js",
 "src/router.js",
 "src/store.js",
 "src/sync.js",
 "src/ui.js",
 "src/views/calendar.js",
 "src/views/cards.js",
 "src/views/cram.js",
 "src/views/diet.js",
 "src/views/fitness.js",
 "src/views/reader.js",
 "src/views/settings.js",
 "src/views/subjects.js",
 "src/views/today.js",
 "icons/apple-touch-icon.png",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/icon.svg",
 "content/docs/acc-checklist.html",
 "content/docs/acc-exercises.html",
 "content/docs/acc-formulas.html",
 "content/docs/acc-guide.html",
 "content/docs/acc-terms.html",
 "content/docs/bc-checklist.html",
 "content/docs/bc-focus.html",
 "content/docs/bc-templates.html",
 "content/docs/fin-checklist.html",
 "content/docs/fin-guide.html",
 "content/docs/law-checklist.html",
 "content/docs/law-guide.html",
 "content/docs/micro-formulas.html",
 "content/docs/micro-guide.html",
 "content/docs/micro-vocab.html",
 "content/docs/psy-checklist.html",
 "content/docs/psy-frameworks.html",
 "content/docs/psy-guide.html",
 "content/docs/psy-terms.html",
 "content/cram/acc.html",
 "content/cram/bc.html",
 "content/cram/fin.html",
 "content/cram/law.html",
 "content/cram/micro.html",
 "content/cram/psy.html",
 "content/slides/acc.json",
 "content/slides/bc.json",
 "content/slides/fin.json",
 "content/slides/law.json",
 "content/slides/psy.json",
 "vendor/ts-fsrs.umd.js",
 "vendor/katex/katex.min.css",
 "vendor/katex/fonts/KaTeX_AMS-Regular.woff2",
 "vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2",
 "vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2",
 "vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2",
 "vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2",
 "vendor/katex/fonts/KaTeX_Main-Bold.woff2",
 "vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2",
 "vendor/katex/fonts/KaTeX_Main-Italic.woff2",
 "vendor/katex/fonts/KaTeX_Main-Regular.woff2",
 "vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2",
 "vendor/katex/fonts/KaTeX_Math-Italic.woff2",
 "vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2",
 "vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2",
 "vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2",
 "vendor/katex/fonts/KaTeX_Script-Regular.woff2",
 "vendor/katex/fonts/KaTeX_Size1-Regular.woff2",
 "vendor/katex/fonts/KaTeX_Size2-Regular.woff2",
 "vendor/katex/fonts/KaTeX_Size3-Regular.woff2",
 "vendor/katex/fonts/KaTeX_Size4-Regular.woff2",
 "vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

function isStaticAsset(pathname) {
  return /\.(woff2?|ttf|png|svg|ico)$/i.test(pathname) || pathname.includes('/vendor/');
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (isStaticAsset(url.pathname)) {
    // 字体 / 图标 / vendor 库：缓存优先，极速加载
    event.respondWith(
      caches.match(req).then((hit) => {
        if (hit) return hit;
        return fetch(req).then((res) => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone));
          }
          return res;
        });
      })
    );
    return;
  }

  // HTML / JS / CSS / JSON：网络优先（有网立即可见最新版），断网或超时无缝回退离线缓存
  event.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        }
        return res;
      })
      .catch(() =>
        caches.match(req).then((hit) => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined))
      )
  );
});
