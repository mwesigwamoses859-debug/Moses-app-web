// The shop and ledger do not load the site's menu script. Use its existing preference.
(() => {
  const mode = document.getElementById('appMode');
  if (!mode) return;
  function show(dark) {
    document.documentElement.classList.toggle('mtDark', dark);
    mode.setAttribute('aria-pressed', String(dark));
    mode.textContent = dark ? '☀' : '☾';
  }
  function restore() {
    try { show(localStorage.getItem('mtMode') === 'dark'); }
    catch { /* The toggle also works with storage disabled. */ }
  }
  restore();
  window.addEventListener('pageshow', restore);
  window.addEventListener('storage', event => {
    if (event.key === 'mtMode') show(event.newValue === 'dark');
  });
  mode.addEventListener('click', () => {
    const dark = !document.documentElement.classList.contains('mtDark');
    show(dark);
    try { localStorage.setItem('mtMode', dark ? 'dark' : 'light'); }
    catch { /* Preserve the choice for this page. */ }
  });
})();
