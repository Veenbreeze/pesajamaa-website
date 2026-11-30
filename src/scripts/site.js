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
  initMenu();
  initDropdowns();
  initQuestionPopup();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
