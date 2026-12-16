/* ==========================================================================
   CS 102 - MUST IT Educational Portal
   GPA calculator widget: a small floating button on every page that opens
   the calculator. Markup and styles are injected from here, so a page only
   needs the two script tags. All the arithmetic lives in gpa-calc.js.
   ========================================================================== */
(function () {
    'use strict';

    var CALC = window.CS102GPA;
    if (!CALC || window.__cs102GpaWidget) { return; }
    window.__cs102GpaWidget = true;

    var STORAGE_KEY = 'cs102-gpa-v1';
    var TARGETS = CALC.TARGETS;

    /* ---------------------------------------------------------------- state */

    function newId() {
        return 'c' + Math.random().toString(36).slice(2, 8);
    }

    function blankCourse() {
        return { id: newId(), name: '', credits: '', total: '', secured: '', remaining: '' };
    }

    function loadState() {
        try {
            var raw = window.localStorage.getItem(STORAGE_KEY);
            if (!raw) { return null; }
            var parsed = JSON.parse(raw);
            if (!parsed || !Array.isArray(parsed.courses) || !parsed.courses.length) { return null; }
            return {
                registered: parsed.registered == null ? '' : String(parsed.registered),
                courses: parsed.courses.map(function (c) {
                    return {
                        id: c.id || newId(),
                        name: c.name || '',
                        credits: c.credits == null ? '' : String(c.credits),
                        total: c.total == null ? '' : String(c.total),
                        secured: c.secured == null ? '' : String(c.secured),
                        remaining: c.remaining == null ? '' : String(c.remaining)
                    };
                })
            };
        } catch (e) { return null; }
    }

    function saveState() {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
                registered: state.registered,
                courses: state.courses
            }));
        } catch (e) { /* private mode or a sandboxed frame: the calculator still works */ }
    }

    var state = loadState() || { registered: '', courses: [blankCourse(), blankCourse()] };

    /* -------------------------------------------------------------- helpers */

    function el(tag, className, html) {
        var node = document.createElement(tag);
        if (className) { node.className = className; }
        if (html != null) { node.innerHTML = html; }
        return node;
    }

    function fmtPercent(value) {
        if (value == null || !isFinite(value)) { return '—'; }
        var rounded = Math.round(value * 10) / 10;
        return (rounded % 1 === 0 ? String(rounded) : rounded.toFixed(1)) + '%';
    }

    function fmtGpa(value) {
        if (value == null || !isFinite(value)) { return '—'; }
        return value.toFixed(2);
    }

    function fmtMarks(value) {
        if (value == null || !isFinite(value)) { return '—'; }
        var rounded = Math.round(value * 10) / 10;
        return rounded % 1 === 0 ? String(rounded) : rounded.toFixed(1);
    }

    function courseLabel(course, index) {
        var name = ((course && course.name) || '').trim();
        return name || ('مادة ' + (index + 1));
    }

    /* ----------------------------------------------------------------- style */

    var CSS = [
        /* floating button */
        '.gpa-fab{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));width:62px;height:62px;padding:0;border:0;background:none;cursor:pointer;z-index:99990;display:block;animation:gpaBob 6s ease-in-out infinite;-webkit-tap-highlight-color:transparent}',
        '.gpa-fab__ring{position:absolute;inset:0;border-radius:50%;border:1px solid rgba(52,211,153,.5);animation:gpaRing 3.8s ease-out infinite;pointer-events:none}',
        '.gpa-fab__core{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;width:100%;height:100%;border-radius:50%;color:#fff;background:linear-gradient(150deg,#1d4ed8 0%,#0f3d8f 55%,#065f46 100%);border:1px solid rgba(147,197,253,.45);box-shadow:0 10px 26px rgba(2,8,20,.6),inset 0 1px 0 rgba(255,255,255,.18);transition:transform .28s cubic-bezier(.16,1,.3,1),box-shadow .28s ease}',
        '.gpa-fab__core i{font-size:1.22rem;line-height:1}',
        '.gpa-fab__tag{font-family:var(--font-family);font-size:.6rem;font-weight:800;letter-spacing:.6px;opacity:.9}',
        '.gpa-fab:hover .gpa-fab__core,.gpa-fab:focus-visible .gpa-fab__core{transform:scale(1.07);box-shadow:0 14px 32px rgba(2,8,20,.7),0 0 0 4px rgba(37,99,235,.18)}',
        '.gpa-fab__label{position:absolute;right:72px;top:50%;transform:translateY(-50%) translateX(8px);white-space:nowrap;background:rgba(12,17,29,.96);border:1px solid var(--card-border);color:var(--text-main);font-family:var(--font-family);font-size:.82rem;font-weight:700;padding:7px 13px;border-radius:10px;opacity:0;pointer-events:none;transition:opacity .22s ease,transform .22s ease;box-shadow:var(--shadow-sm)}',
        '.gpa-fab:hover .gpa-fab__label{opacity:1;transform:translateY(-50%) translateX(0)}',
        '@keyframes gpaBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}',
        '@keyframes gpaRing{0%{transform:scale(1);opacity:.7}70%{transform:scale(1.45);opacity:0}100%{transform:scale(1.45);opacity:0}}',
        '.gpa-lock{overflow:hidden}',
        /* sheet */
        '.gpa-overlay{position:fixed;inset:0;background:rgba(3,6,12,.78);-webkit-backdrop-filter:blur(7px);backdrop-filter:blur(7px);z-index:99991;opacity:0;transition:opacity .3s ease}',
        '.gpa-overlay.is-open{opacity:1}',
        '.gpa-sheet{position:fixed;inset-inline:0;bottom:0;z-index:99992;display:flex;flex-direction:column;max-height:93vh;max-height:93dvh;background:linear-gradient(180deg,#0d1322 0%,#080c16 100%);border:1px solid var(--card-border);border-bottom:0;border-radius:22px 22px 0 0;box-shadow:0 -18px 50px rgba(0,0,0,.65);transform:translateY(103%);transition:transform .36s cubic-bezier(.16,1,.3,1);font-family:var(--font-family);color:var(--text-main)}',
        '.gpa-sheet.is-open{transform:translateY(0)}',
        '.gpa-sheet__head{flex:0 0 auto;padding:18px 20px 0;border-bottom:1px solid var(--card-border);position:relative;background:linear-gradient(180deg,rgba(13,19,34,.98),rgba(13,19,34,.92))}',
        '.gpa-sheet__head::before{content:"";position:absolute;top:7px;left:50%;transform:translateX(-50%);width:42px;height:4px;border-radius:99px;background:rgba(148,163,184,.35)}',
        '.gpa-sheet__top{display:flex;align-items:flex-start;justify-content:space-between;gap:14px}',
        '.gpa-sheet__head h2{font-size:1.12rem;font-weight:800;margin:0 0 3px;display:flex;align-items:center;gap:8px}',
        '.gpa-sheet__head h2 i{font-size:.95rem;color:#34d399}',
        '.gpa-sheet__head p{margin:0;color:var(--text-sub);font-size:.8rem;line-height:1.6}',
        '.gpa-close{flex:0 0 auto;width:36px;height:36px;border-radius:10px;border:1px solid var(--card-border);background:rgba(255,255,255,.04);color:var(--text-sub);cursor:pointer;display:grid;place-items:center;transition:var(--transition)}',
        '.gpa-close:hover{color:#fff;background:rgba(239,68,68,.18);border-color:rgba(239,68,68,.45)}',
        /* live summary strip */
        '.gpa-live{display:grid;grid-template-columns:1fr 1fr auto;gap:8px;margin:13px 0 12px}',
        '.gpa-live__cell{background:rgba(8,12,22,.7);border:1px solid rgba(148,163,184,.16);border-radius:11px;padding:7px 11px;display:flex;flex-direction:column;gap:1px;min-width:0}',
        '.gpa-live__cell span{font-size:.66rem;font-weight:700;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
        '.gpa-live__cell b{font-family:var(--font-code);font-size:1.12rem;font-weight:800;line-height:1.25;color:#fff}',
        '.gpa-live__cell.is-floor b{color:#fbbf24}',
        '.gpa-live__cell.is-ceil b{color:#34d399}',
        '.gpa-live__cell.is-hours{align-items:center;justify-content:center;padding-inline:14px}',
        '.gpa-live__cell.is-hours b{font-size:.9rem;color:#bfdbfe}',
        '.gpa-live__cell.is-hours.is-off b{color:#fbbf24}',
        '.gpa-live__cell.is-hours.is-ok b{color:#34d399}',
        /* body */
        '.gpa-sheet__body{overflow-y:auto;overscroll-behavior:contain;padding:15px 20px calc(24px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;gap:13px}',
        '.gpa-hours{background:rgba(18,25,40,.6);border:1px solid var(--card-border);border-radius:13px;padding:12px 14px}',
        '.gpa-hours__row{display:flex;align-items:center;justify-content:space-between;gap:12px}',
        '.gpa-hours__row label{font-size:.85rem;font-weight:700}',
        '.gpa-hours__row input{width:82px;padding:7px 6px;text-align:center;border-radius:9px;border:1px solid rgba(148,163,184,.22);background:rgba(8,12,22,.8);color:#fff;font-family:var(--font-code);font-size:.9rem;outline:none;-moz-appearance:textfield}',
        '.gpa-hours__row input::-webkit-outer-spin-button,.gpa-hours__row input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}',
        '.gpa-hours__row input:focus{border-color:var(--must-accent-light);box-shadow:0 0 0 3px rgba(96,165,250,.14)}',
        '.gpa-bar{height:6px;border-radius:99px;background:rgba(148,163,184,.18);margin:10px 0 7px;overflow:hidden}',
        '.gpa-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#22c55e,#60a5fa);transition:width .4s cubic-bezier(.16,1,.3,1)}',
        '.gpa-bar i.is-over{background:linear-gradient(90deg,#f59e0b,#ef4444)}',
        '.gpa-hours__note{margin:0;font-size:.78rem;color:var(--text-sub);line-height:1.5}',
        '.gpa-hours__note.is-ok{color:#34d399}',
        '.gpa-hours__note.is-warn{color:#fbbf24}',
        /* course cards */
        '.gpa-courses{display:flex;flex-direction:column;gap:10px}',
        '.gpa-course{background:var(--card-bg);border:1px solid var(--card-border);border-radius:13px;padding:11px 13px 10px;transition:border-color .25s ease}',
        '.gpa-course:focus-within{border-color:rgba(96,165,250,.4)}',
        '.gpa-course__top{display:flex;align-items:center;gap:8px;margin-bottom:9px}',
        '.gpa-course__top input{flex:1;min-width:0;background:none;border:0;border-bottom:1px dashed transparent;padding:2px 0;font-family:var(--font-family);font-size:.9rem;font-weight:800;color:#fff;outline:none}',
        '.gpa-course__top input::placeholder{color:var(--text-muted);font-weight:600}',
        '.gpa-course__top input:focus{border-bottom-color:rgba(96,165,250,.5)}',
        '.gpa-del{width:26px;height:26px;flex:0 0 auto;border-radius:7px;border:1px solid transparent;background:none;color:var(--text-muted);cursor:pointer;display:grid;place-items:center;transition:var(--transition);font-size:.8rem}',
        '.gpa-del:hover{color:#f87171;background:rgba(239,68,68,.12);border-color:rgba(239,68,68,.3)}',
        '.gpa-fields{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}',
        '.gpa-field{display:flex;flex-direction:column;gap:3px;min-width:0}',
        '.gpa-field span{font-size:.66rem;font-weight:700;color:var(--text-muted);text-align:center}',
        '.gpa-field input{width:100%;min-width:0;padding:7px 4px;text-align:center;border-radius:8px;border:1px solid rgba(148,163,184,.2);background:rgba(8,12,22,.8);color:#fff;font-family:var(--font-code);font-size:.88rem;outline:none;transition:border-color .2s ease,box-shadow .2s ease;-moz-appearance:textfield}',
        '.gpa-field input::-webkit-outer-spin-button,.gpa-field input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}',
        '.gpa-field input:focus{border-color:var(--must-accent-light);box-shadow:0 0 0 3px rgba(96,165,250,.14)}',
        '.gpa-course__out{display:none;margin-top:9px;padding-top:8px;border-top:1px dashed rgba(148,163,184,.14)}',
        '.gpa-course__out.is-live{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px}',
        '.gpa-range{display:inline-flex;align-items:center;gap:7px;font-size:.76rem;color:var(--text-sub);white-space:nowrap}',
        '.gpa-range b{color:#e2e8f0;font-family:var(--font-code);font-size:.8rem}',
        '.gpa-range i{color:var(--text-muted);font-size:.62rem}',
        '.gpa-badge{font-size:.68rem;font-weight:800;padding:1px 8px;border-radius:99px;background:rgba(37,99,235,.16);border:1px solid rgba(96,165,250,.3);color:#bfdbfe;white-space:nowrap}',
        '.gpa-chips{display:inline-flex;flex-wrap:wrap;gap:5px;align-items:center}',
        '.gpa-chips__cap{font-size:.68rem;color:var(--text-muted);font-weight:700;margin-inline-end:1px}',
        '.gpa-chip{display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border-radius:7px;background:rgba(148,163,184,.1);border:1px solid rgba(148,163,184,.16);font-size:.72rem}',
        '.gpa-chip i{font-style:normal;font-weight:800;color:#93c5fd;font-size:.68rem}',
        '.gpa-chip b{font-family:var(--font-code);color:#fff;font-size:.74rem}',
        '.gpa-chip.is-done{background:rgba(16,185,129,.12);border-color:rgba(16,185,129,.32)}',
        '.gpa-chip.is-done b{color:#6ee7b7;font-family:var(--font-family);font-size:.68rem;font-weight:700}',
        '.gpa-chip.is-out{opacity:.5}',
        '.gpa-chip.is-out b{color:#fca5a5;font-family:var(--font-family);font-size:.68rem;font-weight:700}',
        '.gpa-add{align-self:flex-start;display:inline-flex;align-items:center;gap:7px;padding:8px 15px;border-radius:9px;border:1px dashed rgba(96,165,250,.4);background:rgba(37,99,235,.08);color:#bfdbfe;font-family:var(--font-family);font-size:.82rem;font-weight:700;cursor:pointer;transition:var(--transition)}',
        '.gpa-add:hover{background:rgba(37,99,235,.16);border-color:rgba(96,165,250,.7);color:#fff}',
        /* flags */
        '.gpa-flags{display:flex;flex-direction:column;gap:7px}',
        '.gpa-flag{display:flex;gap:8px;align-items:flex-start;padding:9px 12px;border-radius:10px;font-size:.78rem;line-height:1.6}',
        '.gpa-flag i{font-size:.8rem;margin-top:3px}',
        '.gpa-flag b{color:#fff}',
        '.gpa-flag.is-warn{background:rgba(245,158,11,.1);border:1px solid rgba(245,158,11,.28);color:#fcd34d}',
        '.gpa-flag.is-bad{background:rgba(239,68,68,.1);border:1px solid rgba(239,68,68,.28);color:#fca5a5}',
        '.gpa-flag.is-aim{background:rgba(16,185,129,.1);border:1px solid rgba(16,185,129,.3);color:#6ee7b7}',
        /* target block */
        '.gpa-target{background:rgba(18,25,40,.62);border:1px solid var(--card-border);border-radius:13px;padding:13px 14px}',
        '.gpa-target__row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}',
        '.gpa-target__row label{font-size:.88rem;font-weight:800;display:inline-flex;align-items:center;gap:7px}',
        '.gpa-target__row label i{color:#34d399;font-size:.85rem}',
        '.gpa-target__row input{width:92px;padding:8px 6px;text-align:center;border-radius:9px;border:1px solid rgba(148,163,184,.24);background:rgba(8,12,22,.82);color:#fff;font-family:var(--font-code);font-size:.98rem;font-weight:700;outline:none;-moz-appearance:textfield}',
        '.gpa-target__row input::-webkit-outer-spin-button,.gpa-target__row input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}',
        '.gpa-target__row input:focus{border-color:var(--must-accent-light);box-shadow:0 0 0 3px rgba(96,165,250,.14)}',
        '.gpa-target__row p{margin:0;flex:1 1 190px;font-size:.74rem;color:var(--text-muted);line-height:1.55}',
        '.gpa-plan{display:flex;flex-direction:column;gap:6px;margin-top:11px}',
        '.gpa-plan__row{display:flex;align-items:center;gap:9px;padding:8px 11px;border-radius:9px;background:rgba(8,12,22,.6);border:1px solid rgba(148,163,184,.12)}',
        '.gpa-plan__name{flex:1;min-width:0;font-size:.82rem;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
        '.gpa-plan__need{font-family:var(--font-code);font-size:.8rem;color:#e2e8f0;white-space:nowrap}',
        '.gpa-plan__grade{font-size:.68rem;font-weight:800;padding:1px 8px;border-radius:99px;background:rgba(37,99,235,.16);border:1px solid rgba(96,165,250,.28);color:#bfdbfe;min-width:32px;text-align:center}',
        '.gpa-plan__row.is-done{opacity:.7}',
        '.gpa-plan__row.is-done .gpa-plan__need{color:#6ee7b7;font-family:var(--font-family);font-weight:700}',
        '.gpa-plan__row.is-full .gpa-plan__need{color:#fbbf24}',
        /* scale */
        '.gpa-scale{border-top:1px solid var(--card-border);padding-top:12px}',
        '.gpa-scale summary{cursor:pointer;font-size:.8rem;font-weight:800;color:#bfdbfe;list-style:none;display:flex;align-items:center;gap:7px}',
        '.gpa-scale summary::-webkit-details-marker{display:none}',
        '.gpa-scale summary::after{content:"\\f078";font-family:"Font Awesome 6 Free";font-weight:900;font-size:.62rem;transition:transform .25s ease;margin-inline-start:auto}',
        '.gpa-scale[open] summary::after{transform:rotate(180deg)}',
        '.gpa-scale__grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 16px;margin-top:10px}',
        '.gpa-scale__row{display:flex;align-items:center;gap:8px;font-size:.74rem;padding:3px 0;border-bottom:1px dashed rgba(148,163,184,.09)}',
        '.gpa-scale__row b{width:24px;font-weight:800;color:#93c5fd}',
        '.gpa-scale__row span{flex:1;color:var(--text-sub);font-family:var(--font-code);font-size:.7rem}',
        '.gpa-scale__row i{font-style:normal;font-family:var(--font-code);color:#e2e8f0;font-weight:700}',
        '.gpa-scale__note{margin:10px 0 0;font-size:.72rem;color:var(--text-muted);line-height:1.7}',
        '.gpa-reset{align-self:center;background:none;border:0;color:var(--text-muted);font-family:var(--font-family);font-size:.74rem;font-weight:700;cursor:pointer;text-decoration:underline;text-underline-offset:3px;padding:4px}',
        '.gpa-reset:hover{color:#f87171}',
        '@media (min-width:820px){',
        '.gpa-sheet{inset:auto;top:50%;left:50%;width:min(760px,92vw);max-height:88vh;border-radius:20px;border-bottom:1px solid var(--card-border);transform:translate(-50%,-46%) scale(.97);opacity:0;transition:transform .32s cubic-bezier(.16,1,.3,1),opacity .26s ease}',
        '.gpa-sheet.is-open{transform:translate(-50%,-50%) scale(1);opacity:1}',
        '.gpa-sheet__head{padding:22px 24px 0}',
        '.gpa-sheet__head::before{display:none}',
        '.gpa-sheet__head h2{font-size:1.3rem}',
        '.gpa-sheet__head p{font-size:.84rem}',
        '.gpa-sheet__body{padding:16px 24px 24px}',
        '.gpa-live__cell b{font-size:1.3rem}',
        '.gpa-fields{gap:9px}',
        '}',
        '@media (max-width:420px){',
        '.gpa-fields{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}',
        '.gpa-sheet__body{padding:13px 14px calc(22px + env(safe-area-inset-bottom,0px))}',
        '.gpa-sheet__head{padding:16px 14px 0}',
        '.gpa-fab{width:56px;height:56px;right:12px}',
        '.gpa-live{grid-template-columns:1fr 1fr auto;gap:6px}',
        '.gpa-live__cell{padding:6px 8px}',
        '.gpa-live__cell b{font-size:1rem}',
        '.gpa-range{font-size:.72rem}',
        '}',
        '@media (prefers-reduced-motion:reduce){.gpa-fab{animation:none}.gpa-fab__ring{display:none}}'
    ].join('\n');

    /* ------------------------------------------------------------------ DOM */

    var fab, overlay, sheet, body, coursesBox, hoursInput, hoursBar, hoursNote,
        liveFloor, liveCeil, liveHours, flagsBox, targetInput, planBox;

    function injectStyles() {
        var style = document.createElement('style');
        style.id = 'gpa-widget-styles';
        style.textContent = CSS;
        document.head.appendChild(style);
    }

    function build() {
        injectStyles();

        fab = el('button', 'gpa-fab');
        fab.type = 'button';
        fab.setAttribute('aria-haspopup', 'dialog');
        fab.setAttribute('aria-expanded', 'false');
        fab.setAttribute('aria-controls', 'gpaSheet');
        fab.setAttribute('aria-label', 'افتح حاسبة المعدل التراكمي');
        fab.innerHTML = '<span class="gpa-fab__ring" aria-hidden="true"></span>' +
            '<span class="gpa-fab__core"><i class="fas fa-calculator" aria-hidden="true"></i>' +
            '<span class="gpa-fab__tag">GPA</span></span>' +
            '<span class="gpa-fab__label" aria-hidden="true">حاسبة المعدل</span>';

        overlay = el('div', 'gpa-overlay');
        overlay.hidden = true;

        sheet = el('section', 'gpa-sheet');
        sheet.id = 'gpaSheet';
        sheet.setAttribute('role', 'dialog');
        sheet.setAttribute('aria-modal', 'true');
        sheet.setAttribute('aria-labelledby', 'gpaTitle');
        sheet.hidden = true;

        /* head with the always-visible live numbers */
        var head = el('header', 'gpa-sheet__head');
        head.innerHTML =
            '<div class="gpa-sheet__top">' +
                '<div>' +
                    '<h2 id="gpaTitle"><i class="fas fa-chart-simple" aria-hidden="true"></i> حاسبة المعدل التراكمي</h2>' +
                    '<p>اكتب موادك كلها واعرف إنت واقف فين، وكام محتاج في الفاضل.</p>' +
                '</div>' +
                '<button class="gpa-close" type="button" aria-label="اقفل الحاسبة"><i class="fas fa-xmark" aria-hidden="true"></i></button>' +
            '</div>' +
            '<div class="gpa-live">' +
                '<div class="gpa-live__cell is-floor"><span>أقل حاجة</span><b>—</b></div>' +
                '<div class="gpa-live__cell is-ceil"><span>أعلى حاجة</span><b>—</b></div>' +
                '<div class="gpa-live__cell is-hours"><span>الساعات</span><b>—</b></div>' +
            '</div>';
        liveFloor = head.querySelector('.is-floor b');
        liveCeil = head.querySelector('.is-ceil b');
        liveHours = head.querySelector('.is-hours');

        body = el('div', 'gpa-sheet__body');

        flagsBox = el('div', 'gpa-flags');
        body.appendChild(flagsBox);

        var hours = el('div', 'gpa-hours');
        hours.innerHTML = '<div class="gpa-hours__row">' +
            '<label for="gpaRegHours">الساعات المسجّلة في الفصل</label>' +
            '<input id="gpaRegHours" type="number" min="0" step="1" inputmode="numeric" placeholder="18" aria-label="الساعات المسجلة في الفصل">' +
            '</div><div class="gpa-bar"><i style="width:0%"></i></div>' +
            '<p class="gpa-hours__note"></p>';
        body.appendChild(hours);
        hoursInput = hours.querySelector('#gpaRegHours');
        hoursBar = hours.querySelector('.gpa-bar i');
        hoursNote = hours.querySelector('.gpa-hours__note');

        coursesBox = el('div', 'gpa-courses');
        body.appendChild(coursesBox);

        var addBtn = el('button', 'gpa-add', '<i class="fas fa-plus" aria-hidden="true"></i> أضف مادة');
        addBtn.type = 'button';
        body.appendChild(addBtn);

        /* reverse mode */
        var target = el('div', 'gpa-target');
        target.innerHTML = '<div class="gpa-target__row">' +
            '<label for="gpaTargetGpa"><i class="fas fa-bullseye" aria-hidden="true"></i> عايز أجيب</label>' +
            '<input id="gpaTargetGpa" type="number" min="0" max="4" step="0.01" inputmode="decimal" placeholder="3.5" aria-label="المعدل اللي عايز تجيبه">' +
            '<p>اكتب كل المواد اللي نازلها — أساسية أو ريكواير — عشان الحسبة تطلع صح.</p>' +
            '</div>';
        planBox = el('div', 'gpa-plan');
        target.appendChild(planBox);
        body.appendChild(target);
        targetInput = target.querySelector('#gpaTargetGpa');

        /* scale */
        var scale = el('details', 'gpa-scale');
        var scaleRows = CALC.SCALE.map(function (entry) {
            var range = entry.letter === 'F' ? 'أقل من 60' : (entry.min + ' – ' + entry.max);
            return '<div class="gpa-scale__row"><b>' + entry.letter + '</b><span>' + range + '</span><i>' + entry.points.toFixed(1) + '</i></div>';
        }).join('');
        scale.innerHTML = '<summary>بنحسب على أنهي مقياس؟</summary>' +
            '<div class="gpa-scale__grid">' + scaleRows + '</div>' +
            '<p class="gpa-scale__note">دي نسبة المادة من الدرجة الكلية، والمعدل بيتحسب بالساعات المعتمدة: مادة 3 ساعات بتأثر أكتر من مادة ساعتين. أي مادة مش مكتوبة بتخلي الرقم غلط، فاكتب كل موادك.</p>';
        body.appendChild(scale);

        var resetBtn = el('button', 'gpa-reset', 'امسح كل حاجة وأبدأ من جديد');
        resetBtn.type = 'button';
        body.appendChild(resetBtn);

        sheet.appendChild(head);
        sheet.appendChild(body);
        document.body.appendChild(fab);
        document.body.appendChild(overlay);
        document.body.appendChild(sheet);

        /* events, attached once */
        coursesBox.addEventListener('input', onCourseInput);
        coursesBox.addEventListener('change', onCourseInput);
        fab.addEventListener('click', openSheet);
        overlay.addEventListener('click', closeSheet);
        head.querySelector('.gpa-close').addEventListener('click', closeSheet);
        hoursInput.addEventListener('input', function () {
            state.registered = hoursInput.value;
            saveState();
            refresh();
        });
        targetInput.addEventListener('input', refresh);
        addBtn.addEventListener('click', function () {
            state.courses.push(blankCourse());
            saveState();
            renderCourses();
            refresh();
            var cards = coursesBox.querySelectorAll('.gpa-course');
            var last = cards[cards.length - 1];
            if (last) {
                var first = last.querySelector('input');
                if (first) { first.focus({ preventScroll: false }); }
            }
        });
        resetBtn.addEventListener('click', function () {
            state = { registered: '', courses: [blankCourse(), blankCourse()] };
            saveState();
            hoursInput.value = '';
            targetInput.value = '';
            renderCourses();
            refresh();
            body.scrollTop = 0;
        });
        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && sheet.classList.contains('is-open')) { closeSheet(); }
        });
    }

    /* -------------------------------------------------------------- courses */

    function renderCourses() {
        coursesBox.innerHTML = '';
        state.courses.forEach(function (course, index) {
            var card = el('article', 'gpa-course');
            card.dataset.id = course.id;

            var top = el('div', 'gpa-course__top');
            var nameInput = el('input');
            nameInput.type = 'text';
            nameInput.value = course.name || '';
            nameInput.placeholder = 'اسم المادة (اختياري)';
            nameInput.maxLength = 28;
            nameInput.dataset.field = 'name';
            nameInput.setAttribute('aria-label', 'اسم المادة');
            top.appendChild(nameInput);

            var del = el('button', 'gpa-del', '<i class="fas fa-xmark" aria-hidden="true"></i>');
            del.type = 'button';
            del.setAttribute('aria-label', 'شيل ' + courseLabel(course, index));
            del.addEventListener('click', function () {
                state.courses = state.courses.filter(function (c) { return c.id !== course.id; });
                if (!state.courses.length) { state.courses.push(blankCourse()); }
                saveState();
                renderCourses();
                refresh();
            });
            top.appendChild(del);
            card.appendChild(top);

            var fields = el('div', 'gpa-fields');
            [['credits', 'الساعات', '3'], ['total', 'الدرجة الكلية', '150'],
             ['secured', 'معاك', '75'], ['remaining', 'الفاضل', '60']].forEach(function (spec) {
                var label = el('label', 'gpa-field');
                label.appendChild(el('span', null, spec[1]));
                var input = el('input');
                input.type = 'number';
                input.min = '0';
                input.step = 'any';
                input.inputMode = 'numeric';
                input.placeholder = spec[2];
                input.value = course[spec[0]] || '';
                input.dataset.field = spec[0];
                input.setAttribute('aria-label', spec[1] + ' — ' + courseLabel(course, index));
                label.appendChild(input);
                fields.appendChild(label);
            });
            card.appendChild(fields);
            card.appendChild(el('div', 'gpa-course__out'));

            coursesBox.appendChild(card);
        });
    }

    function onCourseInput(event) {
        var input = event.target;
        if (!input.dataset || !input.dataset.field) { return; }
        var card = input.closest ? input.closest('.gpa-course') : null;
        if (!card) { return; }
        var course = state.courses.filter(function (c) { return c.id === card.dataset.id; })[0];
        if (!course) { return; }
        course[input.dataset.field] = input.value;
        saveState();
        refresh();
    }

    /* -------------------------------------------------------------- results */

    function chipHtml(need) {
        if (need.status === 'na') { return ''; }
        var cls = 'gpa-chip';
        var value;
        if (need.status === 'done') { cls += ' is-done'; value = 'خلصتها'; }
        else if (need.status === 'out') { cls += ' is-out'; value = 'مش متاح'; }
        else { value = fmtMarks(need.marks); }
        return '<span class="' + cls + '"><i>' + need.letter + '</i><b>' + value + '</b></span>';
    }

    function renderCourseOut(card, course) {
        var out = card.querySelector('.gpa-course__out');
        var stats = CALC.courseStats(course);
        if (!stats.valid) {
            out.classList.remove('is-live');
            out.innerHTML = '';
            return;
        }
        out.classList.add('is-live');

        var html = '<span class="gpa-range">' +
            '<span>لو جبت صفر: <b>' + fmtPercent(stats.floorPercent) + '</b></span>' +
            '<i class="fas fa-arrow-left" aria-hidden="true"></i>' +
            '<span>لو جبت الكل: <b>' + fmtPercent(stats.ceilingPercent) + '</b></span>' +
            '</span>' +
            '<span class="gpa-badge">' + stats.floorGrade.letter + ' → ' + stats.ceilingGrade.letter + '</span>';

        if (!stats.final) {
            html += '<span class="gpa-chips"><span class="gpa-chips__cap">محتاج:</span>' +
                TARGETS.map(function (letter) { return chipHtml(CALC.marksFor(course, letter)); }).join('') +
                '</span>';
        } else {
            html += '<span class="gpa-chips__cap">المادة دي خلصت على ' + stats.floorGrade.letter + '</span>';
        }

        if (stats.overTotal) {
            html += '<span class="gpa-flag is-bad" style="width:100%;margin-top:2px"><i class="fas fa-triangle-exclamation" aria-hidden="true"></i>' +
                '<span>اللي معاك + الفاضل أكبر من الدرجة الكلية. راجع الأرقام.</span></span>';
        }

        out.innerHTML = html;
    }

    function renderFlags(summary) {
        var flags = '';
        if (summary.anyOverTotal) {
            flags += '<div class="gpa-flag is-bad"><i class="fas fa-triangle-exclamation" aria-hidden="true"></i>' +
                '<span>فيه مادة اللي معاك فيها + الفاضل أكبر من الدرجة الكلية. صحّحها عشان الحسبة تظبط.</span></div>';
        }
        if (summary.registeredHours > 0 && !summary.hoursComplete) {
            flags += '<div class="gpa-flag is-warn"><i class="fas fa-circle-info" aria-hidden="true"></i>' +
                '<span>' + (summary.hoursOver
                    ? 'الساعات اللي دخلتها أكبر من ساعات الفصل. راجع المواد أو الساعات المسجّلة.'
                    : 'ناقص <b>' + fmtMarks(Math.abs(summary.hoursGap)) + '</b> ساعة من ساعات الفصل، يبقى فيه مواد مش مكتوبة والمعدل هيطلع أعلى من الحقيقة.') +
                '</span></div>';
        }
        flagsBox.innerHTML = flags;
    }

    function renderPlan(summary) {
        var raw = (targetInput.value || '').trim();
        if (!raw) {
            planBox.innerHTML = '<div class="gpa-flag is-aim"><i class="fas fa-circle-info" aria-hidden="true"></i>' +
                '<span>اكتب المعدل اللي عايزه (من 4.00) وأنا أقولك كل مادة محتاج فيها كام.</span></div>';
            return;
        }
        var target = parseFloat(raw);
        if (!isFinite(target) || target <= 0 || target > 4) {
            planBox.innerHTML = '<div class="gpa-flag is-bad"><i class="fas fa-triangle-exclamation" aria-hidden="true"></i>' +
                '<span>المعدل من 0 لـ 4.00. اكتب رقم في الحدود دي.</span></div>';
            return;
        }
        if (!summary.courseCount) {
            planBox.innerHTML = '<div class="gpa-flag is-warn"><i class="fas fa-circle-info" aria-hidden="true"></i>' +
                '<span>محتاج تكتب موادك الأول (الساعات، الدرجة الكلية، اللي معاك، والفاضل).</span></div>';
            return;
        }

        var plan = CALC.reversePlan(state.courses, target);
        if (!plan.possible) {
            planBox.innerHTML = '<div class="gpa-flag is-bad"><i class="fas fa-triangle-exclamation" aria-hidden="true"></i>' +
                '<span>مش هتوصل لـ <b>' + target.toFixed(2) + '</b> بالدرجات اللي فاضلة. أعلى حاجة تقدر عليها <b>' +
                fmtGpa(plan.maxGpa) + '</b> — يعني لازم تحسّن في مادة أو أكتر من اللي فاضل، أو تضيف المواد الناقصة.</span></div>';
            return;
        }

        var rows = plan.rows.map(function (row, index) {
            var cls = 'gpa-plan__row';
            var need;
            if (row.status === 'done') {
                need = 'مش محتاج حاجة';
                cls += ' is-done';
            } else if (row.status === 'full') {
                need = 'لازم الفاضل كله (' + fmtMarks(row.marks) + ')';
                cls += ' is-full';
            } else {
                need = fmtMarks(row.marks) + ' من ' + fmtMarks(row.stats.remaining);
            }
            return '<div class="' + cls + '"><span class="gpa-plan__name">' + courseLabel(row.course, index) + '</span>' +
                '<span class="gpa-plan__need">' + need + '</span>' +
                '<span class="gpa-plan__grade">' + row.grade.letter + '</span></div>';
        }).join('');

        planBox.innerHTML = '<div class="gpa-flag is-aim"><i class="fas fa-bullseye" aria-hidden="true"></i>' +
            '<span>عشان تجيب <b>' + plan.target.toFixed(2) + '</b> محتاج على الأقل <b>' + fmtPercent(plan.percent) +
            '</b> في كل مادة.</span></div>' + rows;
    }

    function refresh() {
        var summary = CALC.compute(state.courses, state.registered);

        Array.prototype.forEach.call(coursesBox.querySelectorAll('.gpa-course'), function (card) {
            var course = state.courses.filter(function (c) { return c.id === card.dataset.id; })[0];
            if (course) { renderCourseOut(card, course); }
        });

        liveFloor.textContent = fmtGpa(summary.gpaFloor);
        liveCeil.textContent = fmtGpa(summary.gpaCeiling);

        var registered = summary.registeredHours;
        liveHours.classList.remove('is-off', 'is-ok');
        if (registered > 0) {
            liveHours.querySelector('b').textContent = fmtMarks(summary.enteredHours) + ' / ' + fmtMarks(registered);
            liveHours.classList.add(summary.hoursComplete ? 'is-ok' : 'is-off');
            var ratio = Math.min(1, summary.enteredHours / registered);
            hoursBar.style.width = (ratio * 100) + '%';
            hoursBar.classList.toggle('is-over', summary.hoursOver);
            if (summary.hoursComplete) {
                hoursNote.textContent = 'داخل كل ساعات الفصل. تمام.';
                hoursNote.className = 'gpa-hours__note is-ok';
            } else if (summary.hoursOver) {
                hoursNote.textContent = 'داخل ' + fmtMarks(summary.enteredHours) + ' ساعة، والسجل بيقول ' + fmtMarks(registered) + '.';
                hoursNote.className = 'gpa-hours__note is-warn';
            } else {
                hoursNote.textContent = 'داخل ' + fmtMarks(summary.enteredHours) + ' من ' + fmtMarks(registered) + ' ساعة — ناقص ' + fmtMarks(summary.hoursGap) + '.';
                hoursNote.className = 'gpa-hours__note is-warn';
            }
        } else {
            liveHours.querySelector('b').textContent = summary.enteredHours > 0 ? fmtMarks(summary.enteredHours) : '—';
            hoursBar.style.width = summary.enteredHours > 0 ? '100%' : '0%';
            hoursBar.classList.remove('is-over');
            hoursNote.textContent = summary.enteredHours > 0
                ? 'اكتب ساعات الفصل عشان تعرف لو فيه مادة ناقصة.'
                : 'اكتب ساعات الفصل الأول.';
            hoursNote.className = 'gpa-hours__note';
        }

        renderFlags(summary);
        renderPlan(summary);
    }

    /* ----------------------------------------------------------- open/close */

    var lastFocus = null;

    function openSheet() {
        lastFocus = document.activeElement;
        overlay.hidden = false;
        sheet.hidden = false;
        window.requestAnimationFrame(function () {
            overlay.classList.add('is-open');
            sheet.classList.add('is-open');
        });
        fab.setAttribute('aria-expanded', 'true');
        document.documentElement.classList.add('gpa-lock');
        refresh();
        window.setTimeout(function () {
            var first = sheet.querySelector('.gpa-course input');
            if (first && document.activeElement === fab) { first.focus({ preventScroll: true }); }
        }, 190);
    }

    function closeSheet() {
        overlay.classList.remove('is-open');
        sheet.classList.remove('is-open');
        fab.setAttribute('aria-expanded', 'false');
        document.documentElement.classList.remove('gpa-lock');
        window.setTimeout(function () {
            if (!sheet.classList.contains('is-open')) {
                overlay.hidden = true;
                sheet.hidden = true;
            }
        }, 360);
        if (lastFocus && lastFocus.focus) { lastFocus.focus({ preventScroll: true }); }
    }

    function start() {
        build();
        hoursInput.value = state.registered || '';
        renderCourses();
        refresh();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
}());
