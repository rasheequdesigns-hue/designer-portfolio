// Set current year
document.getElementById('year').textContent = new Date().getFullYear();

// Aesthetic Artistic Cursor
const cursor = document.createElement('div');
cursor.className = 'aesthetic-cursor';
document.body.appendChild(cursor);

const trail = document.createElement('div');
trail.className = 'cursor-trail';
document.body.appendChild(trail);

const particles = document.createElement('div');
particles.className = 'cursor-particles';
document.body.appendChild(particles);

// Create initial particles
for (let i = 0; i < 5; i++) {
  const particle = document.createElement('div');
  particle.className = 'particle';
  particle.style.setProperty('--delay', `${i * 0.2}s`);
  particles.appendChild(particle);
}

let cursorX = 0;
let cursorY = 0;
let trailX = 0;
let trailY = 0;
let rotation = 0;

// Track mouse movement with enhanced effects
document.addEventListener('mousemove', (e) => {
  cursorX = e.clientX;
  cursorY = e.clientY;
  
  // Main cursor
  cursor.style.left = cursorX + 'px';
  cursor.style.top = cursorY + 'px';
  
  // Dynamic rotation based on movement
  const deltaX = e.movementX || 0;
  const deltaY = e.movementY || 0;
  rotation += (deltaX * 0.5 - deltaY * 0.3);
  cursor.style.transform = `translate(-50%, -50%) rotate(${rotation}deg)`;
  
  // Smooth trail effect
  requestAnimationFrame(() => {
    trailX += (cursorX - trailX) * 0.15;
    trailY += (cursorY - trailY) * 0.15;
    trail.style.left = trailX + 'px';
    trail.style.top = trailY + 'px';
    
    // Update particles
    const particleElements = particles.querySelectorAll('.particle');
    particleElements.forEach((particle, index) => {
      const delay = index * 20;
      const offsetX = (cursorX - trailX) * (index * 0.1);
      const offsetY = (cursorY - trailY) * (index * 0.1);
      
      setTimeout(() => {
        particle.style.left = (trailX + offsetX) + 'px';
        particle.style.top = (trailY + offsetY) + 'px';
      }, delay);
    });
  });
});

// Enhanced cursor click effect
document.addEventListener('mousedown', () => {
  cursor.classList.add('click-effect');
  // Create ripple effect
  createRipple(cursorX, cursorY);
});

document.addEventListener('mouseup', () => {
  cursor.classList.remove('click-effect');
});

// Create ripple effect function
function createRipple(x, y) {
  const ripple = document.createElement('div');
  ripple.style.position = 'fixed';
  ripple.style.left = x + 'px';
  ripple.style.top = y + 'px';
  ripple.style.width = '10px';
  ripple.style.height = '10px';
  ripple.style.borderRadius = '50%';
  ripple.style.background = 'radial-gradient(circle, var(--primary-2), transparent)';
  ripple.style.transform = 'translate(-50%, -50%)';
  ripple.style.zIndex = '9999';
  ripple.style.pointerEvents = 'none';
  ripple.style.animation = 'rippleEffect 0.6s ease-out forwards';
  
  document.body.appendChild(ripple);
  
  // Remove after animation
  setTimeout(() => {
    if (ripple.parentNode) {
      ripple.parentNode.removeChild(ripple);
    }
  }, 600);
}

// Add ripple animation to CSS
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes rippleEffect {
    0% {
      width: 10px;
      height: 10px;
      opacity: 0.8;
    }
    100% {
      width: 100px;
      height: 100px;
      opacity: 0;
    }
  }
