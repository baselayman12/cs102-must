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

    function post(path, body, prefer) {
        var headers = {
            apikey: key,
            Authorization: 'Bearer ' + key,
            'Content-Type': 'application/json'
        };
        if (prefer) headers.Prefer = prefer;
        return fetch(base + '/rest/v1/' + path, {
            method: 'POST',
            headers: headers,
            body: JSON.stringify(body),
            keepalive: true
        });
    }

    /* An anonymous visitor may insert and update, but the row is not readable
       without a logged-in session, so an "insert or update" (upsert) request is
       refused. Insert once; if the row is already there the server answers 409
       and every later beat is a plain update. */
    var rowExists = false;

    function patchVisitor(body) {
        fetch(base + '/rest/v1/site_visitors?visitor_id=eq.' + encodeURIComponent(id), {
            method: 'PATCH',
            headers: {
                apikey: key,
                Authorization: 'Bearer ' + key,
                'Content-Type': 'application/json',
                Prefer: 'return=minimal'
            },
            body: JSON.stringify(body),
            keepalive: true
        }).catch(function () { /* never break the page */ });
    }

    function heartbeat() {
        var body = { visitor_id: id, last_seen: new Date().toISOString(), standalone: standalone };
        if (rowExists) {
            patchVisitor(body);
            return;
        }
        post('site_visitors', body, 'return=minimal').then(function (res) {
            if (res.ok) {
                rowExists = true;
            } else if (res.status === 409) {
                rowExists = true;
                patchVisitor(body);
            }
            /* anything else: leave the flag alone and try again next beat */
        }).catch(function () { /* offline or blocked: stay silent */ });
    }

    function pageView() {
        post('site_pageviews', {
            visitor_id: id,
            path: location.pathname.slice(0, 120),
            standalone: standalone
        }, 'return=minimal').catch(function () { /* never break the page */ });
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
