/* Mulapet Security Services - Main JavaScript */

document.addEventListener('DOMContentLoaded', function() {
  
  // Mobile Navigation Toggle
  const navToggle = document.querySelector('.nav__toggle');
  const navList = document.querySelector('.nav__list');
  
  if (navToggle && navList) {
    navToggle.addEventListener('click', function() {
      navList.classList.toggle('nav__list--open');
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !isExpanded);
    });
  }
  
  // Smooth Scroll for Anchor Links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        if (navList && navList.classList.contains('nav__list--open')) {
          navList.classList.remove('nav__list--open');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });
  
  // Form Validation
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      if (!this.checkValidity()) {
        e.preventDefault();
        this.reportValidity();
      }
    });
  });
  
  // Animation on Scroll (Intersection Observer)
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
      }
    });
  }, observerOptions);
  
  // Animate sections on scroll
  document.querySelectorAll('.section').forEach(section => {
    section.style.cssText = 'opacity: 0; transform: translateY(30px); transition: all 0.6s ease;';
    observer.observe(section);
  });
  
  // Service Cards Hover Effect
  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach(card => {
    card.style.cssText = 'transition: all 0.3s ease;';
  });
  
  // Three.js Scene Initialization (only on pages with 3D hero)
  const threejsContainer = document.getElementById('threejs-container');
  const threejsScene = document.getElementById('threejs-scene');
  
  if (threejsContainer && threejsContainer.getAttribute('aria-hidden') !== 'true') {
    threejsContainer.addEventListener('click', function() {
      if (typeof THREE !== 'undefined') {
        initThreeScene(this);
      }
    });
  }
  
  // WhatsApp Link Enhancement
  const whatsappLinks = document.querySelectorAll('[href*="wa.me"], [href*="whatsapp"]');
  whatsappLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      console.log('WhatsApp link clicked');
    });
  });
  
  // Quote Form Service Selection
  const serviceSelect = document.querySelector('.service-selector') || document.querySelector('#service-select');
  if (serviceSelect) {
    serviceSelect.addEventListener('change', function() {
      const service = this.value;
      const pricingInfo = document.querySelector('.pricing-info') || document.querySelector('#pricing-info');
      if (pricingInfo && service) {
        // Could fetch pricing dynamically via AJAX
        console.log('Service selected:', service);
      }
    });
  }
  
  // Performance: Lazy load images
  const lazyImages = document.querySelectorAll('img[loading="lazy"]');
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver(function(entries, observer) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.remove('lazy');
          imageObserver.unobserve(img);
        }
      });
    });
    
    lazyImages.forEach(function(img) {
      imageObserver.observe(img);
    });
  }
  
  console.log('Mulapet Security Services website loaded successfully');
  
  // Three.js Scene Function
  function initThreeScene(container) {
    // Three.js scene initialization for hero section
    // This is a placeholder - actual implementation would use Three.js
    console.log('Three.js scene initialized for hero section');
  }
});