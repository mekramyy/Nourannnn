/**
 * Nouran Waheeb Portfolio — Main JavaScript
 */

(function () {
  'use strict';

  // ============================================
  // Project Data (easily add future projects)
  // ============================================
  const PROJECTS = {
    'metro-app': {
      title: 'Metro App',
      category: 'Flutter Mobile Application',
      description: 'A mobile application project focused on practical software engineering principles, responsive design, and creating a user-friendly experience.',
      role: 'Developer',
      technologies: ['Flutter', 'Dart'],
      github: 'https://github.com/nouran-waheeb',
      demo: '#',
      images: [
        'assets/images/metro-app-1.svg',
        'assets/images/metro-app-2.svg',
        'assets/images/metro-app-3.svg'
      ]
    }
  };

  const SERVICES = {
    'cross-platform': {
      title: 'Cross-Platform Mobile Applications',
      description: 'Build high-quality mobile apps for iOS and Android from a single Flutter codebase. Reduce development time while maintaining native performance and platform-specific design guidelines.'
    },
    'responsive-ui': {
      title: 'Responsive UI Implementation',
      description: 'Create adaptive interfaces that look and feel great on phones, tablets, and different screen sizes using Flutter\'s flexible layout system and responsive design patterns.'
    },
    'firebase': {
      title: 'Firebase Integration',
      description: 'Integrate Firebase Authentication, Cloud Firestore, Realtime Database, Cloud Storage, and Cloud Messaging to build scalable, real-time mobile backends.'
    },
    'rest-api': {
      title: 'REST API Integration',
      description: 'Connect your mobile app to RESTful APIs with proper error handling, caching strategies, and secure authentication flows for reliable data exchange.'
    },
    'maintenance': {
      title: 'App Maintenance & Support',
      description: 'Ongoing maintenance including bug fixes, dependency updates, OS compatibility, and feature enhancements to keep your app running smoothly.'
    },
    'performance': {
      title: 'Performance Optimization',
      description: 'Profile and optimize app performance — reduce startup time, improve frame rates, minimize memory usage, and ensure smooth 60fps animations.'
    },
    'ui-modernization': {
      title: 'UI Modernization',
      description: 'Refresh outdated app interfaces with modern Material Design 3 components, custom animations, and contemporary visual patterns that delight users.'
    }
  };

  const TITLES = [
    'Software Engineering Student',
    'Flutter Mobile Developer',
    'Cross-Platform Mobile App Developer'
  ];

  // ============================================
  // DOM Elements
  // ============================================
  const loader = document.getElementById('loader');
  const header = document.getElementById('header');
  const navMenu = document.getElementById('navMenu');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.querySelectorAll('.nav-link');
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  const backToTop = document.getElementById('backToTop');
  const typingText = document.getElementById('typingText');
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const projectModal = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  const serviceModal = document.getElementById('serviceModal');
  const serviceModalBody = document.getElementById('serviceModalBody');
  const serviceModalClose = document.getElementById('serviceModalClose');
  const testimonialPrev = document.getElementById('testimonialPrev');
  const testimonialNext = document.getElementById('testimonialNext');
  const testimonialDots = document.querySelectorAll('.testimonial-dots .dot');
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  let currentTestimonial = 0;
  let testimonialInterval;

  // ============================================
  // Loader
  // ============================================
  function initLoader() {
    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.classList.remove('no-scroll');
        initTypingAnimation();
      }, 2000);
    });
    document.body.classList.add('no-scroll');
  }

  // ============================================
  // Typing Animation
  // ============================================
  function initTypingAnimation() {
    if (!typingText) return;

    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
      const currentTitle = TITLES[titleIndex];

      if (isDeleting) {
        typingText.innerHTML = currentTitle.substring(0, charIndex - 1) + '<span class="cursor"></span>';
        charIndex--;
      } else {
        typingText.innerHTML = currentTitle.substring(0, charIndex + 1) + '<span class="cursor"></span>';
        charIndex++;
      }

      let typeSpeed = isDeleting ? 40 : 80;

      if (!isDeleting && charIndex === currentTitle.length) {
        typeSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % TITLES.length;
        typeSpeed = 500;
      }

      setTimeout(type, typeSpeed);
    }

    type();
  }

  // ============================================
  // Navigation
  // ============================================
  function initNavigation() {
    const overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);

    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', isOpen);
      overlay.classList.toggle('active', isOpen);
      document.body.classList.toggle('no-scroll', isOpen);
    });

    overlay.addEventListener('click', closeMobileMenu);

    navLinks.forEach(link => {
      link.addEventListener('click', () => closeMobileMenu());
    });

    function closeMobileMenu() {
      navMenu.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      overlay.classList.remove('active');
      document.body.classList.remove('no-scroll');
    }

    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });
  }

  // ============================================
  // Scroll Progress
  // ============================================
  function initScrollProgress() {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      scrollProgressBar.style.width = progress + '%';
    }, { passive: true });
  }

  // ============================================
  // Active Section Highlighting
  // ============================================
  function initActiveSection() {
    const sections = document.querySelectorAll('section[id]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach(link => {
              link.classList.toggle('active', link.dataset.section === id);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach(section => observer.observe(section));
  }

  // ============================================
  // Scroll Animations
  // ============================================
  function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-animate]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    animatedElements.forEach(el => observer.observe(el));
  }

  // ============================================
  // Animated Counters
  // ============================================
  function initCounters() {
    const counters = document.querySelectorAll('[data-target]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(counter => observer.observe(counter));
  }

  function animateCounter(element) {
    const target = parseInt(element.dataset.target, 10);
    const duration = 1500;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  // ============================================
  // Skill Progress Bars
  // ============================================
  function initSkillBars() {
    const bars = document.querySelectorAll('.skill-progress');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const width = entry.target.dataset.width;
            entry.target.style.width = width + '%';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    bars.forEach(bar => observer.observe(bar));
  }

  // ============================================
  // Back to Top
  // ============================================
  function initBackToTop() {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 500);
    }, { passive: true });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============================================
  // Parallax Effects
  // ============================================
  function initParallax() {
    const shapes = document.querySelectorAll('.floating-shape');
    const glows = document.querySelectorAll('.gradient-glow');

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      shapes.forEach((shape, i) => {
        const speed = 0.03 + i * 0.01;
        shape.style.transform = `translateY(${scrollY * speed}px)`;
      });
      glows.forEach((glow, i) => {
        const speed = 0.02 + i * 0.015;
        glow.style.transform = `translateY(${scrollY * speed}px)`;
      });
    }, { passive: true });
  }

  // ============================================
  // Project Modal
  // ============================================
  function initProjectModal() {
    projectCards.forEach(card => {
      const viewBtn = card.querySelector('.project-view-btn');
      const projectId = card.dataset.project;

      if (viewBtn) {
        viewBtn.addEventListener('click', () => openProjectModal(projectId));
      }
    });

    modalClose.addEventListener('click', closeProjectModal);
    projectModal.querySelector('.modal-overlay').addEventListener('click', closeProjectModal);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeProjectModal();
        closeServiceModal();
      }
    });
  }

  function openProjectModal(projectId) {
    const project = PROJECTS[projectId];
    if (!project) return;

    modalBody.innerHTML = `
      <span class="project-category">${project.category}</span>
      <h2 id="modalTitle" class="section-title" style="text-align:left;margin:12px 0 16px;font-size:1.75rem;">${project.title}</h2>
      <p style="color:var(--text-muted);line-height:1.8;margin-bottom:16px;">${project.description}</p>
      <p style="color:var(--text-secondary);font-size:0.875rem;margin-bottom:8px;"><strong style="color:var(--text-primary);">Role:</strong> ${project.role}</p>
      <div class="modal-meta">
        ${project.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('')}
      </div>
      <div class="modal-gallery">
        ${project.images.map(img => `<img src="${img}" alt="${project.title} screenshot" loading="lazy">`).join('')}
      </div>
      <div class="modal-links">
        <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          <i class="fab fa-github"></i> View on GitHub
        </a>
        <a href="${project.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
          <i class="fas fa-external-link-alt"></i> Live Demo
        </a>
      </div>
    `;

    projectModal.hidden = false;
    requestAnimationFrame(() => projectModal.classList.add('open'));
    document.body.classList.add('no-scroll');
  }

  function closeProjectModal() {
    projectModal.classList.remove('open');
    document.body.classList.remove('no-scroll');
    setTimeout(() => { projectModal.hidden = true; }, 300);
  }

  // ============================================
  // Service Modal
  // ============================================
  function initServiceModal() {
    document.querySelectorAll('.service-learn-more').forEach(btn => {
      btn.addEventListener('click', () => {
        const serviceId = btn.dataset.service;
        openServiceModal(serviceId);
      });
    });

    serviceModalClose.addEventListener('click', closeServiceModal);
    serviceModal.querySelector('.modal-overlay').addEventListener('click', closeServiceModal);
  }

  function openServiceModal(serviceId) {
    const service = SERVICES[serviceId];
    if (!service) return;

    serviceModalBody.innerHTML = `
      <h2 id="serviceModalTitle" style="font-size:1.5rem;font-weight:700;margin-bottom:16px;">${service.title}</h2>
      <p style="color:var(--text-muted);line-height:1.8;margin-bottom:24px;">${service.description}</p>
      <a href="#contact" class="btn btn-primary" onclick="document.getElementById('serviceModal').classList.remove('open')">
        <i class="fas fa-envelope"></i> Get In Touch
      </a>
    `;

    serviceModal.hidden = false;
    requestAnimationFrame(() => serviceModal.classList.add('open'));
    document.body.classList.add('no-scroll');
  }

  function closeServiceModal() {
    serviceModal.classList.remove('open');
    document.body.classList.remove('no-scroll');
    setTimeout(() => { serviceModal.hidden = true; }, 300);
  }

  // ============================================
  // Project Filtering
  // ============================================
  function initProjectFilter() {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        projectCards.forEach(card => {
          if (filter === 'all') {
            card.classList.remove('hidden');
          } else {
            const categories = card.dataset.category || '';
            card.classList.toggle('hidden', !categories.includes(filter));
          }
        });
      });
    });
  }

  // ============================================
  // Testimonial Carousel
  // ============================================
  function initTestimonials() {
    testimonialPrev.addEventListener('click', () => {
      goToTestimonial(currentTestimonial - 1);
      resetTestimonialInterval();
    });

    testimonialNext.addEventListener('click', () => {
      goToTestimonial(currentTestimonial + 1);
      resetTestimonialInterval();
    });

    testimonialDots.forEach(dot => {
      dot.addEventListener('click', () => {
        goToTestimonial(parseInt(dot.dataset.index, 10));
        resetTestimonialInterval();
      });
    });

    startTestimonialInterval();
  }

  function goToTestimonial(index) {
    testimonialCards[currentTestimonial].classList.remove('active');
    testimonialDots[currentTestimonial].classList.remove('active');

    currentTestimonial = (index + testimonialCards.length) % testimonialCards.length;

    testimonialCards[currentTestimonial].classList.add('active');
    testimonialDots[currentTestimonial].classList.add('active');
  }

  function startTestimonialInterval() {
    testimonialInterval = setInterval(() => {
      goToTestimonial(currentTestimonial + 1);
    }, 6000);
  }

  function resetTestimonialInterval() {
    clearInterval(testimonialInterval);
    startTestimonialInterval();
  }

  // ============================================
  // Contact Form
  // ============================================
  function initContactForm() {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const subject = contactForm.subject.value.trim();
      const message = contactForm.message.value.trim();

      if (!name || !email || !subject || !message) {
        showFormStatus('Please fill in all fields.', 'error');
        contactForm.classList.add('form-error');
        setTimeout(() => contactForm.classList.remove('form-error'), 400);
        return;
      }

      if (!isValidEmail(email)) {
        showFormStatus('Please enter a valid email address.', 'error');
        return;
      }

      const mailtoLink = `mailto:nouranwaheeb1@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
      window.location.href = mailtoLink;

      showFormStatus('Opening your email client... Thank you!', 'success');
      contactForm.reset();
    });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showFormStatus(message, type) {
    formStatus.textContent = message;
    formStatus.className = 'form-status ' + type;
    setTimeout(() => {
      formStatus.textContent = '';
      formStatus.className = 'form-status';
    }, 5000);
  }

  // ============================================
  // Smooth anchor links
  // ============================================
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  // ============================================
  // Initialize
  // ============================================
  function init() {
    initLoader();
    initNavigation();
    initScrollProgress();
    initActiveSection();
    initScrollAnimations();
    initCounters();
    initSkillBars();
    initBackToTop();
    initParallax();
    initProjectModal();
    initServiceModal();
    initProjectFilter();
    initTestimonials();
    initContactForm();
    initSmoothScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
