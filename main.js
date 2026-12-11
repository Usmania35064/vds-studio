(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = !!(window.gsap && window.ScrollTrigger);
  const root = document.documentElement;
  if (hasGsap && !reduce) root.classList.add('js');

  /* ---------- footer reveal sizing ---------- */
  const footer = $('.footer');
  function sizeFooter() {
    footer.classList.remove('is-static');
    const h = footer.offsetHeight;
    if (h > innerHeight - 8) {
      footer.classList.add('is-static');
      root.style.setProperty('--fh', '0px');
    } else {
      root.style.setProperty('--fh', h + 'px');
    }
  }
  sizeFooter();
  addEventListener('resize', sizeFooter);

  /* ---------- Dubai clock ---------- */
  const clock = $('[data-clock]');
  const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Dubai' });
  const tick = () => { clock.textContent = fmt.format(new Date()); };
  tick(); setInterval(tick, 20000);

  /* ---------- pill nav ---------- */
  const pill = $('.pill'), menu = $('#pill-menu'), mbtn = $('.pill__btn'), pct = $('.pill__pct');
  const setMenu = (open) => {
    pill.classList.toggle('is-open', open);
    menu.hidden = !open;
    mbtn.setAttribute('aria-expanded', open);
    $('.pill__label').textContent = open ? 'Close' : 'Menu';
  };
  mbtn.addEventListener('click', () => setMenu(menu.hidden));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); mbtn.focus(); } });
  document.addEventListener('click', (e) => { if (!menu.hidden && !pill.contains(e.target)) setMenu(false); });

  /* ---------- reviews ---------- */
  const quotes = $$('.quote'), count = $('.quotes__count b');
  let qi = 0, qTimer;
  const showQ = (n) => {
    qi = (n + quotes.length) % quotes.length;
    quotes.forEach((q, i) => q.classList.toggle('is-on', i === qi));
    count.textContent = qi + 1;
  };
  const autoQ = () => { clearInterval(qTimer); if (!reduce) qTimer = setInterval(() => showQ(qi + 1), 8000); };
  $$('[data-q]').forEach(b => b.addEventListener('click', () => { showQ(qi + (b.dataset.q === 'next' ? 1 : -1)); autoQ(); }));
  autoQ();

  /* ---------- statement word split ---------- */
  const st = $('[data-words]');
  st.innerHTML = st.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');
  const words = $$('.w', st);

  /* ---------- scroll % (works with or without gsap) ---------- */
  const updatePct = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    pct.textContent = Math.round(Math.min(1, Math.max(0, scrollY / (max || 1))) * 100) + '%';
  };

  if (!hasGsap || reduce) {
    addEventListener('scroll', updatePct, { passive: true });
    updatePct();
    words.forEach(w => w.classList.add('on'));
    $$('.card').forEach(c => c.classList.add('is-front'));
    // process steps without gsap
    const imgs = $$('.process__media img'), steps = $$('.step');
    const io = new IntersectionObserver((es) => es.forEach(e => {
      if (e.isIntersecting) { const i = steps.indexOf(e.target); steps.forEach((s, k) => s.classList.toggle('is-on', k === i)); imgs.forEach((m, k) => m.classList.toggle('is-on', k === i)); }
    }), { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach(s => io.observe(s));
    return;
  }

  /* ---------- smooth scroll ---------- */
  gsap.registerPlugin(ScrollTrigger);
  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: t => 1 - Math.pow(1 - t, 4), smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => { pct.textContent = Math.round(s.progress * 100) + '%'; } });

  $$('a[href^="#"]').forEach(a => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    const el = id === '#top' ? document.body : $(id);
    if (!el) return;
    e.preventDefault();
    setMenu(false);
    if (id === '#contact') { lenis ? lenis.scrollTo(document.documentElement.scrollHeight) : scrollTo(0, 1e7); return; }
    lenis ? lenis.scrollTo(id === '#top' ? 0 : el, { offset: id === '#top' ? 0 : -20 }) : el.scrollIntoView();
  }));

  const mm = gsap.matchMedia();
  const isMobile = () => innerWidth < 768;

  /* ---------- hero intro + scroll-out ---------- */
  const heroLines = isMobile() ? '.hero__title' : '.hero__title .line > span';
  gsap.set(heroLines, isMobile() ? { y: 40, opacity: 0 } : { yPercent: 110 });
  gsap.set(['.hero__place', '.hero__sub', '.hero__cta'], { opacity: 0, y: 18 });
  gsap.timeline({ delay: .15 })
    .fromTo('.hero__media img', { scale: 1.3 }, { scale: 1.12, duration: 2.2, ease: 'expo.out' }, 0)
    .to('.hero__place', { opacity: 1, y: 0, duration: 1, ease: 'expo.out' }, .3)
    .to(heroLines, { yPercent: 0, y: 0, opacity: 1, duration: 1.3, stagger: .1, ease: 'expo.out' }, .35)
    .to(['.hero__sub', '.hero__cta'], { opacity: 1, y: 0, duration: 1.1, stagger: .1, ease: 'expo.out' }, .7);

  gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
    .to('.hero__frame', { scale: .9, borderRadius: 36, yPercent: 8, ease: 'none' }, 0)
    .to('.hero__media img', { yPercent: 10, ease: 'none' }, 0)
    .to('.hero__content', { yPercent: -18, opacity: 0, ease: 'none' }, 0)
    .to('.hero__shade', { opacity: 1.6, ease: 'none' }, 0);

  /* ---------- generic reveals ---------- */
  ScrollTrigger.batch('.reveal', {
    start: 'top 88%',
    onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1.1, stagger: .09, ease: 'expo.out', overwrite: true })
  });

  /* ---------- floating photos parallax ---------- */
  mm.add('(min-width: 768px)', () => {
    $$('.float').forEach(f => {
      const sp = parseFloat(f.dataset.speed) || 0;
      gsap.fromTo(f, { y: () => -sp * innerHeight * .45, rotate: sp * -6 }, {
        y: () => sp * innerHeight * .45, rotate: sp * 6, ease: 'none',
        scrollTrigger: { trigger: '.team', start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true }
      });
    });
    gsap.from('.float', { scale: .7, opacity: 0, duration: 1.4, stagger: .07, ease: 'expo.out', scrollTrigger: { trigger: '.team', start: 'top 70%' } });
  });
  mm.add('(max-width: 767px)', () => {
    $$('.float').forEach((f, i) => gsap.fromTo(f, { y: 40 + i * 20 }, { y: -30 - i * 10, ease: 'none', scrollTrigger: { trigger: '.team', start: 'top bottom', end: 'bottom top', scrub: true } }));
  });

  /* ---------- reel expand ---------- */
  const reelStart = () => isMobile() ? 'inset(26% 10% 26% 10% round 18px)' : 'inset(22% 24% 22% 24% round 22px)';
  gsap.timeline({ scrollTrigger: { trigger: '.reel', start: 'top top', end: 'bottom bottom', scrub: .6, invalidateOnRefresh: true } })
    .fromTo('.reel__frame', { clipPath: reelStart }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'power2.inOut', duration: .75 }, 0)
    .fromTo('.reel__frame img', { scale: 1.25 }, { scale: 1, ease: 'power2.inOut', duration: .75 }, 0)
    .fromTo('.reel__copy', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .2, ease: 'power2.out' }, .62)
    .to({}, { duration: .2 });

  /* ---------- services arc ---------- */
  const cards = $$('.card'), arc = $('.arc');
  const n = cards.length;
  gsap.set(cards, { transformOrigin: '50% 50%' });
  const layoutArc = (p) => {
    const cw = cards[0].offsetWidth;
    const active = p * (n - 1);
    const mob = isMobile();
    const gap = cw * (mob ? 1.04 : 1.08);
    const front = Math.round(active);
    cards.forEach((c, i) => {
      const o = i - active, a = Math.abs(o);
      gsap.set(c, {
        x: o * gap,
        y: Math.pow(a, 1.6) * cw * (mob ? .12 : .1),
        rotate: o * (mob ? 6 : 7),
        scale: 1 - Math.min(a, 3) * .05,
        opacity: a > 3.2 ? 0 : 1,
        zIndex: 100 - Math.round(a * 10)
      });
      c.classList.toggle('is-front', i === front);
    });
  };
  const sizeArc = () => {
    const head = $('.services__head').offsetHeight;
    const avail = innerHeight - head - (isMobile() ? 150 : 140);
    const byH = Math.max(200, avail * .8);
    const byW = isMobile() ? innerWidth * .72 : Math.min(innerWidth * .3, 400);
    const cw = Math.min(byW, byH);
    arc.style.setProperty('--cw', cw + 'px');
    const free = arc.offsetHeight - cw * 1.25;
    $('.arc__track').style.top = Math.max(20, free * .42) + 'px';
  };
  sizeArc();
  layoutArc(0);
  ScrollTrigger.create({
    trigger: '.services', start: 'top top', end: 'bottom bottom', scrub: .8,
    onUpdate: s => layoutArc(s.progress),
    onRefresh: s => { sizeArc(); layoutArc(s.progress); }
  });
  gsap.from('.services__head > *', { opacity: 0, y: 30, duration: 1.1, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: '.services', start: 'top 70%' } });
  gsap.from('.arc__track', { y: 120, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.services', start: 'top 55%' } });

  /* ---------- statement words + stickers ---------- */
  ScrollTrigger.create({
    trigger: '.statement', start: 'top 75%', end: 'bottom 55%', scrub: true,
    onUpdate: s => {
      const k = Math.round(s.progress * words.length);
      words.forEach((w, i) => w.classList.toggle('on', i < k));
    }
  });
  $$('.sticker').forEach((s, i) => {
    gsap.to(s, {
      scale: 1, duration: .9, ease: 'back.out(2.2)',
      scrollTrigger: { trigger: '.statement', start: `top ${62 - i * 14}%`, toggleActions: 'play none none reverse' }
    });
  });

  /* ---------- process: entering the dark section ---------- */
  gsap.fromTo('.process', { clipPath: 'inset(6% 4% 0% 4% round 40px)' }, {
    clipPath: 'inset(0% 0% 0% 0% round 28px)', ease: 'none',
    scrollTrigger: { trigger: '.process', start: 'top bottom', end: 'top 30%', scrub: true }
  });
  const pImgs = $$('.process__media img'), steps = $$('.step');
  steps.forEach((s, i) => ScrollTrigger.create({
    trigger: s, start: 'top 62%', end: 'bottom 62%',
    onToggle: self => {
      if (!self.isActive) return;
      steps.forEach((x, k) => x.classList.toggle('is-on', k === i));
      pImgs.forEach((m, k) => m.classList.toggle('is-on', k === i));
    }
  }));

  /* ---------- price rows peek (pointer devices) ---------- */
  const peek = $('.peek'), peekImg = $('.peek img');
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const qx = gsap.quickTo(peek, 'x', { duration: .55, ease: 'power3' });
    const qy = gsap.quickTo(peek, 'y', { duration: .55, ease: 'power3' });
    addEventListener('mousemove', e => { qx(e.clientX + 40); qy(e.clientY); });
    $$('.row').forEach(r => {
      r.addEventListener('mouseenter', () => {
        peekImg.src = r.dataset.img;
        gsap.to(peek, { opacity: 1, scale: 1, rotate: gsap.utils.random(-5, 5), duration: .5, ease: 'expo.out' });
      });
      r.addEventListener('mouseleave', () => gsap.to(peek, { opacity: 0, scale: .6, duration: .4, ease: 'expo.out' }));
    });
  }
  gsap.from('.row', { y: 40, opacity: 0, duration: 1, stagger: .06, ease: 'expo.out', scrollTrigger: { trigger: '.rows', start: 'top 85%' } });

  /* ---------- page lifts off the red footer ---------- */
  gsap.fromTo('.footer__inner', { y: () => -innerHeight * .18, opacity: .3 }, {
    y: 0, opacity: 1, ease: 'none',
    scrollTrigger: { trigger: '.footer-spacer', start: 'top bottom', end: () => '+=' + footer.offsetHeight, scrub: true, invalidateOnRefresh: true }
  });

  addEventListener('load', () => { sizeFooter(); ScrollTrigger.refresh(); });
  if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
