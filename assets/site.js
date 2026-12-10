{
  // Products menu: close on outside click, Escape, or after choosing a link
  const menus = document.querySelectorAll('details.menu');
  document.addEventListener('click', e => {
    menus.forEach(m => { if (m.open && !m.contains(e.target)) m.open = false; });
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    menus.forEach(m => { if (m.open) { m.open = false; m.querySelector('summary').focus(); } });
  });
  menus.forEach(m => m.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { m.open = false; })));

  // Product category tabs, one per #hash
  const list = document.querySelector('[role=tablist]');
  if (list) {
    const tabs = [...list.querySelectorAll('[role=tab]')];
    const show = (id, focus) => {
      const tab = tabs.find(t => t.getAttribute('aria-controls') === id) || tabs[0];
      tabs.forEach(t => {
        const on = t === tab;
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tab.focus();
      if (list.scrollWidth > list.clientWidth) list.scrollTo({ left: tab.offsetLeft - list.offsetLeft - 16 });
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => {
        const id = t.getAttribute('aria-controls');
        history.replaceState(null, '', '#' + id);
        show(id);
      });
      t.addEventListener('keydown', e => {
        const k = { ArrowRight: 1, ArrowLeft: -1, Home: -i, End: tabs.length - 1 - i }[e.key];
        if (k === undefined) return;
        e.preventDefault();
        const next = tabs[(i + k + tabs.length) % tabs.length];
        history.replaceState(null, '', '#' + next.getAttribute('aria-controls'));
        show(next.getAttribute('aria-controls'), true);
      });
    });
    const fromHash = () => {
      const id = location.hash.slice(1);
      show(id);
      if (id) list.scrollIntoView({ block: 'start' });
    };
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }
}
