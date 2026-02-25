// Clean Professional Portfolio JavaScript

class PortfolioApp {
  constructor() {
    this.init();
  }

  init() {
    this.setYear();
    this.initCursor();
    this.initSmoothScrolling();
    this.initFormHandling();
    this.initScrollAnimations();
    this.initThemeToggle();
  }

  // Set current year in footer
  setYear() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
    }
  }

  // Initialize refined cursor system
  initCursor() {
    const cursor = document.querySelector('.refined-cursor');
    const ring = document.querySelector('.cursor-ring');
    const trailContainer = document.querySelector('.cursor-trail-container');
    
    if (!cursor || !ring) return;
    
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    
    // Create trail elements
    const trails = [];
    const trailCount = 8;
    
    for (let i = 0; i < trailCount; i++) {
      const trail = document.createElement('div');
      trail.className = 'cursor-trail';
      trail.style.opacity = (i + 1) / trailCount * 0.3;
      trail.style.transitionDelay = `${i * 20}ms`;
      trailContainer.appendChild(trail);
      trails.push({
        element: trail,
        x: 0,
        y: 0,
        delay: i * 20
      });
    }
    
    // Mouse move tracking
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Update main cursor immediately
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
      
      // Add smooth class for transitions
      cursor.classList.add('smooth-move');
      ring.classList.add('smooth-move');
    });
    
    // Smooth ring following
    const updateRing = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';
      
      requestAnimationFrame(updateRing);
    };
    
    updateRing();
    
    // Trail animation
    const updateTrails = () => {
      trails.forEach((trail, index) => {
        const delayFactor = (trails.length - index) / trails.length;
        trail.x += (mouseX - trail.x) * (0.05 * delayFactor);
        trail.y += (mouseY - trail.y) * (0.05 * delayFactor);
        
        trail.element.style.left = trail.x + 'px';
        trail.element.style.top = trail.y + 'px';
      });
      
      requestAnimationFrame(updateTrails);
    };
    
    updateTrails();
    
    // Hover effects
    const hoverElements = {
      links: 'a:not(.btn)',
      buttons: '.btn, button, .card',
      images: 'img, .portfolio-img'
    };
    
    Object.entries(hoverElements).forEach(([type, selector]) => {
      document.addEventListener('mouseover', (e) => {
        if (e.target.matches(selector)) {
          cursor.classList.add(`hover-${type}`);
          ring.classList.add(`hover-${type}`);
        }
      });
      
      document.addEventListener('mouseout', (e) => {
        if (e.target.matches(selector)) {
          cursor.classList.remove(`hover-${type}`);
          ring.classList.remove(`hover-${type}`);
        }
      });
    });
    
    // Click effects
    document.addEventListener('mousedown', () => {
      cursor.classList.add('click-effect');
      ring.classList.add('click-effect');
    });
    
    document.addEventListener('mouseup', () => {
      cursor.classList.remove('click-effect');
      ring.classList.remove('click-effect');
    });
    
    // Touch device detection
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      cursor.style.display = 'none';
      ring.style.display = 'none';
      trails.forEach(trail => trail.element.style.display = 'none');
    }
  }

  // Smooth scrolling for navigation
  initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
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
  }

  // Form handling
  initFormHandling() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const formData = new FormData(form);
      const name = formData.get('name');
      const email = formData.get('email');
      const message = formData.get('message');
      
      // Simple validation
      if (!name || !email || !message) {
        this.showMessage('Please fill in all fields', 'error');
        return;
      }
      
      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        this.showMessage('Please enter a valid email address', 'error');
        return;
      }
      
      // Simulate form submission
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;
      
      setTimeout(() => {
        this.showMessage(`Thank you ${name}! Your message has been sent successfully.`, 'success');
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }, 1500);
    });
  }

  // Scroll animations
  initScrollAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
        }
      });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.card, .portfolio-item, .animate-slide-up').forEach(el => {
      observer.observe(el);
    });
  }

  // Theme toggle functionality
  initThemeToggle() {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
      document.documentElement.setAttribute('data-theme', savedTheme);
    } else if (prefersDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
    
    // Add theme toggle button (optional)
    // This can be added to the header if needed
  }

  // Show message notifications
  showMessage(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
      position: 'fixed',
      top: '20px',
      right: '20px',
      padding: '12px 20px',
      borderRadius: '8px',
      color: 'white',
      fontWeight: '500',
      zIndex: '10000',
      maxWidth: '300px',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
      transform: 'translateX(100%)',
      transition: 'transform 0.3s ease'
    });
    
    // Set background color based on type
    switch (type) {
      case 'success':
        notification.style.backgroundColor = '#10b981';
        break;
      case 'error':
        notification.style.backgroundColor = '#ef4444';
        break;
      default:
        notification.style.backgroundColor = '#6366f1';
    }
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after delay
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 5000);
  }

  // Performance monitoring
  initPerformanceMonitoring() {
    // Monitor Largest Contentful Paint
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
          if (entry.entryType === 'largest-contentful-paint') {
            console.log('LCP:', entry.startTime);
          }
        });
      });
      
      try {
        observer.observe({ entryTypes: ['largest-contentful-paint'] });
      } catch (e) {
        // Fallback for older browsers
      }
    }
  }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.portfolioApp = new PortfolioApp();
});

// Add any additional utility functions
window.utils = {
  // Debounce function for performance
  debounce: (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },
  
  // Throttle function for scroll events
  throttle: (func, limit) => {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }
};