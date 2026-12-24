(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  var motion = hasGsap && !reduce;
  var isMobile = function () { return window.innerWidth < 768; };
  if (motion) document.documentElement.classList.add('js');

  var body = document.body;
  var PAGE = body.getAttribute('data-page');
  var SID = body.getAttribute('data-service');
  var WA = (window.CONFIG && CONFIG.whatsapp) || '971568440341';
  var SVC = window.SERVICES || [];
  var LK = window.LOOK || {};
  var byId = {};
  SVC.forEach(function (s) { byId[s.id] = s; });
  var lenis = null;

  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(n) { return Number(n).toLocaleString('en-US'); }
  function wa(text) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text); }
  function img(name) { return '/img/' + name + '.jpg'; }
  function minPrice(s) {
    var m = Infinity;
    s.groups.forEach(function (g) { g.plans.forEach(function (p) { if (p.price < m) m = p.price; }); });
    return m;
  }
  function perLabel(s) { return s.per === 'month' ? 'a month' : s.per === 'project' ? 'per project' : 'one-time'; }
  function planCount(s) { return s.groups.reduce(function (a, g) { return a + g.plans.length; }, 0); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function navName(s) { return s.id === 'video' ? 'Video Editing' : s.nav; }

  /* ---------- header: mark current page ---------- */
  var navKey = PAGE === 'service' || PAGE === 'detail' ? 'services' : PAGE === 'case' ? 'work' : PAGE;
  $$('[data-nav]').forEach(function (a) { if (a.getAttribute('data-nav') === navKey) a.classList.add('is-here'); });

  /* ---------- footer reveal sizing ---------- */
  var footer = $('.footer');
  function sizeFooter() {
    if (!footer) return;
    var h = footer.offsetHeight;
    if (h > window.innerHeight - 8) {
      footer.classList.add('is-static');
      document.documentElement.style.setProperty('--fh', '0px');
    } else {
      footer.classList.remove('is-static');
      document.documentElement.style.setProperty('--fh', h + 'px');
    }
  }
  function refresh() { sizeFooter(); if (motion) ScrollTrigger.refresh(); }

  /* ---------- Dubai clock ---------- */
  var clocks = $$('[data-clock]');
  function tick() {
    var t;
    try { t = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Dubai' }).format(new Date()); }
    catch (e) { t = ''; }
    clocks.forEach(function (c) { c.textContent = t; });
  }
  if (clocks.length) { tick(); setInterval(tick, 20000); }

  /* ---------- pill menu ---------- */
  var pill = $('.pill'), pillBtn = $('.pill__btn'), pillMenu = $('#pill-menu'), pct = $('.pill__pct');
  function setMenu(open) {
    if (!pill) return;
    pill.classList.toggle('is-open', open);
    pillBtn.setAttribute('aria-expanded', String(open));
    pillMenu.hidden = !open;
    $('.pill__label', pill).textContent = open ? 'Close' : 'Menu';
  }
  if (pillBtn) {
    pillBtn.addEventListener('click', function () { setMenu(pillMenu.hidden); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    document.addEventListener('click', function (e) { if (!pill.contains(e.target)) setMenu(false); });
  }

  /* =========================================================
     RENDERERS
     ========================================================= */

  function swap(el) { el.classList.remove('is-swap'); void el.offsetWidth; el.classList.add('is-swap'); }

  /* plan switcher: list of packages + one detail panel */
  function planPanel(s, g, p) {
    var label = (g.label ? g.label + ' ' : '') + p.tag;
    var msg = 'Hi VDS, I am interested in the ' + label + ' package (AED ' + fmt(p.price) + ', ' + s.unit + ') for ' + s.name + '. Can we talk?';
    return '<div class="plan-panel__top"><div>' +
      '<p class="plan-tab__name">' + esc(p.name) + (p.feat ? ' <span class="plan-tab__flag">Most chosen</span>' : '') + '</p>' +
      '<h3 class="plan-panel__tag">' + esc(p.tag) + '</h3>' +
      (p.desc ? '<p class="plan-panel__desc">' + esc(p.desc) + '</p>' : '') +
      '</div><p class="price"><span class="price__ccy">AED</span><span class="price__amt">' + fmt(p.price) + '</span><span class="price__per">' + esc(s.unit) + '</span></p></div>' +
      '<ul class="feats">' + p.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
      '<div class="plan-panel__btns"><a class="btn btn--red" target="_blank" rel="noopener" href="' + wa(msg) + '">Choose this package</a>' +
      '<a class="btn btn--line" href="/contact?service=' + s.id + '">Ask about it first</a></div>';
  }

  function mountPlans(host, s) {
    var multi = s.groups.length > 1;
    var uid = 'p' + Math.random().toString(36).slice(2, 8);
    var html = '';
    if (multi) {
      html += '<div class="seg seg--sub" role="tablist" aria-label="Website type">' + s.groups.map(function (g, i) {
        return '<button type="button" role="tab" data-g="' + i + '" aria-selected="' + (i === 0) + '">' + esc(g.title) + '</button>';
      }).join('') + '</div>';
    }
    html += '<div class="plans"><div class="plans__list" role="tablist" aria-label="Packages"></div><div class="plan-panel" role="tabpanel" id="' + uid + '" aria-live="polite"></div></div>';
    host.innerHTML = html;
    var list = $('.plans__list', host), panel = $('.plan-panel', host);

    function showGroup(i) {
      var g = s.groups[i];
      var start = 0;
      g.plans.forEach(function (p, k) { if (p.feat) start = k; });
      list.innerHTML = g.plans.map(function (p, k) {
        return '<button type="button" role="tab" class="plan-tab" aria-controls="' + uid + '" aria-selected="' + (k === start) + '" data-k="' + k + '">' +
          '<span class="plan-tab__name">' + esc(p.name) + (p.feat ? '<span class="plan-tab__flag">Most chosen</span>' : '') + '</span>' +
          '<span class="plan-tab__tag">' + esc(p.tag) + '</span>' +
          '<span class="plan-tab__price">AED ' + fmt(p.price) + '<span class="plan-tab__unit"> ' + esc(s.unit) + '</span></span></button>';
      }).join('');
      panel.innerHTML = planPanel(s, g, g.plans[start]);
      $$('.plan-tab', list).forEach(function (b) {
        b.addEventListener('click', function () {
          $$('.plan-tab', list).forEach(function (x) { x.setAttribute('aria-selected', 'false'); });
          b.setAttribute('aria-selected', 'true');
          panel.innerHTML = planPanel(s, g, g.plans[+b.getAttribute('data-k')]);
          swap(panel);
          refresh();
        });
      });
    }
    showGroup(0);
    if (multi) {
      $$('.seg--sub button', host).forEach(function (b) {
        b.addEventListener('click', function () {
          $$('.seg--sub button', host).forEach(function (x) { x.setAttribute('aria-selected', 'false'); });
          b.setAttribute('aria-selected', 'true');
          showGroup(+b.getAttribute('data-g'));
          swap(panel);
          refresh();
        });
      });
    }
  }

  /* explorer: service tabs + plans */
  $$('[data-explorer]').forEach(function (host) {
    host.innerHTML = '<div class="seg" role="tablist" aria-label="Services">' + SVC.map(function (s, i) {
      return '<button type="button" role="tab" data-s="' + s.id + '" aria-selected="' + (i === 0) + '">' + esc(navName(s)) + '</button>';
    }).join('') + '</div><div class="explore__plans"></div>';
    var inner = $('.explore__plans', host);
    mountPlans(inner, SVC[0]);
    $$('.seg > button', host).forEach(function (b) {
      if (b.closest('.explore__plans')) return;
      b.addEventListener('click', function () {
        $$('.seg > button', host).forEach(function (x) { if (!x.closest('.explore__plans')) x.setAttribute('aria-selected', 'false'); });
        b.setAttribute('aria-selected', 'true');
        mountPlans(inner, byId[b.getAttribute('data-s')]);
        swap($('.plan-panel', inner));
        refresh();
      });
    });
  });

  /* home arc cards */
  var arcTrack = $('[data-arc]');
  if (arcTrack) {
    arcTrack.innerHTML = SVC.map(function (s, i) {
      var L = LK[s.id] || {};
      return '<li class="card">' +
        '<div class="card__media"><img class="card__img" src="' + img(L.card) + '" alt="">' +
        '<div class="card__inset" aria-hidden="true"><img src="' + img(L.inset) + '" alt=""></div></div>' +
        '<span class="card__no">' + pad(i + 1) + ' / ' + pad(SVC.length) + '</span>' +
        '<div class="card__body"><h3>' + esc(navName(s)) + '</h3><p>' + esc(s.short) + '</p>' +
        '<ul class="card__make">' + (L.make || []).slice(0, 4).map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul>' +
        '<div class="card__foot"><span class="card__price">From AED ' + fmt(minPrice(s)) + ' ' + esc(perLabel(s)) + '</span><span class="card__more">View packages</span></div></div>' +
        '<a href="/' + s.id + '" aria-label="' + esc(s.name) + ', view packages"></a></li>';
    }).join('');
    var idx = $('[data-arc-index]');
    if (idx) idx.innerHTML = SVC.map(function (s, i) {
      return '<li><button type="button" data-i="' + i + '">' + esc(navName(s)) + '</button></li>';
    }).join('');
  }

  /* process steps */
  var stepsHost = $('[data-steps]'), procMedia = $('[data-process-media]');
  if (stepsHost && window.STEPS) {
    stepsHost.innerHTML = STEPS.map(function (st, i) {
      return '<li class="step' + (i === 0 ? ' is-on' : '') + '"><h3>' + esc(st[0]) + '</h3><p>' + esc(st[1]) + '</p></li>';
    }).join('');
    procMedia.innerHTML = STEPS.map(function (st, i) {
      return '<img src="' + img(st[2]) + '" alt=""' + (i === 0 ? ' class="is-on"' : '') + ' loading="lazy">';
    }).join('');
  }

  /* team */
  $$('[data-team]').forEach(function (host) {
    host.innerHTML = (window.TEAM || []).map(function (m) {
      var src = m.photo.indexOf('.') > -1 ? '/img/' + m.photo : img(m.photo);
      var alt = m.placeholder ? '' : 'Portrait of ' + esc(m.name);
      return '<li class="person reveal"><div class="person__photo"><img src="' + src + '" alt="' + alt + '" loading="lazy" data-parallax="0.07"><span class="person__role">' + esc(m.role) + '</span></div>' +
        '<h3>' + esc(m.name) + '</h3>' + (m.note ? '<p>' + esc(m.note) + '</p>' : '') + '</li>';
    }).join('');
  });

  /* reviews */
  $$('[data-reviews]').forEach(function (host) {
    var R = window.REVIEWS || [];
    host.innerHTML = '<div class="quotes">' + R.map(function (r, i) {
      return '<figure class="quote' + (i === 0 ? ' is-on' : '') + '" aria-hidden="' + (i !== 0) + '"><blockquote>' + esc(r.text) + '</blockquote><figcaption>' + esc(r.who) + '</figcaption></figure>';
    }).join('') + '</div><div class="quotes__nav"><button class="qbtn" type="button" data-q="-1">Previous</button><span class="quotes__count" aria-live="polite"><b>1</b> / ' + R.length + '</span><button class="qbtn" type="button" data-q="1">Next</button></div>';
    var qs = $$('.quote', host), cur = 0, timer;
    function go(n) {
      cur = (n + qs.length) % qs.length;
      qs.forEach(function (q, i) { q.classList.toggle('is-on', i === cur); q.setAttribute('aria-hidden', String(i !== cur)); });
      $('.quotes__count b', host).textContent = cur + 1;
    }
    function auto() { clearInterval(timer); timer = setInterval(function () { go(cur + 1); }, 8000); }
    $$('[data-q]', host).forEach(function (b) { b.addEventListener('click', function () { go(cur + +b.getAttribute('data-q')); auto(); }); });
    if (!reduce) auto();
  });

  /* faq */
  $$('[data-faq]').forEach(function (host) {
    /* shared questions first; page-specific ones are already in the HTML */
    host.insertAdjacentHTML('afterbegin', (window.FAQ || []).map(function (f) {
      return '<details class="reveal"><summary>' + esc(f[0]) + '</summary><p>' + esc(f[1]) + '</p></details>';
    }).join(''));
  });

  /* service page */
  if (PAGE === 'service' && byId[SID]) {
    var s = byId[SID], L = LK[SID] || {};
    $('[data-chips]').innerHTML = s.chips.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('');
    $('[data-facts]').innerHTML =
      '<div><dt>Starting at</dt><dd>AED ' + fmt(minPrice(s)) + '</dd></div>' +
      '<div><dt>Billing</dt><dd>' + esc(s.unit.charAt(0).toUpperCase() + s.unit.slice(1)) + '</dd></div>' +
      '<div><dt>Packages</dt><dd>' + planCount(s) + '</dd></div>';
    $('[data-inset]').innerHTML = '<img src="' + img(L.inset) + '" alt="" loading="lazy">';
    $('[data-short]').textContent = s.short;
    $('[data-make]').innerHTML = (L.make || []).map(function (m, i) { return '<li class="reveal">' + esc(m) + '<span>' + pad(i + 1) + '</span></li>'; }).join('');
    $('[data-gallery]').innerHTML = (L.gallery || []).map(function (g, i) {
      return '<figure data-speed="' + [-0.12, 0.16, -0.06][i] + '"><img src="' + img(g) + '" alt="" loading="lazy"></figure>';
    }).join('');
    $('[data-unit]').textContent = s.per === 'month'
      ? 'Monthly packages, prices in AED. Pick the one that fits and send it to us on WhatsApp.'
      : s.per === 'project' ? 'One-time projects, prices in AED. Scope and timeline are confirmed before we start.'
      : 'One-time prices in AED. Choose the type of website, then the package.';
    mountPlans($('[data-plans]'), s);
    $('[data-notes]').innerHTML = (s.notes || []).map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('');
    var waS = $('[data-wa-service]');
    if (waS) { waS.href = wa('Hi VDS, I have a question about ' + s.name + '.'); waS.target = '_blank'; waS.rel = 'noopener'; }
    $('[data-howto]').innerHTML = (window.STEPS || []).map(function (st) { return '<li class="reveal"><h3>' + esc(st[0]) + '</h3><p>' + esc(st[1]) + '</p></li>'; }).join('');
    $('[data-others]').innerHTML = SVC.filter(function (o) { return o.id !== SID; }).map(function (o) {
      return '<li class="mini"><a href="/' + o.id + '"><div class="mini__img"><img src="' + img((LK[o.id] || {}).card) + '" alt="" loading="lazy"></div><h3>' + esc(o.name) + '</h3><p>From AED ' + fmt(minPrice(o)) + ' ' + esc(perLabel(o)) + '</p></a></li>';
    }).join('');
  }

  /* services list page */
  var svcNo = 0;
  $$('[data-svclist]').forEach(function (svcList) {
    svcList.innerHTML = svcList.getAttribute('data-svclist').split(',').map(function (id) {
      var s = byId[id], i = svcNo++;
      var L = LK[s.id] || {};
      return '<li class="srow"><a class="srow__media" href="/' + s.id + '" aria-label="' + esc(s.name) + '"><img src="' + img(L.hero || L.card) + '" alt="" loading="lazy" data-parallax="0.08">' +
        '<span class="srow__inset"><img src="' + img(L.inset) + '" alt="" loading="lazy"></span></a>' +
        '<div class="srow__copy"><p class="srow__no">' + pad(i + 1) + '</p><h3>' + esc(s.name) + '</h3><p>' + esc(s.lead) + '</p>' +
        '<ul class="tags">' + s.chips.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' +
        '<div class="srow__foot"><a class="btn btn--dark" href="/' + s.id + '">See packages</a><span class="srow__from">From <b>AED ' + fmt(minPrice(s)) + '</b> ' + esc(perLabel(s)) + '</span></div></div></li>';
    }).join('');
  });

  /* one package group on a detail page, e.g. web:wordpress */
  $$('[data-plans-group]').forEach(function (h) {
    var ref = h.getAttribute('data-plans-group').split(':'), s = byId[ref[0]];
    var g = s.groups.filter(function (x) { return x.id === ref[1]; })[0];
    mountPlans(h, { id: s.id, name: s.name, unit: s.unit, per: s.per, groups: [g] });
    $('[data-group-notes]').innerHTML = g.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('');
  });

  /* pricing page */
  var pTabs = $('[data-price-tabs]'), pBody = $('[data-price-body]');
  if (pTabs) {
    var want = (location.hash || '').slice(1);
    if (!byId[want]) want = SVC[0].id;
    pTabs.innerHTML = '<div class="seg" role="tablist" aria-label="Services">' + SVC.map(function (s) {
      return '<button type="button" role="tab" data-s="' + s.id + '" aria-selected="' + (s.id === want) + '">' + esc(navName(s)) + '</button>';
    }).join('') + '</div>';
    pBody.innerHTML = SVC.map(function (s) {
      var L = LK[s.id] || {};
      return '<section class="psec' + (s.id === want ? ' is-on' : '') + '" id="sec-' + s.id + '" aria-label="' + esc(s.name) + '">' +
        '<div class="psec__head"><div class="psec__img"><img src="' + img(L.card) + '" alt="" loading="lazy"></div>' +
        '<div><h2>' + esc(s.name) + '</h2><p>' + esc(s.short) + ' Prices ' + esc(s.unit) + '.</p></div>' +
        '<a class="btn btn--line btn--sm" href="/' + s.id + '">Service details</a></div>' +
        '<div data-pplans="' + s.id + '"></div>' +
        '<div class="notes"><h3>Good to know</h3><ul>' + (s.notes || []).map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul></div></section>';
    }).join('');
    $$('[data-pplans]', pBody).forEach(function (h) { mountPlans(h, byId[h.getAttribute('data-pplans')]); });
    $$('button', pTabs).forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-s');
        $$('button', pTabs).forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
        $$('.psec', pBody).forEach(function (sec) { sec.classList.toggle('is-on', sec.id === 'sec-' + id); });
        history.replaceState(null, '', '#' + id);
        var y = pBody.getBoundingClientRect().top + window.scrollY - 90;
        if (window.scrollY > y) { if (lenis) lenis.scrollTo(y); else window.scrollTo(0, y); }
        refresh();
      });
    });
  }

  /* contact form */
  var form = $('#q-form');
  if (form) {
    var pre = new URLSearchParams(location.search).get('service');
    $('[data-svc-opts]').innerHTML = SVC.map(function (s) {
      return '<label class="opt"><input type="checkbox" name="svc" value="' + esc(s.name) + '"' + (s.id === pre ? ' checked' : '') + '><span>' + esc(navName(s)) + '</span></label>';
    }).join('') + '<label class="opt"><input type="checkbox" name="svc" value="Not sure yet"><span>Not sure yet</span></label>';
    $('[data-bud-opts]').innerHTML = (window.BUDGETS || []).map(function (b) {
      return '<label class="opt"><input type="radio" name="budget" value="' + esc(b) + '"><span>' + esc(b) + '</span></label>';
    }).join('');
    $('[data-via-opts]').innerHTML = (window.CONTACTS || []).map(function (c, i) {
      return '<label class="opt"><input type="radio" name="via" value="' + esc(c) + '"' + (i === 0 ? ' checked' : '') + '><span>' + esc(c) + '</span></label>';
    }).join('');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var err = $('#q-err'), bad = [];
      var v = function (n) { var el = form.elements[n]; return el ? String(el.value || '').trim() : ''; };
      $$('[aria-invalid]', form).forEach(function (el) { el.removeAttribute('aria-invalid'); });
      ['name', 'email', 'phone', 'problem'].forEach(function (n) { if (!v(n)) { bad.push(n); form.elements[n].setAttribute('aria-invalid', 'true'); } });
      if (v('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))) { bad.push('email'); form.elements.email.setAttribute('aria-invalid', 'true'); }
      var svcs = $$('input[name="svc"]:checked', form).map(function (i) { return i.value; });
      var bud = $('input[name="budget"]:checked', form), via = $('input[name="via"]:checked', form);
      var msgs = [];
      if (bad.length) msgs.push('Please fill in your name, a valid email, phone and the problem you are facing.');
      if (!svcs.length) msgs.push('Pick at least one service.');
      if (!bud) msgs.push('Pick a budget.');
      if (msgs.length) {
        err.textContent = msgs.join(' ');
        var first = $('[aria-invalid="true"]', form); if (first) first.focus();
        return;
      }
      err.textContent = '';
      var lines = [
        '*New project enquiry from the website*', '',
        '*Name:* ' + v('name'),
        '*Email:* ' + v('email'),
        '*Phone:* ' + v('phone')
      ];
      if (v('company')) lines.push('*Business:* ' + v('company'));
      if (v('site')) lines.push('*Website / Instagram:* ' + v('site'));
      lines.push('', '*Services:* ' + svcs.join(', '), '', '*Problem:* ' + v('problem'));
      if (v('goal')) lines.push('*Goal:* ' + v('goal'));
      lines.push('', '*Budget:* ' + bud.value, '*Preferred contact:* ' + (via ? via.value : 'WhatsApp'));
      var url = wa(lines.join('\n'));
      $('#q-wa').href = url;
      window.open(url, '_blank', 'noopener');
      form.hidden = true;
      var done = $('#q-done'); done.hidden = false;
      $('#q-done-h').setAttribute('tabindex', '-1'); $('#q-done-h').focus();
      refresh();
    });
  }

  /* ================= PORTFOLIO ================= */
  var WK = window.WORK || [];
  var IND = window.INDUSTRIES || {};
  var TYPES = window.WORK_TYPES || [];
  var typeName = {}; TYPES.forEach(function (t) { typeName[t.id] = t.name; });
  var singular = { website: 'Website', store: 'Online store', social: 'Social media', design: 'Design concept' };
  function host(u) { return String(u || '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''); }
  function shot(slug, kind) { return '/img/work/sites/' + slug + '-' + kind + '.jpg'; }
  function hideBroken(el) { $$('img[data-shot]', el).forEach(function (im) { im.addEventListener('error', function () { var f = im.closest('[data-shot-wrap]'); if (f) f.classList.add('is-noshot'); }); }); }

  function workMedia(w) {
    if (w.types.indexOf('design') > -1) {
      return '<div class="wcard__media wcard__media--design' + (w.square ? ' is-square' : '') + '"><img src="' + w.img + '" alt="' + esc(w.client) + ' design" loading="lazy"></div>';
    }
    if (w.url) {
      return '<div class="wcard__media wcard__media--browser" data-shot-wrap><span class="wcard__bar" aria-hidden="true"><i></i><i></i><i></i><em>' + esc(host(w.url)) + '</em></span>' +
        '<img src="' + shot(w.slug, 'desktop') + '" alt="' + esc(w.client) + ' website" loading="lazy" data-shot><span class="wcard__noshot">' + esc(host(w.url)) + '</span></div>';
    }
    var main = (w.social || [])[0] || {};
    return '<div class="wcard__media wcard__media--social"><span class="wcard__plat">' + (w.social || []).map(function (s) { return esc(s.p); }).join(' · ') + '</span>' +
      '<span class="wcard__handle">' + esc(main.h || w.client) + '</span>' + (main.s ? '<span class="wcard__stat">' + esc(main.s) + '</span>' : '') + '</div>';
  }
  function workCard(w) {
    var isDesign = w.types.indexOf('design') > -1;
    var tags = w.types.map(function (t) { return singular[t]; }).join(' + ') + ' · ' + (IND[w.industry] || '');
    var inner = workMedia(w) + '<div class="wcard__meta"><p class="wcard__tags">' + esc(tags) + '</p><h3>' + esc(w.client) + '</h3>' + (w.summary ? '<p>' + esc(w.summary) + '</p>' : '') + '</div>';
    var open = isDesign ? '<button type="button" class="wcard__link" data-lightbox-open="' + w.slug + '" aria-label="View ' + esc(w.client) + ' larger">'
                        : '<a class="wcard__link" href="/work/' + w.slug + '">';
    return '<li class="wcard reveal" data-types="' + w.types.join(' ') + '" data-ind="' + w.industry + '">' + open + inner + (isDesign ? '</button>' : '</a>') + '</li>';
  }

  var featured = $('[data-work-featured]');
  if (featured) { featured.innerHTML = WK.filter(function (w) { return w.featured; }).slice(0, 4).map(workCard).join(''); hideBroken(featured); }

  var grid = $('[data-work-grid]');
  if (grid) {
    grid.innerHTML = WK.map(workCard).join('');
    hideBroken(grid);
    var counts = {}; WK.forEach(function (w) { w.types.forEach(function (t) { counts[t] = (counts[t] || 0) + 1; }); });
    var clients = WK.filter(function (w) { return w.types.indexOf('design') < 0; }).length;
    var cnt = $('[data-work-count]');
    if (cnt) cnt.innerHTML = '<div><dt>Clients</dt><dd>' + clients + '</dd></div>' + TYPES.map(function (t) { return '<div><dt>' + esc(t.name) + '</dt><dd>' + (counts[t.id] || 0) + '</dd></div>'; }).join('');
    var state = { type: 'all', industry: 'all' };
    var params = new URLSearchParams(location.search);
    if (typeName[params.get('type')]) state.type = params.get('type');
    var tBox = $('[data-filter="type"]'), iBox = $('[data-filter="industry"]');
    tBox.innerHTML = '<button type="button" role="tab" data-v="all">All work</button>' + TYPES.map(function (t) { return '<button type="button" role="tab" data-v="' + t.id + '">' + esc(t.name) + ' <span class="seg__n">' + (counts[t.id] || 0) + '</span></button>'; }).join('');
    function industriesFor(type) {
      var c = {}; WK.forEach(function (w) {
        var isDesign = w.types.indexOf('design') > -1;
        if (type === 'all' ? !isDesign : w.types.indexOf(type) > -1) c[w.industry] = (c[w.industry] || 0) + 1;
      });
      return Object.keys(c).sort(function (a, b) { return c[b] - c[a]; }).map(function (k) { return [k, c[k]]; });
    }
    function drawIndustries() {
      var list = industriesFor(state.type);
      if (state.industry !== 'all' && !list.some(function (x) { return x[0] === state.industry; })) state.industry = 'all';
      iBox.innerHTML = '<button type="button" role="tab" data-v="all">All industries</button>' + list.map(function (x) { return '<button type="button" role="tab" data-v="' + x[0] + '">' + esc(IND[x[0]] || x[0]) + ' <span class="seg__n">' + x[1] + '</span></button>'; }).join('');
      $$('button', iBox).forEach(function (b) { b.addEventListener('click', function () { state.industry = b.getAttribute('data-v'); apply(); }); });
    }
    function apply(initial) {
      $$('button', tBox).forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-v') === state.type)); });
      drawIndustries();
      $$('button', iBox).forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-v') === state.industry)); });
      var shown = 0;
      $$('.wcard', grid).forEach(function (li) {
        var ok = (state.type === 'all' || (' ' + li.getAttribute('data-types') + ' ').indexOf(' ' + state.type + ' ') > -1) && (state.industry === 'all' || li.getAttribute('data-ind') === state.industry);
        li.hidden = !ok; if (ok) { shown++; li.style.opacity = 1; li.style.transform = 'none'; }
      });
      var label = (state.type === 'all' ? 'All work' : typeName[state.type]) + (state.industry === 'all' ? '' : ' in ' + (IND[state.industry] || '').toLowerCase());
      $('[data-work-shown]').textContent = shown + (shown === 1 ? ' project' : ' projects') + ': ' + label;
      $('[data-work-empty]').hidden = shown > 0;
      var q = state.type === 'all' ? location.pathname : location.pathname + '?type=' + state.type;
      if (!initial) { history.replaceState(null, '', q); refresh(); }
    }
    $$('button', tBox).forEach(function (b) { b.addEventListener('click', function () { state.type = b.getAttribute('data-v'); apply(); }); });
    apply(true);

    /* lightbox for design concepts */
    var lb = $('[data-lightbox]');
    if (lb) {
      var last = null;
      var closeLb = function () { lb.hidden = true; document.body.classList.remove('is-locked'); if (lenis) lenis.start(); if (last) last.focus(); };
      $$('[data-lightbox-open]', grid).forEach(function (b) {
        b.addEventListener('click', function () {
          var w = WK.filter(function (x) { return x.slug === b.getAttribute('data-lightbox-open'); })[0]; if (!w) return;
          last = b; $('[data-lightbox-img]', lb).src = w.img; $('[data-lightbox-img]', lb).alt = w.client + ' design';
          $('[data-lightbox-cap]', lb).textContent = w.client + ' · Design concept by VDS';
          lb.hidden = false; document.body.classList.add('is-locked'); if (lenis) lenis.stop(); $('[data-lightbox-close]', lb).focus();
        });
      });
      $('[data-lightbox-close]', lb).addEventListener('click', closeLb);
      lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); });
    }
  }

  /* case study page: /work/<slug> (or /case?p=<slug>) */
  if (PAGE === 'case') {
    var m = location.pathname.match(/\/work\/([a-z0-9-]+)/);
    var slug = m ? m[1] : new URLSearchParams(location.search).get('p');
    var cases = WK.filter(function (w) { return w.types.indexOf('design') < 0; });
    var w = cases.filter(function (x) { return x.slug === slug; })[0];
    var tag = document.createElement(w ? 'link' : 'meta');
    if (w) { tag.rel = 'canonical'; tag.href = 'https://virtualdigitalslution.digital/work/' + w.slug; }
    else { tag.name = 'robots'; tag.content = 'noindex'; }
    document.head.appendChild(tag);
    if (!w) {
      $('[data-case-title]').textContent = 'Project not found';
      $('[data-case-summary]').innerHTML = 'This project is not on our list. <a href="/work">See all our work</a>.';
    } else {
      document.title = w.client + ' | Our work | Virtual Digital Solution';
      $('[data-case-crumb]').textContent = w.client;
      $('[data-case-title]').textContent = w.client;
      $('[data-case-summary]').textContent = w.summary || '';
      var facts = [['What we did', w.types.map(function (t) { return singular[t]; }).join(', ')], ['Industry', IND[w.industry] || '']];
      if (w.platform) facts.push(['Built with', w.platform]);
      $('[data-case-facts]').innerHTML = facts.map(function (f) { return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('');
      var btns = '';
      if (w.url) btns += '<a class="btn btn--red" href="' + esc(w.url) + '" target="_blank" rel="noopener">Visit ' + esc(host(w.url)) + '</a>';
      (w.social || []).slice(0, w.url ? 1 : 2).forEach(function (s, i) { btns += '<a class="btn ' + (!w.url && i === 0 ? 'btn--red' : 'btn--line') + '" href="' + esc(s.u) + '" target="_blank" rel="noopener">' + esc(s.p) + '</a>'; });
      $('[data-case-btns]').innerHTML = btns;
      var hero = $('[data-case-hero]');
      if (w.url) {
        hero.innerHTML = '<div class="browser" data-shot-wrap><span class="wcard__bar" aria-hidden="true"><i></i><i></i><i></i><em>' + esc(host(w.url)) + '</em></span><img src="' + shot(w.slug, 'desktop') + '" alt="' + esc(w.client) + ' website home page" data-shot><span class="wcard__noshot">' + esc(host(w.url)) + '</span></div>';
      } else {
        hero.innerHTML = '<div class="case__socialhero">' + (w.social || []).map(function (s) { return '<a href="' + esc(s.u) + '" target="_blank" rel="noopener"><span class="wcard__plat">' + esc(s.p) + '</span><span class="wcard__handle">' + esc(s.h) + '</span>' + (s.s ? '<span class="wcard__stat">' + esc(s.s) + '</span>' : '') + '</a>'; }).join('') + '</div>';
      }
      $('[data-case-did]').innerHTML = (w.did || []).map(function (d, i) { return '<li>' + esc(d) + '<span>' + pad(i + 1) + '</span></li>'; }).join('');
      var side = '';
      if (w.stats && w.stats.length) side += '<div class="case__stats">' + w.stats.map(function (s) { return '<div><b>' + esc(s.v) + '</b><span>' + esc(s.l) + '</span></div>'; }).join('') + '</div>';
      if (w.social && w.social.length) side += '<div class="case__links"><h3>Social media</h3><ul>' + w.social.map(function (s) { return '<li><a href="' + esc(s.u) + '" target="_blank" rel="noopener"><span>' + esc(s.p) + '</span><b>' + esc(s.h) + '</b>' + (s.s ? '<em>' + esc(s.s) + '</em>' : '') + '</a></li>'; }).join('') + '</ul>' + (w.social.some(function (s) { return s.s; }) ? '<p class="case__note">Figures from the public pages, December 2026.</p>' : '') + '</div>';
      $('[data-case-side]').innerHTML = side;
      if (w.url) {
        $('[data-case-gallery]').innerHTML =
          '<figure class="case__long" data-shot-wrap><div class="browser browser--scroll"><span class="wcard__bar" aria-hidden="true"><i></i><i></i><i></i><em>' + esc(host(w.url)) + '</em></span><div class="browser__view" data-lenis-prevent><img src="' + shot(w.slug, 'long') + '" alt="' + esc(w.client) + ' website, full page" loading="lazy" data-shot></div></div><figcaption>Desktop. Hover or scroll inside to see the full page.</figcaption></figure>' +
          '<figure class="case__phone" data-shot-wrap><div class="phone"><img src="' + shot(w.slug, 'mobile') + '" alt="' + esc(w.client) + ' website on a phone" loading="lazy" data-shot></div><figcaption>Mobile</figcaption></figure>';
      }
      hideBroken($('[data-case]'));
      var idx = cases.indexOf(w), prev = cases[(idx - 1 + cases.length) % cases.length], next = cases[(idx + 1) % cases.length];
      $('[data-case-next]').innerHTML = '<a href="/work/' + prev.slug + '"><span>Previous project</span><b>' + esc(prev.client) + '</b></a><a href="/work/' + next.slug + '"><span>Next project</span><b>' + esc(next.client) + '</b></a>';
    }
  }

  /* statement word split */
  $$('[data-words]').forEach(function (el) {
    var words = el.textContent.trim().split(/\s+/);
    el.setAttribute('aria-label', el.textContent.trim());
    el.innerHTML = words.map(function (w) { return '<span class="w" aria-hidden="true">' + esc(w) + '</span>'; }).join(' ');
  });

  /* =========================================================
     MOTION
     ========================================================= */
  function updatePct(y) {
    if (!pct) return;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    pct.textContent = Math.round(max > 0 ? Math.min(1, Math.max(0, y / max)) * 100 : 0) + '%';
  }
  function setStep(i) {
    $$('.step').forEach(function (s, k) { s.classList.toggle('is-on', k === i); });
    $$('.process__media img').forEach(function (m, k) { m.classList.toggle('is-on', k === i); });
  }

  sizeFooter();
  window.addEventListener('resize', sizeFooter);
  window.addEventListener('load', refresh);

  if (!motion) {
    window.addEventListener('scroll', function () { updatePct(window.scrollY); }, { passive: true });
    $$('.statement__text .w').forEach(function (w) { w.classList.add('on'); });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) setStep($$('.step').indexOf(e.target)); });
      }, { rootMargin: '-45% 0px -45% 0px' });
      $$('.step').forEach(function (s) { io.observe(s); });
    }
    $$('[data-top]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo(0, 0); }); });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  if (typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 0.9, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, smoothWheel: true, wheelMultiplier: 1.15, touchMultiplier: 1.3 });
    lenis.on('scroll', function (e) { ScrollTrigger.update(); updatePct(e.scroll); });
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  } else {
    window.addEventListener('scroll', function () { updatePct(window.scrollY); }, { passive: true });
  }

  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id.length < 2) return;
      var t = $(id);
      if (!t) return;
      e.preventDefault();
      setMenu(false);
      if (lenis) lenis.scrollTo(t, { offset: -20, duration: 1.4 });
      else t.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* page transition curtain for internal links */
  var curtain = document.createElement('div');
  curtain.className = 'curtain';
  curtain.setAttribute('aria-hidden', 'true');
  document.body.appendChild(curtain);
  gsap.set(curtain, { y: 0, yPercent: 0 });
  gsap.to(curtain, { yPercent: -100, duration: 0.9, ease: 'expo.inOut', delay: 0.05 });
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="/"]') : null;
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    var href = a.getAttribute('href');
    var path = href.split('#')[0].split('?')[0];
    if ((path === location.pathname || (path === '/' && location.pathname === '/index.html')) && href.indexOf('#') > -1) return;
    e.preventDefault();
    setMenu(false);
    gsap.fromTo(curtain, { yPercent: 100 }, { yPercent: 0, duration: 0.45, ease: 'expo.inOut', onComplete: function () { location.href = href; } });
  });
  window.addEventListener('pageshow', function (e) { if (e.persisted) gsap.set(curtain, { yPercent: -100 }); });

  /* hero intro (home) */
  if ($('.hero')) {
    var heroLines = isMobile() ? '.hero__title' : '.hero__title .line > span';
    gsap.from(heroLines, { yPercent: isMobile() ? 30 : 110, opacity: isMobile() ? 0 : 1, duration: 1.2, ease: 'expo.out', stagger: 0.12, delay: 0.45 });
    gsap.from('.hero__place, .hero__sub, .hero__cta', { y: 24, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.1, delay: 0.8 });
    gsap.to('.hero__media img', { scale: 1, duration: 2.2, ease: 'expo.out' });
    gsap.to('.hero__frame', {
      scale: 0.9, borderRadius: 36, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });
    gsap.to('.hero__content', { yPercent: -18, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: '70% top', scrub: true } });
  }

  /* inner page hero entrance */
  if ($('.phero__title') && !$('.hero')) {
    gsap.from('.crumbs, .phero__title, .phero__lead, .tags, .phero__btns, .facts', { y: 36, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, delay: 0.4 });
    gsap.from('.phero__main, .collage > div, .contact__photo', { clipPath: 'inset(100% 0% 0% 0% round 24px)', duration: 1.4, ease: 'expo.inOut', stagger: 0.12, delay: 0.3, clearProps: 'clipPath' });
    gsap.from('.phero__inset', { y: 60, rotate: -14, opacity: 0, duration: 1.2, ease: 'expo.out', delay: 0.9 });
  }

  /* reveals */
  ScrollTrigger.batch('.reveal', {
    start: 'top 90%',
    onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.08, overwrite: true }); }
  });

  /* image parallax inside frames */
  $$('[data-parallax]').forEach(function (el) {
    var k = parseFloat(el.getAttribute('data-parallax')) || 0.08;
    gsap.fromTo(el, { yPercent: -k * 100 }, {
      yPercent: 0, ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
    });
  });

  /* floats and strip parallax */
  $$('.float[data-speed], .strip figure[data-speed]').forEach(function (el) {
    var sp = parseFloat(el.getAttribute('data-speed'));
    var amp = isMobile() ? 0.12 : (el.tagName === 'FIGURE' ? 0.3 : 0.45);
    gsap.fromTo(el, { y: -sp * window.innerHeight * amp, rotate: -sp * 6 }, {
      y: sp * window.innerHeight * amp, rotate: sp * 6, ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
    });
  });

  /* reel: expand the frame */
  if ($('.reel')) {
    var mob = isMobile();
    var tl = gsap.timeline({ scrollTrigger: { trigger: '.reel', start: 'top top', end: 'bottom bottom', scrub: true } });
    tl.fromTo('.reel__frame', { clipPath: mob ? 'inset(26% 10% 26% 10% round 18px)' : 'inset(22% 24% 22% 24% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', duration: 1 })
      .fromTo('.reel__frame img', { scale: 1.25 }, { scale: 1, ease: 'none', duration: 1 }, 0)
      .to('.reel__copy', { opacity: 1, duration: 0.25 }, 0.7)
      .from('.reel__copy > *', { y: 40, stagger: 0.05, duration: 0.25 }, 0.7);
  }

  /* services arc */
  var cards = $$('.card');
  if (cards.length) {
    var arc = $('.arc'), arcT = $('.arc__track'), idxBtns = $$('.arc__index button');
    var cw = 360;
    var sizeArc = function () {
      var m = isMobile();
      var h = arc.clientHeight;
      cw = m ? Math.min(window.innerWidth * 0.74, 330, h * 0.8 / 1.35) : Math.min(380, Math.max(260, h * 0.8 / 1.25));
      arc.style.setProperty('--cw', cw + 'px');
      var free = h - cw * (m ? 1.35 : 1.25);
      arcT.style.top = Math.max(10, free * 0.3) + 'px';
    };
    var layoutArc = function (p) {
      var m = isMobile();
      var pos = p * (cards.length - 1);
      var front = Math.round(pos);
      cards.forEach(function (c, i) {
        var o = i - pos, a = Math.abs(o);
        gsap.set(c, {
          x: o * cw * (m ? 1.04 : 1.08),
          y: Math.pow(a, 1.6) * cw * (m ? 0.12 : 0.1),
          rotate: o * (m ? 6 : 7),
          scale: 1 - Math.min(a, 3) * 0.05,
          zIndex: 100 - Math.round(a * 10)
        });
        c.classList.toggle('is-front', i === front);
      });
      idxBtns.forEach(function (b, i) { b.classList.toggle('is-on', i === front); });
    };
    sizeArc(); layoutArc(0);
    var arcST = ScrollTrigger.create({
      trigger: '.services', start: 'top top', end: 'bottom bottom', scrub: true,
      onUpdate: function (self) { layoutArc(self.progress); },
      onRefresh: function (self) { sizeArc(); layoutArc(self.progress); }
    });
    idxBtns.forEach(function (b, i) {
      b.addEventListener('click', function () {
        var y = arcST.start + (arcST.end - arcST.start) * (i / (cards.length - 1));
        if (lenis) lenis.scrollTo(y, { duration: 1.2 }); else window.scrollTo(0, y);
      });
    });
    gsap.from('.services__head > *', { y: 30, opacity: 0, stagger: 0.1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.services', start: 'top 70%' } });
  }

  /* statement words + stickers */
  $$('.statement').forEach(function (st) {
    var ws = $$('.w', st);
    ScrollTrigger.create({
      trigger: st, start: 'top 75%', end: 'bottom 60%', scrub: true,
      onUpdate: function (self) {
        var n = Math.round(self.progress * ws.length);
        ws.forEach(function (w, i) { w.classList.toggle('on', i < n); });
      }
    });
    $$('.sticker', st).forEach(function (s, i) {
      gsap.to(s, { scale: 1, duration: 0.9, ease: 'back.out(2.2)', scrollTrigger: { trigger: st, start: (45 + i * 12) + '% bottom' } });
    });
  });

  /* process */
  if ($('.process')) {
    gsap.fromTo('.process', { clipPath: 'inset(6% 4% 0% 4% round 28px)' }, {
      clipPath: 'inset(0% 0% 0% 0% round 28px)', ease: 'none',
      scrollTrigger: { trigger: '.process', start: 'top bottom', end: 'top 30%', scrub: true }
    });
    $$('.step').forEach(function (s, i) {
      ScrollTrigger.create({ trigger: s, start: 'top 55%', end: 'bottom 55%', onToggle: function (self) { if (self.isActive) setStep(i); } });
    });
  }

  /* cta band */
  $$('.band__frame').forEach(function (f) {
    gsap.fromTo($('img', f), { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo(f, { clipPath: 'inset(8% 6% 8% 6% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 24px)', ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'top 35%', scrub: true } });
  });

  /* services page rows */
  $$('.srow').forEach(function (r) {
    gsap.from($$('.srow__copy > *', r), { y: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.07, scrollTrigger: { trigger: r, start: 'top 75%' } });
    gsap.from($('.srow__inset', r), { y: 60, rotate: 12, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: r, start: 'top 70%' } });
  });

  /* footer lift as it is revealed */
  if (footer && !footer.classList.contains('is-static')) {
    gsap.from('.footer__inner', { y: -80, opacity: 0.4, ease: 'none', scrollTrigger: { trigger: '.footer-spacer', start: 'top bottom', end: function () { return '+=' + (footer.offsetHeight || 400); }, scrub: true } });
  }

  $$('[data-top]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); if (lenis) lenis.scrollTo(0, { duration: 1.6 }); else window.scrollTo(0, 0); }); });
})();
