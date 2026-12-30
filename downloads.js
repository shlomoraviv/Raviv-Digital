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
        if (t && (t.tagName === 'IMG' || t.tagName === 'VIDEO')) useCdn(t);
    }, true);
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
            .replace(/["'`´’‘“”״׳]/g, '')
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
        return '<img class="ic" src="' + esc(e.p.iconImg) + '" width="128" height="128" alt=""' + (eager ? '' : ' loading="lazy"') + ' decoding="async" draggable="false">';
    };
    const art = function (e) { return '<div class="art">' + shape(e.shape) + img(e, true) + '</div>'; };
    const price = function (e) {
        return '<p class="price' + (e.cat === 'paid' && !e.priceText ? ' is-quote' : '') + '">' + esc(e.cat === 'paid' ? e.priceText || 'לפי הצעת מחיר' : 'חינם') + '</p>';
    };

    function dlAttrs(d) {
        if (d.contact) return 'href="' + esc(mailUrl(d.contact)) + '" target="_blank" rel="noopener"';
        if (d.external) return 'href="' + esc(d.url) + '" target="_blank" rel="noopener"';
        return 'href="' + esc(d.url) + '" download="' + esc(d.file || '') + '" rel="noopener"';
    }

    function paidCard(e, words) {
        return '<article class="tile ' + e.tone + '">' +
            '<div class="tile-tx">' + (e.badge ? '<span class="new">' + esc(e.badge.text) + '</span>' : '') +
            '<h3><a class="hit" href="#app/' + e.id + '">' + mark(e.name, words) + '</a></h3><p class="kind">' + esc(e.kind) + '</p></div>' + art(e) +
            '<p class="tile-desc">' + mark(e.desc, words) + '</p>' +
            '<ul class="ticks">' + (e.highlights || []).map(function (h) { return '<li>' + ic('tick') + '<span>' + mark(h, words) + '</span></li>'; }).join('') + '</ul>' +
            '<div class="tile-foot">' + price(e) + '<div class="acts">' +
            (e.p.video && !e.edition ? '<a class="btn btn--light over" href="#app/' + e.id + '" data-play aria-label="צפייה בהדגמה של ' + esc(e.name) + '">' + ic('play') + 'הדגמה</a>' : '') +
            '<span class="btn">לפרטים ולרכישה</span></div></div></article>';
    }

    function freeCard(e, words) {
        const d = e.downloads.length === 1 ? e.downloads[0] : null;
        return '<article class="item ' + e.tone + '">' +
            '<div class="item-top">' + img(e) + '<div><h3><a class="hit" href="#app/' + e.id + '">' + mark(e.name, words) + '</a></h3><p class="kind">' + esc(e.kind) + '</p></div></div>' +
            '<p>' + mark(e.desc, words) + '</p>' +
            '<div class="item-foot">' +
            (d ? '<a class="btn btn--tonal over" ' + dlAttrs(d) + ' aria-label="הורדת ' + esc(e.name) + '">' + ic('download') + 'הורדה</a>' + (d.size ? '<bdi>' + esc(d.size) + '</bdi>' : '')
                : '<span class="btn btn--tonal">' + (e.downloads.length ? 'להורדה ולמדריך' : 'לפרטים') + '</span>') +
            '</div></article>';
    }

    const grid = function (cat, items, words) {
        return '<div class="grid grid--' + cat + '">' + items.map(function (e) { return cat === 'paid' ? paidCard(e, words) : freeCard(e, words); }).join('') + '</div>';
    };
    const results = function (n) { return n === 1 ? 'תוצאה אחת' : n + ' תוצאות'; };

    /* ============================================================
       תצוגת הקטלוג
       ============================================================ */
    const elCatalog = $('#catalog'), elProduct = $('#product'), elPanel = $('#panel'), elShelf = $('#shelf');
    const elQ = $('#q'), elClear = $('#q-clear'), elLive = $('#live'), elNav = $('#bar');
    const state = { cat: 'paid', type: 'all', q: '' };

    /* המדף: כל מוצר פעם אחת. תוך כדי חיפוש נשארים בולטים רק המתאימים */
    elShelf.innerHTML = LIST.filter(function (e) { return !e.edition; }).map(function (e) {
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
        $$('.cat').forEach(function (b) {
            const cat = b.dataset.cat, on = !hits && state.cat === cat;
            const n = (hits || LIST).filter(function (e) { return e.cat === cat; }).length;
            b.setAttribute('aria-selected', on ? 'true' : 'false');
            b.tabIndex = on || (hits && cat === 'paid') ? 0 : -1;
            $('[data-count]', b).textContent = hits ? (n ? results(n) : 'אין תוצאות') : count(cat, n);
        });
        elPanel.setAttribute('aria-labelledby', 'tab-' + state.cat);
        paintShelf(hits);
    }

    function chips(items) {
        const types = Object.keys(TYPES).filter(function (t) { return items.some(function (e) { return e.p.type === t; }); });
        if (types.length < 2) return '';
        const one = function (k, label, icon, n) {
            return '<button type="button" class="chip" data-type="' + k + '" aria-pressed="' + (state.type === k) + '">' + ic(state.type === k ? 'check' : icon) + esc(label) + ' ' + n + '</button>';
        };
        return '<div class="chips" role="group" aria-label="סינון לפי סוג">' + one('all', 'הכול', 'all', items.length) +
            types.map(function (t) { return one(t, TYPES[t].many, t, items.filter(function (e) { return e.p.type === t; }).length); }).join('') + '</div>';
    }

    function renderCatalog(animate) {
        const q = state.q.trim();
        elClear.hidden = !q;
        if (!q) {
            const cat = state.cat, all = inCat(cat);
            const items = cat === 'free' && state.type !== 'all' ? all.filter(function (e) { return e.p.type === state.type; }) : all;
            elPanel.innerHTML = '<h2 class="sr">' + CATS[cat].title + '</h2>' + (cat === 'free' ? chips(all) : '') + grid(cat, items);
            renderTabs(null);
            elLive.textContent = CATS[cat].title + ': ' + count(cat, items.length);
        } else {
            const r = find(q);
            const by = function (c) { return r.hits.filter(function (e) { return e.cat === c; }); };
            const paid = by('paid'), free = by('free');
            let html = r.note ? '<p class="note">' + ic('info') + esc(r.note) + '</p>' : '';
            if (r.hits.length) {
                const parts = [['paid', paid], ['free', free]].filter(function (x) { return x[1].length; });
                // הקבוצה שבה ההתאמה הטובה ביותר מוצגת ראשונה
                parts.sort(function (a, b) { return r.hits.indexOf(a[1][0]) - r.hits.indexOf(b[1][0]); });
                html += parts.map(function (x) { return '<h2 class="head">' + CATS[x[0]].title + '<span>' + results(x[1].length) + '</span></h2>' + grid(x[0], x[1], r.words); }).join('');
            } else {
                html += '<div class="empty"><h2>לא נמצאו תוצאות עבור «' + esc(q) + '»</h2><p>אפשר לנסות מילה אחרת, או לעבור על כל הרשימה.</p>' +
                    '<div><button type="button" class="btn btn--gold" data-go="paid">תוכנות בתשלום</button><button type="button" class="btn" data-go="free">אפליקציות חינמיות</button></div></div>';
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

    function setCat(cat, keep) {
        state.cat = cat;
        if (!keep) { state.q = ''; elQ.value = ''; state.type = 'all'; }
        history.replaceState(history.state, '', '#' + cat);
        renderCatalog(true);
    }

    $('.cats').addEventListener('click', function (ev) {
        const b = ev.target.closest('.cat');
        if (b) setCat(b.dataset.cat);
    });
    $('.cats').addEventListener('keydown', function (ev) {
        const go = { ArrowLeft: 'free', ArrowRight: 'paid', Home: 'paid', End: 'free' }[ev.key];
        if (!go) return;
        ev.preventDefault();
        setCat(go);
        $('#tab-' + go).focus();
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
        if (go) { setCat(go.dataset.go); $('#tab-' + go.dataset.go).focus(); }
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
    const section = function (id, title, body, cls) {
        return '<section class="sec ' + (cls || '') + '" aria-labelledby="' + id + '"><h2 id="' + id + '">' + esc(title) + '</h2>' + body + '</section>';
    };

    function videoHtml(src, poster, title, chapters, note, ratio) {
        return '<div class="video' + (chapters && chapters.length ? ' has-chap' : '') + '">' +
            '<div class="player"' + (ratio ? ' style="aspect-ratio:' + esc(ratio) + '"' : '') + '><video playsinline preload="' + (poster ? 'none' : 'metadata') + '" src="' + esc(src) + '"' + (poster ? ' poster="' + esc(poster) + '"' : '') + ' aria-label="' + esc(title) + '"></video>' +
            '<button type="button" class="play" aria-label="הפעלת הסרטון">' + ic('play') + '</button></div>' +
            (chapters && chapters.length ? '<ol class="chap" aria-label="פרקים בסרטון">' + chapters.map(function (c) {
                return '<li><button type="button" data-t="' + c.t + '"><time>' + time(c.t) + '</time><span>' + esc(c.title) + '</span></button></li>';
            }).join('') + '</ol>' : '') + '</div>' + (note ? '<p class="cap">' + esc(note) + '</p>' : '');
    }

    function shotsHtml(list, name) {
        const items = list.map(function (g, i) { return typeof g === 'string' ? { src: g, alt: name + ', תמונה ' + (i + 1) } : g; });
        return '<div class="shots-wrap"><div class="shots" tabindex="0" role="group" aria-label="צילומי מסך של ' + esc(name) + '">' + items.map(function (g, i) {
            return '<button type="button" class="shot" data-i="' + i + '" aria-label="הגדלה: ' + esc(g.alt) + '"><img src="' + esc(g.src) + '" alt="' + esc(g.alt) + '" loading="lazy" decoding="async" draggable="false"></button>';
        }).join('') + '</div>' +
            '<button type="button" class="arrow arrow--prev" data-dir="-1" aria-label="לתמונות הקודמות" hidden>' + ic('chev-r') + '</button>' +
            '<button type="button" class="arrow arrow--next" data-dir="1" aria-label="לתמונות הבאות" hidden>' + ic('chev-l') + '</button></div>';
    }

    function guideHtml(guide) {
        return guide.map(function (g) {
            if (g.type === 'steps') {
                const numbered = g.steps.every(function (s) { return typeof s.n === 'number'; });
                return '<' + (numbered ? 'ol' : 'ul') + ' class="steps' + (numbered ? '' : ' is-points') + '">' + g.steps.map(function (s) {
                    return '<li><span class="step-n">' + (numbered ? s.n : ic('check')) + '</span><div><b>' + s.title + '</b>' + (s.lines || []).map(function (l) { return '<p>' + l + '</p>'; }).join('') + '</div></li>';
                }).join('') + '</' + (numbered ? 'ol' : 'ul') + '>';
            }
            if (g.type === 'list') {
                const long = g.items.join('').length / g.items.length > 42;
                return '<ul class="steps is-points' + (long ? '' : ' is-short') + '">' + g.items.map(function (x) { return '<li><span class="step-n">' + ic('check') + '</span><div>' + x + '</div></li>'; }).join('') + '</ul>';
            }
            return '<p>' + g.text + '</p>';
        }).join('');
    }

    function buyBox(e) {
        const paid = e.cat === 'paid';
        let html = '<aside class="buy' + (e.downloads.length > 1 ? ' is-multi' : '') + '" aria-label="' + (paid ? 'רכישה' : 'הורדה') + '">' + price(e);
        e.downloads.forEach(function (d, i) {
            const file = [d.ext, d.size].filter(Boolean).join(' ');
            html += '<a class="btn' + (d.contact ? '' : i ? ' btn--tonal' : '') + '" ' + dlAttrs(d) + '>' + ic(d.contact ? 'mail' : d.icon || (d.external && !d.ext ? 'external' : 'download')) + '<span>' + esc(d.label) + '</span>' + (file ? '<small><bdi>' + esc(file) + '</bdi></small>' : '') + '</a>';
        });
        if (paid || !e.downloads.length) {
            if (!e.downloads.length) html += '<a class="btn" ' + dlAttrs({ contact: e.name }) + '>' + ic('mail') + '<span>יצירת קשר</span></a>';
            html += '<p class="buy-note">נפתח ב־Gmail. אפשר גם לכתוב ישירות:</p><button type="button" class="copy" data-copy="' + MAIL + '" aria-label="העתקת כתובת המייל"><bdi>' + MAIL + '</bdi>' + ic('copy') + '</button>';
        }
        if (!paid && e.p.paidEdition) html += '<a class="up" href="#app/' + e.id + '-full">' + ic('paid') + '<span><b>' + esc(e.p.paidEdition.name) + '</b>חילוץ ללא מגבלה</span>' + ic('chev-l') + '</a>';
        return html + '</aside>';
    }

    let bag = { shots: [], io: null };

    function renderProduct(e) {
        const p = e.p, paid = e.cat === 'paid';
        const title = e.edition ? e.name : p.headline || p.name;
        const lead = e.edition ? e.desc : p.headline ? p.intro : p.desc;
        const back = '#' + e.cat;

        let html = '<div class="' + e.tone + '"><header class="p-head">' +
            '<div class="p-nav"><a href="' + back + '" data-back>' + ic('back') + esc(CATS[e.cat].title) + '</a>' +
            '<button type="button" data-share>' + ic('share') + 'שיתוף</button></div>' +
            '<div class="p-top">' + art(e) + '<div class="p-tx">' + (e.badge ? '<span class="new">' + esc(e.badge.text) + '</span>' : '') +
            '<h1 tabindex="-1"' + (title.length > 30 ? ' class="is-long"' : '') + '>' + esc(title) + '</h1><p class="kind">' + esc(e.kind) + '</p>' +
            (lead ? '<p class="p-lead">' + esc(lead) + '</p>' : '') +
            (p.requirements ? '<p class="p-req">' + ic('lock') + esc(p.requirements) + '</p>' : '') +
            '</div>' + buyBox(e) + '</div></header><div class="p-body">';

        const media = [];
        if (p.video) media.push(section('s-video', p.videoTitle || 'סרטון הדגמה', videoHtml(p.video, p.videoPoster, p.videoTitle || 'סרטון הדגמה: ' + p.name, p.chapters, p.videoNote, p.videoRatio)));
        const feats = p.features ? section('s-feat', p.featuresTitle || 'מה כלול?', '<ul class="feats">' + p.features.map(function (f, i) {
            return '<li class="t-' + TONES[i % TONES.length] + '"><span class="badge">' + shape(SHAPES[i % SHAPES.length]) + ic(f.icon || 'check') + '</span><div><b>' + esc(f.title) + '</b>' + (f.text ? '<p>' + esc(f.text) + '</p>' : '') + '</div></li>';
        }).join('') + '</ul>' + (p.showCost ? '<p class="cost">עולה <b>' + esc(p.priceText) + '</b></p>' : '')) : '';
        const shots = p.gallery && p.gallery.length ? section('s-shots', 'צילומי מסך', shotsHtml(p.gallery, p.name)) : '';
        html += media.join('') + (p.mediaDir ? '<div id="media-top"></div>' : '') + feats + shots +
            (p.guide && p.guide.length ? section('s-guide', /steps/.test(JSON.stringify(p.guide)) && p.guide.some(function (g) { return g.steps && typeof g.steps[0].n === 'number'; }) ? 'פרטים והוראות' : 'על המוצר', '<div class="prose">' + guideHtml(p.guide) + '</div>') : '') +
            (p.mediaDir ? '<div id="media-soon">' + soonHtml() + '</div>' : '') +
            (p.notice ? '<div class="warn" role="note"><span class="badge">' + shape('squircle') + ic('warn') + '</span><div><b>' + esc(p.notice.title) + '</b><p>' + esc(p.notice.text) + '</p></div></div>' : '');

        const others = inCat(e.cat).filter(function (x) { return x.p !== p; }).slice(0, 3);
        if (others.length) {
            html += '<section class="sec sec--more" aria-labelledby="s-more"><h2 id="s-more">עוד ' + esc(CATS[e.cat].title) + '</h2><div class="minis">' + others.map(function (x) {
                return '<a class="mini" href="#app/' + x.id + '">' + img(x) + '<span><b>' + esc(x.name) + '</b><small>' + esc(x.kind) + '</small></span></a>';
            }).join('') + '</div></section>';
        }
        html += '</div></div>';

        const main = e.downloads[0];
        if (main) {
            html += '<div class="dock" id="dock"><div>' + img(e, true) + '<p><b>' + esc(e.name) + '</b>' + esc(paid ? e.priceText || 'לפי הצעת מחיר' : 'חינם') + '</p>' +
                '<a class="btn" ' + dlAttrs(main) + '>' + (main.contact ? 'לרכישה' : 'הורדה') + '</a></div></div>';
        }
        elProduct.innerHTML = html;
        wireProduct(e);
    }

    const soonHtml = function () {
        return '<div class="soon t-sky"><span class="badge">' + shape('flower') + ic('media') + '</span><div><b>סרטון ותמונות בדרך</b><p>הדגמה מצולמת ותמונות של הגרסה יעלו לכאן בקרוב.</p></div></div>';
    };

    function wireVideo(root) {
        $$('.video', root).forEach(function (box) {
            const v = $('video', box), play = $('.play', box), btns = $$('.chap button', box), list = $('.chap', box);
            const start = function () { const r = v.play(); if (r && r.catch) r.catch(function () { }); };
            // עד ההפעלה הראשונה התמונה נקייה, בלי פס השליטה של הדפדפן
            $('.player', box).addEventListener('click', function () { if (!v.controls) start(); });
            v.addEventListener('play', function () { play.hidden = true; v.controls = true; });
            v.addEventListener('ended', function () { play.hidden = false; v.controls = false; });
            btns.forEach(function (b) {
                b.addEventListener('click', function () {
                    const t = parseFloat(b.dataset.t);
                    const jump = function () { v.currentTime = t + 0.05; start(); };
                    if (v.readyState > 0) jump(); else { v.addEventListener('loadedmetadata', jump, { once: true }); v.preload = 'auto'; v.load(); }
                    if (box.getBoundingClientRect().top < 0) box.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
                });
            });
            let on = -1;
            if (btns.length) v.addEventListener('timeupdate', function () {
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
                const max = row.scrollWidth - row.clientWidth, x = Math.abs(row.scrollLeft);
                arrows[0].hidden = max < 8 || x < 8;
                arrows[1].hidden = max < 8 || x > max - 8;
            };
            row.addEventListener('scroll', upd, { passive: true });
            window.addEventListener('resize', upd);
            $$('img', row).forEach(function (im) {
                const done = function () { im.parentNode.classList.add('is-loaded'); upd(); };
                if (im.complete && im.naturalWidth) done(); else im.addEventListener('load', done);
            });
            upd();
            w.addEventListener('click', function (ev) {
                const a = ev.target.closest('.arrow');
                if (a) return row.scrollBy({ left: -a.dataset.dir * row.clientWidth * 0.8, behavior: reduced ? 'auto' : 'smooth' });
                const s = ev.target.closest('.shot');
                if (s) openLb($$('.shot img', row), +s.dataset.i, s);
            });
        });
    }

    function wireProduct(e) {
        wireVideo(elProduct);
        wireShots(elProduct);
        if (bag.io) bag.io.disconnect();
        const bar = $('#dock'), buy = $('.buy', elProduct);
        if (bar && 'IntersectionObserver' in window) {
            bag.io = new IntersectionObserver(function (es) { bar.classList.toggle('is-on', !es[0].isIntersecting && es[0].boundingClientRect.top < 0); });
            bag.io.observe(buy);
        }
        if (e.p.mediaDir) loadMedia(e);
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
        const dir = e.p.mediaDir, files = await listMedia(dir);
        const top = $('#media-top'), soon = $('#media-soon');
        if (!files.length || !top || current !== e.id) return;
        const path = function (f) { return dir + '/' + encodeURIComponent(f); };
        const vids = files.filter(function (f) { return IS_VID.test(f); }), pics = files.filter(function (f) { return IS_IMG.test(f); });
        top.innerHTML = vids.map(function (f, i) { return section('s-mv' + i, i ? 'סרטון נוסף' : 'סרטון הדגמה', videoHtml(path(f), '', 'סרטון: ' + e.name)); }).join('');
        soon.innerHTML = pics.length ? section('s-mp', 'תמונות', shotsHtml(pics.map(function (f, i) { return { src: path(f), alt: e.name + ', תמונה ' + (i + 1) }; }), e.name)) : '';
        wireVideo(top);
        wireShots(soon);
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
        if (b && history.state && history.state.inside) { ev.preventDefault(); history.back(); }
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
       ניווט: #paid, #free, #app/<מזהה> — עם כפתור «אחורה» ומיקום גלילה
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
                const v = $('.video', elProduct);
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
        elCatalog.hidden = false;
        document.title = SITE_TITLE;
        if (h === 'free' || h === 'paid') state.cat = h;
        else if (prev && !state.q) state.cat = BY_ID[prev].cat;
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

    // «מרכז ההורדות» בתפריט: חזרה לראש הקטלוג
    $('[data-home]').addEventListener('click', function (ev) {
        ev.preventDefault();
        state.q = ''; elQ.value = ''; state.type = 'all';
        if (current) { history.pushState(null, '', '#paid'); saved.id = null; route(); }
        else setCat('paid');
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
