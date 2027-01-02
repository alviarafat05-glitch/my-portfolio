(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const add = cls => { const el = document.createElement('div'); el.className = cls; el.setAttribute('aria-hidden', 'true'); document.body.append(el); return el; };
  const cards = [...document.querySelectorAll('.experience-card, .social')];
  cards.forEach(c => c.classList.add('fx-card'));

  // Scroll progress line
  const bar = add('fx-progress');
  const progress = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  };
  addEventListener('scroll', progress, { passive: true });
  addEventListener('resize', progress);
  progress();

  // Glow that follows the mouse or finger
  const glow = add('fx-glow');
  let x = 0, y = 0, gx = 0, gy = 0, running = false;
  const follow = () => {
    gx += (x - gx) * .14; gy += (y - gy) * .14;
    glow.style.transform = `translate3d(${gx}px,${gy}px,0)`;
    running = Math.abs(x - gx) + Math.abs(y - gy) > .5;
    if (running) requestAnimationFrame(follow);
  };
  const point = e => {
    x = e.clientX; y = e.clientY;
    if (!glow.classList.contains('on')) { gx = x; gy = y; glow.classList.add('on'); }
    if (!running) { running = true; requestAnimationFrame(follow); }
  };
  const off = () => glow.classList.remove('on');
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') point(e); }, { passive: true });
  document.documentElement.addEventListener('mouseleave', off);
  addEventListener('touchstart', e => point(e.touches[0]), { passive: true });
  addEventListener('touchmove', e => point(e.touches[0]), { passive: true });
  addEventListener('touchend', off, { passive: true });

  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    // Mouse: cards tilt towards the cursor
    cards.forEach(c => {
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        c.style.setProperty('--mx', px * 100 + '%'); c.style.setProperty('--my', py * 100 + '%');
        c.style.setProperty('--ry', (px - .5) * 9 + 'deg'); c.style.setProperty('--rx', (.5 - py) * 9 + 'deg');
      });
      c.addEventListener('pointerleave', () => ['--rx', '--ry'].forEach(p => c.style.removeProperty(p)));
    });
  } else if ('IntersectionObserver' in window) {
    // Touch: cards light up as they scroll through the middle of the screen
    const io = new IntersectionObserver(list => list.forEach(e => e.target.classList.toggle('lit', e.isIntersecting)),
      { rootMargin: '-35% 0px -35% 0px' });
    cards.forEach(c => io.observe(c));
  }
})();
