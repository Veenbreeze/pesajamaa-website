const storageKey = 'pesaJamaaLanguage';
const brandTitle = 'PesaJamaa';

const getStoredLanguage = () => {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved === 'sw' || saved === 'en' ? saved : 'en';
  } catch {
    return 'en';
  }
};

const storeLanguage = (language) => {
  try {
    localStorage.setItem(storageKey, language);
  } catch {
    return;
  }
};

const isSwahili = () => document.documentElement.lang === 'sw';

const setText = (element, value) => {
  const target = element.querySelector('[data-i18n-text]');
  if (target) {
    target.textContent = value;
    return;
  }

  const textNode = Array.from(element.childNodes).find(
    (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
  );

  if (textNode) {
    textNode.textContent = value;
    return;
  }

  element.textContent = value;
};

const setMenuToggleAria = (expanded) => {
  const toggle = document.getElementById('menu-toggle');
  if (!toggle) return;
  const key = expanded ? 'close' : 'open';
  const value = toggle.getAttribute(`data-aria-${key}-${isSwahili() ? 'sw' : 'en'}`);
  if (value !== null) toggle.setAttribute('aria-label', value);
};

const applyLanguage = (language) => {
  const suffix = language === 'sw' ? 'sw' : 'en';

  document.documentElement.lang = language;
  document.title = brandTitle;

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const value = element.getAttribute(`data-${suffix}`);
    if (value !== null) setText(element, value);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    const value = element.getAttribute(`data-placeholder-${suffix}`);
    if (value !== null) element.setAttribute('placeholder', value);
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
    const value = element.getAttribute(`data-aria-${suffix}`);
    if (value !== null) element.setAttribute('aria-label', value);
  });

  document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
    const value = element.getAttribute(`data-alt-${suffix}`);
    if (value !== null) element.setAttribute('alt', value);
  });

  document.querySelectorAll('[data-i18n-meta]').forEach((element) => {
    const value = element.getAttribute(`data-meta-${suffix}`);
    if (value !== null) element.setAttribute('content', value);
  });

  document.querySelectorAll('[data-lang-select]').forEach((button) => {
    const active = button.getAttribute('data-lang-select') === language;
    button.setAttribute('data-active', String(active));
    button.setAttribute('aria-pressed', String(active));
  });

  const menuToggle = document.getElementById('menu-toggle');
  if (menuToggle) {
    setMenuToggleAria(menuToggle.getAttribute('aria-expanded') === 'true');
  }
};

const initLanguage = () => {
  applyLanguage(getStoredLanguage());

  document.querySelectorAll('[data-lang-select]').forEach((button) => {
    button.addEventListener('click', () => {
      const language = button.getAttribute('data-lang-select') === 'sw' ? 'sw' : 'en';
      applyLanguage(language);
      storeLanguage(language);
    });
  });
};

const initMenu = () => {
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;

  const close = () => {
    menu.classList.add('hidden');
    toggle.setAttribute('aria-expanded', 'false');
    setMenuToggleAria(false);
  };

  toggle.addEventListener('click', () => {
    const opening = menu.classList.contains('hidden');
    menu.classList.toggle('hidden', !opening);
    toggle.setAttribute('aria-expanded', String(opening));
    setMenuToggleAria(opening);
  });

  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
  });
};

