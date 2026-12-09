/* ==========================================================================
   CS 102 - MUST IT - presence beacon
   --------------------------------------------------------------------------
   One small file, no library. It writes:
     - one row in site_visitors per device (id kept in localStorage), with the
       last time that device was seen and whether it runs as an installed app,
       refreshed every 30 seconds while the tab is visible;
     - one row in site_pageviews per page opened, used for the daily bars.
   Anonymous visitors can only insert and update. Reading the numbers needs the
   logged-in admin session, so this file can never read them back.
   ========================================================================== */
(function () {
    'use strict';

    var STORE_KEY = 'cs102_visitor_id';
    var env = window.__ENV__ || {};
    var base = env.SUPABASE_URL;
    var key = env.SUPABASE_ANON_KEY;
    if (!base || !key) return;

    var standalone = Boolean(
        (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
        window.navigator.standalone === true
    );

    function visitorId() {
        try {
            var id = localStorage.getItem(STORE_KEY);
            if (!id) {
                id = (window.crypto && window.crypto.randomUUID)
                    ? window.crypto.randomUUID()
                    : 'v-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
                localStorage.setItem(STORE_KEY, id);
            }
            return id;
        } catch (e) {
            return null; /* private mode with storage blocked: stay silent */
        }
    }

    var id = visitorId();
    if (!id) return;

    var headers = {
        apikey: key,
        Authorization: 'Bearer ' + key,
        'Content-Type': 'application/json'
    };

    function send(path, body, prefer) {
        var options = { method: 'POST', headers: headers, body: JSON.stringify(body), keepalive: true };
        if (prefer) {
            options.headers = {
                apikey: key,
                Authorization: 'Bearer ' + key,
                'Content-Type': 'application/json',
                Prefer: prefer
            };
        }
        return fetch(base + '/rest/v1/' + path, options).catch(function () {
            /* offline, blocked, or the SQL has not been run yet: never break the page */
        });
    }

    function heartbeat() {
        send(
            'site_visitors?on_conflict=visitor_id',
            { visitor_id: id, last_seen: new Date().toISOString(), standalone: standalone },
            'resolution=merge-duplicates,return=minimal'
        );
    }

    function pageView() {
        send(
            'site_pageviews',
            { visitor_id: id, path: location.pathname.slice(0, 120), standalone: standalone },
            'return=minimal'
        );
    }

    function start() {
        heartbeat();
        pageView();
        setInterval(function () {
            if (document.visibilityState === 'visible') heartbeat();
        }, 30000);
        document.addEventListener('visibilitychange', function () {
            if (document.visibilityState === 'visible') heartbeat();
        });
    }

    if (document.readyState === 'complete') {
        setTimeout(start, 800);
    } else {
        window.addEventListener('load', function () { setTimeout(start, 800); });
    }
})();
