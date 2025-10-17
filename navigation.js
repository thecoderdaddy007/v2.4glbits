document.addEventListener('DOMContentLoaded', () => {
  const currentPage = window.location.pathname.split('/').pop() || 'home.html';

  const headerHTML = `
    <div class="container">
      <div class="header-inner">
        <a href="home.html" class="brand">
          <div class="brand-logo">GA</div>
          <span>Global Algo IT Solutions</span>
        </a>
        <nav class="main-nav" id="mainNav">
          <a href="home.html" class="${currentPage === 'home.html' || currentPage === '' ? 'active' : ''}">Home</a>
          <a href="about.html" class="${currentPage === 'about.html' ? 'active' : ''}">About</a>
          <a href="services.html" class="${currentPage === 'services.html' ? 'active' : ''}">Services</a>
          <a href="pricing.html" class="${currentPage === 'pricing.html' ? 'active' : ''}">Pricing</a>
          <a href="contact.html" class="${currentPage === 'contact.html' ? 'active' : ''}">Contact</a>
        </nav>
        <button class="nav-toggle" id="navToggle" aria-label="Toggle navigation">&#9776;</button>
      </div>
    </div>
  `;

  const footerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-section">
          <h4>Global Algo IT Solutions</h4>
          <p>Leading provider of financial technology and IT solutions, delivering innovation and excellence since 2008.</p>
          <p>&copy; ${new Date().getFullYear()} Global Algo IT Solutions. All rights reserved.</p>
        </div>
        <div class="footer-section">
          <h4>Quick Links</h4>
          <ul class="footer-links">
            <li><a href="home.html">Home</a></li>
            <li><a href="about.html">About Us</a></li>
            <li><a href="services.html">Services</a></li>
            <li><a href="pricing.html">Pricing</a></li>
          </ul>
        </div>
        <div class="footer-section">
          <h4>Services</h4>
          <ul class="footer-links">
            <li><a href="services.html">Algorithmic Trading</a></li>
            <li><a href="services.html">Software Development</a></li>
            <li><a href="services.html">Cloud Solutions</a></li>
            <li><a href="services.html">Data Analytics</a></li>
          </ul>
        </div>
        <div class="footer-section">
          <h4>Contact</h4>
          <p>123 Tech Park, Electronic City<br>Bangalore, Karnataka 560100</p>
          <p>Phone: +91 80 4567 8900</p>
          <p>Email: info@globalalgoitsolutions.in</p>
        </div>
      </div>
      <div class="footer-bottom">
        <p>Designed with excellence for modern businesses</p>
      </div>
    </div>
  `;

  const headerElement = document.getElementById('header');
  const footerElement = document.getElementById('footer');

  if (headerElement) {
    headerElement.innerHTML = headerHTML;
  }

  if (footerElement) {
    footerElement.innerHTML = footerHTML;
  }

  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      mainNav.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
      if (!navToggle.contains(e.target) && !mainNav.contains(e.target)) {
        mainNav.classList.remove('active');
      }
    });

    const navLinks = mainNav.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('active');
      });
    });
  }

  window.addEventListener('scroll', () => {
    const header = document.querySelector('.site-header');
    if (header) {
      if (window.scrollY > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
      } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
      }
    }
  });

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  const animateElements = document.querySelectorAll('.feature-card, .service-block, .team-card, .value-card, .pricing-card');
  animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
});
