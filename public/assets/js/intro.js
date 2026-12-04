/* =========================================================
   FJBC — intro
   Eenmaal per sessie: het blok vouwt open, de letters rollen
   op hun plek en het merk schuift naar het logo in de header.
   Klik, Escape of wachten slaat de intro over.
   Te verwijderen: dit bestand, de <script>-regels in de <head>
   van index.html en het blok "intro" onderaan style.css.
   Opnieuw afspelen: fjbcIntro(true) in de console.
   ========================================================= */
(function () {
  var SVG = '<svg viewBox="1.2 1.5 119 119" aria-hidden="true"><defs><path id="fjlF" d="M60.12,26.12 L28.62,26.00 L27.88,26.50 L27.25,27.50 L27.25,58.88 L27.62,59.75 L28.38,60.50 L28.88,60.75 L30.88,60.88 L42.25,60.75 L43.62,59.50 L43.88,58.75 L43.88,51.50 L44.50,50.62 L55.25,50.62 L57.00,49.62 L57.50,48.50 L57.50,41.25 L57.25,40.50 L56.75,40.00 L55.38,39.75 L44.38,39.88 L43.88,39.38 L43.88,37.62 L44.62,37.00 L59.38,37.00 L60.50,36.50 L61.00,35.25 L61.00,27.38 L60.62,26.50Z" fill-rule="evenodd"/><path id="fjlJ" d="M93.38,26.38 L92.62,26.00 L78.38,26.00 L77.12,27.00 L76.88,27.75 L77.00,47.25 L76.50,47.88 L74.88,47.88 L74.25,47.38 L74.00,43.50 L73.38,42.88 L61.12,42.88 L60.25,43.38 L60.12,56.38 L60.38,57.38 L61.38,59.00 L63.62,60.50 L65.00,60.88 L90.00,60.88 L92.38,59.75 L92.88,59.25 L93.75,57.88 L94.00,56.88 L94.00,27.62Z" fill-rule="evenodd"/><path id="fjlB" d="M28.25,62.62 L27.50,63.38 L27.25,64.12 L27.25,94.25 L28.38,95.62 L29.25,95.88 L54.50,95.88 L56.12,95.62 L57.62,94.88 L58.88,93.50 L59.50,91.12 L59.38,83.25 L58.88,81.38 L56.50,79.00 L56.50,78.38 L57.75,77.62 L58.88,76.50 L59.38,74.50 L59.50,67.62 L58.62,64.25 L57.38,63.12 L55.12,62.25 L32.25,62.25 L29.00,62.38ZM41.00,84.38 L41.62,83.62 L43.62,83.62 L44.62,84.38 L44.75,85.38 L44.50,85.88 L43.50,86.62 L41.75,86.75 L41.00,86.00ZM41.12,71.75 L41.75,71.25 L43.62,71.38 L44.50,72.12 L44.75,73.25 L44.12,74.00 L43.38,74.38 L41.50,74.25 L41.00,73.50Z" fill-rule="evenodd"/><path id="fjlC" d="M62.75,63.62 L61.88,64.50 L61.00,67.00 L61.00,91.50 L62.00,93.75 L63.12,94.88 L64.62,95.62 L65.88,95.88 L90.25,95.75 L92.38,94.88 L93.50,93.38 L94.00,91.75 L93.88,81.50 L93.38,81.00 L92.88,80.88 L80.50,80.75 L79.50,81.38 L79.25,83.25 L78.88,83.75 L78.38,84.00 L76.75,84.00 L76.25,83.75 L75.88,83.12 L75.88,75.50 L76.38,74.88 L76.88,74.75 L78.62,74.88 L79.25,75.50 L79.62,77.38 L80.38,77.88 L93.50,77.75 L94.00,76.88 L94.00,66.38 L93.75,65.25 L93.00,64.12 L91.75,63.00 L89.50,62.25 L66.38,62.25 L63.88,62.88Z" fill-rule="evenodd"/><clipPath id="fjrF"><rect x="25.75" y="25.40" width="36.88" height="36.20"/></clipPath><clipPath id="fjrJ"><rect x="58.62" y="25.40" width="37.00" height="36.20"/></clipPath><clipPath id="fjrB"><rect x="25.75" y="61.65" width="35.38" height="34.95"/></clipPath><clipPath id="fjrC"><rect x="59.38" y="61.65" width="36.25" height="34.95"/></clipPath></defs><rect class="sq" x="1.2" y="1.5" width="119" height="119"/><g class="reels"><g clip-path="url(#fjrF)"><g class="trk" style="--s:-365.50px;--d:1.15s"><use href="#fjlF" y="0"/><use href="#fjlF" y="43"/><use href="#fjlF" y="86"/><use href="#fjlF" y="129"/><use href="#fjlF" y="172"/><use href="#fjlF" y="215"/><use href="#fjlF" y="258"/><use href="#fjlF" y="301"/><use href="#fjlF" y="344"/></g></g><g clip-path="url(#fjrJ)"><g class="trk" style="--s:365.50px;--d:1.15s"><use href="#fjlJ" y="0"/><use href="#fjlJ" y="-43"/><use href="#fjlJ" y="-86"/><use href="#fjlJ" y="-129"/><use href="#fjlJ" y="-172"/><use href="#fjlJ" y="-215"/><use href="#fjlJ" y="-258"/><use href="#fjlJ" y="-301"/><use href="#fjlJ" y="-344"/></g></g><g clip-path="url(#fjrB)"><g class="trk" style="--s:365.50px;--d:1.15s"><use href="#fjlB" y="0"/><use href="#fjlB" y="-43"/><use href="#fjlB" y="-86"/><use href="#fjlB" y="-129"/><use href="#fjlB" y="-172"/><use href="#fjlB" y="-215"/><use href="#fjlB" y="-258"/><use href="#fjlB" y="-301"/><use href="#fjlB" y="-344"/></g></g><g clip-path="url(#fjrC)"><g class="trk" style="--s:-365.50px;--d:1.15s"><use href="#fjlC" y="0"/><use href="#fjlC" y="43"/><use href="#fjlC" y="86"/><use href="#fjlC" y="129"/><use href="#fjlC" y="172"/><use href="#fjlC" y="215"/><use href="#fjlC" y="258"/><use href="#fjlC" y="301"/><use href="#fjlC" y="344"/></g></g></g></svg>';

  /* letters binnen het blok, in viewBox-eenheden: links, boven, breedte */
  var VB = { x: 1.2, y: 1.5, w: 119 };
  var LETTERS = { x: 27.25, y: 26.0, w: 66.75 };
  var T_BUILD = 2700, T_OUT = 1000;

  window.fjbcIntro = function (force) {
    var root = document.documentElement;
    try {
      if (!force && sessionStorage.getItem('fjbc-intro')) { root.classList.remove('fjbc-pre'); return; }
      sessionStorage.setItem('fjbc-intro', '1');
    } catch (e) {}

    var old = document.getElementById('fjbc-intro'); if (old) old.remove();
    root.classList.add('fjbc-on');
    var prevOv = root.style.overflow; root.style.overflow = 'hidden';

    var el = document.createElement('div');
    el.id = 'fjbc-intro'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<div class="curtain"></div><div class="mark">' + SVG + '</div><span class="count">000</span><span class="skip">SKIP</span>';
    document.body.appendChild(el);
    root.classList.remove('fjbc-pre');

    var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var cnt = el.querySelector('.count'), t0 = performance.now(), raf, left = false, timer;
    (function tick(t) {
      var v = Math.min(1, (t - t0) / T_BUILD);
      cnt.textContent = ('00' + Math.round(Math.pow(v, .7) * 100)).slice(-3);
      if (v < 1) raf = requestAnimationFrame(tick);
    })(t0);

    function leave() {
      if (left) return; left = true;
      clearTimeout(timer); cancelAnimationFrame(raf); removeEventListener('keydown', onKey);
      cnt.textContent = '100';
      el.classList.add('done');

      var mark = el.querySelector('.mark');
      var target = document.querySelector('[data-fjbc-logo]');
      var m = mark.getBoundingClientRect();
      if (target) {
        /* schaal zo dat de letters (niet het blok) precies op het logo vallen */
        var r = target.getBoundingClientRect();
        var u = m.width / VB.w;
        var lx = (LETTERS.x - VB.x) * u, ly = (LETTERS.y - VB.y) * u, lw = LETTERS.w * u;
        var s = r.width / lw;
        mark.style.transform = 'translate(' + (r.left - m.left - s * lx) + 'px,' + (r.top - m.top - s * ly) + 'px) scale(' + s + ')';
        el.querySelector('.reels').style.fill = getComputedStyle(target).backgroundColor;
      } else {
        mark.style.transform = 'translateY(-100vh)';
      }
      el.classList.add('out');
      root.style.overflow = prevOv;
      setTimeout(function () { root.classList.remove('fjbc-on'); el.remove(); }, reduced ? 30 : T_OUT + 30);
    }
    function onKey(e) { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') leave(); }

    el.addEventListener('click', leave);
    addEventListener('keydown', onKey);
    timer = setTimeout(leave, reduced ? 500 : T_BUILD + 250);
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { fjbcIntro(); });
  else fjbcIntro();
})();
