// ===== Shark Studios · Interaction & Animation Engine =====

// Add js-ready class
document.documentElement.classList.add('js-ready');

// ===== 1. Page Load Curtain & Hero Entrance Sequence =====
function initPageLoadEntrance() {
  setTimeout(() => {
    document.body.classList.add('page-loaded');
    
    setTimeout(() => {
      document.body.classList.add('hero-loaded');
      setTimeout(animateCounters, 400);
    }, 350);
  }, 400);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPageLoadEntrance);
} else {
  initPageLoadEntrance();
}

// ===== 2. Hero Counter Animations =====
function animateCounters() {
  const counters = document.querySelectorAll('.hero .counter');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'), 10);
    if (isNaN(target)) return;
    const duration = 1400;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentVal = Math.floor(easeOut * target);
      counter.textContent = currentVal;
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target;
      }
    }
    requestAnimationFrame(updateCounter);
  });
}

// ===== 3. Interactive Card Radial Lighting & Micro-Hover =====
(function initCardLighting() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  const cards = document.querySelectorAll('.service-card, .case-card, .timeline-step, .job-card, .promo-strip');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    }, { passive: true });
  });
})();

// ===== 4. Four Stages Interactive Progression Transition =====
(function initStagesProgression() {
  const steps = document.querySelectorAll('.timeline-step');
  const progressBar = document.getElementById('timelineProgressBar');
  if (!steps.length) return;

  function setActiveStage(index) {
    steps.forEach((step, idx) => {
      if (idx <= index) {
        step.classList.add('active');
      } else {
        step.classList.remove('active');
      }
    });

    if (progressBar) {
      const pct = ((index + 1) / steps.length) * 100;
      progressBar.style.width = `${pct}%`;
    }
  }

  steps.forEach((step, idx) => {
    step.addEventListener('click', () => {
      setActiveStage(idx);
    });

    step.addEventListener('mouseenter', () => {
      setActiveStage(idx);
    });
  });

  // Scroll observer for stages
  if ('IntersectionObserver' in window) {
    const stageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const stepIndex = Array.from(steps).indexOf(entry.target);
          if (stepIndex !== -1) {
            setActiveStage(stepIndex);
          }
        }
      });
    }, { threshold: 0.5, rootMargin: '-10% 0px -20% 0px' });

    steps.forEach(step => stageObserver.observe(step));
  }
})();

// ===== 5. Scroll Reveal with Staggering (Strivers Style) =====
(function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal, .stagger-card, .sec-head');
  
  if (!('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('in'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  targets.forEach((el) => {
    if (el.classList.contains('stagger-card')) {
      const parent = el.parentElement;
      if (parent) {
        const cardIndex = Array.from(parent.children).indexOf(el);
        el.style.transitionDelay = `${(cardIndex % 4) * 0.08}s`;
      }
    }
    observer.observe(el);
  });
})();

// ===== 6. Header Scroll State & Active Links =====
const navbar = document.getElementById('navbar');
const scrollIndicator = document.getElementById('heroScrollIndicator');

function handleScroll() {
  const scrollY = window.scrollY;

  // Header backdrop
  if (navbar) {
    if (scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  // Scroll indicator fade
  if (scrollIndicator) {
    if (scrollY > 60) {
      scrollIndicator.style.opacity = '0';
      scrollIndicator.style.pointerEvents = 'none';
    } else {
      scrollIndicator.style.opacity = '1';
      scrollIndicator.style.pointerEvents = 'auto';
    }
  }

  // Active section indicator
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  let currentSection = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 160;
    const sectionHeight = section.offsetHeight;
    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

// ===== 7. Mobile Navigation Drawer =====
const navToggle = document.getElementById('navToggle');
const mobileNav = document.getElementById('mobileNav');
const mobileNavBackdrop = document.getElementById('mobileNavBackdrop');

function openMobileNav() {
  if (!mobileNav || !navToggle) return;
  mobileNav.classList.add('open');
  navToggle.classList.add('active');
  navToggle.setAttribute('aria-expanded', 'true');
  mobileNav.setAttribute('aria-hidden', 'false');
  document.body.classList.add('menu-open');
}

function closeMobileNav() {
  if (!mobileNav || !navToggle) return;
  mobileNav.classList.remove('open');
  navToggle.classList.remove('active');
  navToggle.setAttribute('aria-expanded', 'false');
  mobileNav.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('menu-open');
}

if (navToggle) {
  navToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = mobileNav && mobileNav.classList.contains('open');
    if (isOpen) {
      closeMobileNav();
    } else {
      openMobileNav();
    }
  });
}

if (mobileNavBackdrop) {
  mobileNavBackdrop.addEventListener('click', closeMobileNav);
}

document.querySelectorAll('.mobile-nav-link, .mobile-nav-actions a').forEach(link => {
  link.addEventListener('click', closeMobileNav);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileNav && mobileNav.classList.contains('open')) {
    closeMobileNav();
  }
});

// ===== 8. Testimonials Slider =====
let currentReviewIndex = 0;
let reviewAutoPlayTimer;

function goToReview(index) {
  const slides = document.querySelectorAll('.review-slide');
  const dots = document.querySelectorAll('.review-dot');
  if (!slides.length) return;

  slides.forEach((slide, idx) => {
    slide.classList.toggle('active', idx === index);
  });

  dots.forEach((dot, idx) => {
    dot.classList.toggle('active', idx === index);
  });

  currentReviewIndex = index;
  resetReviewAutoPlay();
}

function nextReview() {
  const slides = document.querySelectorAll('.review-slide');
  if (!slides.length) return;
  const nextIndex = (currentReviewIndex + 1) % slides.length;
  goToReview(nextIndex);
}

function prevReview() {
  const slides = document.querySelectorAll('.review-slide');
  if (!slides.length) return;
  const prevIndex = (currentReviewIndex - 1 + slides.length) % slides.length;
  goToReview(prevIndex);
}

function startReviewAutoPlay() {
  const slides = document.querySelectorAll('.review-slide');
  if (slides.length > 1) {
    reviewAutoPlayTimer = setInterval(nextReview, 6000);
  }
}

function resetReviewAutoPlay() {
  clearInterval(reviewAutoPlayTimer);
  startReviewAutoPlay();
}

const reviewSlider = document.getElementById('reviewSlider');
if (reviewSlider) {
  let touchStartX = 0;
  let touchEndX = 0;

  reviewSlider.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  reviewSlider.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchEndX - touchStartX;
    if (Math.abs(diff) > 40) {
      if (diff < 0) nextReview();
      else prevReview();
    }
  }, { passive: true });

  startReviewAutoPlay();
}

// ===== 9. Cursor Spotlight Tracker =====
(function initSpotlight() {
  const spotlight = document.getElementById('cursorSpotlight');
  if (!spotlight || window.matchMedia('(pointer: coarse)').matches) return;

  let raf;
  let mx = -1000, my = -1000;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      spotlight.style.left = `${mx}px`;
      spotlight.style.top = `${my}px`;
    });
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    spotlight.style.opacity = '0';
  });

  document.addEventListener('mouseenter', () => {
    spotlight.style.opacity = '1';
  });
})();

// ===== 10. AI Chatbot Trigger for Chatbase Widget =====
(function initChatbotLauncher() {
  const chatbotBtn = document.getElementById('sharkChatbotBtn');
  if (!chatbotBtn) return;

  chatbotBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (typeof window.chatbase === 'function') {
      window.chatbase('open');
    }
  });
})();
