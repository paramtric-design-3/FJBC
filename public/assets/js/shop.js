/* =========================================================
   FJBC — shoppagina
   Menu, filter, bestelknoppen en footer. Geen externe bibliotheken.
   ========================================================= */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const MAIL = 'hallo@fjbc-commissaris.com';

  /* ---------- menu ---------- */
  const toggle = $('.nav__toggle');
  const menu = $('#menu');
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
    if (open) menu.removeAttribute('inert'); else menu.setAttribute('inert', '');
  }
  toggle.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $('.menu-frame').addEventListener('click', () => setMenu(false));
  $$('#menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- bestelknoppen ---------- */
  // Met een betaallink in data-betaal gaat de knop naar de betaalpagina.
  // Zonder betaallink opent de knop een e-mail met de productnaam en prijs.
  $$('.product').forEach(p => {
    const name = $('.product__name', p).textContent.trim();
    const price = $('.product__price', p).textContent.trim();
    const pay = p.dataset.betaal;
    const href = pay || `mailto:${MAIL}?subject=${encodeURIComponent('Bestelling: ' + name)}&body=${encodeURIComponent(`Ik wil graag bestellen:\n${name} (${price})\n\nNaam:\nAdres:\n`)}`;
    $$('.product__buy, .product__media', p).forEach(a => {
      a.href = href;
      if (pay) { a.target = '_blank'; a.rel = 'noopener'; }
    });
  });

  /* ---------- filter ---------- */
  const buttons = $$('.shop__filter button');
  buttons.forEach(b => b.addEventListener('click', () => {
    buttons.forEach(x => x.classList.toggle('is-active', x === b));
    const f = b.dataset.filter;
    $$('.product').forEach(p => { p.hidden = f !== 'alle' && p.dataset.soort !== f; });
    onScroll();
  }));

  /* ---------- reveal ---------- */
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach(el => io.observe(el));

  /* ---------- footer: klok en onthullen ---------- */
  const clock = $('.clock');
  const tz = $('.tz');
  function tickClock() {
    const now = new Date();
    clock.textContent = new Intl.DateTimeFormat('nl-NL', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Amsterdam' }).format(now);
    const part = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Amsterdam', timeZoneName: 'short' }).formatToParts(now).find(x => x.type === 'timeZoneName');
    if (tz && part) tz.textContent = part.value.replace('GMT+1', 'CET').replace('GMT+2', 'CEST');
  }
  tickClock(); setInterval(tickClock, 15000);
  $('.year').textContent = new Date().getFullYear();

  const footer = $('.footer');
  const shade = $('.footer__shade');
  const main = $('.main');
  function onScroll() {
    document.body.classList.toggle('scrolled', scrollY > 10);
    const bottom = main.getBoundingClientRect().bottom;
    shade.style.opacity = (clamp(1 - (innerHeight - bottom) / innerHeight) * 0.35).toFixed(3);
    footer.classList.toggle('is-visible', bottom < innerHeight + 2);
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
})();
