(function () {
  const select = document.getElementById('shlokaSelect');
  const intro = document.getElementById('intro');
  const sections = document.querySelectorAll('.shloka');
  const root = document.documentElement;

  // ---- Show a stotra (driven by the URL hash, so links can be shared) ----
  function showFromHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = id && document.getElementById(id);
    const valid = target && target.classList.contains('shloka');

    sections.forEach((s) => s.classList.toggle('active', s === target));
    intro.hidden = Boolean(valid);
    select.value = valid ? id : '';
  }

  select.addEventListener('change', () => {
    if (select.value) {
      location.hash = select.value;
    } else {
      history.pushState(null, '', location.pathname + location.search);
      showFromHash();
    }
  });

  window.addEventListener('hashchange', showFromHash);
  showFromHash();

  // ---- Persist a setting without breaking if storage is blocked ----
  function save(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      /* ignore */
    }
  }

  // ---- Text size ----
  const MIN = 0.8;
  const MAX = 1.8;
  const STEP = 0.1;

  function currentScale() {
    return parseFloat(getComputedStyle(root).getPropertyValue('--font-scale')) || 1;
  }

  function setScale(scale) {
    const clamped = Math.min(MAX, Math.max(MIN, Math.round(scale * 10) / 10));
    root.style.setProperty('--font-scale', clamped);
    save('fontScale', clamped);
  }

  document.getElementById('fontUp').addEventListener('click', () => setScale(currentScale() + STEP));
  document.getElementById('fontDown').addEventListener('click', () => setScale(currentScale() - STEP));

  // ---- Dark / light theme ----
  const themeBtn = document.getElementById('themeToggle');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  function isDark() {
    const t = root.dataset.theme;
    return t ? t === 'dark' : prefersDark.matches;
  }

  function updateThemeButton() {
    const dark = isDark();
    themeBtn.textContent = dark ? '☀️' : '🌙';
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    themeBtn.setAttribute('aria-pressed', String(dark));
  }

  themeBtn.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    root.dataset.theme = next;
    save('theme', next);
    updateThemeButton();
  });

  prefersDark.addEventListener('change', updateThemeButton);
  updateThemeButton();
})();
