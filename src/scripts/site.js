const storageKey = 'pesaJamaaLanguage';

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

const applyLanguage = (language) => {
  document.documentElement.lang = language;

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const value = element.getAttribute(language === 'sw' ? 'data-sw' : 'data-en');
    if (value !== null) setText(element, value);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    const value = element.getAttribute(language === 'sw' ? 'data-placeholder-sw' : 'data-placeholder-en');
    if (value !== null) element.setAttribute('placeholder', value);
  });

  document.querySelectorAll('[data-lang-toggle]').forEach((button) => {
    const next = language === 'en' ? 'SW' : 'EN';
    const ariaLabel = language === 'en' ? 'Badilisha lugha kuwa Kiswahili' : 'Switch language to English';
    const textLabel = button.querySelector('[data-lang-label]');
    if (textLabel) {
      textLabel.textContent = next;
    } else {
      button.textContent = next;
    }
    button.setAttribute('aria-label', ariaLabel);
  });
};

const initLanguage = () => {
  let saved = null;
  try {
    saved = localStorage.getItem(storageKey);
  } catch {
    saved = null;
  }

  applyLanguage(saved === 'sw' || saved === 'en' ? saved : 'en');

  document.querySelectorAll('[data-lang-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const next = isSwahili() ? 'en' : 'sw';
      applyLanguage(next);
      try {
        localStorage.setItem(storageKey, next);
      } catch {
        return;
      }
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
    toggle.setAttribute('aria-label', isSwahili() ? 'Fungua menyu' : 'Open menu');
  };

  toggle.addEventListener('click', () => {
    const opening = menu.classList.contains('hidden');
    menu.classList.toggle('hidden', !opening);
    toggle.setAttribute('aria-expanded', String(opening));
    toggle.setAttribute('aria-label', opening ? (isSwahili() ? 'Funga menyu' : 'Close menu') : (isSwahili() ? 'Fungua menyu' : 'Open menu'));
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
