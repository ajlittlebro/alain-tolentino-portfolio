// The only script on the site: theme, language link and copy button.
const root = document.documentElement;

document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem('theme', root.dataset.theme);
  } catch {
    // Storage blocked: the choice lasts until the next page load.
  }
});

// Switching the language keeps the section: #projekte becomes #projects.
const langLink = document.querySelector<HTMLAnchorElement>('[data-lang-link]');
langLink?.addEventListener('click', () => {
  const pairs = (langLink.dataset.hashmap ?? '').split(',').map((p) => p.split(':') as [string, string]);
  const target = new Map(pairs).get(location.hash.slice(1));
  if (target) langLink.hash = target;
});

document.querySelectorAll<HTMLButtonElement>('[data-copy-email]').forEach((button) => {
  const label = button.querySelector('.copy-label')!;
  const status = button.querySelector('[data-copy-status]')!;
  const original = label.textContent;
  let timer = 0;

  button.addEventListener('click', async () => {
    const email = button.dataset.copyEmail!;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      location.href = `mailto:${email}`;
      return;
    }
    label.textContent = button.dataset.labelCopied!;
    status.textContent = button.dataset.srCopied!;
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      label.textContent = original;
      status.textContent = '';
    }, 2200);
  });
});
