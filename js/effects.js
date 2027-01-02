(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Soft threads that trail the mouse or finger
  const c = document.createElement('canvas');
  c.className = 'fx-threads';
  c.setAttribute('aria-hidden', 'true');
  document.body.append(c);
  const g = c.getContext('2d');
  let w, h, grad;
  const size = () => {
    const r = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    c.width = w * r; c.height = h * r;
    g.setTransform(r, 0, 0, r, 0, 0);
    grad = g.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#FF8A3D'); grad.addColorStop(.5, '#E0246F'); grad.addColorStop(1, '#FFD166');
  };
  size();
  addEventListener('resize', size);

  const strands = Array.from({ length: 9 }, () => Array.from({ length: 34 }, () => ({ x: 0, y: 0 })));
  let x = 0, y = 0, fade = 0, last = 0, running = false, seen = false;

  const frame = now => {
    fade += ((now - last < 500 ? 1 : 0) - fade) * .045;
    g.clearRect(0, 0, w, h);
    g.strokeStyle = grad; g.lineWidth = 1.2; g.lineCap = 'round';
    g.globalAlpha = .45 * fade;
    strands.forEach((p, i) => {
      p[0].x += (x - p[0].x) * (.07 + i * .02);
      p[0].y += (y - p[0].y) * (.07 + i * .02);
      for (let j = 1; j < p.length; j++) {
        p[j].x += (p[j - 1].x - p[j].x) * .5;
        p[j].y += (p[j - 1].y - p[j].y) * .5;
      }
      g.beginPath(); g.moveTo(p[0].x, p[0].y);
      for (let j = 1; j < p.length - 1; j++)
        g.quadraticCurveTo(p[j].x, p[j].y, (p[j].x + p[j + 1].x) / 2, (p[j].y + p[j + 1].y) / 2);
      g.stroke();
    });
    running = now - last < 500 || fade > .02;
    if (running) requestAnimationFrame(frame);
    else { g.clearRect(0, 0, w, h); seen = false; }
  };

  const point = e => {
    x = e.clientX; y = e.clientY; last = performance.now();
    if (!seen) { strands.forEach(p => p.forEach(q => { q.x = x; q.y = y; })); seen = true; }
    if (!running) { running = true; requestAnimationFrame(frame); }
  };
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') point(e); }, { passive: true });
  addEventListener('touchstart', e => point(e.touches[0]), { passive: true });
  addEventListener('touchmove', e => point(e.touches[0]), { passive: true });
})();
