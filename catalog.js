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
        paid: { title: 'תוכנות בתשלום', icon: 'paid', unit: ['מוצר אחד', 'מוצרים'] },
        free: { title: 'אפליקציות חינמיות', icon: 'free', unit: ['פריט אחד', 'פריטים'] }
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
    const count = function (cat, n) { return n === 1 ? CATS[cat].unit[0] : n + ' ' + CATS[cat].unit[1]; };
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
        if ($('.cell', card)) return fit(e);
        if (card.closest('.has-tall')) { card.remove(); return fit(e); }
        $('.p-body', elProduct).innerHTML = bodyHtml(e, []);
        wireBody(e);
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
        LIST.push({ id: p.id, cat: p.price === 'paid' ? 'paid' : 'free', p: p, name: p.name, desc: p.desc, highlights: p.highlights, badge: p.badge, downloads: p.downloads || [], priceText: p.priceText });
        if (p.paidEdition) {
            const e = p.paidEdition;
            LIST.push({ id: p.id + '-full', cat: 'paid', edition: true, p: p, name: e.name, desc: e.desc, highlights: e.highlights, badge: e.badge, downloads: [e.cta], priceText: e.priceText });
        }
    });
    LIST.forEach(function (e, i) {
        e.order = (e.p.flag && !e.edition ? 0 : e.edition ? 2 : 1) * 100 + i;
        e.type = TYPES[e.p.type] || TYPES.app;
        e.kind = e.p.kind || e.type.one;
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
            (p.features || []).map(function (f) { return f.title + ' ' + (f.text || ''); }),
            (p.chapters || []).map(function (c) { return c.title; }),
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
       כרטיסים
       ============================================================ */
    const img = function (e, eager) {
        return '<img class="ic" data-k="' + e.p.type + '" src="' + esc(e.p.iconImg) + '" width="128" height="128" alt=""' + (eager ? '' : ' loading="lazy"') + ' decoding="async" draggable="false">';
    };
    const art = function (e) { return '<div class="art">' + shape(e.shape) + img(e, true) + '</div>'; };
    const price = function (e) {
        return '<p class="price' + (e.cat === 'paid' && !e.priceText ? ' is-quote' : '') + '">' + esc(e.cat === 'paid' ? e.priceText || 'לפי הצעת מחיר' : 'חינם') + '</p>';
    };
    const ticks = function (e, words) {
        return (e.highlights || []).length ? '<ul class="ticks">' + e.highlights.map(function (h) { return '<li>' + ic('tick') + '<span>' + mark(h, words) + '</span></li>'; }).join('') + '</ul>' : '';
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
            '<div class="tile-tx"><h3><a class="hit" href="#app/' + e.id + '">' + mark(e.name, words) + '</a></h3><p class="kind">' + esc(e.kind) + '</p>' +
            '<p class="tile-desc">' + mark(e.desc, words) + '</p>' + ticks(e, words) + '</div>' +
            '<div class="acts">' +
            (e.p.video && !e.edition ? '<a class="btn btn--light over" href="#app/' + e.id + '" data-play aria-label="צפייה בהדגמה של ' + esc(e.name) + '">' + ic('play') + 'הדגמה</a>' : '') +
            '<span class="btn">' + (e.priceText ? 'לרכישה' : 'להצעת מחיר') + '</span></div></div></article>';
    }

    /* התמונה מוצגת (ונטענת) רק בכרטיס רחב */
    function picture(e) {
        const g = (e.p.gallery || [])[0], src = e.p.videoPoster || (g && (g.src || g));
        return '<div class="item-pic" data-id="' + e.id + '">' + (src ? '<img src="' + esc(src) + '" alt="" loading="lazy" decoding="async" draggable="false">' : art(e)) + '</div>';
    }

    function freeCard(e, words, css) {
        const d = e.downloads.length === 1 ? e.downloads[0] : null;
        return '<article class="item ' + e.tone + '" style="' + css + '"><div class="item-in"><div class="item-tx">' +
            '<div class="item-top">' + img(e) + '<div><h3><a class="hit" href="#app/' + e.id + '">' + mark(e.name, words) + '</a></h3><p class="kind">' + esc(e.kind) + '</p></div></div>' +
            '<p>' + mark(e.desc, words) + '</p>' +
            '<div class="item-foot">' +
            (d ? '<a class="btn btn--tonal over" ' + dlAttrs(d) + ' aria-label="הורדת ' + esc(e.name) + '">' + ic('download') + 'הורדה</a>' + (d.size ? '<bdi>' + esc(d.size) + '</bdi>' : '')
                : e.downloads.length ? '<span class="btn btn--tonal">' + ic('download') + 'להורדה ולמדריך</span>'
                    : '<a class="btn btn--tonal over" ' + dlAttrs({ contact: e.name }) + '>' + ic('mail') + 'יצירת קשר</a>') +
            '<span class="go">לפרטים' + ic('chev-l') + '</span></div></div>' + picture(e) + '</div></article>';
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
        $$('.cat').forEach(function (b) {
            const cat = b.dataset.cat;
            const n = (hits || LIST).filter(function (e) { return e.cat === cat; }).length;
            b.setAttribute('aria-pressed', !hits && state.cat === cat ? 'true' : 'false');
            $('[data-count]', b).textContent = hits ? (n ? results(n) : 'אין תוצאות') : count(cat, n);
        });
        paintShelf(hits);
    }

    const head = function (cat, extra, side) {
        return '<div class="head"><h2>' + CATS[cat].title + (extra ? '<span>' + extra + '</span>' : '') + '</h2>' + (side || '') + '</div>';
    };
    const toAll = '<button type="button" class="chip chip--all" data-go="all">' + ic('all') + 'הצגת כל המוצרים</button>';

    function chips(items) {
        const types = Object.keys(TYPES).filter(function (t) { return items.some(function (e) { return e.p.type === t; }); });
        if (types.length < 2) return '';
        const one = function (k, label, icon, n) {
            return '<button type="button" class="chip" data-type="' + k + '" aria-pressed="' + (state.type === k) + '">' + ic(state.type === k ? 'check' : icon) + esc(label) + ' ' + n + '</button>';
        };
        return '<div class="chips" role="group" aria-label="סינון לפי סוג">' + one('all', 'הכול', 'check', items.length) +
            types.map(function (t) { return one(t, TYPES[t].many, t, items.filter(function (e) { return e.p.type === t; }).length); }).join('') + (state.cat === 'free' ? toAll : '') + '</div>';
    }

    function renderCatalog(animate) {
        const q = state.q.trim();
        elClear.hidden = !q;
        if (!q) {
            const free = inCat('free'), some = state.type === 'all' ? free : free.filter(function (e) { return e.p.type === state.type; });
            elPanel.innerHTML =
                (state.cat === 'free' ? '' : head('paid', '', state.cat === 'paid' ? toAll : '') + grid('paid', inCat('paid'))) +
                (state.cat === 'paid' ? '' : head('free', '', chips(free)) + grid('free', some));
            renderTabs(null);
            elLive.textContent = state.cat === 'all' ? 'כל המוצרים: ' + LIST.length : CATS[state.cat].title + ': ' + count(state.cat, state.cat === 'free' ? some.length : inCat('paid').length);
        } else {
            const r = find(q);
            const by = function (c) { return r.hits.filter(function (e) { return e.cat === c; }); };
            const paid = by('paid'), free = by('free');
            let html = r.note ? '<p class="note">' + ic('info') + esc(r.note) + '</p>' : '';
            if (r.hits.length) {
                const parts = [['paid', paid], ['free', free]].filter(function (x) { return x[1].length; });
                // הקבוצה שבה ההתאמה הטובה ביותר מוצגת ראשונה
                parts.sort(function (a, b) { return r.hits.indexOf(a[1][0]) - r.hits.indexOf(b[1][0]); });
                html += parts.map(function (x) { return head(x[0], results(x[1].length)) + grid(x[0], x[1], r.words); }).join('');
            } else {
                html += '<div class="empty"><h2>לא נמצאו תוצאות עבור «' + esc(q) + '»</h2><p>אפשר לנסות מילה אחרת, או לעבור על כל הרשימה.</p>' +
                    '<div><button type="button" class="btn" data-go="all">הצגת כל המוצרים</button></div></div>';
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
        if (ev.key !== '/' && ev.key !== '.' || ev.ctrlKey || ev.metaKey || ev.altKey || elCatalog.hidden || !elLb.hidden) return;
        if (ev.code !== 'Slash' || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) return;
        ev.preventDefault();
        elQ.focus();
        elQ.select();
    });

    /* ============================================================
       עמוד מוצר
       ============================================================ */
    const time = function (t) { t = Math.floor(t); return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); };
    const section = function (id, title, body, cls, small) {
        return '<section class="sec ' + (cls || '') + '" aria-labelledby="' + id + '"><h2 id="' + id + '">' + esc(title) + (small ? '<small>' + esc(small) + '</small>' : '') + '</h2>' + body + '</section>';
    };

    /* סרטון אנכי, למשל '9 / 16' */
    const isTall = function (ratio) { const r = String(ratio || '').split('/').map(parseFloat); return r[0] < r[1]; };

    function playerHtml(src, poster, title, ratio) {
        return '<div class="player' + (isTall(ratio) ? ' is-tall' : '') + '"' + (ratio ? ' style="aspect-ratio:' + esc(ratio) + '"' : '') + '><video playsinline preload="' + (poster ? 'none' : 'metadata') + '" src="' + esc(src) + '"' + (poster ? ' poster="' + esc(poster) + '"' : '') + ' aria-label="' + esc(title) + '"></video>' +
            '<button type="button" class="play" aria-label="הפעלת הסרטון">' + ic('play') + '</button></div>';
    }
    function videoHtml(p) {
        const ch = p.chapters || [];
        return '<div class="video' + (ch.length ? ' has-chap' : '') + '">' + playerHtml(p.video, p.videoPoster, p.videoTitle || 'סרטון הדגמה: ' + p.name, p.videoRatio) +
            (ch.length ? '<ol class="chap" aria-label="פרקים בסרטון">' + ch.map(function (c) {
                return '<li><button type="button" data-t="' + c.t + '"><time>' + time(c.t) + '</time><span>' + esc(c.title) + '</span></button></li>';
            }).join('') + '</ol>' : '') + '</div>';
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

    function guideHtml(guide, lead) {
        const parts = guide.map(function (g) {
            if (g.type === 'steps') {
                const numbered = g.steps.every(function (s) { return typeof s.n === 'number'; });
                const short = !numbered && g.steps.every(function (s) { return !(s.lines || []).length; });
                return '<' + (numbered ? 'ol' : 'ul') + ' class="steps' + (numbered ? '' : ' is-points') + (short ? ' is-short' : '') + '">' + g.steps.map(function (s) {
                    return '<li><span class="step-n">' + (numbered ? s.n : ic('check')) + '</span><div><b>' + s.title + '</b>' + (s.lines || []).map(function (l) { return '<p>' + l + '</p>'; }).join('') + '</div></li>';
                }).join('') + '</' + (numbered ? 'ol' : 'ul') + '>';
            }
            if (g.type === 'list') {
                const long = g.items.join('').length / g.items.length > 42;
                return '<ul class="steps is-points' + (long ? '' : ' is-short') + '">' + g.items.map(function (x) { return '<li><span class="step-n">' + ic('check') + '</span><div>' + x + '</div></li>'; }).join('') + '</ul>';
            }
            // פסקה שרק חוזרת על התיאור שבראש העמוד
            const a = norm(g.text), b = norm(lead);
            if (b && (b.indexOf(a) !== -1 || a.indexOf(b) !== -1 && a.length - b.length < 24)) return '';
            return '<p' + (/^<strong>[^<]*<\/strong>$/.test(g.text) ? ' class="sub"' : '') + '>' + g.text + '</p>';
        }).filter(Boolean);
        let html = '', run = [];
        const flush = function () { if (run.length) html += '<div class="para">' + run.join('') + '</div>'; run = []; };
        parts.forEach(function (x, i) {
            const text = /^<p>/.test(x) && x.indexOf('notice-box') === -1;
            if (text) run.push(x); else { flush(); html += x; }
        });
        flush();
        return html;
    }

    function buyBox(e) {
        const paid = e.cat === 'paid';
        let html = '<aside class="buy' + (e.downloads.length > 1 ? ' is-multi' : '') + (paid && !e.priceText ? ' is-long' : '') + '" aria-label="' + (paid ? 'רכישה' : 'הורדה') + '">' + price(e);
        e.downloads.forEach(function (d, i) {
            const file = [d.ext, d.size].filter(Boolean).join(' ');
            html += '<a class="btn' + (d.contact ? '' : i ? ' btn--tonal' : '') + '" ' + dlAttrs(d) + '>' + ic(d.contact ? 'mail' : d.icon || (d.external && !d.ext ? 'external' : 'download')) + '<span>' + esc(d.label) + '</span>' + (file ? '<small><bdi>' + esc(file) + '</bdi></small>' : '') + '</a>';
        });
        if (e.p.phone && !e.edition) html += '<a class="btn btn--tonal" href="tel:' + e.p.phone.replace(/\D/g, '') + '">' + ic('call') + '<span>חיוג להזמנה</span><small><bdi dir="ltr">' + esc(e.p.phone) + '</bdi></small></a>';
        if (paid || !e.downloads.length) {
            if (!e.downloads.length) html += '<a class="btn" ' + dlAttrs({ contact: e.name }) + '>' + ic('mail') + '<span>יצירת קשר</span></a>';
            html += '<p class="buy-note">' + (e.p.phone ? 'המייל נפתח ב־Gmail, או כתבו ל:' : 'נפתח ב־Gmail, או כתבו ישירות:') + '</p><button type="button" class="copy" data-copy="' + MAIL + '" aria-label="העתקת כתובת המייל"><bdi>' + MAIL + '</bdi>' + ic('copy') + '</button>';
        }
        if (!paid && e.p.paidEdition) html += '<a class="up" href="#app/' + e.id + '-full">' + ic('paid') + '<span><b>' + esc(e.p.paidEdition.name) + '</b>חילוץ ללא מגבלה</span>' + ic('chev-l') + '</a>';
        return html + '</aside>';
    }

    /* מוצרים נוספים: קודם מאותה קטגוריה, מהבא בתור והלאה, ואחריהם מהקטגוריה השנייה */
    function others(e) {
        const all = inCat(e.cat), i = all.indexOf(e);
        return all.slice(i + 1).concat(all.slice(0, i), inCat(e.cat === 'paid' ? 'free' : 'paid')).filter(function (x) { return x.p !== e.p; });
    }
    function minisHtml(list) {
        const c = spans(list.length, 2);
        return list.map(function (x, i) {
            return '<a class="mini" href="#app/' + x.id + '" style="--n2:' + c[i] + '">' + img(x) + '<span><b>' + esc(x.name.split(/ [-—] /)[0]) + '</b><small>' + esc(x.kind) + '</small></span></a>';
        }).join('');
    }

    const bag = { io: null, ro: null };

    /* גוף העמוד. media: סרטונים ותמונות שנמצאו בתיקיית המוצר */
    function bodyHtml(e, media) {
        const p = e.p, lead = e.edition ? e.desc : p.headline && p.intro || p.desc;
        const pics = media || p.gallery;
        const pair = function (a, b, fill, min) {
            return '<div class="pair' + (fill ? ' has-fill' : '') + '" data-min="' + min + '"><div class="pair-a">' + a + '</div><div class="pair-b">' + b + '</div></div>';
        };
        const video = p.video ? section('s-video', p.videoTitle || 'סרטון הדגמה', videoHtml(p), 'card' + (p.chapters ? '' : ' card--tint'), p.videoNote) : '';
        const clips = (pics || []).filter(function (x) { return x.video; }).length;
        const shots = pics && pics.length ? section('s-shots', !clips ? 'צילומי מסך' : clips === pics.length ? 'סרטון הדגמה' : 'סרטון ותמונות', shotsHtml(pics, p.name), 'card card--tint') : '';
        const total = (p.features || []).length + (p.showCost ? 1 : 0), three = (3 - total % 3) % 3 < (4 - total % 4) % 4;
        const feats = p.features ? section('s-feat', p.featuresTitle || 'מה כלול?', '<ul class="feats' + (three ? ' is-three' : '') + '">' + (function () {
            const css = spanVars(total);
            return p.features.map(function (f, i) {
                return '<li class="t-' + TONES[i % TONES.length] + '" style="' + css(i) + '"><span class="badge">' + shape(SHAPES[i % SHAPES.length]) + ic(f.icon || 'check') + '</span><div><b>' + esc(f.title) + '</b>' + (f.text ? '<p>' + esc(f.text) + '</p>' : '') + '</div></li>';
            }).join('') + (p.showCost ? '<li class="cost" style="' + css(p.features.length) + '"><span>עולה <b>' + esc(p.priceText) + '</b></span></li>' : '');
        })() + '</ul>', 'has-feats') : '';
        const g = p.guide || [], hasSteps = g.some(function (x) { return x.steps && typeof x.steps[0].n === 'number'; });
        const text = g.length ? section('s-guide', hasSteps ? 'פרטים והוראות' : 'על המוצר', '<div class="prose">' + guideHtml(g, lead) + '</div>', 'card') : '';

        let html = '';
        if (isTall(p.videoRatio)) html += '<div class="pair has-tall"><div class="pair-a">' + video + '</div><div class="pair-b">' + feats + shots + '</div></div>' + text;
        else if (video && shots && !p.chapters) html += pair(video, shots, false, 560) + feats + text;
        else if (video) html += video + feats + shots + text;
        else if (text && shots) html += feats + pair(text, shots, true, 460);
        else if (feats && media && shots) html += pair(feats, shots, true, 340);
        else html += feats + shots + text;

        if (p.mediaDir && !video && !shots) {
            html += '<div class="soon t-sky"><span class="badge">' + shape('flower') + ic('media') + '</span><div><b>סרטון ותמונות בדרך</b><p>הדגמה מצולמת ותמונות של הגרסה יעלו לכאן בקרוב.</p></div></div>';
        }
        if (p.notice) html += '<div class="warn" role="note"><span class="badge">' + shape('squircle') + ic('warn') + '</span><div><b>' + esc(p.notice.title) + '</b><p>' + esc(p.notice.text) + '</p></div></div>';
        html += '<section class="fill" id="more" aria-labelledby="s-more"><h2 id="s-more"></h2><div class="minis"></div></section>';
        return html;
    }

    function renderProduct(e) {
        const p = e.p, paid = e.cat === 'paid';
        const title = e.edition ? e.name : p.headline || p.name;
        const lead = e.edition ? e.desc : p.headline && p.intro || p.desc;

        let html = '<div class="' + e.tone + '"><header class="p-head">' +
            '<div class="p-nav"><a href="downloads.html" data-back>' + ic('back') + 'מרכז ההורדות</a>' +
            '<button type="button" data-share>' + ic('share') + 'שיתוף</button></div>' + art(e) +
            '<div class="p-id"><h1 tabindex="-1"' + (title.length > 24 ? ' class="is-long"' : '') + '>' + esc(title) + '</h1>' +
            '<p class="kind">' + esc(e.kind) + (e.badge ? '<span class="new">' + esc(e.badge.text) + '</span>' : '') + '</p></div>' +
            '<div class="p-about">' + (lead ? '<p class="p-lead">' + esc(lead) + '</p>' : '') + (p.features ? '' : ticks(e)) +
            (p.requirements ? '<p class="p-req">' + ic('lock') + esc(p.requirements) + '</p>' : '') + '</div>' +
            buyBox(e) + '</header><div class="p-body">' + bodyHtml(e) + '</div></div>';

        const main = e.downloads[0];
        if (main) {
            html += '<div class="dock" id="dock"><div>' + img(e, true) + '<p><b>' + esc(e.name) + '</b>' + esc(paid ? e.priceText || 'לפי הצעת מחיר' : 'חינם') + '</p>' +
                '<a class="btn" ' + dlAttrs(main) + '>' + (main.contact ? 'לרכישה' : 'הורדה') + '</a></div></div>';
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
       פריסה בלי שטח ריק
       שתי עמודות: טקסט (או סרטון) מול צילומי מסך. הרוחב נבחר כך ששתיהן נגמרות באותו קו,
       ואת העמודה הקצרה משלימים מוצרים נוספים מאותה קטגוריה.
       ============================================================ */
    const GAP = 18, SHOT_GAP = 12, MINI = 84, MINI_HEAD = 42;

    const ratios = function (box) { return $$('.cell', box).map(function (c) { return parseFloat(c.dataset.r) || 0; }); };
    const padX = function (el) { const c = getComputedStyle(el); return parseFloat(c.paddingLeft) + parseFloat(c.paddingRight); };

    /* כל הדרכים לחלק n תמונות לשורות, לפי הסדר */
    function splits(n) {
        const out = [];
        for (let m = 0; m < 1 << Math.max(0, Math.min(n, 7) - 1); m++) {
            const row = [1];
            for (let i = 1; i < n; i++) if (m >> (i - 1) & 1) row.push(1); else row[row.length - 1]++;
            out.push(row);
        }
        return out;
    }
    function rowHeights(rs, width, split) {
        let i = 0;
        return split.map(function (n) {
            const sum = rs.slice(i, i += n).reduce(function (a, b) { return a + b; }, 0);
            return (width - (n - 1) * SHOT_GAP) / sum;
        });
    }
    function setRows(box, rs, width, split) {
        const cells = $$('.cell', box), hs = rowHeights(rs, width, split);
        let i = 0;
        $('.shots', box).className = 'shots is-rows';
        split.forEach(function (n, k) {
            for (let j = 0; j < n; j++, i++) {
                cells[i].style.setProperty('--cw', (Math.floor(hs[k] * rs[i] * 100) / 100 - 0.02) + 'px');
                cells[i].style.setProperty('--ch', hs[k].toFixed(2) + 'px');
            }
        });
    }

    /* גלריה ברוחב מלא: שורה אחת שממלאת את הרוחב. במסך צר: פס גלילה */
    function fitShots(card) {
        const box = $('.shots', card), rs = ratios(card), n = rs.length;
        if (rs.some(function (r) { return !r; })) return;
        const width = card.clientWidth - padX(card), h = rowHeights(rs, width, [n])[0];
        if (n === 1 && (rs[0] < 1 || h > 620)) box.className = 'shots is-solo';
        else if (h >= 190 && h <= 620) setRows(card, rs, width, [n]);
        else {
            box.className = 'shots';
            const max = Math.max.apply(null, rs), tall = Math.min(h > 620 ? 520 : 330, width * .86 / max);
            $$('.cell', card).forEach(function (c) { c.style.height = tall.toFixed(1) + 'px'; });
        }
    }

    function fillMore(e, n, cols) {
        const list = others(e).slice(0, n), box = $('#more .minis'), same = list.every(function (x) { return x.cat === e.cat; });
        $('#s-more').textContent = same ? 'עוד ' + CATS[e.cat].title : 'עוד במרכז ההורדות';
        box.innerHTML = minisHtml(list);
        box.style.setProperty('--m', Math.min(4, list.length));
        box.style.setProperty('--k', cols || 1);
        box.classList.toggle('is-three', !cols && list.length === 3);
    }

    /* שורת ההמשך בתחתית. בעמוד קצר נוספות לה שורות עד לתחתית המסך */
    function fillBottom(e) {
        fillMore(e, e.cat === 'paid' ? 3 : 4);
        const box = $('#more .minis'), step = MINI + SHOT_GAP;
        const room = function () { return $('main').clientHeight - elProduct.offsetHeight; };
        box.style.removeProperty('--mh');
        const cols = window.matchMedia('(max-width: 640px)').matches ? 1 : window.matchMedia('(max-width: 1120px)').matches ? 2 : 4;
        const extra = Math.floor((room() + 8) / step), pool = others(e).length;
        if (extra > 0) fillMore(e, Math.min(Math.ceil(4 / cols) + extra, Math.floor(pool / cols)) * cols);
        const rows = Math.round((box.offsetHeight + SHOT_GAP) / step), left = room();
        if (rows && left > 0) box.style.setProperty('--mh', (MINI - 8 + Math.min(44, left / rows)).toFixed(1) + 'px');
    }

    function fitPair(e, pair) {
        const a = $('.pair-a', pair), b = $('.pair-b', pair), main = $('.sec', a), card = $('.sec', b), more = $('#more'), body = $('.p-body', elProduct);
        const W = pair.clientWidth, rs = ratios(b), min = +pair.dataset.min, feats = $('.feats', a);
        [main, card].forEach(function (x) { x.classList.remove('is-stretch'); });
        pair.classList.remove('is-two');
        pair.style.gridTemplateColumns = '';
        if (feats) feats.style.cssText = '';
        if (more && more.parentNode !== body) body.appendChild(more);
        if (rs.some(function (r) { return !r; })) return false;
        if (W < 820) { fitShots(card); return false; }

        const nat = $$('.cell', b).map(function (c) { return +c.dataset.w || 0; });
        const pool = pair.classList.contains('has-fill') ? others(e).length : 0;
        const inner = padX(card), chrome = card.offsetHeight - $('.shots-wrap', card).offsetHeight;
        const ways = splits(rs.length);
        const cols = function (w, unit) { return Math.max(1, Math.floor((w + 12) / (unit + 12))); };
        const setFeats = function (w) {
            if (!feats) return;
            const k = cols(w, 250);
            feats.style.setProperty('--k', k);
            feats.style.setProperty('--last', k - (feats.children.length - 1) % k);
        };
        let best = null;
        pair.classList.add('is-two');
        for (let m = 250; m <= W - GAP - min; m += 10) {
            const wa = W - GAP - m;
            pair.style.gridTemplateColumns = wa + 'px ' + m + 'px';
            setFeats(wa);
            const ha = main.offsetHeight;
            for (let s = 0; s < ways.length; s++) {
                const hs = rowHeights(rs, m - inner, ways[s]);
                const hb = chrome + hs.reduce(function (x, y) { return x + y; }, 0) + (hs.length - 1) * SHOT_GAP;
                let bad = 0, i = 0;
                ways[s].forEach(function (n, k) {
                    for (let j = 0; j < n; j++, i++) {
                        const w = hs[k] * rs[i];
                        const small = rs[i] > 1 ? 330 : 185;
                        if (w < small) bad += (small - w) * .9;                             // קטן מדי
                        if (nat[i] && w > nat[i] * 1.1) bad += (w / nat[i] - 1.1) * 300;    // הגדלה שמטשטשת
                    }
                    if (hs[k] > 660) bad += (hs[k] - 660) * .6;
                });
                const gap = Math.abs(ha - hb), k = cols(ha > hb ? m : wa, 236);
                for (let rows = 0; rows <= 6; rows++) {
                    const need = rows ? GAP + MINI_HEAD + rows * MINI + (rows - 1) * SHOT_GAP : 0;
                    if (need > gap + 6 || rows * k > pool) break;
                    const cost = (gap - need) / (rows ? 1 + rows * .7 : 1) + rows * 5 + bad;
                    if (!best || cost < best.cost) best = { cost: cost, m: m, split: ways[s], rows: rows, k: k, side: ha > hb ? b : a, blank: gap - need };
                }
            }
        }
        const wa = W - GAP - best.m;
        pair.style.gridTemplateColumns = 'minmax(0, 1fr) ' + best.m + 'px';
        setFeats(wa);
        setRows(card, rs, best.m - inner, best.split);
        if (best.rows) {
            best.side.appendChild(more);
            fillMore(e, best.rows * best.k, best.k);
        } else main.classList.add('is-stretch');
        (best.side === a && best.rows ? card : main).classList.add('is-stretch');
        if (!best.rows) card.classList.add('is-stretch');
        pair.dataset.fit = JSON.stringify({ m: best.m, split: best.split, rows: best.rows, k: best.k, blank: Math.round(best.blank) });
        return best.rows > 0;
    }

    /* סרטון אנכי עומד בצד, ולידו היכולות וצילומי המסך. רוחב הסרטון נקבע כך ששני הצדדים נגמרים באותו קו.
       במסך בינוני צילומי המסך יורדים לשורה משלהם, ובטלפון הכול זה מתחת לזה */
    function fitTall(pair) {
        const film = $('.pair-a .sec', pair), secs = $$('.pair-b > .sec', pair), feats = $('.feats', pair), card = $('.pair-b > .card', pair);
        const W = pair.clientWidth, rs = card ? ratios(card) : [], wide = W >= 1100, ready = rs.every(Boolean);
        pair.className = 'pair has-tall' + (wide ? ' is-two' : W >= 540 && feats ? ' is-mid' : '');
        pair.style.gridTemplateColumns = '';
        if (feats) feats.style.cssText = '';
        if (wide ? !ready : W < 540 || !feats) return card && fitShots(card), false;

        /* כמה הסרטון גבוה מהצד השני, כשרוחבו m והיכולות ב-k עמודות */
        const lay = function (m, k) {
            pair.style.gridTemplateColumns = 'minmax(0, 1fr) ' + m + 'px';
            if (feats) {
                feats.style.setProperty('--k', k);
                feats.style.setProperty('--last', k - (feats.children.length - 1) % k);
            }
            if (card && wide) setRows(card, rs, W - GAP - m - padX(card), [rs.length]);
            const side = wide ? secs : secs.slice(0, 1);
            return film.offsetHeight - side.reduce(function (h, x) { return h + x.offsetHeight; }, (side.length - 1) * GAP);
        };
        let best = null;
        pair.classList.add('is-free');
        for (let k = 1; k <= 3; k++) {
            let lo = 220, hi = Math.min(470, W / 2);
            for (let i = 0; i < 9; i++) {
                const mid = (lo + hi) / 2;
                if (lay(mid, k) < 0) lo = mid; else hi = mid;
            }
            const off = lay(hi, k), unit = (W - GAP - hi - (k - 1) * 12) / k;
            const pic = card && wide ? $('.cell', card).offsetWidth : 120;
            const cost = Math.abs(hi - 380) + Math.abs(off) * 2 + Math.max(0, 225 - unit) * 6 + Math.max(0, 120 - pic) * 2;
            if (!best || cost < best.cost) best = { cost: cost, m: hi, k: k, off: off };
        }
        lay(best.m, best.k);
        pair.classList.remove('is-free');
        if (card && !wide) fitShots(card);
        pair.dataset.fit = JSON.stringify({ m: Math.round(best.m), k: best.k, blank: Math.round(best.off) });
        return false;
    }

    function fit(e) {
        const body = $('.p-body', elProduct);
        if (!body) return;
        const W = body.clientWidth, pair = $('.pair', body);
        const used = !pair ? false : pair.classList.contains('has-tall') ? fitTall(pair) : fitPair(e, pair);
        $$('.p-body > .card', elProduct).forEach(function (c) { if ($('.shots', c)) fitShots(c); });
        $$('.p-body > .card .prose', elProduct).forEach(function (t) { t.classList.toggle('is-wide', W >= 820); });
        if (!used) fillBottom(e);
        $$('.shots', body).forEach(function (x) { x.dispatchEvent(new Event('scroll')); });
    }

    function wireBody(e) {
        const body = $('.p-body', elProduct);
        wireVideo(body);
        wireShots(body);
        readSizes(e, body);
        fit(e);
        if (bag.ro) bag.ro.disconnect();
        if ('ResizeObserver' in window) {
            let last = body.clientWidth, tall = window.innerHeight, raf = 0;
            bag.ro = new ResizeObserver(function () {
                if (body.clientWidth === last) return;
                last = body.clientWidth; tall = window.innerHeight;
                cancelAnimationFrame(raf);
                raf = requestAnimationFrame(function () { fit(e); });
            });
            bag.ro.observe(body);
            // חלון שגדל לגובה (לא סרגל הכתובת של הנייד)
            window.onresize = function () { if (current === e.id && Math.abs(window.innerHeight - tall) > 120) { tall = window.innerHeight; fit(e); } };
        }
        if (document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(function () { if (current === e.id) fit(e); });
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
                if (current === e.id) fit(e);
            };
            if (im) { if (im.complete) got(im.naturalWidth, im.naturalHeight); im.addEventListener('load', function () { got(im.naturalWidth, im.naturalHeight); }); }
            if (v) { v.addEventListener('loadedmetadata', function () { got(v.videoWidth, v.videoHeight); }); }
        });
    }

    function wireVideo(root) {
        $$('.player', root).forEach(function (box) {
            const v = $('video', box), play = $('.play', box), wrap = box.closest('.video');
            const start = function () { const r = v.play(); if (r && r.catch) r.catch(function () { }); };
            // עד ההפעלה הראשונה התמונה נקייה, בלי פס השליטה של הדפדפן
            box.addEventListener('click', function () { if (!v.controls) start(); });
            v.addEventListener('play', function () { play.hidden = true; v.controls = true; });
            v.addEventListener('ended', function () { play.hidden = false; v.controls = false; });
            const btns = wrap ? $$('.chap button', wrap) : [], list = wrap && $('.chap', wrap);
            if (!btns.length) return;
            btns.forEach(function (b) {
                b.addEventListener('click', function () {
                    const t = parseFloat(b.dataset.t);
                    const jump = function () { v.currentTime = t + 0.05; start(); };
                    if (v.readyState > 0) jump(); else { v.addEventListener('loadedmetadata', jump, { once: true }); v.preload = 'auto'; v.load(); }
                    if (box.getBoundingClientRect().top < 0) wrap.closest('.sec').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
                });
            });
            let on = -1;
            v.addEventListener('timeupdate', function () {
                let k = -1;
                btns.forEach(function (b, i) { if (v.currentTime >= parseFloat(b.dataset.t) - 0.15) k = i; });
                if (k === on) return;
                on = k;
                btns.forEach(function (b, i) { b.classList.toggle('is-on', i === k); if (i === k) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
                if (k > -1) {
                    const li = btns[k].parentNode;
                    list.scrollTo({ top: li.offsetTop - list.clientHeight / 2 + li.offsetHeight / 2, left: li.offsetLeft - list.clientWidth / 2 + li.offsetWidth / 2, behavior: reduced ? 'auto' : 'smooth' });
                }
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
        fit(e);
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
        if (ev.target.closest('[data-share]')) {
            const data = { title: document.title, url: location.href };
            if (navigator.share && matchMedia('(pointer: coarse)').matches) navigator.share(data).catch(function () { });
            else copy(data.url, 'הקישור למוצר הועתק');
            return;
        }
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
        const r = document.documentElement, b = r.style.scrollBehavior;
        r.style.scrollBehavior = 'auto';
        window.scrollTo(0, y);
        r.style.scrollBehavior = b;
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