const initDropdowns = () => {
  const dropdowns = Array.from(document.querySelectorAll('[data-dropdown]'));

  const closeAll = (except) => {
    dropdowns.forEach((dropdown) => {
      if (dropdown === except) return;
      dropdown.setAttribute('data-open', 'false');
      dropdown.querySelectorAll('[data-dropdown-toggle]').forEach((toggle) => {
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  };

  document.querySelectorAll('[data-dropdown-toggle]').forEach((toggle) => {
    toggle.addEventListener('click', (event) => {
      event.preventDefault();
      const dropdown = toggle.closest('[data-dropdown]');
      if (!dropdown) return;
      const opening = dropdown.getAttribute('data-open') !== 'true';
      closeAll(dropdown);
      dropdown.setAttribute('data-open', String(opening));
      dropdown.querySelectorAll('[data-dropdown-toggle]').forEach((button) => {
        button.setAttribute('aria-expanded', String(opening));
      });
    });
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('[data-dropdown]')) closeAll();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeAll();
  });
};

const initHeaderScroll = () => {
  const header = document.getElementById('site-header');
  if (!header) return;

  const update = () => header.setAttribute('data-scrolled', String(window.scrollY > 12));
  update();
  window.addEventListener('scroll', update, { passive: true });
};

const getSeasonState = (date) => {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  if (month === 12 && day >= 19 && day <= 26 && year === 2026) return 'christmas';
  if (month === 12 && day >= 27 && day <= 30 && year === 2026) return 'transition';
  if ((month === 12 && day === 31 && year === 2026) || (month === 1 && day >= 1 && day <= 7 && year === 2027)) return 'newyear';
  return '';
};

const startFireworks = (canvas) => {
  if (!canvas) return () => {};
  const context = canvas.getContext('2d');
  if (!context) return () => {};

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const particles = [];
  let frame = 0;
  let lastBurst = 0;
  let running = true;
  let width = 0;
  let height = 0;

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.max(1, Math.floor(width * ratio));
    canvas.height = Math.max(1, Math.floor(height * ratio));
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  };

  const burst = () => {
    const x = width * (0.25 + Math.random() * 0.5);
    const y = height * (0.16 + Math.random() * 0.24);
    const color = ['#d6a84b', '#ffe7a3', '#93cbc6'][Math.floor(Math.random() * 3)];
    for (let index = 0; index < 24; index += 1) {
      const angle = (Math.PI * 2 * index) / 24;
      const speed = 0.8 + Math.random() * 1.8;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        color,
      });
    }
  };

  const draw = (timestamp) => {
    if (!running) return;
    frame = window.requestAnimationFrame(draw);
    context.clearRect(0, 0, width, height);

    if (!reduceMotion && timestamp - lastBurst > 5200 && particles.length === 0) {
      burst();
      lastBurst = timestamp;
    }

    for (let index = particles.length - 1; index >= 0; index -= 1) {
      const particle = particles[index];
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += 0.025;
      particle.life -= 0.012;
      if (particle.life <= 0) {
        particles.splice(index, 1);
        continue;
      }
      context.globalAlpha = particle.life;
      context.fillStyle = particle.color;
      context.beginPath();
      context.arc(particle.x, particle.y, 1.6, 0, Math.PI * 2);
      context.fill();
    }
    context.globalAlpha = 1;
  };

  resize();
  burst();
  frame = window.requestAnimationFrame(draw);
  window.addEventListener('resize', resize);

  return () => {
    running = false;
    window.cancelAnimationFrame(frame);
    window.removeEventListener('resize', resize);
    context.clearRect(0, 0, width, height);
  };
};

const initSeasonalHero = () => {
  const hero = document.getElementById('seasonal-hero');
  if (!hero) return;

  const state = getSeasonState(new Date());
  if (!state) {
    hero.remove();
    return;
  }

  document.documentElement.setAttribute('data-season-state', state);
  hero.hidden = false;
  hero.setAttribute('data-state', state);

  const stopFireworks = state === 'newyear' ? startFireworks(hero.querySelector('.seasonal-fireworks')) : () => {};
  window.addEventListener('pagehide', stopFireworks, { once: true });
};

const initQuestionPopup = () => {
  const popup = document.querySelector('[data-question-popup]');
  if (!popup) return;

  let shown = false;
  let dismissed = false;

  const threshold = () => {
    const scrollable = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    return scrollable * 0.35;
  };

  const dismiss = () => {
    dismissed = true;
    popup.classList.add('hidden');
    popup.removeAttribute('data-shown');
  };

  const update = () => {
    if (dismissed || shown) return;
    if (window.scrollY >= threshold()) {
      shown = true;
      popup.classList.remove('hidden');
      popup.setAttribute('data-shown', 'true');
    }
  };

  popup.querySelectorAll('[data-popup-close]').forEach((button) => {
    button.addEventListener('click', dismiss);
  });

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
};

const init = () => {
  initLanguage();
  initHeaderScroll();
  initMenu();
  initDropdowns();
  initSeasonalHero();
  initQuestionPopup();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
