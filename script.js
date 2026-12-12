/* ==========================================================================
   Ryze.dev — portfolio interactions
   Hash router (#/, #/ax-prod, #/w-real-estate), copy link, live clock,
   mobile sidebar.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const views = document.querySelectorAll('.view');
  const sidebar = document.getElementById('sidebar');
  const scrim = document.getElementById('scrim');
  const crumbs = document.querySelector('.crumbs');
  const crumbCurrent = document.getElementById('crumb-current');
  const baseTitle = 'Ryze.dev — Oussama Issaad';

  // ---------- Router ----------
  function currentRoute() {
    const hash = window.location.hash.replace(/^#/, '');
    return hash.startsWith('/') ? hash : '/';
  }

  function render() {
    const route = currentRoute();
    let target = document.querySelector(`.view[data-route="${route}"]`);
    if (!target) target = document.getElementById('view-home');

    views.forEach((v) => v.classList.toggle('is-active', v === target));

    // Breadcrumb + document title
    const title = target.dataset.title;
    crumbs.classList.toggle('has-crumb', Boolean(title));
    crumbCurrent.textContent = title || '';
    document.title = title ? `${title} — Ryze.dev` : baseTitle;

    // Active state in the sidebar
    document.querySelectorAll('.side-link[data-route]').forEach((link) => {
      link.classList.toggle('is-active', link.dataset.route === target.dataset.route);
    });

    window.scrollTo(0, 0);
    closeMenu();
  }

  window.addEventListener('hashchange', render);
  render();

  // ---------- Copy link ----------
  const copyBtn = document.getElementById('copy-btn');
  const toast = document.getElementById('toast');
  let toastTimer;

  copyBtn.addEventListener('click', async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const tmp = document.createElement('textarea');
      tmp.value = url;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      tmp.remove();
    }
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
  });

  // ---------- Mobile sidebar ----------
  function openMenu() {
    sidebar.classList.add('open');
    scrim.classList.add('show');
  }
  function closeMenu() {
    sidebar.classList.remove('open');
    scrim.classList.remove('show');
  }
  document.getElementById('menu-btn').addEventListener('click', openMenu);
  scrim.addEventListener('click', closeMenu);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  // ---------- Live clock (Algeria time) ----------
  const clock = document.getElementById('live-clock');
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Africa/Algiers',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  function tick() { clock.textContent = formatter.format(new Date()); }
  tick();
  setInterval(tick, 1000);
});
