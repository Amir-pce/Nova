import { initCursor, initMagneticButtons } from './cursor.js';
import { initScrollExperience, initCounters } from './scroll.js';
import { initProductViewer, initParticles, initRipples, initExpandableCards } from './animation.js';

const state = {
  toastTimer: null
};

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  clearTimeout(state.toastTimer);
  toast.textContent = message;
  toast.classList.add('is-visible');
  state.toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3200);
}

function initLoader() {
  const loader = document.getElementById('loader');
  const finish = () => {
    document.body.classList.add('is-loaded');
    loader?.classList.add('is-hidden');
  };

  if (document.readyState === 'complete') {
    window.setTimeout(finish, 450);
  } else {
    window.addEventListener('load', () => window.setTimeout(finish, 450), { once: true });
  }
}

function initTheme() {
  const toggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('nova-theme');
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  const initialTheme = savedTheme || (prefersLight ? 'light' : 'dark');

  document.documentElement.dataset.theme = initialTheme;

  toggle?.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem('nova-theme', nextTheme);
    showToast(`${nextTheme === 'dark' ? 'Dark' : 'Light'} mode activated.`);
  });
}

function initNavigation() {
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.querySelectorAll('.nav-link');

  const closeMenu = () => {
    document.body.classList.remove('nav-open');
    navToggle?.setAttribute('aria-expanded', 'false');
  };

  navToggle?.addEventListener('click', () => {
    const isOpen = document.body.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => link.addEventListener('click', closeMenu));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
}

function initGallery() {
  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => showToast(`${item.dataset.gallery} detail selected.`));
  });
}

function initForms() {
  const form = document.getElementById('contact-form');
  const preorder = document.getElementById('preorder-button');

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    form.reset();
    showToast('Signal received. NOVA X concierge will respond soon.');
  });

  preorder?.addEventListener('click', () => {
    showToast('Reservation request captured for the Founder\'s release.');
  });
}

function initKeyboardDetails() {
  document.querySelectorAll('details').forEach((details) => {
    details.addEventListener('toggle', () => {
      if (details.open) {
        document.querySelectorAll('details[open]').forEach((openDetails) => {
          if (openDetails !== details) openDetails.removeAttribute('open');
        });
      }
    });
  });
}

function boot() {
  initLoader();
  initTheme();
  initNavigation();
  initCursor();
  initMagneticButtons();
  initScrollExperience();
  initCounters();
  initProductViewer();
  initParticles();
  initRipples();
  initExpandableCards();
  initGallery();
  initForms();
  initKeyboardDetails();
}

boot();