`;
document.head.appendChild(rippleStyle);

// Enhanced cursor hover states
const hoverElements = {
  links: 'a, .nav-link',
  buttons: 'button, .btn, .card, .portfolio-item',
  images: 'img, .portfolio-img, .hero-card'
};

// Add hover effects with enhanced feedback
Object.entries(hoverElements).forEach(([type, selector]) => {
  document.addEventListener('mouseover', (e) => {
    if (e.target.matches(selector)) {
      cursor.classList.add(`hover-${type.slice(0, -1)}`);
      trail.classList.add(`hover-${type.slice(0, -1)}`);
      
      // Add subtle vibration effect
      if (type === 'buttons') {
        cursor.style.animation = 'cursorVibrate 0.1s ease infinite';
      }
    }
  });
  
  document.addEventListener('mouseout', (e) => {
    if (e.target.matches(selector)) {
      cursor.classList.remove(`hover-${type.slice(0, -1)}`);
      trail.classList.remove(`hover-${type.slice(0, -1)}`);
      cursor.style.animation = '';
    }
  });
});

// Add cursor vibration animation
const cursorVibrateStyle = document.createElement('style');
cursorVibrateStyle.textContent = `
  @keyframes cursorVibrate {
    0%, 100% { transform: translate(-50%, -50%) rotate(0deg); }
    25% { transform: translate(-52%, -48%) rotate(2deg); }
    50% { transform: translate(-48%, -52%) rotate(-2deg); }
    75% { transform: translate(-52%, -52%) rotate(1deg); }
  }
