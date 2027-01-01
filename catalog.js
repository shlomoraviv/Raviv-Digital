/* ============================================================
   מרכז ההורדות — קטלוג, חיפוש, עמודי מוצר ומדיה
   הנתונים עצמם נמצאים ב-apps-data.js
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
        version: { one: 'גרסה לנגן', many: 'גרסאות' },
        site: { one: 'אתר', many: 'אתרים' },
        script: { one: 'סקריפט', many: 'סקריפטים' }
    };
    const CATS = {
        paid: { title: 'תוכנות בתשלום' },
        free: { title: 'אפליקציות חינמיות' }
    };
    const SHAPES = ['cookie', 'clover', 'flower', 'penta', 'sunny', 'squircle', 'burst'];
    const TONES = ['blue', 'gold', 'green', 'violet', 'rose', 'sky'];

    const $ = function (s, r) { return (r || document).querySelector(s); };
    const $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
    const esc = function (s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    };
    const ic = function (n, cls) { return '<svg class="i' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; };
    const shape = function (n) { return '<svg aria-hidden="true"><use href="#s-' + n + '"/></svg>'; };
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
        if (el.tagName === 'VIDEO') el.load();
    }
    document.addEventListener('error', function (e) {
        const t = e.target;
        if (!t || !/^(IMG|VIDEO)$/.test(t.tagName)) return;
        const cell = t.dataset.cdn && t.closest('.cell');
        if (cell) dropCell(cell); else useCdn(t);
    }, true);

    /* סינון אינטרנט מציג נקודה ריקה במקום תמונה שעוד לא נבדקה. ההחלטה שלו נשארת בתוקף:
       במקום אייקון מופיע סמל כללי של סוג המוצר, וצילום מסך יורד מהשורה עד הביקור הבא */
    document.addEventListener('load', function (e) {
        const t = e.target;
        if (t.tagName !== 'IMG' || !t.naturalWidth || t.naturalWidth > 2 || t.naturalHeight > 2 || t.id) return;
        const cell = t.closest('.cell'), pic = t.closest('.item-pic');
        if (cell) dropCell(cell);
        else if (t.dataset.k) t.src = typeIcon(t.dataset.k);
        else if (pic) pic.innerHTML = art(BY_ID[pic.dataset.id]);
    }, true);
    const typeIcon = function (k) {
        const d = $('#i-' + (TYPES[k] ? k : 'app') + ' path').getAttribute('d');
        return 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="-430 -1390 1820 1820"><path fill="#1a3263" d="M-430-1390h1820V430H-430z"/><path fill="#fff" d="' + d + '"/></svg>');
    };

    /* תמונה שאי אפשר להציג יורדת מהגלריה, והשאר מסתדרות מחדש */
    function dropCell(cell) {
        const card = cell.closest('.card'), e = BY_ID[current];
        cell.remove();
        if (!e || !card) return;
        if (!$('.cell', card)) card.remove();
        fit();
    }
    window.addEventListener('load', function () {
        $$('img').forEach(function (im) { if (im.complete && !im.naturalWidth) useCdn(im); });
    });

    /* ============================================================
       הקטלוג: כל מוצר פעם אחת, ומהדורה בתשלום של מוצר חינמי גם בקטגוריית התשלום
       ============================================================ */
    const LIST = [];
    const BY_ID = {};
    SOFTWARES.forEach(function (p) {
        LIST.push({ id: p.id, cat: p.price === 'paid' ? 'paid' : 'free', p: p, name: p.name, brief: p.brief || p.desc, lead: p.lead, features: p.features || [], badge: p.badge, downloads: p.downloads || [], priceText: p.priceText });
        if (p.paidEdition) {
            const e = p.paidEdition;
            LIST.push({ id: p.id + '-full', cat: 'paid', edition: true, p: p, name: e.name, brief: e.brief || e.desc, lead: e.brief, features: e.features || [], badge: e.badge, downloads: [e.cta], priceText: e.priceText });
        }
    });
    LIST.forEach(function (e, i) {
        e.order = (e.p.flag && !e.edition ? 0 : e.edition ? 2 : 1) * 100 + i;
        e.type = TYPES[e.p.type] || TYPES.app;
        e.kind = e.p.kind || e.type.one;
        e.short = !e.edition && e.p.short || e.name.split(/ [-—] /)[0];
        e.shape = SHAPES[i % SHAPES.length];
        e.tone = 't-' + (e.p.tone || TONES[i % TONES.length]);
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
            e.features.map(function (f) { return f.title + ' ' + (f.text || ''); }),
            (p.guide || []).map(function (g) { return g.text || (g.items && g.items.join(' ')) || (g.steps || []).map(function (s) { return s.title + ' ' + (s.lines || []).join(' '); }).join(' '); }),
            [p.headline, p.intro]
        ).join(' ');
        const mk = function (s) { const t = ' ' + norm(s); return { t: t, j: t.replace(/ /g, '') }; };
        e.idx = [
            [mk(e.name), 60],
            [mk((p.tags || []).join(' ') + ' ' + (p.keywords || '') + ' ' + e.type.one + ' ' + e.type.many + ' ' + e.kind + ' ' + CATS[e.cat].title), 34],
            [mk(e.brief + ' ' + (e.edition ? p.paidEdition : p).desc), 20],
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
       כרטיסים
       ============================================================ */
    const img = function (e, eager) {
        return '<img class="ic" data-k="' + e.p.type + '" src="' + esc(e.p.iconImg) + '" width="128" height="128" alt=""' + (eager ? '' : ' loading="lazy"') + ' decoding="async" draggable="false">';
    };
    const art = function (e) { return '<div class="art">' + shape(e.shape) + img(e, true) + '</div>'; };
    const price = function (e) {
        const text = e.cat === 'paid' ? e.priceText : 'חינם';
        return text ? '<p class="price">' + (e.p.showCost && current ? '<small>עולה</small> ' : '') + esc(text) + '</p>' : '';
    };

    /* כמה עמודות תופס כל פריט ברשת של c עמודות, כדי שלא יישאר מקום ריק בסוף */
    function spans(n, c) {
        const out = [], need = (c - n % c) % c;
        for (let i = 0; i < n; i++) out.push(1);
        if (n === 1) out[0] = c;
        else if (need) { out[0] += 1; out[n - 1] += need - 1; }
        return out;
    }
    const spanVars = function (n) {
        const a = spans(n, 4), b = spans(n, 3), c = spans(n, 2);
        return function (i) { return '--n4:' + a[i] + ';--n3:' + b[i] + ';--n2:' + c[i]; };
    };

    function dlAttrs(d) {
        if (d.contact) return 'href="' + esc(mailUrl(d.contact)) + '" target="_blank" rel="noopener"';
        if (d.external) return 'href="' + esc(d.url) + '" target="_blank" rel="noopener"';
        return 'href="' + esc(d.url) + '" download="' + esc(d.file || '') + '" rel="noopener"';
    }

    function paidCard(e, words, css) {
        return '<article class="tile ' + e.tone + '" style="' + css + '"><div class="tile-in">' + art(e) +
            '<div class="tile-side">' + (e.badge ? '<span class="new">' + esc(e.badge.text) + '</span>' : '') + price(e) + '</div>' +
            '<div class="tile-tx"><h3><a class="hit" href="#app/' + e.id + '">' + mark(e.short, words) + '</a></h3><p class="tile-desc">' + mark(e.brief, words) + '</p></div>' +
            '<div class="acts"><span class="btn">' + (e.priceText ? 'לרכישה' : 'להצעת מחיר') + '</span>' +
            (e.p.video && !e.edition ? '<a class="btn btn--light over" href="#app/' + e.id + '" data-play aria-label="צפייה בהדגמה של ' + esc(e.name) + '">' + ic('play') + 'הדגמה</a>' : '') +
            '</div></div></article>';
    }

    /* התמונה מוצגת (ונטענת) רק בכרטיס רחב */
    function picture(e) {
        const g = (e.p.gallery || [])[0], src = e.p.videoPoster || (g && (g.src || g));
        return '<div class="item-pic" data-id="' + e.id + '">' + (src ? '<img src="' + esc(src) + '" alt="" loading="lazy" decoding="async" draggable="false">' : art(e)) + '</div>';
    }

    function freeCard(e, words, css) {
        const d = e.downloads.length === 1 ? e.downloads[0] : null;
        return '<article class="item ' + e.tone + '" style="' + css + '"><div class="item-in"><div class="item-tx">' +
            '<div class="item-top">' + img(e) + '<div><h3><a class="hit" href="#app/' + e.id + '">' + mark(e.short, words) + '</a></h3><p class="kind">' + esc(e.kind) + '</p></div></div>' +
            '<p>' + mark(e.brief, words) + '</p>' +
            '<div class="item-foot">' +
            (d ? '<a class="btn btn--tonal over" ' + dlAttrs(d) + ' aria-label="הורדת ' + esc(e.name) + '">' + ic('download') + 'הורדה</a>' + (d.size ? '<bdi>' + esc(d.size) + '</bdi>' : '')
                : e.downloads.length ? '<span class="btn btn--tonal">' + ic('download') + 'הורדה</span>'
                    : '<a class="btn btn--tonal over" ' + dlAttrs({ contact: e.name }) + '>' + ic('mail') + 'יצירת קשר</a>') +
            '<span class="go">' + ic('chev-l') + '</span></div></div>' + picture(e) + '</div></article>';
    }

    const grid = function (cat, items, words) {
        const css = spanVars(items.length);
        return '<div class="grid grid--' + cat + '">' + items.map(function (e, i) { return (cat === 'paid' ? paidCard : freeCard)(e, words, css(i)); }).join('') + '</div>';
    };
    const results = function (n) { return n === 1 ? 'תוצאה אחת' : n + ' תוצאות'; };

    /* ============================================================
       תצוגת הקטלוג
       ============================================================ */
    const elCatalog = $('#catalog'), elProduct = $('#product'), elPanel = $('#panel'), elShelf = $('#shelf');
    const elQ = $('#q'), elClear = $('#q-clear'), elLive = $('#live'), elNav = $('#bar');
    const state = { cat: 'all', type: 'all', q: '' };

    /* המדף: כל מוצר פעם אחת. תוך כדי חיפוש נשארים בולטים רק המתאימים */
    const SHELF = LIST.filter(function (e) { return !e.edition; });
    elShelf.style.setProperty('--n', Math.ceil(SHELF.length / 2));
    elShelf.innerHTML = SHELF.map(function (e) {
        return '<a class="' + e.tone + '" href="#app/' + e.id + '" data-id="' + e.id + '" title="' + esc(e.name) + '" aria-label="' + esc(e.name) + '">' + shape(e.shape) + img(e, true) + '</a>';
    }).join('');
    function paintShelf(hits) {
        $$('a', elShelf).forEach(function (a) {
            const on = !!hits && hits.some(function (e) { return e.p.id === a.dataset.id; });
            a.classList.toggle('is-hit', on);
            a.classList.toggle('is-out', !!hits && !on);
        });
    }

    function renderTabs(hits) {
        $('.cats').classList.toggle('is-all', !hits && state.cat === 'all');
        $$('.cat').forEach(function (b) { b.setAttribute('aria-pressed', !hits && state.cat === b.dataset.cat ? 'true' : 'false'); });
        paintShelf(hits);
    }

    const head = function (cat, extra, side) {
        return '<div class="head"><h2>' + CATS[cat].title + (extra ? '<span>' + extra + '</span>' : '') + '</h2>' + (side || '') + '</div>';
    };

    function chips(items) {
        const types = Object.keys(TYPES).filter(function (t) { return items.some(function (e) { return e.p.type === t; }); });
        if (types.length < 2) return '';
        const one = function (k, label, icon) {
            return '<button type="button" class="chip" data-type="' + k + '" aria-pressed="' + (state.type === k) + '">' + ic(state.type === k ? 'check' : icon) + esc(label) + '</button>';
        };
        return '<div class="chips" role="group" aria-label="סינון לפי סוג">' + one('all', 'הכול', 'check') +
            types.map(function (t) { return one(t, TYPES[t].many, t); }).join('') + '</div>';
    }

    function renderCatalog(animate) {
        const q = state.q.trim();
        elClear.hidden = !q;
        if (!q) {
            const free = inCat('free'), some = state.type === 'all' ? free : free.filter(function (e) { return e.p.type === state.type; });
            elPanel.innerHTML =
                (state.cat === 'free' ? '' : head('paid') + grid('paid', inCat('paid'))) +
                (state.cat === 'paid' ? '' : head('free', '', chips(free)) + grid('free', some));
            renderTabs(null);
            elLive.textContent = state.cat === 'all' ? 'כל המוצרים' : CATS[state.cat].title;
        } else {
            const r = find(q);
            const by = function (c) { return r.hits.filter(function (e) { return e.cat === c; }); };
            const paid = by('paid'), free = by('free');
            let html = r.note ? '<p class="note">' + esc(r.note) + '</p>' : '';
            if (r.hits.length) {
                const parts = [['paid', paid], ['free', free]].filter(function (x) { return x[1].length; });
                // הקבוצה שבה ההתאמה הטובה ביותר מוצגת ראשונה
                parts.sort(function (a, b) { return r.hits.indexOf(a[1][0]) - r.hits.indexOf(b[1][0]); });
                html += parts.map(function (x) { return head(x[0], results(x[1].length)) + grid(x[0], x[1], r.words); }).join('');
            } else {
                html += '<div class="empty"><h2>לא נמצאו תוצאות עבור «' + esc(q) + '»</h2>' +
                    '<div><button type="button" class="btn" data-go="all">לכל המוצרים</button></div></div>';
            }
            elPanel.innerHTML = html;
            renderTabs(r.hits);
            elLive.textContent = r.hits.length ? (r.hits.length === 1 ? 'נמצאה תוצאה אחת' : 'נמצאו ' + r.hits.length + ' תוצאות') : 'לא נמצאו תוצאות';
        }
        if (animate && !reduced) {
            elPanel.classList.remove('is-in');
            void elPanel.offsetWidth;
            elPanel.classList.add('is-in');
        }
    }

    const hashOf = function (cat) { return cat === 'all' ? location.pathname + location.search : '#' + cat; };
    function setCat(cat) {
        state.cat = cat;
        state.q = ''; elQ.value = ''; state.type = 'all';
        history.replaceState(history.state, '', hashOf(cat));
        renderCatalog(true);
    }

    // לחיצה על הכפתור הנבחר מחזירה לתצוגת הכול
    $('.cats').addEventListener('click', function (ev) {
        const b = ev.target.closest('.cat');
        if (b) setCat(b.getAttribute('aria-pressed') === 'true' ? 'all' : b.dataset.cat);
    });
    elPanel.addEventListener('click', function (ev) {
        const chip = ev.target.closest('[data-type]');
        if (chip) {
            state.type = chip.dataset.type;
            renderCatalog(true);
            const again = $('.chips [data-type="' + state.type + '"]');
            if (again) again.focus({ preventScroll: true });
            return;
        }
        const go = ev.target.closest('[data-go]');
        if (go) {
            setCat(go.dataset.go);
            elPanel.focus({ preventScroll: true });
            if (elPanel.getBoundingClientRect().top < 0) elPanel.scrollIntoView({ block: 'start' });
        }
    });

    let qTimer = 0;
    elQ.addEventListener('input', function () {
        clearTimeout(qTimer);
        qTimer = setTimeout(function () {
            const had = !!state.q.trim();
            state.q = elQ.value;
            renderCatalog(had !== !!state.q.trim());
        }, 70);
    });
    function clearSearch() { elQ.value = ''; state.q = ''; renderCatalog(true); }
    elClear.addEventListener('click', function () { clearSearch(); elQ.focus(); });
    $('#search-form').addEventListener('submit', function (ev) {
        ev.preventDefault();
        clearTimeout(qTimer);
        state.q = elQ.value;
        renderCatalog(false);
        const first = $('.hit', elPanel);
        if (state.q.trim() && first) { elQ.blur(); elPanel.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); }
    });
    elQ.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && elQ.value) { ev.preventDefault(); clearSearch(); } });
    document.addEventListener('keydown', function (ev) {
        if (ev.ctrlKey || ev.metaKey || ev.altKey || elCatalog.hidden || !elLb.hidden) return;
        if (ev.code !== 'Slash' || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) return;
        ev.preventDefault();
        elQ.focus();
        elQ.select();
    });

    /* ============================================================
       עמוד מוצר
       ============================================================ */
    const time = function (t) { t = Math.floor(t); return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); };
    const section = function (title, body, cls) {
        return '<section class="sec ' + (cls || '') + '" aria-label="' + esc(title) + '">' + body + '</section>';
    };

    /* סרטון אנכי, למשל '9 / 16' */
    const isTall = function (ratio) { const r = String(ratio || '').split('/').map(parseFloat); return r[0] < r[1]; };

    function playerHtml(src, poster, title, ratio) {
        return '<div class="player' + (isTall(ratio) ? ' is-tall' : '') + '"' + (ratio ? ' data-r="' + (parseFloat(ratio) / parseFloat(ratio.split('/')[1])).toFixed(4) + '"' : '') + (ratio ? ' style="aspect-ratio:' + esc(ratio) + '"' : '') + '><video playsinline preload="' + (poster ? 'none' : 'metadata') + '" src="' + esc(src) + '"' + (poster ? ' poster="' + esc(poster) + '"' : '') + ' aria-label="' + esc(title) + '"></video>' +
            '<button type="button" class="play" aria-label="הפעלת הסרטון">' + ic('play') + '</button></div>';
    }
    /* פריט בגלריה: { src, alt, w, h } או { src, video: true }. בלי מידות, הן נקראות מהקובץ אחרי שנטען */
    function shotsHtml(list, name) {
        const items = list.map(function (g, i) {
            if (typeof g === 'string') g = { src: g };
            return { src: g.src, w: g.w, h: g.h, video: g.video, alt: g.alt || name + ', תמונה ' + (i + 1) };
        });
        return '<div class="shots-wrap"><div class="shots" role="group" aria-label="צילומי מסך של ' + esc(name) + '">' + items.map(function (g) {
            const r = g.w && g.h ? (g.w / g.h).toFixed(4) : '';
            return '<div class="cell"' + (r ? ' data-r="' + r + '" data-w="' + g.w + '" style="--r:' + r + '"' : '') + '>' + (g.video ? playerHtml(g.src, '', 'סרטון: ' + name) :
                '<button type="button" class="shot" aria-label="הגדלה: ' + esc(g.alt) + '"><img src="' + esc(g.src) + '" alt="' + esc(g.alt) + '" decoding="async" draggable="false"></button>') + '</div>';
        }).join('') + '</div>' +
            '<button type="button" class="arrow arrow--prev" data-dir="-1" aria-label="לתמונות הקודמות" hidden>' + ic('chev-r') + '</button>' +
            '<button type="button" class="arrow arrow--next" data-dir="1" aria-label="לתמונות הבאות" hidden>' + ic('chev-l') + '</button></div>';
    }

    /* מה המוצר עושה: אריח לכל יכולת. כשיש סרטון, לחיצה על האריח מדלגת לרגע שבו רואים אותה */
    function featsHtml(e) {
        const film = e.p.video && !e.edition;
        return '<h2>' + esc(!e.edition && e.p.featuresTitle || 'מה כלול?') + '</h2><ul class="feats">' + e.features.map(function (f, i) {
            const seen = f.t && film, inner = '<span class="badge">' + shape(SHAPES[i % SHAPES.length]) + ic(f.icon || 'check') + (seen ? ic('play', 'i-go') : '') + '</span><span class="f-tx"><b>' + esc(f.title) + '</b>' + (f.text ? '<small>' + esc(f.text) + '</small>' : '') + '</span>';
            return '<li class="t-' + TONES[i % TONES.length] + '">' + (seen ? '<button type="button" class="f" data-t="' + f.t + '" title="צפייה בסרטון">' + inner + '</button>' : '<div class="f">' + inner + '</div>') + '</li>';
        }).join('') + '</ul>';
    }

    /* הוראות: שלבים ממוספרים, והקובץ שמורידים בכל שלב נמצא בתוכו */
    function stepsHtml(e) {
        return '<h2>איך מתקינים?</h2><ol class="flow' + (e.p.steps.length > 4 ? ' is-long' : '') + '">' + e.p.steps.map(function (x, i) {
            const d = e.downloads[x.dl], file = d ? [d.ext, d.size].filter(Boolean).join(' ') : '';
            return '<li class="t-' + TONES[i % TONES.length] + '"><span class="badge">' + shape(SHAPES[i % SHAPES.length]) + '<b>' + (i + 1) + '</b></span><div><h3>' + x.title + '</h3><p>' + x.text + '</p>' +
                (d ? '<a class="btn btn--tonal" ' + dlAttrs(d) + '>' + ic(d.icon || 'download') + esc(d.label) + (file ? '<small><bdi>' + esc(file) + '</bdi></small>' : '') + '</a>' : '') + '</div></li>';
        }).join('') + '</ol>';
    }

    /* הקופסה הלבנה: מחיר, כפתור אחד, ודרכי קשר */
    function buyBox(e) {
        const paid = e.cat === 'paid', p = e.p, d = e.downloads[0], many = e.downloads.length > 1;
        const file = !paid && d && !many ? [d.ext, d.size].filter(Boolean).join(' ') : '';
        const main = paid ? '<a class="btn" ' + dlAttrs(d) + '>' + (e.priceText ? 'לרכישה' : ic('mail') + 'להצעת מחיר') + '</a>'
            : many ? '<button type="button" class="btn" data-to="steps">' + ic('download') + 'הורדה</button>'
                : d ? '<a class="btn" ' + dlAttrs(d) + '>' + ic('download') + 'הורדה</a>'
                    : '<a class="btn" ' + dlAttrs({ contact: e.name }) + '>' + ic('mail') + 'יצירת קשר</a>';
        return '<aside class="buy" aria-label="' + (paid ? 'רכישה' : 'הורדה') + '"><div class="buy-main">' + price(e) + main + '</div>' +
            (file ? '<p class="buy-file"><bdi>' + esc(file) + '</bdi></p>' : '') +
            (p.phone && !e.edition ? '<a class="btn btn--tonal" href="tel:' + p.phone.replace(/\D/g, '') + '" aria-label="חיוג להזמנה: ' + esc(p.phone) + '">' + ic('call') + '<bdi dir="ltr">' + esc(p.phone) + '</bdi></a>' : '') +
            (paid || !d ? '<button type="button" class="copy" data-copy="' + MAIL + '" aria-label="העתקת כתובת המייל"><bdi>' + MAIL + '</bdi>' + ic('copy') + '</button>' : '') +
            (!paid && p.paidEdition ? '<a class="up" href="#app/' + e.id + '-full">' + ic('paid') + '<b>הגרסה המלאה</b>' + ic('chev-l') + '</a>' : '') + '</aside>';
    }

    const bag = { io: null, ro: null };

    /* גוף העמוד. media: סרטונים ותמונות שנמצאו בתיקיית המוצר */
    function bodyHtml(e, media) {
        const p = e.p, main = !e.edition, pics = media || p.gallery || [], tall = main && isTall(p.videoRatio);
        const film = main && p.video ? section(p.videoTitle || 'סרטון הדגמה', playerHtml(p.video, p.videoPoster, p.videoTitle || 'סרטון הדגמה: ' + p.name, p.videoRatio), 'card card--tint is-film') : '';
        const shots = pics.length ? section('צילומי מסך', shotsHtml(pics, p.name), 'card card--tint') : '';
        const feats = e.features.length ? section('מה המוצר עושה', featsHtml(e), 'has-feats') : '';
        const poster = '<div class="card card--tint is-poster" aria-hidden="true"><div class="poster">' + ['flower', 'sunny', 'squircle', 'cookie'].map(function (n, i) { return '<span class="bit bit-' + i + '">' + shape(n) + '</span>'; }).join('') + art(e) + '</div></div>';
        return (tall ? '<div class="pair has-tall"><div class="pair-a">' + film + '</div><div class="pair-b">' + feats + shots + '</div></div>'
            : '<div class="duo">' + (film ? film + feats : feats + (shots || (media ? '' : poster))) + '</div>' + (film ? shots : '')) +
            (main && p.steps ? '<section class="sec has-flow" id="steps" aria-label="הוראות התקנה">' + stepsHtml(e) + '</section>' : '') +
            (main && p.notice ? '<div class="warn" role="note"><span class="badge">' + shape('squircle') + ic('warn') + '</span><div><b>' + esc(p.notice.title) + '</b><p>' + esc(p.notice.text) + '</p></div></div>' : '');
    }

    function renderProduct(e) {
        const p = e.p, paid = e.cat === 'paid';
        const title = e.edition ? e.name : p.headline || e.short;

        let html = '<div class="' + e.tone + '"><header class="p-head">' +
            '<div class="p-nav"><a href="downloads.html" data-back>' + ic('back') + 'מרכז ההורדות</a></div>' + art(e) +
            '<div class="p-id"><h1 tabindex="-1"' + (title.length > 24 ? ' class="is-long"' : '') + '>' + esc(title) + '</h1>' +
            '<p class="kind">' + esc(e.kind) + (p.requirements && !e.edition ? '<span class="req">' + ic('lock') + esc(p.requirements) + '</span>' : '') + '</p></div>' +
            '<div class="p-about">' + (e.lead ? '<p class="p-lead">' + esc(e.lead) + '</p>' : '') + '</div>' +
            buyBox(e) + '</header><div class="p-body">' + bodyHtml(e) + '</div></div>';

        const main = e.downloads[0];
        if (main) {
            html += '<div class="dock" id="dock"><div>' + img(e, true) + '<p><b>' + esc(e.short) + '</b>' + esc(paid ? e.priceText || '' : 'חינם') + '</p>' +
                (e.downloads.length > 1 ? '<button type="button" class="btn" data-to="steps">הורדה</button>' : '<a class="btn" ' + dlAttrs(main) + '>' + (!main.contact ? 'הורדה' : e.priceText ? 'לרכישה' : 'להצעת מחיר') + '</a>') + '</div></div>';
        }
        elProduct.innerHTML = html;
        document.body.classList.toggle('has-dock', !!main);
        wireBody(e);
        if (bag.io) bag.io.disconnect();
        const bar = $('#dock'), buy = $('.buy', elProduct);
        if (bar && 'IntersectionObserver' in window) {
            bag.io = new IntersectionObserver(function (es) { bar.classList.toggle('is-on', !es[0].isIntersecting && es[0].boundingClientRect.top < 0); });
            bag.io.observe(buy);
        }
        if (p.mediaDir) loadMedia(e);
    }

    /* ============================================================
       פריסה: הסרטון או התמונות עומדים לצד היכולות, באותו גובה בדיוק, ובגודל שנכנס למסך אחד
       ============================================================ */
    const GAP = 18, SHOT_GAP = 12, TILE_GAP = 10;

    const ratios = function (box) { return $$('.cell', box).map(function (c) { return parseFloat(c.dataset.r) || 0; }); };
    const pad = function (el, a, b) { const c = getComputedStyle(el); return parseFloat(c['padding' + a]) + parseFloat(c['padding' + b]); };
    const padX = function (el) { return pad(el, 'Left', 'Right'); };

    /* שורה אחת של תמונות באותו גובה */
    const rowHeight = function (rs, width) { return (width - (rs.length - 1) * SHOT_GAP) / rs.reduce(function (a, b) { return a + b; }, 0); };
    function setRow(box, rs, h) {
        $('.shots', box).className = 'shots is-rows';
        $$('.cell', box).forEach(function (c, i) {
            c.style.height = '';
            c.style.setProperty('--cw', (Math.floor(h * rs[i] * 100) / 100 - 0.02) + 'px');
            c.style.setProperty('--ch', h.toFixed(2) + 'px');
        });
    }
    /* מספר העמודות של האריחים. האחרון נמתח עד סוף השורה */
    function setTiles(list, k, th) {
        list.style.setProperty('--k', k);
        list.style.setProperty('--last', k - (list.children.length - 1) % k);
        list.classList.toggle('is-big', th >= 134);
        list.style.setProperty('--b', Math.round(Math.max(44, Math.min(116, th * (th >= 134 ? .42 : .56)))) + 'px');
    }

    /* גלריה ברוחב מלא: שורה אחת שממלאת את הרוחב. במסך צר: פס גלילה */
    function fitShots(card) {
        const box = $('.shots', card), rs = ratios(card), n = rs.length;
        if (!n || rs.some(function (r) { return !r; })) return;
        const width = card.clientWidth - padX(card), h = rowHeight(rs, width);
        if (n === 1 && (rs[0] < 1 || h > 520)) box.className = 'shots is-solo';
        else if (h >= 170 && h <= 560) setRow(card, rs, h);
        else {
            box.className = 'shots';
            const max = Math.max.apply(null, rs), tall = Math.min(h > 560 ? 480 : 300, width * .86 / max);
            $$('.cell', card).forEach(function (c) { c.style.height = tall.toFixed(1) + 'px'; });
        }
    }

    /* כמה גובה נשאר במסך מתחת לכותרת. אם אחרי האזור הזה אין גלריה, כל העמוד נכנס במסך אחד */
    function roomFor(box) {
        const top = box.getBoundingClientRect().top + window.pageYOffset;
        let after = 20, x = box.nextElementSibling, more = false;
        for (; x; x = x.nextElementSibling) { if (x.classList.contains('card')) more = true; after += more ? 0 : x.offsetHeight + GAP; }
        return window.innerHeight - top - (more ? 20 : after + $('.foot').offsetHeight + 10);
    }

    function fitDuo(duo) {
        const card = $('.card', duo), list = $('.feats', duo), n = list ? list.children.length : 0, W = duo.clientWidth;
        const film = card && card.classList.contains('is-film'), player = film && $('.player', card), drawn = card && card.classList.contains('is-poster');
        const rs = !card ? [] : drawn ? [1] : film ? [player.dataset.r ? +player.dataset.r : 16 / 9] : ratios(card);
        duo.className = 'duo';
        duo.style.cssText = '';
        if (player) player.style.height = '';
        if (!list) return card && !film && !drawn && fitShots(card);
        list.style.cssText = '';
        const h2 = $('h2', duo), head = h2.offsetHeight + parseFloat(getComputedStyle(h2).marginBottom);

        /* צר: זה מתחת לזה */
        const stack = function () {
            const k = W < 560 ? 2 : W < 900 ? (n % 3 ? 2 : 3) : n < 5 ? n : Math.ceil(n / 2), unit = (W - (k - 1) * TILE_GAP) / k;
            setTiles(list, k, unit < 300 ? 134 : 96);
            if (card && !film && !drawn) fitShots(card);
        };
        if (!card && W >= 900) {
            const k = n < 5 ? n : Math.ceil(n / 2), rows = Math.ceil(n / k), h = Math.max(200 * rows, Math.min(270 * rows, roomFor(duo) - head));
            duo.style.setProperty('--h', Math.round(h + head) + 'px');
            duo.classList.add('is-plain');
            return setTiles(list, k, (h - (rows - 1) * TILE_GAP) / rows);
        }
        if (!card || W < 900 || rs.some(function (r) { return !r; })) return stack();

        const sum = rs.reduce(function (a, b) { return a + b; }, 0), px = padX(card), py = pad(card, 'Top', 'Bottom');
        const nat = film || drawn ? [0] : $$('.cell', card).map(function (c) { return +c.dataset.w || 0; });
        const H = Math.max(330, Math.min(640, roomFor(duo)));
        const ways = [];
        for (let h = H; h >= 250; h -= 5) {
            const inner = h - py, m = sum * inner + (rs.length - 1) * SHOT_GAP + px, F = W - GAP - m;
            if (F < 250) continue;
            for (let k = 1; k <= Math.min(4, n); k++) {
                const rows = Math.ceil(n / k), tw = (F - (k - 1) * TILE_GAP) / k, th = (h - head - (rows - 1) * TILE_GAP) / rows;
                if (tw < 190 || th < 56) continue;
                let cost = (H - h) * .5 + (rows * k - n) * (k > 2 ? 60 : 24) + Math.max(0, 250 - tw) * .9 + Math.max(0, 74 - th) * 3 + Math.max(0, th - 230) * .8 + Math.max(0, tw / th - 5.5) * 30 + Math.max(0, tw - 440) * .25;
                rs.forEach(function (r, i) {
                    const w = r * inner, small = r > 1 ? 330 : 175;
                    cost += Math.max(0, small - w) * .6;                                          // קטן מדי
                    if (nat[i] && w > nat[i] * 1.12) cost += (w / nat[i] - 1.12) * 260;            // הגדלה שמטשטשת
                });
                ways.push({ cost: cost, h: h, m: m, k: k, th: th, inner: inner });
            }
        }
        ways.sort(function (a, b) { return a.cost - b.cost; });
        duo.classList.add('is-two');
        const best = ways.find(function (x) {
            duo.style.setProperty('--h', x.h.toFixed(1) + 'px');
            duo.style.gridTemplateColumns = film ? x.m.toFixed(1) + 'px minmax(0, 1fr)' : 'minmax(0, 1fr) ' + x.m.toFixed(1) + 'px';
            setTiles(list, x.k, x.th);
            return list.parentNode.scrollHeight <= Math.ceil(x.h) + 1;
        });
        if (!best) { duo.classList.remove('is-two'); duo.style.cssText = ''; return stack(); }
        if (!film && !drawn) setRow(card, rs, best.inner);
        duo.dataset.fit = JSON.stringify({ h: Math.round(best.h), m: Math.round(best.m), k: best.k, th: Math.round(best.th) });
    }

    /* סרטון אנכי עומד בצד, ולידו היכולות וצילומי המסך. רוחב הסרטון נקבע כך ששני הצדדים נגמרים באותו קו.
       במסך בינוני צילומי המסך יורדים לשורה משלהם, ובטלפון הכול זה מתחת לזה */
    function fitTall(pair) {
        const film = $('.pair-a .sec', pair), secs = $$('.pair-b > .sec', pair), list = $('.feats', pair), card = $('.pair-b > .card', pair), n = list.children.length;
        const W = pair.clientWidth, rs = card ? ratios(card) : [], wide = W >= 1000, ready = rs.every(Boolean);
        pair.className = 'pair has-tall' + (wide ? ' is-two' : W >= 540 ? ' is-mid' : '');
        pair.style.gridTemplateColumns = '';
        list.style.cssText = '';
        if (wide ? !ready : W < 540) { setTiles(list, 2, 134); return card && fitShots(card); }

        const room = roomFor(pair);
        const lay = function (m, k) {
            pair.style.gridTemplateColumns = 'minmax(0, 1fr) ' + m + 'px';
            setTiles(list, k, 96);
            if (card && wide) setRow(card, rs, rowHeight(rs, W - GAP - m - padX(card)));
            const side = wide ? secs : secs.slice(0, 1);
            return film.offsetHeight - side.reduce(function (h, x) { return h + x.offsetHeight; }, (side.length - 1) * GAP);
        };
        let best = null;
        pair.classList.add('is-free');
        for (let k = 1; k <= Math.min(4, n); k++) {
            let lo = 200, hi = Math.min(440, W / 2);
            for (let i = 0; i < 9; i++) {
                const mid = (lo + hi) / 2;
                if (lay(mid, k) < 0) lo = mid; else hi = mid;
            }
            const off = lay(hi, k), unit = (W - GAP - hi - (k - 1) * TILE_GAP) / k;
            const cost = Math.abs(film.offsetHeight - (wide ? room : 460)) * .5 + Math.abs(off) * 2 + Math.max(0, 245 - unit) * 5 + (Math.ceil(n / k) * k - n) * 40;
            if (!best || cost < best.cost) best = { cost: cost, m: hi, k: k };
        }
        lay(best.m, best.k);
        pair.classList.remove('is-free');
        const rows = Math.ceil(n / best.k);
        const tall = list.offsetHeight;
        setTiles(list, best.k, (tall - (rows - 1) * TILE_GAP) / rows);
        if (list.offsetHeight > tall + 1 || list.scrollHeight > tall + 1) setTiles(list, best.k, 96);      // צורה גדולה ששוברת את הטקסט לשורה נוספת
        if (card && !wide) fitShots(card);
        pair.dataset.fit = JSON.stringify({ m: Math.round(best.m), k: best.k });
    }

    function fit() {
        const body = $('.p-body', elProduct);
        if (!body) return;
        const duo = $('.duo', body), pair = $('.pair', body);
        $$('.p-body > .card', elProduct).forEach(function (c) { if ($('.shots', c)) fitShots(c); });
        if (pair) fitTall(pair);
        if (duo) fitDuo(duo);
        $$('.shots', body).forEach(function (x) { x.dispatchEvent(new Event('scroll')); });
    }

    function wireBody(e) {
        const body = $('.p-body', elProduct);
        wireVideo(body);
        wireShots(body);
        readSizes(e, body);
        fit();
        if (bag.ro) bag.ro.disconnect();
        if ('ResizeObserver' in window) {
            let last = body.clientWidth, tall = window.innerHeight, raf = 0;
            bag.ro = new ResizeObserver(function () {
                if (body.clientWidth === last) return;
                last = body.clientWidth; tall = window.innerHeight;
                cancelAnimationFrame(raf);
                raf = requestAnimationFrame(fit);
            });
            bag.ro.observe(body);
            // חלון שגדל לגובה (לא סרגל הכתובת של הנייד)
            window.onresize = function () { if (current === e.id && Math.abs(window.innerHeight - tall) > 120) { tall = window.innerHeight; fit(); } };
        }
        if (document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(function () { if (current === e.id) fit(); });
    }

    /* מידות שלא נרשמו בנתונים נקראות מהקובץ עצמו */
    function readSizes(e, root) {
        $$('.cell:not([data-r])', root).forEach(function (c) {
            const im = $('img', c), v = $('video', c);
            const got = function (w, h) {
                if (!w || !h || c.dataset.r) return;
                c.dataset.r = (w / h).toFixed(4);
                c.dataset.w = v ? 0 : w;
                c.style.setProperty('--r', c.dataset.r);
                if (current === e.id) fit();
            };
            if (im) { if (im.complete) got(im.naturalWidth, im.naturalHeight); im.addEventListener('load', function () { got(im.naturalWidth, im.naturalHeight); }); }
            if (v) { v.addEventListener('loadedmetadata', function () { got(v.videoWidth, v.videoHeight); }); }
        });
    }

    function wireVideo(root) {
        $$('.player', root).forEach(function (box) {
            const v = $('video', box), play = $('.play', box), wrap = box.closest('.is-film') && box.closest('.duo');
            const start = function () { const r = v.play(); if (r && r.catch) r.catch(function () { }); };
            // עד ההפעלה הראשונה התמונה נקייה, בלי פס השליטה של הדפדפן
            box.addEventListener('click', function () { if (!v.controls) start(); });
            v.addEventListener('play', function () { play.hidden = true; v.controls = true; });
            v.addEventListener('ended', function () { play.hidden = false; v.controls = false; });
            const btns = wrap ? $$('.f[data-t]', wrap) : [];
            if (!btns.length) return;
            let on = -1, want = -1;
            const light = function (k) {
                if (k === on) return;
                on = k;
                btns.forEach(function (b, i) { b.classList.toggle('is-on', i === k); if (i === k) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
            };
            // הסרטון מתחיל מיד בלחיצה, גם אם הקובץ עוד נטען, והאריח מסומן
            btns.forEach(function (b, i) {
                b.addEventListener('click', function () {
                    want = parseFloat(b.dataset.t) + 0.05;
                    if (v.readyState > 0) v.currentTime = want;
                    start();
                    light(i);
                    if (box.getBoundingClientRect().top < 0) box.closest('.sec').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
                });
            });
            v.addEventListener('loadedmetadata', function () { if (want > 0) v.currentTime = want; });
            v.addEventListener('timeupdate', function () {
                if (want > 0 && v.currentTime < want - 0.2) return;
                want = -1;
                let k = -1;
                btns.forEach(function (b, i) { if (v.currentTime >= parseFloat(b.dataset.t) - 0.15) k = i; });
                light(k);
            });
        });
    }

    function wireShots(root) {
        $$('.shots-wrap', root).forEach(function (w) {
            const row = $('.shots', w), arrows = $$('.arrow', w);
            const upd = function () {
                const max = row.scrollWidth - row.clientWidth, x = Math.abs(row.scrollLeft), strip = row.className === 'shots' && max > 8;
                arrows[0].hidden = !strip || x < 8;
                arrows[1].hidden = !strip || x > max - 8;
                if (strip) row.tabIndex = 0; else row.removeAttribute('tabindex');
            };
            row.addEventListener('scroll', upd, { passive: true });
            w.addEventListener('click', function (ev) {
                const a = ev.target.closest('.arrow');
                if (a) return row.scrollBy({ left: -a.dataset.dir * row.clientWidth * 0.8, behavior: reduced ? 'auto' : 'smooth' });
                const s = ev.target.closest('.shot');
                if (s) { const all = $$('.shot', row); openLb(all.map(function (x) { return $('img', x); }), all.indexOf(s), s); }
            });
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
        const p = e.p, dir = p.mediaDir, own = p.gallery || [];
        const known = own.map(function (g) { return g.src || g; }).concat(p.video, p.videoPoster);
        const files = (await listMedia(dir)).filter(function (f) { return known.indexOf(dir + '/' + f) === -1; });
        if (!files.length || current !== e.id) return;
        const path = function (f) { return dir + '/' + encodeURIComponent(f); };
        const vids = files.filter(function (f) { return IS_VID.test(f); }).map(function (f) { return { src: path(f), video: true }; });
        const pics = files.filter(function (f) { return IS_IMG.test(f); }).map(function (f, i) { return { src: path(f), alt: e.name + ', תמונה ' + (own.length + i + 1) }; });
        const all = vids.concat(own, pics), wrap = p.video && $('.shots-wrap', elProduct);
        if (!wrap) {
            $('.p-body', elProduct).innerHTML = bodyHtml(e, all);
            return wireBody(e);
        }
        // הסרטון הראשי אולי כבר מתנגן, ולכן מתחלפת רק הגלריה
        const card = wrap.parentNode;
        wrap.outerHTML = shotsHtml(all, p.name);
        wireVideo(card);
        wireShots(card);
        readSizes(e, card);
        fit();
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
        const c = ev.target.closest('[data-copy]');
        if (c) return copy(c.dataset.copy, 'כתובת המייל הועתקה');
        const to = ev.target.closest('[data-to]');
        if (to) return $('#' + to.dataset.to).scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        const b = ev.target.closest('[data-back]');
        if (b) {
            ev.preventDefault();
            if (history.state && history.state.inside) history.back();
            else { history.pushState(null, '', hashOf('all')); route(); }
        }
    });

    /* ============================================================
       הגדלת תמונות
       ============================================================ */
    const elLb = $('#lb'), elLbImg = $('#lb-img');
    const lb = { list: [], i: 0, from: null };
    function showLb(i) {
        const n = lb.list.length;
        lb.i = (i + n) % n;
        const s = lb.list[lb.i];
        elLbImg.src = s.currentSrc || s.src;
        elLbImg.alt = s.alt;
        $('#lb-cap').innerHTML = '<span>' + esc(s.alt) + '</span>' + (n > 1 ? '<b><bdi>' + (lb.i + 1) + ' / ' + n + '</bdi></b>' : '');
    }
    function openLb(list, i, from) {
        lb.list = list;
        lb.from = from;
        $$('[data-lb=prev],[data-lb=next]', elLb).forEach(function (b) { b.hidden = list.length < 2; });
        showLb(i);
        elLb.hidden = false;
        document.documentElement.classList.add('is-locked');
        $('.lb-close').focus();
    }
    function closeLb() {
        if (elLb.hidden) return;
        elLb.hidden = true;
        document.documentElement.classList.remove('is-locked');
        if (lb.from && lb.from.isConnected) lb.from.focus({ preventScroll: true });
    }
    elLb.addEventListener('click', function (ev) {
        const b = ev.target.closest('[data-lb]');
        if (b) return b.dataset.lb === 'close' ? closeLb() : showLb(lb.i + (b.dataset.lb === 'next' ? 1 : -1));
        if (ev.target !== elLbImg) closeLb();
    });
    document.addEventListener('keydown', function (ev) {
        if (elLb.hidden) return;
        if (ev.key === 'Escape') closeLb();
        else if (ev.key === 'ArrowLeft') showLb(lb.i + 1);
        else if (ev.key === 'ArrowRight') showLb(lb.i - 1);
        else if (ev.key === 'Tab') {
            const f = $$('button', elLb).filter(function (b) { return !b.hidden; });
            const k = f.indexOf(document.activeElement);
            ev.preventDefault();
            f[(k + (ev.shiftKey ? -1 : 1) + f.length) % f.length].focus();
        }
    });
    let tx = null;
    elLb.addEventListener('touchstart', function (ev) { tx = ev.touches.length === 1 ? ev.touches[0].clientX : null; }, { passive: true });
    elLb.addEventListener('touchend', function (ev) {
        if (tx === null || lb.list.length < 2) return;
        const dx = ev.changedTouches[0].clientX - tx;
        tx = null;
        // בעברית התמונה הבאה נמצאת משמאל, ולכן מחליקים ימינה
        if (Math.abs(dx) > 45) showLb(lb.i + (dx > 0 ? 1 : -1));
    }, { passive: true });

    /* ============================================================
       ניווט: הכול, #paid, #free, #app/<מזהה> — עם כפתור «אחורה» ומיקום גלילה
       ============================================================ */
    let current = null, saved = { y: 0, id: null }, wantPlay = false;

    document.addEventListener('click', function (ev) {
        const a = ev.target.closest('a[href^="#app/"]');
        if (!a || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.button) return;
        ev.preventDefault();
        wantPlay = a.hasAttribute('data-play');
        if (!current) saved = { y: window.pageYOffset, id: a.getAttribute('href').slice(5) };
        history.pushState({ inside: true }, '', a.getAttribute('href'));
        route();
    });

    function route() {
        const h = decodeURIComponent(location.hash.slice(1));
        const e = h.indexOf('app/') === 0 ? BY_ID[h.slice(4)] : null;
        closeLb();
        if (e) {
            const from = current;
            current = e.id;
            elCatalog.hidden = true;
            elProduct.hidden = false;
            renderProduct(e);
            document.title = e.name + ' | ' + SITE_TITLE;
            jump(0);
            if (from !== null || history.state) $('h1', elProduct).focus({ preventScroll: true });
            if (wantPlay) {
                const v = $('.player', elProduct);
                if (v) { v.closest('.sec').scrollIntoView({ block: 'start' }); $('.play', v).click(); }
            }
            wantPlay = false;
            return;
        }
        const wasProduct = current !== null;
        const prev = current;
        current = null;
        const v = $('video', elProduct);
        if (v) v.pause();
        elProduct.hidden = true;
        elProduct.innerHTML = '';
        document.body.classList.remove('has-dock');
        elCatalog.hidden = false;
        document.title = SITE_TITLE;
        if (h === 'free' || h === 'paid') state.cat = h;
        else if (!state.q) state.cat = 'all';
        renderCatalog(!wasProduct);
        if (wasProduct) {
            jump(saved.id === prev ? saved.y : 0);
            const link = $('.hit[href="#app/' + prev + '"]', elPanel);
            if (link) link.focus({ preventScroll: true });
        }
    }
    function jump(y) {
        window.scrollTo({ top: y, left: 0, behavior: 'instant' });
        onScroll();
    }
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.addEventListener('popstate', route);

    // «מרכז ההורדות» בתפריט: העמוד שבו נמצא הכול
    $('[data-home]').addEventListener('click', function (ev) {
        ev.preventDefault();
        state.q = ''; elQ.value = ''; state.type = 'all';
        if (current) { history.pushState(null, '', hashOf('all')); saved.id = null; route(); }
        else setCat('all');
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });

    /* ============================================================
       תפריט עליון ומצב כהה
       ============================================================ */
    function onScroll() { elNav.classList.toggle('is-top', window.pageYOffset < 8); }
    window.addEventListener('scroll', onScroll, { passive: true });

    const elTheme = $('#theme');
    function paintTheme() {
        const dark = document.documentElement.classList.contains('dark');
        elTheme.innerHTML = ic(dark ? 'sun' : 'moon');
        elTheme.setAttribute('aria-label', dark ? 'מעבר למצב בהיר' : 'מעבר למצב כהה');
        elTheme.title = elTheme.getAttribute('aria-label');
        $('meta[name=theme-color]').content = dark ? '#0f1526' : '#ffffff';
    }
    elTheme.addEventListener('click', function () {
        const dark = document.documentElement.classList.toggle('dark');
        try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (x) { }
        paintTheme();
    });

    $$('a[data-contact]').forEach(function (a) { a.href = mailUrl(a.dataset.contact); });
    paintTheme();
    route();
    onScroll();
})();
