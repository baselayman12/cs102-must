/* ==========================================================================
   CS 102 - MUST IT - presence beacon
   --------------------------------------------------------------------------
   One small file, no library. It writes:
     - one row in site_visitors per device (id kept in localStorage), with the
       last time that device was seen and whether it runs as an installed app,
       refreshed every 30 seconds while the tab is visible;
     - one row in site_pageviews per page opened, used for the daily bars.
   Anonymous visitors can only write. Reading the numbers needs the logged-in
   admin session, so this file can never read them back.

   The heartbeat goes through touch_visitor(), a small database function that
   runs with the database owner's rights, because an anonymous visitor is not
   allowed to read the visitors table and an "insert or update" would need to
   read the row it is replacing. If that function has not been created yet, the
   beacon falls back to a plain insert, which still registers new devices.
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

    var HEADERS = {
        apikey: key,
        Authorization: 'Bearer ' + key,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
    };

    function post(path, body) {
        return fetch(base + '/rest/v1/' + path, {
            method: 'POST',
            headers: HEADERS,
            body: JSON.stringify(body),
            keepalive: true
        });
    }

    /* Last resort: a plain insert works for a device the table has never seen. */
    function plainInsert() {
        post('site_visitors', {
            visitor_id: id,
            last_seen: new Date().toISOString(),
            standalone: standalone
        }).catch(function () { /* offline or blocked: stay silent */ });
    }

    function heartbeat() {
        post('rpc/touch_visitor', {
            p_visitor_id: id,
            p_standalone: standalone
        }).then(function (res) {
            if (!res.ok) plainInsert();
        }).catch(function () { /* offline or blocked: stay silent */ });
    }

    function pageView() {
        post('site_pageviews', {
            visitor_id: id,
            path: location.pathname.slice(0, 120),
            standalone: standalone
        }).catch(function () { /* never break the page */ });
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
