/* ==========================================================================
   CS 102 - MUST IT - service worker
   --------------------------------------------------------------------------
   Caching strategy:
     - HTML pages          -> network first: a fresh page whenever there is a
                              connection, and the cached copy (offline.html if there
                              is nothing cached) when the network is unavailable
     - quiz data (*.js)    -> network first, cache fallback (a quiz is never stale)
     - static files        -> cache first (style.css, script.js, images, fonts)
     - saved lecture files -> cache first from "cs102-lecture-files", which is
                              never deleted, so offline lectures survive deploys
     - Supabase / iframes  -> straight to the network, never cached

   IMPORTANT: bump CACHE_VERSION on every deploy. The old caches are deleted
   in activate(), so a new version is picked up on the next visit.
   ========================================================================== */

const CACHE_VERSION = 'cs102-pwa-v12';
const STATIC_CACHE = CACHE_VERSION + '-static';
const PAGE_CACHE = CACHE_VERSION + '-pages';

const PRECACHE_STATIC = [
    './style.css',
    './script.js',
    './images.png',
    './icon-192.png',
    './final/hub.css',
    './final/camp.svg',
    './final/questions.js',
    './final/hub.js',
    './final/CS102_Handbook.pdf',
    './final/CS102_Mock_Exams.pdf',
    './final/CS102_Practice_Bank.pdf',
    './supabase-config.js',
    './analytics.js',
    './gpa-calc.js',
    './gpa-widget.js',
    './quiz5-questions.js',
    './quiz6-questions.js',
    './quiz7-questions.js',
    './quiz8-questions.js',
    './quiz9-questions.js'
];

const PRECACHE_PAGES = [
    './',
    './index.html',
    './final.html',
    './quizzes.html',
    './lectures.html',
    './basics.html',
    './announcements.html',
    './compiler.html',
    './offline.html'
];

const QUIZ_DATA = /quiz\d-questions\.js$/;

/* Lecture files the app copied for offline reading. The cache name is fixed on
   purpose: activate() never deletes it, so the copies survive every deploy. */
const OFFLINE_CACHE = 'cs102-lecture-files';
const OFFLINE_FILE = /\.(pdf|pptx|ppt|docx|doc|xlsx|xls|zip)$/i;

/* Fill a fresh cache straight from the network. cache.add() goes through the
   browser's own HTTP cache, which can still hold yesterday's copy of a file and
   would then survive every later deploy. */
async function precache(cache, url) {
    for (let attempt = 0; attempt < 2; attempt++) {
        try {
            const response = await fetch(new Request(url, { cache: 'reload' }));
            if (response.ok) await cache.put(url, response);
            return;
        } catch (e) { /* Retry a dropped connection once, then use runtime caching. */ }
    }
}

// Leave room for the page itself on slower connections, especially during PDF downloads.
async function precacheGroup(cache, urls) {
    for (let i = 0; i < urls.length; i += 3) {
        await Promise.all(urls.slice(i, i + 3).map(url => precache(cache, url)));
    }
}

self.addEventListener('install', event => {
    event.waitUntil((async () => {
        const staticCache = await caches.open(STATIC_CACHE);
        await precacheGroup(staticCache, PRECACHE_STATIC);
        const pageCache = await caches.open(PAGE_CACHE);
        await precacheGroup(pageCache, PRECACHE_PAGES);
        await self.skipWaiting();
    })());
});

self.addEventListener('activate', event => {
    event.waitUntil((async () => {
        const keys = await caches.keys();
        await Promise.all(
            keys.filter(key => key.startsWith('cs102-pwa-') && key !== STATIC_CACHE && key !== PAGE_CACHE)
                .map(key => caches.delete(key))
        );
        await self.clients.claim();
    })());
});

async function networkFirst(request, cacheName) {
    const cache = await caches.open(cacheName);
    try {
        const response = await fetch(request);
        if (response && (response.ok || response.type === 'opaque')) {
            cache.put(request, response.clone()).catch(() => null);
        }
        return response;
    } catch (error) {
        const cached = await cache.match(request, { ignoreSearch: true });
        if (cached) return cached;
        throw error;
    }
}

async function networkFirstPage(request) {
    const cache = await caches.open(PAGE_CACHE);
    try {
        const response = await fetch(request);
        if (response && response.ok) {
            cache.put(request, response.clone()).catch(() => null);
        }
        return response;
    } catch (error) {
        // No network: serve the last copy we saved, so quizzes keep working offline.
        const cached = await cache.match(request, { ignoreSearch: true });
        if (cached) return cached;

        const offline = await cache.match('./offline.html');
        if (offline) return offline;
        return new Response(
            '<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8">' +
            '<title>غير متصل</title><body style="background:#070a13;color:#f8fafc;font-family:sans-serif;padding:40px;text-align:center">' +
            '<h1>مفيش اتصال بالإنترنت</h1><p>افتح صفحة الكويزات من التطبيق وهي شغالة أوفلاين.</p></body></html>',
            { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
        );
    }
}

/* Saved lecture files: answer from the offline cache first, network second. */
async function offlineFileFirst(request) {
    const cache = await caches.open(OFFLINE_CACHE);
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    return fetch(request);
}

async function cacheFirst(request, cacheName) {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    const response = await fetch(request);
    if (response && (response.ok || response.type === 'opaque')) {
        cache.put(request, response.clone()).catch(() => null);
    }
    return response;
}

self.addEventListener('fetch', event => {
    const request = event.request;
    if (request.method !== 'GET') return;

    const url = new URL(request.url);

    // Keep all three PDFs with this edition of the question bank.
    if (url.origin === location.origin && /\/final\/CS102_(Practice_Bank|Mock_Exams|Handbook)\.pdf$/.test(url.pathname)) {
        event.respondWith(cacheFirst(request, STATIC_CACHE));
        return;
    }

    // Lecture files saved for offline reading come first, whatever their host.
    if (OFFLINE_FILE.test(url.pathname)) {
        event.respondWith(offlineFileFirst(request));
        return;
    }

    // Quiz data: always try the network first so students never get an old quiz.
    if (url.origin === location.origin && QUIZ_DATA.test(url.pathname)) {
        event.respondWith(networkFirst(request, STATIC_CACHE));
        return;
    }

    // Pages: always try the network first, so a new deploy shows up on the next
    // visit instead of the copy a returning visitor still has cached.
    if (request.mode === 'navigate' || (url.origin === location.origin && /\.html?$/.test(url.pathname))) {
        event.respondWith(networkFirstPage(request));
        return;
    }

    // Our own static files: cache first.
    if (url.origin === location.origin) {
        event.respondWith(cacheFirst(request, STATIC_CACHE));
        return;
    }

    // Font Awesome and Google Fonts: cache first so the site still looks right offline.
    if (request.destination === 'style' || request.destination === 'font') {
        event.respondWith(cacheFirst(request, STATIC_CACHE));
        return;
    }

    // Everything else (Supabase, the onecompiler iframe, analytics) goes to the network.
});
