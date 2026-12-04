const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('mainNav');
const tabLinks = [...document.querySelectorAll('#mainNav [role="tab"]')];
const panels = [...document.querySelectorAll('[data-tab-panel]')];

function activateTab(id, updateHash = true) {
  const target = document.querySelector(`[data-tab-panel="panel-${id}"]`);
  if (!target) return;
  panels.forEach(panel => {
    const active = panel === target || (id === 'inicio' && panel.dataset.tabPanel === 'panel-ruta');
    panel.hidden = !active;
    panel.setAttribute('aria-hidden', String(!active));
  });
  const dashboard = document.getElementById('panel-inicio-dashboard');
  if (dashboard) dashboard.hidden = id !== 'inicio';
  tabLinks.forEach(link => {
    const active = link.getAttribute('href') === `#${id}`;
    link.setAttribute('aria-selected', String(active));
    link.tabIndex = active ? 0 : -1;
  });
  if (updateHash) history.replaceState(null, '', `#${id}`);
  if (nav) nav.classList.remove('open');
  if (toggle) toggle.setAttribute('aria-expanded', 'false');
  window.scrollTo({top:0,behavior:'smooth'});
}
if (toggle && nav) toggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(opened));
});
tabLinks.forEach(link => link.addEventListener('click', e => {
  e.preventDefault(); activateTab(link.getAttribute('href').slice(1));
}));
document.querySelectorAll('[data-open-tab]').forEach(link => link.addEventListener('click', e => {
  e.preventDefault(); activateTab(link.dataset.openTab);
}));
document.querySelectorAll('a[href^="#"]').forEach(link => {
  if (link.closest('#mainNav') || link.hasAttribute('data-open-tab')) return;
  link.addEventListener('click', e => {
    const id = link.getAttribute('href').slice(1), target = document.getElementById(id);
    if (!target) return;
    const owner = target.closest('[data-tab-panel]');
    const isTab = tabLinks.some(tab => tab.getAttribute('href') === `#${id}`);
    if (isTab) {
      e.preventDefault(); activateTab(id);
    } else if (owner && owner.dataset.tabPanel !== 'panel-inicio') {
      e.preventDefault(); activateTab(owner.dataset.tabPanel.replace('panel-',''));
      setTimeout(() => target.scrollIntoView({behavior:'smooth',block:'start'}), 180);
    }
  });
});
document.addEventListener('keydown', e => {
  const index = tabLinks.indexOf(document.activeElement);
  if (index < 0 || !['ArrowRight','ArrowLeft'].includes(e.key)) return;
  e.preventDefault();
  const next = (index + (e.key === 'ArrowRight' ? 1 : tabLinks.length - 1)) % tabLinks.length;
  tabLinks[next].focus(); activateTab(tabLinks[next].getAttribute('href').slice(1));
});
const initial = location.hash.slice(1);
activateTab(tabLinks.some(t => t.getAttribute('href') === `#${initial}`) ? initial : 'inicio', false);
