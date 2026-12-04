/* =========================================================
   FJBC — interacties
   Geen externe bibliotheken. Elk onderdeel staat los
   en is te verwijderen zonder dat de rest stopt.
   ========================================================= */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* ---------- header: kleur wisselen boven donkere secties ---------- */
  const nav = $('.nav');
  const hero = $('.hero');
  const main = $('.main');
  function updateHeader() {
    const y = 40;
    const mainTop = main.getBoundingClientRect().top;
    const overHero = mainTop > y;
    nav.dataset.theme = overHero ? 'dark' : 'light';
    document.body.classList.toggle('scrolled', !overHero);
  }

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

  /* ---------- hero: diavoorstelling met rollende tekst ---------- */
  const slides = $$('.hero__slide');
  const dotsWrap = $('.hero__dots');
  const bar = $('.hero__bar span');
  const DURATION = 6000;
  let current = 0, start = performance.now();

  slides.forEach((_, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', `Project ${i + 1}`);
    b.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(b);
  });
  const dots = $$('button', dotsWrap);

  function roll(el, text) {
    const old = el.querySelector('span');
    const next = document.createElement('span');
    next.textContent = text;
    next.className = 'in';
    el.appendChild(next);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      old.classList.add('out');
      next.classList.remove('in');
    }));
    setTimeout(() => old.remove(), 900);
  }

  function goTo(i) {
    if (i === current) return;
    const prev = slides[current];
    const next = slides[i];
    slides.forEach(s => s.classList.remove('is-leaving'));
    prev.classList.remove('is-active');
    prev.classList.add('is-leaving');
    next.classList.add('is-active');
    roll($('[data-roll="name"]'), next.dataset.name);
    roll($('[data-roll="year"]'), next.dataset.year);
    $('.hero__link').href = next.dataset.href || '#werk';
    current = i;
    start = performance.now();
    dots.forEach((d, k) => d.classList.toggle('is-active', k === i));
  }
  dots[0].classList.add('is-active');

  function heroTick(now) {
    const p = clamp((now - start) / DURATION);
    bar.style.width = (p * 100) + '%';
    if (p >= 1 && !reduce) goTo((current + 1) % slides.length);
    requestAnimationFrame(heroTick);
  }
  if (slides.length > 1) requestAnimationFrame(heroTick);

  /* ---------- statement: woorden wisselen eenmalig bij binnenkomen ---------- */
  // Eerst staat er "Jij ziet het detail dat telt." Zodra de zin in beeld is,
  // schuiven "Jij" en "ziet" omhoog weg en komen "Ik" en "teken" van onder.
  // Het woordvak krijgt een vaste breedte die mee animeert, zodat er geen gat
  // of overlap ontstaat, ook niet als de bezoeker halverwege stopt.
  const statement = $('.statement');
  const swaps = $$('.swap');
  function sizeSwaps() {
    const done = statement.classList.contains('is-swapped');
    swaps.forEach(s => {
      const w = $(done ? '.swap__new' : '.swap__old', s).getBoundingClientRect().width;
      s.style.width = w + 'px';
    });
  }
  sizeSwaps();
  if (document.fonts) document.fonts.ready.then(sizeSwaps);
  addEventListener('resize', sizeSwaps);
  const sio = new IntersectionObserver(entries => {
    if (!entries.some(e => e.isIntersecting)) return;
    sio.disconnect();
    setTimeout(() => { statement.classList.add('is-swapped'); sizeSwaps(); }, reduce ? 0 : 200);
  }, { rootMargin: '0px 0px -30% 0px' });
  sio.observe($('.statement__text'));

  /* ---------- reveal ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -10% 0px' });
  $$('.reveal').forEach(el => io.observe(el));

  /* ---------- uitgelicht werk: kaart met stapel en projectlijst ---------- */
  const card = $('.card');
  const cardImg = $('.card__img img');
  const cardTag = $('.card__tag');
  const backs = $$('.card__back img');
  const desc = $('.work__desc');
  const links = $$('.work__list a');
  const stage = $('.work__stage');

  function fillBacks(i) {
    // de twee kaarten achter de hoofdkaart tonen de volgende projecten
    backs.forEach((img, k) => { img.src = links[(i + k + 1) % links.length].dataset.img; });
  }
  function setProject(a) {
    if (a.classList.contains('is-active')) return;
    links.forEach(l => l.classList.remove('is-active'));
    a.classList.add('is-active');
    stage.style.setProperty('--c', a.dataset.color);
    a.closest('ul').style.setProperty('--c', a.dataset.color);
    cardTag.textContent = a.textContent;
    // project met een 3D-model: het model vervangt de kaart (zie model.js)
    stage.classList.toggle('is-3d', a.hasAttribute('data-model'));
    card.classList.add('is-switching');
    desc.style.opacity = 0;
    setTimeout(() => {
      cardImg.src = a.dataset.img;
      fillBacks(links.indexOf(a));
      desc.textContent = a.dataset.text;
      card.classList.remove('is-switching');
      desc.style.opacity = 1;
    }, 280);
  }
  links.forEach(a => {
    a.addEventListener('mouseenter', () => setProject(a));
    a.addEventListener('focus', () => setProject(a));
    a.addEventListener('click', e => { e.preventDefault(); setProject(a); });
  });
  if (links[0]) { stage.style.setProperty('--c', links[0].dataset.color); fillBacks(0); }

  // kaart beweegt licht mee met de muis
  stage.addEventListener('pointermove', e => {
    if (reduce) return;
    const r = stage.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    card.style.setProperty('--tx', (x * 14).toFixed(1) + 'px');
    card.style.setProperty('--ty', (y * 10).toFixed(1) + 'px');
    card.style.setProperty('--rot', (-2 + x * 3).toFixed(2) + 'deg');
  });
  stage.addEventListener('pointerleave', () => {
    ['--tx', '--ty', '--rot'].forEach(p => card.style.removeProperty(p));
  });

  /* ---------- diensten: actieve dienst via hover en scroll ---------- */
  const services = $$('.service');
  const media = $('.services__media');
  const mediaImg = $('.services__media img');
  let hoverLock = false;
  function setService(s) {
    if (s.classList.contains('is-active')) return;
    services.forEach(x => x.classList.remove('is-active'));
    s.classList.add('is-active');
    media.classList.add('is-switching');
    setTimeout(() => { mediaImg.src = s.dataset.img; media.dataset.fit = s.dataset.fit || 'cover'; media.classList.remove('is-switching'); }, 300);
  }
  services.forEach(s => {
    s.addEventListener('mouseenter', () => { hoverLock = true; setService(s); });
    s.addEventListener('mouseleave', () => { hoverLock = false; });
    s.addEventListener('click', () => setService(s));
  });
  function updateServices() {
    if (hoverLock) return;
    const list = $('.services__list').getBoundingClientRect();
    if (list.bottom < 0 || list.top > innerHeight) return;
    const p = clamp((innerHeight * 0.55 - list.top) / list.height);
    const i = Math.min(services.length - 1, Math.floor(p * services.length));
    setService(services[i]);
  }

  /* ---------- citaten ---------- */
  const quotes = $$('.quote');
  const qBar = $('.quotes__bar span');
  const person = $('.quotes__person');
  const Q_DURATION = 7000;
  let qi = 0, qStart = performance.now();
  $('.quotes__n').textContent = String(quotes.length).padStart(2, '0');
  function setQuote(i) {
    qi = (i + quotes.length) % quotes.length;
    quotes.forEach((q, k) => q.classList.toggle('is-active', k === qi));
    $('.quotes__i').textContent = String(qi + 1).padStart(2, '0');
    person.classList.add('is-switching');
    setTimeout(() => {
      const q = quotes[qi];
      $('.avatar', person).textContent = q.dataset.initials;
      $('.quotes__name', person).textContent = q.dataset.name;
      $('.quotes__role', person).textContent = q.dataset.role;
      person.classList.remove('is-switching');
    }, 300);
    qStart = performance.now();
  }
  $('.arrow--prev').addEventListener('click', () => setQuote(qi - 1));
  $('.arrow--next').addEventListener('click', () => setQuote(qi + 1));
  function quotesTick(now) {
    const p = clamp((now - qStart) / Q_DURATION);
    qBar.style.width = (p * 100) + '%';
    if (p >= 1 && !reduce) setQuote(qi + 1);
    requestAnimationFrame(quotesTick);
  }
  requestAnimationFrame(quotesTick);

  /* ---------- ascii-logo: letters reageren op de muis ---------- */
  const ascii = $('.ascii');
  if (ascii && !reduce) {
    const lines = ascii.textContent.split('\n');
    ascii.innerHTML = lines.map((l, y) =>
      [...l].map((c, x) => c === ' ' ? ' ' : `<span data-c="${c}" data-x="${x}" data-y="${y}">${c}</span>`).join('')
    ).join('\n');
    const chars = $$('span', ascii);
    const pool = 'fjbc01;:.';
    ascii.addEventListener('pointermove', e => {
      const r = ascii.getBoundingClientRect();
      const cw = r.width / Math.max(...lines.map(l => l.length));
      const ch = r.height / lines.length;
      const mx = (e.clientX - r.left) / cw, my = (e.clientY - r.top) / ch;
      chars.forEach(s => {
        const dx = s.dataset.x - mx, dy = (s.dataset.y - my) * 2;
        const near = dx * dx + dy * dy < 36;
        if (near) {
          s.textContent = pool[(Math.random() * pool.length) | 0];
          s.classList.add('hot');
        } else if (s.classList.contains('hot')) {
          s.textContent = s.dataset.c;
          s.classList.remove('hot');
        }
      });
    });
    ascii.addEventListener('pointerleave', () => chars.forEach(s => { s.textContent = s.dataset.c; s.classList.remove('hot'); }));
  }

  /* ---------- footer: klok, jaartal en schaduw bij onthullen ---------- */
  const clock = $('.clock');
  const tz = $('.tz');
  function tickClock() {
    const now = new Date();
    clock.textContent = new Intl.DateTimeFormat('nl-NL', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Amsterdam' }).format(now);
    // CET in de winter, CEST in de zomer
    const part = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Amsterdam', timeZoneName: 'short' }).formatToParts(now).find(x => x.type === 'timeZoneName');
    if (tz && part) tz.textContent = part.value.replace('GMT+1', 'CET').replace('GMT+2', 'CEST');
  }
  tickClock(); setInterval(tickClock, 15000);
  $('.year').textContent = new Date().getFullYear();

  const footer = $('.footer');
  const footerShade = $('.footer__shade');
  function updateFooter() {
    const ctaBottom = $('.cta').getBoundingClientRect().bottom;
    const p = clamp(1 - (innerHeight - ctaBottom) / innerHeight);
    footerShade.style.opacity = (p * 0.35).toFixed(3);
    footer.classList.toggle('is-visible', ctaBottom < innerHeight + 2);
  }

  /* ---------- hoofdlus ---------- */
  function onScroll() {
    updateHeader();
    updateServices();
    updateFooter();
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
})();
