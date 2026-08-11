/**
 * HARITHA PORTFOLIO — 5-SCENE SCROLL INTERACTION SCRIPT
 * Manages Intersection Observer active scene detection & fixed counter updates (01/05 -> 05/05).
 */

document.addEventListener('DOMContentLoaded', () => {
  initSceneObserver();
  initMobileNav();
  initFormValidation();
});

/**
 * 1. Intersection Observer for Active Scenes & Progress Counter (01 / 05)
 */
function initSceneObserver() {
  const scenes = document.querySelectorAll('.scene');
  const counterNum = document.getElementById('current-scene-num');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!scenes.length) return;

  const observerOptions = {
    root: null,
    threshold: 0.4 // Trigger when 40% of scene is visible
  };

  const sceneObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Add active animation class
        entry.target.classList.add('is-active');

        // Update progress counter
        const sceneNum = entry.target.getAttribute('data-scene');
        if (sceneNum && counterNum) {
          counterNum.textContent = sceneNum;
        }

        // Update active navigation highlight
        const sceneId = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${sceneId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  scenes.forEach(scene => sceneObserver.observe(scene));
}

/**
 * 2. Mobile Menu Toggle
 */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', isOpen);
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', false);
    });
  });
}

/**
 * 3. Minimal Contact Form Validation (if form exists)
 */
function initFormValidation() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('form-name');
    const email = document.getElementById('form-email');
    const message = document.getElementById('form-message');
    const status = document.getElementById('form-status');

    if (name && email && message && status) {
      if (name.value && email.value && message.value) {
        status.className = 'form-status-alert success';
        status.textContent = 'Thank you! Message validated and ready to send.';
        form.reset();
      }
    }
  });
}
