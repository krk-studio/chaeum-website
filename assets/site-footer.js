(() => {
  const button = document.getElementById('chfCompany'), info = document.getElementById('chfInfo');
  if (!button || !info) return;
  const set = (open) => {
    info.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    if (open) info.scrollIntoView({ block: 'nearest' });
  };
  button.addEventListener('click', () => set(info.hidden));
  document.addEventListener('click', (e) => { if (!info.hidden && !e.target.closest('#chfCompany, #chfInfo')) set(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !info.hidden) { set(false); button.focus(); } });
})();
