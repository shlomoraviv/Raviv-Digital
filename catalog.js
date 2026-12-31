/* ============================================================
   מרכז ההורדות — רשימת המוצרים, חיפוש, עמודי מוצר ותצוגה מוגדלת
   הנתונים עצמם נמצאים ב-apps-data.js

   לכל מוצר אותו עמוד, באותו סדר: מה זה, כפתור אחד, סרטון או תמונות,
   מה הוא עושה, הוראות, הערות.
   ============================================================ */
(function () {
    'use strict';

    const MAIL = '0556798858b@gmail.com';
    const REPO = 'shlomoraviv/Raviv-Digital';
    const CDN = 'https://cdn.jsdelivr.net/gh/' + REPO + '@main/';
    const SITE_TITLE = 'מרכז ההורדות | רביב דיגיטל';

    const TYPES = {
        software: { one: 'תוכנה', many: 'תוכנות' },
        app: { one: 'אפליקציה', many: 'אפליקציות' },
        extension: { one: 'תוסף', many: 'תוספים' },
        version: { one: 'גרסה', many: 'גרסאות' },
        site: { one: 'אתר', many: 'אתרים' },
        script: { one: 'סקריפט', many: 'סקריפטים' }
    };
    const CATS = { paid: { title: 'תוכנות בתשלום' }, free: { title: 'אפליקציות חינמיות' } };

    const $ = function (s, r) { return (r || document).querySelector(s); };
    const $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
    const esc = function (s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    };
    const ic = function (n) { return '<svg class="i" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; };
    const mailUrl = function (subject) {
        return 'https://mail.google.com/mail/?view=cm&fs=1&to=' + MAIL + (subject ? '&su=' + encodeURIComponent(subject) : '');
    };
    const reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ============================================================
       רשתות סינון: תמונה או סרטון שנחסמו מוחלפים בעותק מ-jsDelivr
       ============================================================ */
    const isLocal = function (u) { return !!u && !/^(data:|blob:|https?:|\/\/)/.test(u); };
    const cdnUrl = function (rel) { return CDN + rel.split('?')[0].split('/').map(encodeURIComponent).join('/'); };

    function useCdn(el) {
        const raw = el.getAttribute('src') || '';
        if (location.protocol === 'file:' || !isLocal(raw) || el.dataset.cdn) return;
        el.dataset.cdn = '1';
        el.src = cdnUrl(raw);
        if (el.tagName !== 'VIDEO') return;
        el.load();
        if (el.controls) { const r = el.play(); if (r && r.catch) r.catch(function () { }); }
    }
    document.addEventListener('error', function (e) {
        const t = e.target;
        if (!t || !/^(IMG|VIDEO)$/.test(t.tagName)) return;
        if (t.dataset.cdn && t.closest('.shot')) dropShot(t.closest('.shot')); else useCdn(t);
    }, true);
    window.addEventListener('load', function () {
        $$('img').forEach(function (im) { if (im.complete && !im.naturalWidth) useCdn(im); });
    });

    /* סינון אינטרנט מציג נקודה ריקה במקום תמונה שעוד לא נבדקה. ההחלטה שלו נשארת בתוקף:
       במקום אייקון מופיע סמל כללי של סוג המוצר, וצילום מסך יורד מהשורה עד הביקור הבא */
    document.addEventListener('load', function (e) {
        const t = e.target;
        if (t.tagName !== 'IMG' || !t.naturalWidth || t.naturalWidth > 2 || t.naturalHeight > 2) return;
        if (t.dataset.k) t.src = typeIcon(t.dataset.k);
        else if (t.closest('.film')) t.remove();
        else if (t.closest('.shot')) dropShot(t.closest('.shot'));
    }, true);
    const typeIcon = function (k) {
        const d = $('#i-' + (TYPES[k] ? k : 'app') + ' path').getAttribute('d');
        return 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="-430 -1390 1820 1820"><path fill="#1a3263" d="M-430-1390h1820V430H-430z"/><path fill="#fff" d="' + d + '"/></svg>');
    };
    /* תמונה שאי אפשר להציג יורדת, והשאר מסתדרות מחדש */
    function dropShot(shot) {
        const row = shot.parentNode, band = row.closest('.band'), sec = row.closest('.sec');
        shot.remove();
        if ($('.shot', row)) return sizeRow(row);
        if (band) { $('.hero-media', band).remove(); band.classList.remove('has-media'); band.classList.add('band--center'); }
        else (sec || row).remove();
    }

    /* ============================================================
       הקטלוג: כל מוצר פעם אחת, ומהדורה בתשלום של מוצר חינמי גם בקטגוריית התשלום
       ============================================================ */
    const LIST = [];
    const BY_ID = {};
    SOFTWARES.forEach(function (p) {
        LIST.push({ id: p.id, cat: p.price === 'paid' ? 'paid' : 'free', p: p, name: p.name, brief: p.brief || p.desc, desc: p.desc, highlights: p.highlights, downloads: p.downloads || [], priceText: p.priceText });
        if (p.paidEdition) {
            const e = p.paidEdition;
            LIST.push({ id: p.id + '-full', cat: 'paid', edition: true, p: p, name: e.name, brief: e.brief || e.desc, desc: e.desc, highlights: e.highlights, downloads: [e.cta], priceText: e.priceText });
        }
    });
    LIST.forEach(function (e, i) {
        e.order = (e.p.flag && !e.edition ? 0 : e.edition ? 2 : 1) * 100 + i;
        e.type = TYPES[e.p.type] || TYPES.app;
        e.kind = e.p.kind || e.type.one;
        // בכרטיס מופיע השם הקצר, בלי ההסבר שאחרי המקף
        e.short = e.name.split(/ [-—] /)[0];
        BY_ID[e.id] = e;
    });
    const inCat = function (cat) {
        return LIST.filter(function (e) { return e.cat === cat; }).sort(function (a, b) { return a.order - b.order; });
    };

    /* ============================================================
       חיפוש: אותיות סופיות, גרשיים, רווחים, שגיאות הקלדה ומקלדת הפוכה
       ============================================================ */
    const FINALS = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' };
    const KEYS = {};
    'qwertyuiopasdfghjkl;zxcvbnm,.'.split('').forEach(function (k, i) { KEYS[k] = "/'קראטוןםפשדגכעיחלךףזסבהנמצתץ"[i]; });

    function norm(s) {
        return String(s || '').replace(/<[^>]+>/g, ' ').toLowerCase()
            .replace(/[\u0591-\u05C7]/g, '')
            .replace(/[ךםןףץ]/g, function (c) { return FINALS[c]; })
            .replace(/["'`\u00b4\u2018\u2019\u201c\u201d״׳]/g, '')
            .replace(/[^0-9a-z\u05d0-\u05ea]+/g, ' ').trim();
    }
    LIST.forEach(function (e) {
        const p = e.p;
        const body = [].concat(
            (p.features || []).map(function (f) { return f.title + ' ' + (f.text || ''); }),
            (p.guide || []).map(function (g) { return g.text || (g.items && g.items.join(' ')) || (g.steps || []).map(function (s) { return s.title + ' ' + (s.lines || []).join(' '); }).join(' '); }),
            [p.headline, p.intro]
        ).join(' ');
        const mk = function (s) { const t = ' ' + norm(s); return { t: t, j: t.replace(/ /g, '') }; };
        e.idx = [
            [mk(e.name), 60],
            [mk((p.tags || []).join(' ') + ' ' + (p.keywords || '') + ' ' + e.type.one + ' ' + e.type.many + ' ' + e.kind + ' ' + CATS[e.cat].title), 34],
            [mk(e.desc + ' ' + (e.highlights || []).join(' ')), 20],
            [mk(body), 6]
        ];
    });

    function score(e, words) {
        let sum = 0;
        for (let w = 0; w < words.length; w++) {
            let best = 0;
            for (let f = 0; f < e.idx.length; f++) {
                const src = e.idx[f][0], base = e.idx[f][1];
                let s = 0;
                if (src.t.indexOf(' ' + words[w]) !== -1) s = base * 1.5;
                else if (words[w].length > 1 && src.t.indexOf(words[w]) !== -1) s = base;
                else if (words[w].length > 3 && src.j.indexOf(words[w]) !== -1) s = base * 0.8;
                if (s > best) best = s;
            }
            if (!best) return 0;
            sum += best;
        }
        return sum;
    }

    function near(a, b, max) {
        if (Math.abs(a.length - b.length) > max) return false;
        let prev = [], cur = [], i, j;
        for (j = 0; j <= b.length; j++) prev[j] = j;
        for (i = 1; i <= a.length; i++) {
            cur = [i];
            for (j = 1; j <= b.length; j++) {
                cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
            }
            prev = cur;
        }
        return prev[b.length] <= max;
    }

    function find(q) {
        const words = norm(q).split(' ').filter(Boolean);
        if (!words.length) return { hits: [], words: [] };
        const run = function (ws) {
            const joined = ws.join('');
            return LIST.map(function (e) {
                let s = score(e, ws);
                if (!s && ws.length > 1 && joined.length > 3) s = score(e, [joined]) * 0.7;
                return { e: e, s: s };
            }).filter(function (x) { return x.s > 0; }).sort(function (a, b) { return b.s - a.s || (a.e.cat === b.e.cat ? a.e.order - b.e.order : a.e.cat === 'paid' ? -1 : 1); }).map(function (x) { return x.e; });
        };
        let hits = run(words);
        if (hits.length) return { hits: hits, words: words };

        // הקלדה באנגלית כשהכוונה לעברית
        if (/^[a-z;,. ]+$/i.test(q)) {
            const he = q.toLowerCase().split('').map(function (c) { return KEYS[c] || c; }).join('');
            const hw = norm(he).split(' ').filter(Boolean);
            if (hw.length) {
                hits = run(hw);
                if (hits.length) return { hits: hits, words: hw, note: 'מוצגות תוצאות עבור «' + he.trim() + '»' };
            }
        }
        // שגיאת הקלדה קטנה בשם, בתגיות או בתיאור
        const fuzzy = LIST.filter(function (e) {
            const pool = (e.idx[0][0].t + e.idx[1][0].t + e.idx[2][0].t).split(' ');
            return words.every(function (w) {
                if (w.length < 4) return score(e, [w]) > 0;
                return pool.some(function (x) { return x.length > 2 && (near(w, x, w.length > 6 ? 2 : 1) || (/^[והבלמשכ]/.test(x) && near(w, x.slice(1), 1))); });
            });
        }).sort(function (a, b) { return a.order - b.order; });
        return { hits: fuzzy, words: [], note: fuzzy.length ? 'לא נמצאה התאמה מדויקת. אלה התוצאות הקרובות ביותר.' : '' };
    }

    function mark(text, words) {
        const safe = String(text);
        if (!words || !words.length) return esc(safe);
        const cls = { 'כ': '[כך]', 'מ': '[מם]', 'נ': '[נן]', 'פ': '[פף]', 'צ': '[צץ]' };
        const rx = words.slice().sort(function (a, b) { return b.length - a.length; }).map(function (w) {
            return w.split('').map(function (c) { return cls[c] || c; }).join('["\'׳״]?');
        }).join('|');
        let out = '', last = 0, m;
        const re = new RegExp(rx, 'gi');
        while ((m = re.exec(safe))) {
            if (!m[0]) { re.lastIndex++; continue; }
            out += esc(safe.slice(last, m.index)) + '<mark>' + esc(m[0]) + '</mark>';
            last = m.index + m[0].length;
        }
        return out + esc(safe.slice(last));
    }


    /* ============================================================
       כרטיס ברשימה. כל הכרטיס פותח את עמוד המוצר, ויש בו כפתור אחד
       ============================================================ */
    const icon = function (e, lazy) {
        return '<img class="ic" data-k="' + e.p.type + '" src="' + esc(e.p.iconImg) + '" width="128" height="128" alt=""' + (lazy ? ' loading="lazy"' : '') + ' decoding="async" draggable="false">';
    };
    const priceOf = function (e) { return e.priceText || 'לפי הצעת מחיר'; };

    function dlAttrs(d) {
        if (d.contact) return 'href="' + esc(mailUrl(d.contact)) + '" target="_blank" rel="noopener"';
        if (d.external) return 'href="' + esc(d.url) + '" target="_blank" rel="noopener"';
        return 'href="' + esc(d.url) + '" download="' + esc(d.file || '') + '" rel="noopener"';
    }

    function card(e, words) {
        const paid = e.cat === 'paid', d = !paid && e.downloads.length === 1 ? e.downloads[0] : null;
        return '<article class="card' + (paid ? ' card--paid' : '') + '">' +
            '<div class="card-top">' + icon(e, true) + '<div><h3><a class="hit" href="#app/' + e.id + '">' + mark(e.short, words) + '</a></h3><p class="kind">' + esc(e.kind) + '</p></div></div>' +
            '<p class="card-desc">' + mark(e.brief, words) + '</p>' +
            '<div class="card-foot"><span class="' + (paid ? 'price' : 'size') + '">' + (paid ? esc(priceOf(e)) : d && d.size ? '<bdi>' + esc(d.size) + '</bdi>' : '') + '</span>' +
            (d ? '<a class="btn btn--sm over" ' + dlAttrs(d) + ' aria-label="הורדת ' + esc(e.name) + '">' + ic('download') + 'הורדה</a>'
                : '<span class="btn btn--sm">לפרטים</span>') +
            '</div></article>';
    }
    /* כשנשאר מקום בסוף הרשימה הוא מוקדש לפנייה אישית (הטקסט של תחתית העמוד) */
    const askCard = function () {
        return '<div class="card card--ask"><h3>יש לכם שאלה?</h3><p class="card-desc">מעוניינים בשירות מותאם אישית?</p>' +
            '<div class="card-foot"><a class="btn btn--sm" ' + dlAttrs({ contact: 'פנייה ממרכז ההורדות' }) + '>' + ic('mail') + 'כתבו לי</a></div></div>';
    };
    const group = function (cat, items, words) {
        return '<section class="group group--' + cat + '" aria-labelledby="g-' + cat + '"><h2 id="g-' + cat + '">' + CATS[cat].title + '</h2><div class="grid">' +
            items.map(function (e) { return card(e, words); }).join('') + (!words && cat === 'free' && items.length % 4 ? askCard() : '') + '</div></section>';
    };

    /* ============================================================
       רשימת המוצרים
       ============================================================ */
    const elCatalog = $('#catalog'), elProduct = $('#product'), elPanel = $('#panel');
    const elQ = $('#q'), elClear = $('#q-clear'), elLive = $('#live');
    const state = { cat: 'all', q: '' };

    function renderCatalog() {
        paintCatalog();
        $('.foot-ask').hidden = !!$('.card--ask');
    }
    function paintCatalog() {
        const q = state.q.trim();
        elClear.hidden = !q;
        $$('.cat').forEach(function (b) { b.setAttribute('aria-pressed', String(!q && b.dataset.cat === state.cat)); });
        if (!q) {
            const cats = state.cat === 'all' ? ['paid', 'free'] : [state.cat];
            elPanel.innerHTML = cats.map(function (c) { return group(c, inCat(c)); }).join('');
            elLive.textContent = state.cat === 'all' ? 'כל המוצרים' : CATS[state.cat].title;
            return;
        }
        const r = find(q);
        if (!r.hits.length) {
            elPanel.innerHTML = '<div class="empty"><h2>לא נמצאו תוצאות עבור «' + esc(q) + '»</h2><p>אפשר לנסות מילה אחרת, או לעבור על כל הרשימה.</p>' +
                '<button type="button" class="btn" data-go="all">לכל המוצרים</button></div>';
            elLive.textContent = 'לא נמצאו תוצאות';
            return;
        }
        // הקבוצה שבה ההתאמה הטובה ביותר מוצגת ראשונה
        const cats = ['paid', 'free'].map(function (c) { return [c, r.hits.filter(function (e) { return e.cat === c; })]; })
            .filter(function (x) { return x[1].length; })
            .sort(function (a, b) { return r.hits.indexOf(a[1][0]) - r.hits.indexOf(b[1][0]); });
        elPanel.innerHTML = (r.note ? '<p class="note">' + esc(r.note) + '</p>' : '') + cats.map(function (x) { return group(x[0], x[1], r.words); }).join('');
        elLive.textContent = r.hits.length === 1 ? 'נמצאה תוצאה אחת' : 'נמצאו ' + r.hits.length + ' תוצאות';
    }

    const hashOf = function (cat) { return cat === 'all' ? location.pathname + location.search : '#' + cat; };
    function setCat(cat) {
        state.cat = cat;
        state.q = ''; elQ.value = '';
        history.replaceState(history.state, '', hashOf(cat));
        renderCatalog();
    }
    $('.cats').addEventListener('click', function (ev) {
        const b = ev.target.closest('.cat');
        if (b) setCat(b.dataset.cat);
    });
    elPanel.addEventListener('click', function (ev) {
        const go = ev.target.closest('[data-go]');
        if (go) { setCat(go.dataset.go); elPanel.focus({ preventScroll: true }); }
    });

    let qTimer = 0;
    elQ.addEventListener('input', function () {
        clearTimeout(qTimer);
        qTimer = setTimeout(function () { state.q = elQ.value; renderCatalog(); }, 70);
    });
    function clearSearch() { elQ.value = ''; state.q = ''; renderCatalog(); }
    elClear.addEventListener('click', function () { clearSearch(); elQ.focus(); });
    $('#search-form').addEventListener('submit', function (ev) {
        ev.preventDefault();
        clearTimeout(qTimer);
        state.q = elQ.value;
        renderCatalog();
        if (state.q.trim() && $('.hit', elPanel)) { elQ.blur(); elPanel.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); }
    });
    elQ.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && elQ.value) { ev.preventDefault(); clearSearch(); } });
    document.addEventListener('keydown', function (ev) {
        if (ev.code !== 'Slash' || ev.ctrlKey || ev.metaKey || ev.altKey || elCatalog.hidden || !elV.hidden) return;
        if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) return;
        ev.preventDefault();
        elQ.focus();
        elQ.select();
    });

    /* ============================================================
       עמוד מוצר
       ============================================================ */
    const time = function (t) { t = Math.floor(t); return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); };
    const ratioOf = function (s) { const r = String(s || '16 / 9').split('/').map(parseFloat); return r[0] / r[1]; };
    const pic = function (g) { return typeof g === 'string' ? { src: g } : g; };

    /* צילום מסך או סרטון קצר: כפתור שפותח תצוגה מוגדלת. r הוא היחס בין הרוחב לגובה */
    function shot(g, i, name) {
        const alt = g.alt || (g.video ? 'סרטון: ' + name : name + ', תמונה ' + (i + 1)), r = g.w && g.h ? g.w / g.h : 0;
        return '<button type="button" class="shot" data-src="' + esc(g.src) + '"' + (g.video ? ' data-video' : '') + ' data-alt="' + esc(alt) + '"' + (r ? ' data-r="' + r.toFixed(4) + '"' : '') + ' aria-label="הגדלה: ' + esc(alt) + '">' +
            (g.video ? '<video muted playsinline preload="metadata" src="' + esc(g.src) + '"></video><span class="play play--sm">' + ic('play') + '</span>'
                : '<img src="' + esc(g.src) + '" alt="" decoding="async" draggable="false">') + '</button>';
    }
    /* שורה אחת שבה לכל התמונות אותו גובה */
    function sizeRow(row) {
        const cells = $$('.shot', row);
        let sum = 0, wide = 0;
        cells.forEach(function (c) { const r = parseFloat(c.dataset.r) || .5625; sum += r; wide = Math.max(wide, r); c.style.setProperty('--r', r); });
        row.style.setProperty('--sum', sum.toFixed(4));
        row.style.setProperty('--wide', wide);
        row.style.setProperty('--n', cells.length);
    }

    function heroMedia(e) {
        const p = e.p, g = (p.gallery || []).map(pic);
        if (p.video && !e.edition) {
            const r = ratioOf(p.videoRatio);
            return '<div class="hero-media' + (r < 1 ? ' is-tall' : '') + '"><button type="button" class="film" data-film style="--r:' + r.toFixed(4) + '" aria-label="הפעלת הסרטון: ' + esc(p.videoTitle || 'הדגמה של ' + p.name) + '">' +
                (p.videoPoster ? '<img src="' + esc(p.videoPoster) + '" alt="" decoding="async" draggable="false">' : '') + '<span class="play">' + ic('play') + '</span></button>' +
                (p.videoNote ? '<p class="film-note">' + esc(p.videoNote) + '</p>' : '') + '</div>';
        }
        // תמונה אחת או שתיים נכנסות לכותרת. מיותר מזה נבנית שורה בעמוד עצמו
        if (!g.length || g.length > 2) return '';
        const wide = g.reduce(function (n, x) { return n + (x.w && x.h ? x.w / x.h : 1); }, 0);
        return '<div class="hero-media' + (wide < .8 ? ' is-tall' : '') + '"><div class="shots shots--hero">' + g.map(function (x, i) { return shot(x, i, p.name); }).join('') + '</div></div>';
    }

    function actions(e) {
        const paid = e.cat === 'paid', d = e.downloads[0], many = e.downloads.length > 1, ways = [];
        let main;
        if (paid) {
            main = (e.priceText ? '<b class="price">' + (e.p.showCost ? '<small>עולה</small> ' : '') + esc(e.priceText) + '</b>' : '') +
                '<a class="btn btn--gold" ' + dlAttrs(d) + '>' + (e.priceText ? 'לרכישה' : 'לקבלת הצעת מחיר') + '</a>';
            if (e.p.phone && !e.edition) ways.push('<a href="tel:' + e.p.phone.replace(/\D/g, '') + '">' + ic('call') + '<bdi>' + esc(e.p.phone) + '</bdi></a>');
            ways.push('<button type="button" data-copy="' + MAIL + '" title="העתקת הכתובת">' + ic('mail') + '<bdi>' + MAIL + '</bdi></button>');
            if (e.edition) ways.push('<a href="#app/' + e.p.id + '">לגרסה החינמית' + ic('chev-l') + '</a>');
        } else if (many) {
            main = '<button type="button" class="btn btn--gold" data-to="install">' + ic('download') + 'להורדה ולהתקנה</button>';
        } else if (d) {
            main = '<a class="btn btn--gold" ' + dlAttrs(d) + '>' + ic('download') + 'הורדה חינם</a>';
        } else {
            main = '<a class="btn btn--gold" ' + dlAttrs({ contact: e.name }) + '>' + ic('mail') + 'יצירת קשר</a>';
        }
        if (!paid && e.p.paidEdition) ways.push('<a href="#app/' + e.id + '-full">לגרסה המלאה, ללא מגבלת חילוץ' + ic('chev-l') + '</a>');
        return '<div class="acts">' + main + '</div>' + (ways.length ? '<ul class="ways">' + ways.map(function (w) { return '<li>' + w + '</li>'; }).join('') + '</ul>' : '');
    }

    function facts(e) {
        const d = e.downloads.length === 1 ? e.downloads[0] : {};
        const file = [d.ext, d.size].filter(Boolean).join(', ');
        return '<ul class="facts"><li>' + esc(e.kind) + '</li>' + (file ? '<li><bdi>' + esc(file) + '</bdi></li>' : '') + (e.p.requirements && !e.edition ? '<li>' + esc(e.p.requirements) + '</li>' : '') + '</ul>';
    }

    const tickList = function (items) {
        const long = items.join('').length / items.length > 40;
        return '<ul class="ticks' + (long ? ' is-long' : items.length < 4 ? ' is-few' : '') + '">' + items.map(function (x) { return '<li>' + ic('check') + '<span>' + x + '</span></li>'; }).join('') + '</ul>';
    };
    const para = function (l) { return '<p>' + l + '</p>'; };

    /* הטקסט של המוצר, מחולק לחלקים: כל כותרת משנה פותחת חלק חדש, והוראות ממוספרות עומדות בפני עצמן.
       size: half = טקסט קצר, wide = לכל הרוחב, any = רשימה שמתאימה לשניהם */
    function guideParts(e, lead) {
        const parts = [];
        let g = null;
        const open = function (title, size) { g = { title: title, size: size, html: '' }; parts.push(g); };
        const about = function () { if (!g) open('על ה' + e.type.one, 'half'); };
        (e.p.guide || []).forEach(function (x) {
            if (x.freeOnly && e.edition) return;
            if (x.type === 'steps' && x.steps.every(function (s) { return typeof s.n === 'number'; })) {
                if (!g || g.html) open('איך מתקינים?');
                g.size = 'wide';
                g.id = 'install';
                g.html = '<ol class="steps">' + x.steps.map(function (s) {
                    const d = e.downloads[s.dl], file = d ? [d.ext, d.size].filter(Boolean).join(', ') : '';
                    return '<li><h3>' + s.title + '</h3>' + (s.lines || []).map(para).join('') +
                        (d ? '<a class="btn btn--sm" ' + dlAttrs(d) + '>' + ic(d.icon ? 'external' : 'download') + esc(d.label) + '</a>' + (file ? '<p class="size"><bdi>' + esc(file) + '</bdi></p>' : '') : '') + '</li>';
                }).join('') + '</ol>';
                g = null;
                return;
            }
            if (x.type === 'p') {
                const h = /^<strong>([^<]{2,45})<\/strong>$/.exec(x.text), a = norm(x.text), b = norm(lead);
                if (h) return open(h[1].replace(/:$/, ''), 'any');
                if (b && (b.indexOf(a) !== -1 || a.indexOf(b) !== -1 && a.length - b.length < 24)) return;   // חוזר על התיאור שבראש העמוד
                about();
                g.size = 'half';
                g.html += para(x.text);
                return;
            }
            about();
            const rich = x.type === 'steps' && x.steps.filter(function (s) { return (s.lines || []).length; }).length >= x.steps.length / 2;
            if (rich) {
                g.size = 'wide';
                g.html += '<ul class="feats">' + x.steps.map(function (s) { return '<li>' + ic('check') + '<div><h3>' + s.title + '</h3>' + (s.lines || []).map(para).join('') + '</div></li>'; }).join('') + '</ul>';
            } else g.html += tickList(x.items || x.steps.map(function (s) { return s.title; }));
        });
        return parts.filter(function (x) { return x.html; });
    }

    /* שני חלקים קצרים עומדים זה לצד זה, וכך לא נשאר חצי עמוד ריק. חלק קצר שנשאר לבד נפרס לשני טורים */
    function layout(parts) {
        const odd = parts.filter(function (x) { return x.size === 'half'; }).length % 2;
        const any = parts.filter(function (x) { return x.size === 'any'; });
        any.forEach(function (x, i) { x.size = odd && !i ? 'half' : 'wide'; });
        const half = parts.filter(function (x) { return x.size === 'half'; });
        const sec = function (x, cls) { return '<section class="sec' + (cls || '') + '"' + (x.id ? ' id="' + x.id + '"' : '') + '><h2>' + esc(x.title) + '</h2><div class="prose">' + x.html + '</div></section>'; };
        return parts.map(function (x) {
            const at = half.indexOf(x);
            if (at === -1) return sec(x);
            if (at % 2) return '';
            return half[at + 1] ? '<div class="pair">' + sec(x) + sec(half[at + 1]) + '</div>' : sec(x, ' is-alone');
        }).join('');
    }

    function bodyHtml(e, extra) {
        const p = e.p, main = !e.edition, parts = guideParts(e, leadOf(e));
        const pics = (p.gallery || []).map(pic), inHero = pics.length < 3 && !(p.video && main);
        const row = (inHero ? [] : pics).concat(extra || []);
        const gallery = row.length ? '<section class="sec"><h2>צילומי מסך</h2><div class="shots">' + row.map(function (g, i) { return shot(g, i, p.name); }).join('') + '</div></section>' : '';
        if (p.features && main) {
            parts.unshift({ title: p.featuresTitle || 'מה כלול?', size: 'wide', html: '<ul class="feats">' + p.features.map(function (f) {
                return '<li>' + ic(f.icon || 'check') + '<div><h3>' + esc(f.title) + '</h3>' +
                    (f.t && p.video ? '<button type="button" class="watch" data-film="' + f.t + '" title="צפייה בסרטון" aria-label="צפייה בסרטון: ' + esc(f.title) + '">' + ic('play') + '<bdi>' + time(f.t) + '</bdi></button>' : '') +
                    (f.text ? '<p>' + esc(f.text) + '</p>' : '') + '</div></li>';
            }).join('') + '</ul>' });
        } else if ((e.highlights || []).length) {
            parts.unshift({ title: main ? p.featuresTitle || 'מה כלול?' : 'מה כלול בגרסה המלאה?', size: 'any', html: tickList(e.highlights.map(esc)) });
        }
        // כשיש סרטון בכותרת, קודם ההסבר ואחריו התמונות. בלי סרטון קודם רואים
        return (p.video && main ? layout(parts) + gallery : gallery + layout(parts)) +
            (p.notice && main ? '<p class="callout" role="note">' + ic('warn') + '<span><b>' + esc(p.notice.title) + '</b> ' + esc(p.notice.text) + '</span></p>' : '');
    }
    const leadOf = function (e) { return e.edition ? e.desc : e.p.lead || e.p.headline && e.p.intro || e.p.desc; };

    function renderProduct(e) {
        const media = heroMedia(e);
        elProduct.innerHTML = '<header class="band band--product ' + (media ? 'has-media' : 'band--center') + '"><div class="wrap">' +
            '<a class="back" href="downloads.html" data-back>' + ic('back') + 'כל המוצרים</a><div class="band-in"><div class="who">' + icon(e) +
            '<h1 tabindex="-1">' + esc(e.edition ? e.name : e.p.headline || e.p.name) + '</h1><p class="lead">' + esc(leadOf(e)) + '</p>' +
            actions(e) + facts(e) + '</div>' + media + '</div></div></header>' +
            '<div class="wrap body">' + bodyHtml(e) + '</div>';
        wire(e, elProduct);
        if (e.p.mediaDir) loadMedia(e);
    }

    /* מידות שלא נרשמו בנתונים נקראות מהקובץ עצמו */
    function wire(e, root) {
        $$('.shots', root).forEach(sizeRow);
        $$('.shot:not([data-r])', root).forEach(function (c) {
            const im = $('img', c), v = $('video', c);
            const got = function (w, h) { if (w > 2 && h > 2 && !c.dataset.r) { c.dataset.r = (w / h).toFixed(4); sizeRow(c.parentNode); } };
            if (im) { if (im.complete) got(im.naturalWidth, im.naturalHeight); im.addEventListener('load', function () { got(im.naturalWidth, im.naturalHeight); }); }
            if (v) v.addEventListener('loadedmetadata', function () { got(v.videoWidth, v.videoHeight); });
        });
    }

    /* ---------- מדיה שמעלים לתיקייה: מופיעה בעמוד המוצר בלי לגעת בקוד ---------- */
    const IS_IMG = /\.(jpe?g|png|webp|gif)$/i, IS_VID = /\.(mp4|webm|mov|m4v)$/i;

    function probe(url) {
        return new Promise(function (ok) {
            if (IS_IMG.test(url)) {
                const im = new Image();
                im.onload = function () { ok(true); };
                im.onerror = function () { ok(false); };
                im.src = url;
            } else if (location.protocol === 'file:') ok(false);
            else fetch(url, { method: 'HEAD' }).then(function (r) { ok(r.ok); }, function () { ok(false); });
        });
    }

    async function listMedia(dir) {
        const key = 'rd-media-' + dir;
        try { const c = JSON.parse(sessionStorage.getItem(key)); if (c && Date.now() - c.at < 3e5) return c.files; } catch (x) { }
        let files = null;
        if (location.protocol !== 'file:') {
            try {
                const r = await fetch('https://api.github.com/repos/' + REPO + '/contents/' + dir + '?ref=main');
                if (r.ok) files = (await r.json()).filter(function (f) { return f.type === 'file' && f.size > 0; }).map(function (f) { return f.name; });
                else if (r.status === 404) files = [];
            } catch (x) { }
        }
        if (!files) {
            // אין גישה לרשימת הקבצים: מחפשים לפי השמות המומלצים video.mp4, 1.jpg, 2.jpg...
            files = [];
            if (await probe(dir + '/video.mp4')) files.push('video.mp4');
            for (let n = 1, hit = true; hit && n <= 20; n++) {
                hit = false;
                for (const x of ['jpg', 'png', 'jpeg', 'webp']) {
                    if (await probe(dir + '/' + n + '.' + x)) { files.push(n + '.' + x); hit = true; break; }
                }
            }
        }
        files = files.filter(function (f) { return IS_IMG.test(f) || IS_VID.test(f); }).sort(function (a, b) { return a.localeCompare(b, 'he', { numeric: true }); });
        try { sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), files: files })); } catch (x) { }
        return files;
    }

    async function loadMedia(e) {
        const p = e.p, dir = p.mediaDir, own = (p.gallery || []).map(pic);
        const known = own.map(function (g) { return g.src; }).concat(p.video, p.videoPoster);
        const files = (await listMedia(dir)).filter(function (f) { return known.indexOf(dir + '/' + f) === -1; });
        if (!files.length || current !== e.id) return;
        const path = function (f) { return dir + '/' + encodeURIComponent(f); };
        const more = files.filter(function (f) { return IS_VID.test(f); }).map(function (f) { return { src: path(f), video: true }; })
            .concat(files.filter(function (f) { return IS_IMG.test(f); }).map(function (f, i) { return { src: path(f), alt: e.name + ', תמונה ' + (own.length + i + 1) }; }));
        $('.body', elProduct).innerHTML = bodyHtml(e, more);
        wire(e, $('.body', elProduct));
    }

    /* ---------- פעולות בעמוד המוצר ---------- */
    function toast(msg) {
        const t = $('#toast');
        t.textContent = msg;
        t.classList.add('is-on');
        clearTimeout(toast.t);
        toast.t = setTimeout(function () { t.classList.remove('is-on'); }, 2600);
    }
    function copy(text, msg) {
        const old = function () {
            const a = document.createElement('textarea');
            a.value = text;
            a.style.cssText = 'position:fixed;opacity:0';
            document.body.appendChild(a);
            a.select();
            try { document.execCommand('copy'); } catch (x) { }
            a.remove();
            toast(msg);
        };
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { toast(msg); }, old);
        else old();
    }

    elProduct.addEventListener('click', function (ev) {
        const e = BY_ID[current], at = function (s) { return ev.target.closest(s); };
        let b;
        if ((b = at('[data-copy]'))) return copy(b.dataset.copy, 'כתובת המייל הועתקה');
        if ((b = at('[data-film]'))) return openViewer([{ src: e.p.video, video: true, r: ratioOf(e.p.videoRatio), poster: e.p.videoPoster, alt: e.p.videoTitle || 'הדגמה של ' + e.p.name }], 0, b, parseFloat(b.dataset.film) || 0);
        if ((b = at('.shot'))) {
            const all = $$('.shot', elProduct);
            return openViewer(all.map(function (s) { return { src: s.dataset.src, video: 'video' in s.dataset, r: parseFloat(s.dataset.r) || 16 / 9, alt: s.dataset.alt, from: $('img', s) }; }), all.indexOf(b), b);
        }
        if ((b = at('[data-to]'))) return $('#' + b.dataset.to).scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        if (at('[data-back]')) {
            ev.preventDefault();
            if (history.state && history.state.inside) history.back();
            else { history.pushState(null, '', hashOf('all')); route(); }
        }
    });

    /* ============================================================
       תצוגה מוגדלת: תמונות וסרטונים, תמיד בגודל שנכנס למסך.
       כפתור «אחורה» של הדפדפן או של הטלפון סוגר אותה
       ============================================================ */
    const elV = $('#viewer'), elStage = $('#v-stage');
    const V = { list: [], i: 0, from: null };

    function show(i, t) {
        const n = V.list.length, g = V.list[V.i = (i + n) % n];
        const cap = '<figcaption><span>' + esc(g.alt) + '</span>' + (n > 1 ? '<bdi>' + (V.i + 1) + ' / ' + n + '</bdi>' : '') + '</figcaption>';
        if (g.video) {
            elStage.innerHTML = '<video controls playsinline preload="auto" style="--r:' + g.r + '" src="' + esc(g.src) + '"' + (g.poster ? ' poster="' + esc(g.poster) + '"' : '') + ' aria-label="' + esc(g.alt) + '"></video>' + cap;
            const v = $('video', elStage), play = function () { const r = v.play(); if (r && r.catch) r.catch(function () { }); };
            if (t) v.addEventListener('loadedmetadata', function () { v.currentTime = t; }, { once: true });
            play();
        } else elStage.innerHTML = '<img src="' + esc(g.from && (g.from.currentSrc || g.from.src) || g.src) + '" alt="' + esc(g.alt) + '" draggable="false">' + cap;
    }
    function openViewer(list, i, from, t) {
        V.list = list;
        V.from = from;
        $$('[data-v=prev],[data-v=next]', elV).forEach(function (b) { b.hidden = list.length < 2; });
        elV.hidden = false;
        document.documentElement.classList.add('is-locked');
        history.pushState({ viewer: true, inside: !!(history.state && history.state.inside) }, '');
        show(i, t);
        $('.v-close').focus();
    }
    function hideViewer() {
        if (elV.hidden) return;
        elV.hidden = true;
        elStage.innerHTML = '';
        document.documentElement.classList.remove('is-locked');
        if (V.from && V.from.isConnected) V.from.focus({ preventScroll: true });
    }
    const closeViewer = function () { if (history.state && history.state.viewer) history.back(); else hideViewer(); };
    elV.addEventListener('click', function (ev) {
        const b = ev.target.closest('[data-v]');
        if (b) return b.dataset.v === 'close' ? closeViewer() : show(V.i + (b.dataset.v === 'next' ? 1 : -1));
        if (!ev.target.closest('img, video, figcaption')) closeViewer();
    });
    document.addEventListener('keydown', function (ev) {
        if (elV.hidden) return;
        if (ev.key === 'Escape') closeViewer();
        else if (V.list.length > 1 && ev.key === 'ArrowLeft') show(V.i + 1);
        else if (V.list.length > 1 && ev.key === 'ArrowRight') show(V.i - 1);
        else if (ev.key === 'Tab') {
            const f = $$('button, video', elV).filter(function (b) { return !b.hidden; });
            const k = f.indexOf(document.activeElement);
            ev.preventDefault();
            f[(k + (ev.shiftKey ? -1 : 1) + f.length) % f.length].focus();
        }
    });
    let tx = null;
    elV.addEventListener('touchstart', function (ev) { tx = ev.touches.length === 1 && !ev.target.closest('video') ? ev.touches[0].clientX : null; }, { passive: true });
    elV.addEventListener('touchend', function (ev) {
        if (tx === null || V.list.length < 2) return;
        const dx = ev.changedTouches[0].clientX - tx;
        tx = null;
        // בעברית התמונה הבאה נמצאת משמאל, ולכן מחליקים ימינה
        if (Math.abs(dx) > 45) show(V.i + (dx > 0 ? 1 : -1));
    }, { passive: true });

    /* ============================================================
       ניווט: הכול, #paid, #free, #app/<מזהה> — עם כפתור «אחורה» ומיקום גלילה
       ============================================================ */
    let current = null, saved = { y: 0, id: null };

    document.addEventListener('click', function (ev) {
        const a = ev.target.closest('a[href^="#app/"]');
        if (!a || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.button) return;
        ev.preventDefault();
        if (!current) saved = { y: window.pageYOffset, id: a.getAttribute('href').slice(5) };
        history.pushState({ inside: true }, '', a.getAttribute('href'));
        route();
    });

    function route() {
        const h = decodeURIComponent(location.hash.slice(1));
        const e = h.indexOf('app/') === 0 ? BY_ID[h.slice(4)] : null;
        if (e) {
            if (current === e.id && !elProduct.hidden) return;
            const from = current;
            current = e.id;
            elCatalog.hidden = true;
            elProduct.hidden = false;
            renderProduct(e);
            $('.foot-ask').hidden = false;
            document.title = e.name + ' | ' + SITE_TITLE;
            jump(0);
            if (from !== null || history.state) $('h1', elProduct).focus({ preventScroll: true });
            return;
        }
        const prev = current;
        current = null;
        elProduct.hidden = true;
        elProduct.innerHTML = '';
        elCatalog.hidden = false;
        document.title = SITE_TITLE;
        if (h === 'free' || h === 'paid') state.cat = h;
        else if (!state.q) state.cat = 'all';
        renderCatalog();
        if (prev !== null) {
            jump(saved.id === prev ? saved.y : 0);
            const link = $('.hit[href="#app/' + prev + '"]', elPanel);
            if (link) link.focus({ preventScroll: true });
        }
    }
    /* מעבר מיידי, בלי הגלילה החלקה של שאר העמוד */
    const jump = function (y) { window.scrollTo({ top: y, left: 0, behavior: 'instant' }); };
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.addEventListener('popstate', function () {
        if (!elV.hidden) return hideViewer();
        route();
    });

    // «מרכז ההורדות» בסרגל העליון: העמוד שבו נמצא הכול
    $('[data-home]').addEventListener('click', function (ev) {
        ev.preventDefault();
        state.q = ''; elQ.value = '';
        if (current) { history.pushState(null, '', hashOf('all')); saved.id = null; route(); }
        else setCat('all');
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });

    /* ---------- מצב כהה ---------- */
    const elTheme = $('#theme');
    function paintTheme() {
        const dark = document.documentElement.classList.contains('dark');
        elTheme.innerHTML = ic(dark ? 'sun' : 'moon');
        elTheme.title = dark ? 'מעבר למצב בהיר' : 'מעבר למצב כהה';
        elTheme.setAttribute('aria-label', elTheme.title);
    }
    elTheme.addEventListener('click', function () {
        const dark = document.documentElement.classList.toggle('dark');
        try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (x) { }
        paintTheme();
    });

    $$('a[data-contact]').forEach(function (a) { a.href = mailUrl(a.dataset.contact); });
    paintTheme();
    route();
})();
