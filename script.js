/* ==========================================================================
   portfolio interaction engine
   built by oussama.dev | 2026
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // 1. DOM Element Node Matrix Links
  const viewHome = document.getElementById('view-home');
  const viewProjectAX = document.getElementById('view-project-ax-prod');
  const viewProjectW = document.getElementById('view-project-w-real-estate');

  const triggerAX = document.getElementById('trigger-ax-prod');
  const triggerW = document.getElementById('trigger-w-real-estate');

  const sidebarLinks = document.querySelectorAll('.group-item[data-target]');
  const backButtons = document.querySelectorAll('.back-navigation-btn');
  const logoHomeLink = document.getElementById('logo-home-link');

  // 2a. Custom eased scroll — the native `behavior: 'smooth'` scroll
  // finishes almost instantly on short pages, which reads as a "snap".
  // This runs the scroll over a fixed duration with easing instead.
  function smoothScrollTo(targetY, duration = 700) {
    const startY = window.scrollY;
    const distance = targetY - startY;
    if (distance === 0) return;

    let startTime = null;

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function step(timestamp) {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      window.scrollTo(0, startY + distance * easeInOutCubic(progress));
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  // 2b. Cinematic View Router Engine (Asynchronous Cross-Fade)
  // Every navigation action goes through this single function so only
  // one project view is ever visible at a time.
  function switchView(targetView) {
    if (!targetView) return;

    const currentView = document.querySelector('.portfolio-view.is-visible');

    // Already on the requested view — nothing to do.
    if (currentView === targetView) return;

    if (currentView) {
      // Phase 1: Fade out current view and begin the smooth scroll
      // at the same time, so the page glides up as the old content fades.
      currentView.classList.remove('is-visible');
      smoothScrollTo(0, 700);

      // Phase 2: Wait for fade out transition to complete
      setTimeout(() => {
        currentView.classList.remove('is-displayed');

        // Phase 3: Inject new view into layout fully transparent
        targetView.classList.add('is-displayed');

        // Force browser repaint calculation to prevent snapping mechanics
        targetView.offsetHeight;

        // Phase 4: Glide and fade into view position
        targetView.classList.add('is-visible');
      }, 350);
    } else {
      targetView.classList.add('is-displayed');
      targetView.offsetHeight;
      targetView.classList.add('is-visible');
    }
  }

  // 3. Mount Home Layer on First Load
  if (viewHome) {
    viewHome.classList.add('is-displayed');
    setTimeout(() => viewHome.classList.add('is-visible'), 50);
  }

  // 4. Router Action Event Handlers

  // Project cards on the home page
  if (triggerAX) {
    triggerAX.addEventListener('click', () => switchView(viewProjectAX));
  }
  if (triggerW) {
    triggerW.addEventListener('click', () => switchView(viewProjectW));
  }

  // Sidebar shortcuts (data-target attribute decides which project to open)
  sidebarLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.getAttribute('data-target');
      if (target === 'ax-prod') switchView(viewProjectAX);
      if (target === 'w-real-estate') switchView(viewProjectW);
    });
  });

  // Back buttons — every case study view has one, all return home
  backButtons.forEach((btn) => {
    btn.addEventListener('click', () => switchView(viewHome));
  });

  // Logo — clicking "oussama.dev" always takes you back to the home page
  if (logoHomeLink) {
    logoHomeLink.addEventListener('click', (e) => {
      e.preventDefault();
      switchView(viewHome);
    });
  }

  // 5. Running Clock Engine
  function runLiveClock() {
    const clockContainer = document.getElementById('live-clock');
    if (!clockContainer) return;

    const options = {
      timeZone: 'Africa/Algiers',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    };

    const formatter = new Intl.DateTimeFormat('en-US', options);

    setInterval(() => {
      const now = new Date();
      clockContainer.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
        ${formatter.format(now)}
      `;
    }, 1000);
  }

  runLiveClock();
});
