export function initProductViewer() {
  const viewer = document.getElementById('product-viewer');
  const watch = viewer?.querySelector('.watch-render');
  if (!viewer || !watch) return;

  const setNeutral = () => {
    watch.style.setProperty('--tilt-x', '12deg');
    watch.style.setProperty('--tilt-y', '-7deg');
    watch.style.setProperty('--light-x', '35%');
  };

  viewer.addEventListener('mousemove', (event) => {
    const rect = viewer.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const tiltX = (x - 0.5) * 28;
    const tiltY = (0.5 - y) * 20;
    watch.style.setProperty('--tilt-x', `${tiltX}deg`);
    watch.style.setProperty('--tilt-y', `${tiltY}deg`);
    watch.style.setProperty('--light-x', `${x * 100}%`);
  }, { passive: true });

  viewer.addEventListener('mouseleave', setNeutral);
  setNeutral();
}

export function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;

  const context = canvas.getContext('2d');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  let particles = [];
  let animationFrame = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth || window.innerWidth;
    height = canvas.clientHeight || window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = reducedMotion ? 18 : Math.min(96, Math.floor(width / 18));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.24,
      radius: Math.random() * 1.7 + 0.4,
      alpha: Math.random() * 0.45 + 0.18
    }));
  };

  const draw = () => {
    context.clearRect(0, 0, width, height);

    particles.forEach((particle, index) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      if (particle.x < 0 || particle.x > width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > height) particle.vy *= -1;

      const gradient = context.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, particle.radius * 7);
      gradient.addColorStop(0, `rgba(137, 247, 255, ${particle.alpha})`);
      gradient.addColorStop(1, 'rgba(137, 247, 255, 0)');
      context.fillStyle = gradient;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius * 7, 0, Math.PI * 2);
      context.fill();

      for (let i = index + 1; i < particles.length; i += 1) {
        const other = particles[i];
        const dx = particle.x - other.x;
        const dy = particle.y - other.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 120) {
          context.strokeStyle = `rgba(137, 247, 255, ${(1 - distance / 120) * 0.09})`;
          context.lineWidth = 1;
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(other.x, other.y);
          context.stroke();
        }
      }
    });

    if (!reducedMotion) animationFrame = requestAnimationFrame(draw);
  };

  resize();
  draw();
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('beforeunload', () => cancelAnimationFrame(animationFrame));
}

export function initRipples() {
  document.querySelectorAll('.ripple').forEach((button) => {
    button.addEventListener('click', (event) => {
      const rect = button.getBoundingClientRect();
      const circle = document.createElement('span');
      circle.className = 'ripple__circle';
      circle.style.left = `${event.clientX - rect.left}px`;
      circle.style.top = `${event.clientY - rect.top}px`;
      button.appendChild(circle);
      circle.addEventListener('animationend', () => circle.remove(), { once: true });
    });
  });
}

export function initExpandableCards() {
  const cards = document.querySelectorAll('.expandable');
  cards.forEach((card) => {
    const toggle = () => card.classList.toggle('is-expanded');
    card.addEventListener('click', toggle);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggle();
      }
    });
  });
}
