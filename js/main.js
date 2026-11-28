/**
 * mehulstudio by Mehul Kothari - Portfolio Interactive Scripts
 * Pure Vanilla JavaScript & Modern UI Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Dynamic Typing Effect for Hero ---
  const typingElement = document.getElementById('typing-text');
  if (typingElement) {
    const roles = [
      'Senior Web Designer',
      'UI/UX Specialist',
      'WordPress & WooCommerce Pro',
      'jQuery & Frontend Craftsman',
      'Pixel-Perfect Interface Architect'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 90;

    function typeEffect() {
      const currentRole = roles[roleIndex];
      if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 45;
      } else {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 95;
      }

      if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typingSpeed = 1600; // Pause at end of word
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 400; // Pause before new word
      }

      setTimeout(typeEffect, typingSpeed);
    }

    typeEffect();
  }

  // --- 2. Sticky Navbar & Header Scroll State ---
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- 3. ScrollSpy Navigation Highlighting ---
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNav() {
    const scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }
  window.addEventListener('scroll', updateActiveNav);

  // --- 4. Mobile Navigation Toggle ---
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const isOpen = navMenu.classList.contains('open');
      mobileToggle.innerHTML = isOpen 
        ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>'
        : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
    });

    // Close menu when clicking link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
      });
    });
  }

  // --- 5. Theme Toggle (Dark / Light Mode) with LocalStorage ---
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('mk_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('mk_theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }

  function updateThemeIcon(theme) {
    if (!themeToggle) return;
    if (theme === 'light') {
      themeToggle.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
      `;
      themeToggle.setAttribute('aria-label', 'Switch to Dark Mode');
    } else {
      themeToggle.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line>
          <line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>
      `;
      themeToggle.setAttribute('aria-label', 'Switch to Light Mode');
    }
  }

  // --- 6. Portfolio Category Filtering ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue || category.includes(filterValue)) {
          card.style.display = 'flex';
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity = '1';
          }, 40);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // --- 7. Project Details Modal Lightbox ---
  const projectData = {
    'saas': {
      title: 'CloudMetrics — SaaS Analytics Platform UI/UX',
      category: 'UI/UX & Product Design',
      image: 'assets/images/project-saas.jpg',
      year: '2026',
      description: 'Complete UI/UX design and design system for a modern multi-tenant cloud analytics dashboard. Focused on high-density information architecture, dark mode aesthetics, interactive data charts, and lightning-fast user workflows.',
      highlights: [
        'Custom Design System built in Figma with 120+ reusable components',
        'Intuitive data visualization for revenue, conversion funnels & retention',
        'Responsive layout optimized for Ultra-Wide 4K down to iPad Pro',
        'Conducted user testing with 18 enterprise beta testers, reducing workflow friction by 38%'
      ],
      tech: ['Figma', 'UI/UX Research', 'Design Systems', 'Data Visualization', 'Prototyping']
    },
    'wordpress': {
      title: 'Aeterna Luxury — Custom WordPress & WooCommerce Store',
      category: 'WordPress Development & E-Commerce',
      image: 'assets/images/project-wordpress.jpg',
      year: '2025 - 2026',
      description: 'Bespoke WordPress theme and WooCommerce architecture designed for an upscale European apparel boutique. Engineered from custom Figma designs into pixel-perfect, lightning-fast PHP/Gutenberg blocks with custom checkout flows.',
      highlights: [
        'Custom ACF Gutenberg Blocks for modular drag-and-drop page authoring',
        'Achieved 97+ PageSpeed Performance Score via asset minification & caching',
        'Integrated seamless multi-currency checkout via Stripe & Apple Pay',
        'Clean semantic code with zero bloat or reliance on heavy pre-made themes'
      ],
      tech: ['WordPress', 'WooCommerce', 'PHP', 'ACF Pro', 'CSS3 Grid', 'jQuery Ajax']
    },
    'agency': {
      title: 'NeonPulse Studio — Creative Agency & Interactive Experience',
      category: 'Web Design & Frontend Development',
      image: 'assets/images/project-agency.jpg',
      year: '2026',
      description: 'An immersive digital agency website featuring vibrant neon gradients, smooth micro-interactions, custom scroll animations, and interactive portfolio project carousels.',
      highlights: [
        'Fluid responsive layout using modern CSS Grid and Flexbox',
        'Interactive filtering and modal previews built with performant jQuery scripts',
        'Custom interactive hover states, glowing cursor tracks, and SVG accents',
        'Cross-browser tested across Safari, Chrome, Edge, and Firefox'
      ],
      tech: ['HTML5/CSS3', 'jQuery', 'JavaScript ES6+', 'UI/UX', 'SEO Optimization']
    }
  };

  const modalBackdrop = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalImg = document.getElementById('modal-img');
  const modalCategory = document.getElementById('modal-category');
  const modalYear = document.getElementById('modal-year');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalTech = document.getElementById('modal-tech');

  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const projectId = card.getAttribute('data-id');
      const data = projectData[projectId];
      if (!data) return;

      modalImg.src = data.image;
      modalImg.alt = data.title;
      modalCategory.textContent = data.category;
      modalYear.textContent = data.year;
      modalTitle.textContent = data.title;
      modalDesc.textContent = data.description;

      modalHighlights.innerHTML = data.highlights
        .map(item => `<li>${item}</li>`)
        .join('');

      modalTech.innerHTML = data.tech
        .map(t => `<span class="tech-tag">${t}</span>`)
        .join('');

      modalBackdrop.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    if (modalBackdrop) {
      modalBackdrop.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        closeModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop && modalBackdrop.classList.contains('active')) {
      closeModal();
    }
  });

  // --- 8. Interactive Project Planner Chips in Contact Form ---
  const typeChips = document.querySelectorAll('.type-chip');
  typeChips.forEach(chip => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('selected');
    });
  });

  // --- 9. Contact Form Submission & Toast Notification ---
  const contactForm = document.getElementById('contact-form');
  const toastNotice = document.getElementById('toast-notice');
  const toastText = document.getElementById('toast-text');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('client-name').value.trim();
      const email = document.getElementById('client-email').value.trim();
      const message = document.getElementById('client-message').value.trim();

      if (!name || !email || !message) {
        showToast('Please fill in all required fields.', false);
        return;
      }

      // Collect selected project types
      const selectedTypes = Array.from(document.querySelectorAll('.type-chip.selected'))
        .map(c => c.textContent.trim());

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.innerHTML = 'Sending Message...';
      submitBtn.disabled = true;

      // Simulate sending inquiry
      setTimeout(() => {
        submitBtn.innerHTML = originalBtnText;
        submitBtn.disabled = false;
        contactForm.reset();
        document.querySelectorAll('.type-chip').forEach(c => c.classList.remove('selected'));
        showToast(`Thank you ${name}! Your inquiry has been sent to mehulstudio.`, true);
      }, 900);
    });
  }

  function showToast(msg, isSuccess = true) {
    if (!toastNotice) return;
    toastText.textContent = msg;
    toastNotice.style.background = isSuccess ? '#10b981' : '#ef4444';
    toastNotice.classList.add('show');
    setTimeout(() => {
      toastNotice.classList.remove('show');
    }, 4500);
  }

  // --- 10. Copy Email to Clipboard Feature ---
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = 'hello@mehulstudio.com';
      navigator.clipboard.writeText(email).then(() => {
        showToast('Email address (hello@mehulstudio.com) copied to clipboard!', true);
      }).catch(() => {
        showToast('Email: hello@mehulstudio.com', true);
      });
    });
  }

  // --- 11. Animated Skill Progress Bars on Scroll ---
  const skillSection = document.getElementById('skills');
  const progressBars = document.querySelectorAll('.progress-bar-fill');

  if (skillSection && progressBars.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          progressBars.forEach(bar => {
            const targetWidth = bar.getAttribute('data-width');
            bar.style.width = targetWidth;
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    observer.observe(skillSection);
  }

  // --- 12. Smooth Scroll to Top ---
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
