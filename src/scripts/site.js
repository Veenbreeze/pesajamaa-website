const storageKey = 'pesaJamaaLanguage';
const themeStorageKey = 'pesaJamaaTheme';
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

const getStoredTheme = () => {
  try {
    const saved = localStorage.getItem(themeStorageKey);
    return saved === 'dark' || saved === 'light' ? saved : 'light';
  } catch {
    return 'light';
  }
};

const storeTheme = (theme) => {
  try {
    localStorage.setItem(themeStorageKey, theme);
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

const applyTheme = (theme) => {
  const safeTheme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', safeTheme);
  document.documentElement.style.colorScheme = safeTheme;
  document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    const pressed = safeTheme === 'dark';
    button.setAttribute('aria-pressed', String(pressed));
    button.setAttribute('data-theme-state', safeTheme);
    const label = button.getAttribute(`data-theme-${safeTheme === 'dark' ? 'dark' : 'light'}-${isSwahili() ? 'sw' : 'en'}`);
    if (label) button.setAttribute('aria-label', label);
    const text = button.getAttribute(`data-theme-text-${safeTheme === 'dark' ? 'dark' : 'light'}-${isSwahili() ? 'sw' : 'en'}`);
    const textNode = button.querySelector('[data-theme-text]');
    if (textNode && text) textNode.textContent = text;
  });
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

  applyTheme(document.documentElement.getAttribute('data-theme') || getStoredTheme());
};

const initTheme = () => {
  applyTheme(getStoredTheme());
  document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const next = (document.documentElement.getAttribute('data-theme') === 'dark') ? 'light' : 'dark';
      applyTheme(next);
      storeTheme(next);
    });
  });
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
  let ticking = false;
  const update = () => {
    header.setAttribute('data-scrolled', String(window.scrollY > 24));
    ticking = false;
  };
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  };
  update();
  window.addEventListener('scroll', onScroll, { passive: true });
};

const getSeasonState = (date) => {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Dar_es_Salaam',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const get = (type) => Number(parts.find((p) => p.type === type)?.value || 0);
  const year = get('year');
  const month = get('month');
  const day = get('day');
  if (month === 12 && day >= 19 && day <= 26 && year === 2026) return 'christmas';
  if (month === 12 && day >= 27 && day <= 30 && year === 2026) return 'transition';
  if ((month === 12 && day === 31 && year === 2026) || (month === 1 && day >= 1 && day <= 7 && year === 2027)) return 'newyear';
  return '';
};

const initSeasonalHero = () => {
  const hero = document.getElementById('home-hero');
  if (!hero) return;
  const state = getSeasonState(new Date());
  hero.setAttribute('data-hero-season', state || 'default');
};

const initQuestionPopup = () => {
  const popup = document.querySelector('[data-question-popup]');
  if (!popup) return;

  const state = getSeasonState(new Date());
  const seasonal = Boolean(state);
  popup.setAttribute('data-seasonal', String(seasonal));

  const seasonalLabel = popup.querySelector('[data-popup-seasonal-label]');
  const seasonalCopy = popup.querySelector('[data-popup-seasonal-copy]');
  const defaultCopy = popup.querySelector('[data-popup-default-copy]');
  if (seasonalLabel) seasonalLabel.classList.toggle('hidden', !seasonal);
  if (seasonalCopy) seasonalCopy.classList.toggle('hidden', !seasonal);
  if (defaultCopy) defaultCopy.classList.toggle('hidden', seasonal);

  if (!seasonal) {
    popup.classList.add('hidden');
    return;
  }

  const key = `pesaJamaaSeasonalPopupDismissed2026-${state}`;
  let dismissed = false;
  try { dismissed = sessionStorage.getItem(key) === '1'; } catch {}
  if (dismissed) return;

  let shown = false;
  const dismiss = () => {
    dismissed = true;
    popup.classList.add('hidden');
    popup.removeAttribute('data-shown');
    try { sessionStorage.setItem(key, '1'); } catch {}
  };

  const reveal = () => {
    if (dismissed || shown) return;
    shown = true;
    popup.classList.remove('hidden');
    popup.setAttribute('data-shown', 'true');
  };

  popup.querySelectorAll('[data-popup-close]').forEach((button) => {
    button.addEventListener('click', dismiss);
  });

  window.setTimeout(() => { if (!dismissed) reveal(); }, 1800);
};

const initBackToTop = () => {
  const btn = document.querySelector('[data-back-to-top]');
  if (!btn) return;
  const ring = btn.querySelector('.back-to-top-ring');
  const circumference = 119.4;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const update = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const progress = Math.min(scrollTop / max, 1);
    if (ring) ring.style.strokeDashoffset = String(circumference * (1 - progress));
    btn.classList.toggle('is-visible', scrollTop > 320);
  };

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
};

const init = () => {
  initTheme();
  initLanguage();
  initHeaderScroll();
  initMenu();
  initDropdowns();
  initSeasonalHero();
  initQuestionPopup();
  initBackToTop();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
