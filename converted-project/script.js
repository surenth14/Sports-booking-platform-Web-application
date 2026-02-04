// This script will handle routing and rendering of content
document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('root');

  const routes = {
    '/': 'home', // Placeholder for home content
    '/turfs': 'turfs', // Placeholder for turfs content
    '/login': 'login', // Placeholder for login content
  };

  const renderContent = async (path) => {
    let content = '';
    switch (routes[path]) {
      case 'home':
        content = await fetch('/converted-project/home.html').then(res => res.text());
        break;
      case 'turfs':
        content = await fetch('/converted-project/turfs.html').then(res => res.text());
        break;
      case 'login':
        content = await fetch('/converted-project/login.html').then(res => res.text());
        break;
      default:
        content = `<h1>404 Not Found</h1><p>The page you are looking for does not exist.</p>`;
    }
    if (root) {
      root.innerHTML = content;
      if (path === '/turfs') {
        loadTurfsPageContent();
      }
    }
  };

  const navigate = (path) => {
    window.history.pushState({}, path, path);
    renderContent(path);
  };

  // Initial render
  renderContent(window.location.pathname);

  // Handle navigation clicks (example for future use)
  document.body.addEventListener('click', e => {
    if (e.target.matches('[data-link]')) {
      e.preventDefault();
      navigate(e.target.href);
    }
  });

  // Handle browser back/forward buttons
  window.addEventListener('popstate', () => {
    renderContent(window.location.pathname);
  });

  // Hero component JS
  function loadHeroScript() {
    let activeUsers = 127;
    let liveTurfs = 23;

    const activeUsersSpan = document.getElementById('active-users');
    const liveTurfsSpan = document.getElementById('live-turfs');

    const updateLiveStats = () => {
      activeUsers += Math.floor(Math.random() * 3) - 1;
      liveTurfs = Math.max(15, liveTurfs + Math.floor(Math.random() * 3) - 1);
      if (activeUsersSpan) activeUsersSpan.textContent = activeUsers;
      if (liveTurfsSpan) liveTurfsSpan.textContent = liveTurfs;
    };

    setInterval(updateLiveStats, 3000);
  }

  // Turfs page content loading and component initialization
  async function loadTurfsPageContent() {
    const navbarPlaceholder = document.getElementById('navbar-placeholder');
    const heroPlaceholder = document.getElementById('hero-placeholder');
    // Add other placeholders as needed

    if (navbarPlaceholder) {
      const navbarContent = await fetch('/converted-project/navbar.html').then(res => res.text());
      navbarPlaceholder.innerHTML = navbarContent;
      // Re-attach event listeners for navbar after content is loaded
      const mobileMenuButton = navbarPlaceholder.querySelector('#mobile-menu-button');
      const mobileMenu = navbarPlaceholder.querySelector('#mobile-menu');
      const menuIcon = mobileMenuButton.querySelector('.menu-icon');
      const xIcon = mobileMenuButton.querySelector('.x-icon');

      mobileMenuButton.addEventListener('click', () => {
        const isMenuOpen = mobileMenu.classList.toggle('hidden');
        if (isMenuOpen) {
          menuIcon.classList.remove('hidden');
          xIcon.classList.add('hidden');
        } else {
          menuIcon.classList.add('hidden');
          xIcon.classList.remove('hidden');
        }
      });

      mobileMenu.querySelectorAll('[data-link]').forEach(link => {
        link.addEventListener('click', () => {
          mobileMenu.classList.add('hidden');
          menuIcon.classList.remove('hidden');
          xIcon.classList.add('hidden');
        });
      });
    }

    if (heroPlaceholder) {
      const heroContent = await fetch('/converted-project/hero.html').then(res => res.text());
      heroPlaceholder.innerHTML = heroContent;
      loadHeroScript(); // Initialize Hero component's JS
    }
    // Load other components similarly
  }
});
