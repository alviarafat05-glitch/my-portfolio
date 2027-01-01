(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  const motion = root.classList.contains('motion');
  root.classList.add('js');

  // Mobile menu
  const nav = $('.nav'), burger = $('.burger');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  $$('#menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', e => { if (!nav.contains(e.target)) setMenu(false); });

  // Split headings into words for the staggered reveal
  if (motion) $$('.words').forEach(h => {
    const words = h.textContent.trim().split(/\s+/);
    h.setAttribute('aria-label', words.join(' '));
    h.replaceChildren(...words.flatMap((w, i) => {
      const s = document.createElement('span');
      s.className = 'w'; s.textContent = w; s.style.setProperty('--i', i);
      s.setAttribute('aria-hidden', 'true');
      return [s, ' '];
    }));
  });

  // Scroll reveal
  $$('.projects .reveal, .timeline .reveal').forEach(el =>
    el.style.setProperty('--d', [...el.parentNode.children].indexOf(el) * .14 + 's'));
  if (motion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(list => list.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    $$('.reveal, .words').forEach(el => io.observe(el));
  } else $$('.reveal, .words').forEach(el => el.classList.add('in'));

  // Navigation state and parallax
  const links = $$('#menu a'), sections = $$('main section[id]'), layers = $$('.parallax');
  let last = scrollY, queued = false;
  const update = () => {
    queued = false;
    const y = scrollY;
    nav.classList.toggle('scrolled', y > 40);
    nav.classList.toggle('hide', y > last && y > 500 && !nav.classList.contains('open') && !nav.contains(document.activeElement));
    last = y;
    let current = '';
    sections.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) current = s.id; });
    links.forEach(a => a.classList.toggle('active', a.hash === '#' + current));
    if (motion && innerWidth > 860) layers.forEach(el => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const max = el.parentElement.offsetHeight * .04;
      const d = (innerHeight / 2 - (r.top + r.height / 2)) * el.dataset.speed;
      el.style.transform = `translateY(${el.closest('.hero') ? Math.min(y * .08, max) : Math.max(-max, Math.min(max, d))}px)`;
    });
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });

  // Skill tabs with a curved indicator
  const tabs = $$('[role=tab]'), svg = $('.curve'), path = $('path', svg), dot = $('circle', svg);
  let pos = null, frame;
  const draw = y => {
    const h = svg.clientHeight, x = svg.clientWidth - 8, bulge = 12, r = 70;
    path.setAttribute('d', `M${x} 0 V${y - r} C${x} ${y - r / 2} ${bulge} ${y - r / 2} ${bulge} ${y} C${bulge} ${y + r / 2} ${x} ${y + r / 2} ${x} ${y + r} V${Math.max(h, y + r)}`);
    dot.setAttribute('cx', bulge); dot.setAttribute('cy', y); pos = y;
  };
  const target = () => { const t = tabs.find(t => t.getAttribute('aria-selected') === 'true'); return t.offsetTop + t.offsetHeight / 2; };
  const move = () => {
    cancelAnimationFrame(frame);
    const from = pos, to = target(), start = performance.now();
    if (!motion || from === null) return draw(to);
    const step = now => {
      const p = Math.min(1, (now - start) / 500);
      draw(from + (to - from) * (1 - Math.pow(1 - p, 3)));
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  };
  const select = tab => {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).classList.toggle('on', on);
    });
    move();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', e => {
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      const next = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : step ? (i + step + tabs.length) % tabs.length : null;
      if (next === null) return;
      e.preventDefault(); tabs[next].focus(); select(tabs[next]);
    });
  });
  addEventListener('resize', () => { pos = null; move(); update(); });
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(move);

  // Copy email
  $('#copy').addEventListener('click', async e => {
    const status = $('.status'), mail = e.currentTarget.dataset.mail;
    try { await navigator.clipboard.writeText(mail); status.textContent = 'Email copied'; }
    catch {
      const range = document.createRange(); range.selectNodeContents($('.mail a'));
      getSelection().removeAllRanges(); getSelection().addRange(range);
      status.textContent = 'Press Ctrl+C to copy the selected email';
    }
  });

  // Hero video: the intro eases to a stop, then the blinking clip takes over
  const intro = $('.hero-photo video:not(.idle)'), idle = $('.hero-photo .idle'), replay = $('.replay');
  intro.muted = idle.muted = true;
  const play = () => {
    // fade back to the photo first, so a replay never jumps between poses
    const wait = intro.classList.contains('playing') ? 650 : 0;
    replay.hidden = true;
    intro.classList.remove('playing'); idle.classList.remove('playing');
    setTimeout(() => {
      idle.pause(); idle.currentTime = 0; intro.currentTime = 0;
      intro.play().catch(() => { replay.hidden = false; });
    }, wait);
  };
  intro.addEventListener('playing', () => intro.classList.add('playing'));
  intro.addEventListener('ended', () => { idle.play().catch(() => {}); replay.hidden = false; });
  idle.addEventListener('playing', () => idle.classList.add('playing'));
  replay.addEventListener('click', play);
  if (motion) { idle.preload = 'auto'; idle.load(); setTimeout(play, 900); }
  else replay.hidden = false;

  $('#year').textContent = new Date().getFullYear();
  move(); update();
})();
