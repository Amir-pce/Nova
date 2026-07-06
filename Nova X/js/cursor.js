const canUseFinePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

export function initCursor() {
  if (!canUseFinePointer()) return;

  const cursor = document.getElementById('cursor');
  const dot = document.getElementById('cursor-dot');
  if (!cursor || !dot) return;

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let cursorX = targetX;
  let cursorY = targetY;

  const interactiveSelector = 'a, button, summary, input, textarea, .feature-card, .gallery-item';

  const render = () => {
    cursorX += (targetX - cursorX) * 0.16;
    cursorY += (targetY - cursorY) * 0.16;
    cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
    dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
    requestAnimationFrame(render);
  };

  window.addEventListener('mousemove', (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    document.documentElement.style.setProperty('--mouse-x', `${event.clientX}px`);
    document.documentElement.style.setProperty('--mouse-y', `${event.clientY}px`);
    cursor.classList.add('is-active');
    dot.classList.add('is-active');
  }, { passive: true });

  document.addEventListener('mouseover', (event) => {
    if (event.target.closest(interactiveSelector)) cursor.classList.add('is-hovering');
  });

  document.addEventListener('mouseout', (event) => {
    if (event.target.closest(interactiveSelector)) cursor.classList.remove('is-hovering');
  });

  render();
}

export function initMagneticButtons() {
  if (!canUseFinePointer()) return;
  const magnets = document.querySelectorAll('.magnetic');

  magnets.forEach((element) => {
    element.addEventListener('mousemove', (event) => {
      const rect = element.getBoundingClientRect();
      const strength = 0.32;
      const x = (event.clientX - rect.left - rect.width / 2) * strength;
      const y = (event.clientY - rect.top - rect.height / 2) * strength;
      element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });

    element.addEventListener('mouseleave', () => {
      element.style.transform = '';
    });
  });
}
