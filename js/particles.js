/* Hero particle-network background: floating nodes connected by lines,
   a nod to network/infrastructure engineering. Pauses when off-screen. */

(function () {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let width, height, animId;
  let running = false;

  const DENSITY = 1 / 14000;      // particles per px² of hero area
  const MAX_PARTICLES = 90;
  const LINK_DIST = 130;

  function accentColors() {
    const styles = getComputedStyle(document.documentElement);
    return [
      styles.getPropertyValue('--accent-1').trim() || '#22d3ee',
      styles.getPropertyValue('--accent-2').trim() || '#a78bfa',
    ];
  }

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = canvas.width = rect.width;
    height = canvas.height = rect.height;
    const count = Math.min(MAX_PARTICLES, Math.floor(width * height * DENSITY));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.8 + 0.8,
      tint: Math.random() > 0.5 ? 0 : 1,
    }));
    retint();
  }

  // Update particle colors in place (theme change) without moving them
  function retint() {
    const colors = accentColors();
    for (const p of particles) p.color = colors[p.tint];
  }

  function step() {
    ctx.clearRect(0, 0, width, height);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 0.7;
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < LINK_DIST) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = a.color;
          ctx.globalAlpha = (1 - dist / LINK_DIST) * 0.25;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;

    animId = requestAnimationFrame(step);
  }

  function start() {
    if (!running) {
      running = true;
      animId = requestAnimationFrame(step);
    }
  }
  function stop() {
    running = false;
    cancelAnimationFrame(animId);
  }

  // Only animate while the hero is on screen
  new IntersectionObserver(
    ([entry]) => (entry.isIntersecting ? start() : stop()),
    { threshold: 0 }
  ).observe(canvas);

  // Re-tint particles when the theme changes
  new MutationObserver(retint).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  });

  resize();
})();
