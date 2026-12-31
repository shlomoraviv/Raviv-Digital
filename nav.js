/* הסרגל העליון: תפריט במסכים צרים, רקע בזמן גלילה וסימון המקום בעמוד */
(function () {
    'use strict';
    var nav = document.getElementById('mainNav');
    if (!nav) return;
    var btn = nav.querySelector('.site-burger');
    var links = Array.prototype.slice.call(nav.querySelectorAll('.site-links a'));

    function open(on) {
        nav.classList.toggle('menu-open', on);
        btn.setAttribute('aria-expanded', on ? 'true' : 'false');
    }
    var isOpen = function () { return nav.classList.contains('menu-open'); };
    btn.addEventListener('click', function () { open(!isOpen()); });
    document.addEventListener('click', function (e) { if (isOpen() && !nav.contains(e.target)) open(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen()) { open(false); btn.focus(); } });
    links.forEach(function (a) { a.addEventListener('click', function () { open(false); }); });

    // בעמוד הבית: הקו עובר לקישור של האזור שרואים עכשיו
    var parts = links.map(function (a) {
        var to = a.getAttribute('data-part') || a.getAttribute('href');
        return { a: a, el: to.charAt(0) === '#' ? document.querySelector(to) : null };
    }).filter(function (x) { return x.el; });
    function here() {
        nav.classList.toggle('scrolled', window.pageYOffset > 50 || nav.hasAttribute('data-solid'));
        if (!parts.length) return;
        var line = window.innerHeight * 0.35, now = parts[0];
        parts.forEach(function (x) { if (x.el.getBoundingClientRect().top <= line && x.el.getBoundingClientRect().bottom > 0) now = x; });
        if (window.innerHeight + window.pageYOffset >= document.documentElement.scrollHeight - 4) now = parts[parts.length - 1];
        parts.forEach(function (x) { x.a.classList.toggle('is-here', x === now); });
    }
    window.addEventListener('scroll', here, { passive: true });
    window.addEventListener('resize', here);
    here();

    // חזרה עם כפתור «אחורה»: בלי מסגרת שנשארת סביב הקישור שנלחץ
    window.addEventListener('pageshow', function (e) {
        if (e.persisted && nav.contains(document.activeElement)) document.activeElement.blur();
    });
})();