`;
document.head.appendChild(cursorVibrateStyle);

// Theme toggle functionality
document.addEventListener('DOMContentLoaded', function() {
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.querySelector('.theme-icon');
  
  // Check for saved theme or respect OS preference
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
  } else if (prefersDark) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
  
  // Theme toggle click handler
  if (themeToggle) {
    themeToggle.addEventListener('click', function() {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      
      // Add animation effect
      themeToggle.style.transform = 'rotate(360deg)';
      setTimeout(() => {
        themeToggle.style.transform = '';
      }, 300);
    });
  }

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Form submission handling
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(contactForm);
      const name = formData.get('name');
      const email = formData.get('email');
      const message = formData.get('message');
      
      // Simple validation
      if (!name || !email || !message) {
        alert('Please fill in all fields');
        return;
      }
      
      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
      }
      
      // In a real implementation, you would send this to a backend
      // For now, we'll show a success message and simulate sending
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;
      
      // Simulate API call
      setTimeout(() => {
        alert(`Thank you ${name}! Your message has been received. I'll get back to you soon at ${email}`);
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }, 1500);
    });
  }

  // Portfolio load more functionality
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', function() {
      // In a real implementation, this would load more portfolio items
      alert('More portfolio items would load here in a real implementation!');
    });
  }

  // Performance-optimized scroll animation
  let ticking = false;
  let scrollY = window.scrollY;
  
  // Throttled scroll handler
  const updateScrollPosition = () => {
    scrollY = window.scrollY;
    if (!ticking) {
      requestAnimationFrame(animateOnScroll);
      ticking = true;
    }
  };

  const animateOnScroll = () => {
    const elements = document.querySelectorAll('.card, .portfolio-item, .stat');
    const windowHeight = window.innerHeight;
    
    elements.forEach(element => {
      if (element.dataset.animated) return; // Skip already animated elements
      
      const elementTop = element.getBoundingClientRect().top;
      const elementVisible = 100;
      
      if (elementTop < windowHeight - elementVisible) {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
        element.dataset.animated = 'true'; // Mark as animated
      }
    });
    
    ticking = false;
  };

  // Set initial styles for animation
  document.querySelectorAll('.card, .portfolio-item, .stat').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    element.style.willChange = 'opacity, transform';
  });

  // Listen for scroll events with throttling
  window.addEventListener('scroll', updateScrollPosition, { passive: true });
  
  // Trigger once on load
  requestAnimationFrame(animateOnScroll);

  // Optimized header scroll effect
  let lastScrollTop = 0;
  let headerTicking = false;
  const header = document.querySelector('.site-header');
  
  const updateHeader = () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
      // Scrolling down
      header.style.transform = 'translateY(-100%)'
    } else {
      // Scrolling up
      header.style.transform = 'translateY(0)'
    }
    
    lastScrollTop = scrollTop;
    headerTicking = false;
  };
  
  const headerScrollHandler = () => {
    if (!headerTicking) {
      requestAnimationFrame(updateHeader);
      headerTicking = true;
    }
  };
  
  window.addEventListener('scroll', headerScrollHandler, { passive: true });

  // Add keyboard navigation support
  document.addEventListener('keydown', function(e) {
    // Skip to content with Tab key from first focusable element
    if (e.key === 'Tab' && e.target === document.querySelector('a[href="#about"]')) {
      // Add skip link functionality if needed
    }
  });

  // Performance optimization - lazy loading images
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          img.classList.remove('lazy');
          observer.unobserve(img);
        }
      });
    });

    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
      imageObserver.observe(img);
    });
  }

  // Hide loading overlay when page is fully loaded
  window.addEventListener('load', function() {
    const loadingOverlay = document.getElementById('loading-overlay');
    if (loadingOverlay) {
      setTimeout(() => {
        loadingOverlay.classList.add('hidden');
        // Remove from DOM after transition
        setTimeout(() => {
          if (loadingOverlay.parentNode) {
            loadingOverlay.parentNode.removeChild(loadingOverlay);
          }
        }, 500);
      }, 500);
    }
  });
  
  // Add loading state to buttons
  document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mousedown', function() {
      this.classList.add('btn-pressed');
    });
    
    button.addEventListener('mouseup', function() {
      this.classList.remove('btn-pressed');
    });
    
    button.addEventListener('mouseleave', function() {
      this.classList.remove('btn-pressed');
    });
  });
  
  // Professional Scroll Progress
  const scrollProgress = document.getElementById('scroll-progress');
  const backToTopBtn = document.getElementById('back-to-top');
  
  if (scrollProgress) {
    window.addEventListener('scroll', () => {
      const scrollTop = window.pageYOffset;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      scrollProgress.style.width = scrollPercent + '%';
    });
  }
  
  // Back to Top Button
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });
    
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
  
  // Professional Section Reveal Animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);
  
  // Observe all sections
  document.querySelectorAll('section').forEach(section => {
    sectionObserver.observe(section);
  });
  
  // Enhanced Performance Monitoring
  const performanceObserver = new PerformanceObserver((list) => {
    list.getEntries().forEach((entry) => {
      if (entry.entryType === 'largest-contentful-paint') {
        console.log('LCP:', entry.startTime);
      }
    });
  });
  
  try {
    performanceObserver.observe({entryTypes: ['largest-contentful-paint']});
  } catch (e) {
    // Fallback for older browsers
  }
  
  // Add loading states to interactive elements
  document.querySelectorAll('.btn, .card, .portfolio-item').forEach(element => {
    element.addEventListener('mousedown', function() {
      this.classList.add('btn-pressed');
    });
    
    element.addEventListener('mouseup', function() {
      this.classList.remove('btn-pressed');
    });
    
    element.addEventListener('mouseleave', function() {
      this.classList.remove('btn-pressed');
    });
  });
  
  // Professional Form Validation
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      const requiredFields = this.querySelectorAll('[required]');
      let isValid = true;
      
      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          field.classList.add('error');
          isValid = false;
        } else {
          field.classList.remove('error');
        }
      });
      
      if (!isValid) {
        e.preventDefault();
        // Add shake animation to form
        this.style.animation = 'shake 0.5s ease';
        setTimeout(() => {
          this.style.animation = '';
        }, 500);
      }
    });
  });
  
  // Add CSS for shake animation
  const shakeStyle = document.createElement('style');
  shakeStyle.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
      20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
    
    .error {
      border-color: #ef4444 !important;
      box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.2) !important;
    }
  `;
  document.head.appendChild(shakeStyle);
});
