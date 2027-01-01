(() => {
  'use strict';
  const japanese = document.documentElement.lang === 'ja';
  const languageLink = document.querySelector('[data-language]');
  try {
    const preferredLanguage = localStorage.getItem('preferredLanguage');
    if (languageLink && (preferredLanguage === 'en' || preferredLanguage === 'ja') && preferredLanguage !== (japanese ? 'ja' : 'en')) {
      const target = new URL(languageLink.href);
      target.search = window.location.search;
      target.hash = window.location.hash;
      window.location.replace(target.href);
    }
  } catch (_) { /* Explicit language links remain usable without storage. */ }
  const themeButton = document.querySelector('.theme-toggle');
  function updateThemeButton() {
    const dark = document.documentElement.dataset.theme === 'dark';
    if (!themeButton) return;
    themeButton.setAttribute('aria-pressed', String(dark));
    themeButton.setAttribute('aria-label', japanese ? (dark ? 'ライトモードに切り替え' : 'ダークモードに切り替え') : (dark ? 'Switch to light mode' : 'Switch to dark mode'));
  }
  updateThemeButton();
  themeButton?.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('preferredColorMode', next); } catch (_) { /* Storage can be disabled. */ }
    updateThemeButton();
  });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', event => {
    try { if (localStorage.getItem('preferredColorMode')) return; } catch (_) { /* Follow the system. */ }
    document.documentElement.dataset.theme = event.matches ? 'dark' : 'light';
    updateThemeButton();
  });

  const menuButton = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.site-nav');
  function closeMenu() {
    menu?.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
  }
  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    menu?.classList.toggle('is-open', open);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu?.classList.contains('is-open')) {
      closeMenu();
      menuButton?.focus();
    }
  });
  menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  languageLink?.addEventListener('click', event => {
    try { localStorage.setItem('preferredLanguage', event.currentTarget.dataset.language); } catch (_) { /* The link still works without storage. */ }
  });
  document.querySelectorAll('[data-year]').forEach(node => { node.textContent = String(new Date().getFullYear()); });

  const archive = document.querySelector('.archive');
  if (archive) {
    const projects = [...archive.querySelectorAll('[data-category]')];
    const filters = document.querySelectorAll('[data-filter]');
    const status = document.querySelector('.filter-count');
    const labelText = japanese ? 'プロジェクトを選択' : 'Choose a project';
    const browser = document.createElement('div');
    browser.className = 'archive-browser';
    const index = document.createElement('fieldset');
    index.className = 'project-index';
    const legend = document.createElement('legend');
    legend.textContent = labelText;
    legend.className = 'sr-only';
    index.append(legend);
    const select = document.createElement('select');
    select.className = 'project-select';
    select.setAttribute('aria-label', labelText);
    archive.before(browser);
    browser.append(index, select, archive);

    const entries = projects.map((project, position) => {
      const title = project.querySelector('h2').textContent.trim();
      const label = document.createElement('label');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'project-preview';
      const name = document.createElement('span');
      name.textContent = title;
      label.append(radio, name);
      index.append(label);
      const option = new Option(title, String(position));
      select.add(option);
      radio.addEventListener('change', () => showProject(position));
      return { project, radio, label, option };
    });
    let selected = 0;
    function showProject(position) {
      selected = position;
      entries.forEach(({ project, radio }, i) => {
        project.hidden = i !== selected;
        radio.checked = i === selected;
      });
      select.value = String(selected);
    }
    select.addEventListener('change', () => showProject(Number(select.value)));
    filters.forEach(button => button.addEventListener('click', () => {
      const category = button.dataset.filter;
      filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      const visible = entries.filter(({ project, label, option }) => {
        const match = category === 'all' || project.dataset.category === category;
        label.hidden = !match;
        option.hidden = !match;
        option.disabled = !match;
        return match;
      });
      if (entries[selected].label.hidden) showProject(entries.indexOf(visible[0]));
      status.textContent = japanese ? `${visible.length}件のプロジェクト` : `${visible.length} projects`;
    }));
    showProject(0);
  }

  const form = document.querySelector('.contact-form');
  form?.addEventListener('submit', async event => {
    event.preventDefault();
    const submit = form.querySelector('[type="submit"]');
    const status = form.querySelector('.form-status');
    submit.disabled = true;
    submit.textContent = japanese ? '送信中…' : 'Sending…';
    status.textContent = '';
    try {
      const response = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('Message not accepted');
      status.textContent = japanese ? 'メッセージを送信しました。ありがとうございます。' : 'Message sent. Thanks for getting in touch.';
      form.reset();
    } catch (_) {
      status.textContent = japanese ? '送信できませんでした。もう一度お試しいただくか、メールでご連絡ください。' : 'Your message could not be sent. Please try again or use the email link.';
    } finally {
      submit.disabled = false;
      submit.textContent = japanese ? 'メッセージを送信' : 'Send message';
    }
  });
})();
