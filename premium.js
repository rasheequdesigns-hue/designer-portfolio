// Premium Portfolio JavaScript - Editorial Minimal

class PremiumPortfolio {
  constructor() {
    this.cursorElements = {};
    this.isTouchDevice = this.detectTouchDevice();
    this.init();
  }

  init() {
    this.setYear();
    this.initHeader();
    this.initPremiumCursor();
    this.initScrollAnimations();
    this.initSmoothScrolling();
    this.initFormHandling();
    this.initPerformanceMonitoring();
    this.initProjectExpansion();
    this.initPortfolioFiltering();
    this.initContactForm();
    this.initConsultationBooking();
    this.optimizeScrollPerformance();
  }

  // Set current year
  setYear() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
    }
  }

  // Initialize premium header behavior
  initHeader() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    let lastScrollY = window.scrollY;
    
    const updateHeader = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      
      lastScrollY = currentScrollY;
    };

    // Throttled scroll handler
    const throttledUpdate = this.throttle(updateHeader, 16);
    window.addEventListener('scroll', throttledUpdate);
  }

  // Initialize premium cursor system
  initPremiumCursor() {
    if (this.isTouchDevice) return;

    this.cursorElements = {
      dot: document.querySelector('.premium-cursor'),
      ring: document.querySelector('.cursor-ring'),
      label: document.querySelector('.cursor-label'),
      trailContainer: document.querySelector('.cursor-trail-container')
    };

    if (!this.cursorElements.dot || !this.cursorElements.ring) return;

    this.cursorState = {
      x: 0,
      y: 0,
      ringX: 0,
      ringY: 0,
      trails: [],
      isHovering: false,
      currentLabel: ''
    };

    this.createCursorTrail();
    this.initCursorTracking();
    this.initCursorInteractions();
    this.initCursorAnimations();
  }

  // Create sophisticated trail system
  createCursorTrail() {
    const trailCount = 12;
    const trails = [];
    
    for (let i = 0; i < trailCount; i++) {
      const trail = document.createElement('div');
      trail.className = 'cursor-trail';
      trail.style.opacity = (i + 1) / trailCount * 0.2;
      trail.style.transitionDelay = `${i * 15}ms`;
      this.cursorElements.trailContainer.appendChild(trail);
      
      trails.push({
        element: trail,
        x: 0,
        y: 0,
        delay: i * 15,
        opacity: (i + 1) / trailCount * 0.2
      });
    }
    
    this.cursorState.trails = trails;
  }

  // Initialize cursor tracking with premium interpolation
  initCursorTracking() {
    let mouseX = 0;
    let mouseY = 0;
    
    // Mouse movement tracking
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Immediate dot update
      this.cursorElements.dot.style.left = mouseX + 'px';
      this.cursorElements.dot.style.top = mouseY + 'px';
      
      // Add smooth movement class
      this.cursorElements.dot.classList.add('smooth-move');
      this.cursorElements.ring.classList.add('smooth-move');
      this.cursorElements.label.classList.add('smooth-move');
    });
    
    // Sophisticated ring interpolation
    const updateRing = () => {
      this.cursorState.ringX += (mouseX - this.cursorState.ringX) * 0.12;
      this.cursorState.ringY += (mouseY - this.cursorState.ringY) * 0.12;
      
      this.cursorElements.ring.style.left = this.cursorState.ringX + 'px';
      this.cursorElements.ring.style.top = this.cursorState.ringY + 'px';
      
      requestAnimationFrame(updateRing);
    };
    
    updateRing();
    
    // Premium trail animation
    const updateTrails = () => {
      this.cursorState.trails.forEach((trail, index) => {
        const delayFactor = (this.cursorState.trails.length - index) / this.cursorState.trails.length;
        trail.x += (mouseX - trail.x) * (0.03 + delayFactor * 0.02);
        trail.y += (mouseY - trail.y) * (0.03 + delayFactor * 0.02);
        
        trail.element.style.left = trail.x + 'px';
        trail.element.style.top = trail.y + 'px';
      });
      
      requestAnimationFrame(updateTrails);
    };
    
    updateTrails();
  }

  // Initialize sophisticated cursor interactions
  initCursorInteractions() {
    const interactionElements = {
      links: {
        selector: 'a:not(.btn)',
        state: 'hover-link',
        label: 'View'
      },
      projects: {
        selector: '.portfolio-item, .portfolio-img',
        state: 'hover-project',
        label: 'Explore'
      },
      buttons: {
        selector: '.btn, button',
        state: 'hover-button',
        label: 'Select'
      },
      text: {
        selector: 'p, h1, h2, h3, h4, h5, h6',
        state: 'text-select',
        label: 'Read'
      }
    };

    // Add hover event listeners
    Object.entries(interactionElements).forEach(([type, config]) => {
      document.addEventListener('mouseover', (e) => {
        if (e.target.matches(config.selector)) {
          this.setCursorState(config.state, config.label);
        }
      });

      document.addEventListener('mouseout', (e) => {
        if (e.target.matches(config.selector)) {
          this.resetCursorState();
        }
      });
    });

    // Click effects
    document.addEventListener('mousedown', () => {
      this.cursorElements.dot.classList.add('click-effect');
      this.cursorElements.ring.classList.add('click-effect');
    });

    document.addEventListener('mouseup', () => {
      this.cursorElements.dot.classList.remove('click-effect');
      this.cursorElements.ring.classList.remove('click-effect');
    });
  }

  // Set cursor state with label
  setCursorState(state, label) {
    this.cursorState.isHovering = true;
    this.cursorState.currentLabel = label;
    
    // Update cursor elements
    this.cursorElements.dot.classList.add(state);
    this.cursorElements.ring.classList.add(state);
    this.cursorElements.label.classList.add(state);
    this.cursorElements.label.textContent = label;
    this.cursorElements.label.classList.add('hover-' + state.split('-')[1]);
  }

  // Reset cursor to default state
  resetCursorState() {
    this.cursorState.isHovering = false;
    this.cursorState.currentLabel = '';
    
    // Remove all state classes
    const stateClasses = ['hover-link', 'hover-project', 'hover-button', 'text-select'];
    
    stateClasses.forEach(state => {
      this.cursorElements.dot.classList.remove(state);
      this.cursorElements.ring.classList.remove(state);
      this.cursorElements.label.classList.remove(state);
      this.cursorElements.label.classList.remove('hover-' + state.split('-')[1]);
    });
    
    this.cursorElements.label.classList.remove('hidden');
    this.cursorElements.label.textContent = '';
  }

  // Initialize cursor animations
  initCursorAnimations() {
    // Precision mode for detailed work areas
    const precisionAreas = '.service-card, .process-step, .stat-item';
    
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(precisionAreas)) {
        this.cursorElements.dot.classList.add('precision-mode');
        this.cursorElements.ring.classList.add('precision-mode');
      }
    });
    
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(precisionAreas)) {
        this.cursorElements.dot.classList.remove('precision-mode');
        this.cursorElements.ring.classList.remove('precision-mode');
      }
    });
  }

  // Initialize scroll animations
  initScrollAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
          
          // Stagger children if they exist
          const children = entry.target.querySelectorAll('.animate-stagger');
          children.forEach((child, index) => {
            child.style.setProperty('--stagger-delay', index);
          });
        }
      });
    }, observerOptions);

    // Observe all animated elements
    document.querySelectorAll('.animate-slide-up, .animate-fade-in, .animate-stagger').forEach(el => {
      observer.observe(el);
    });
  }

  // Smooth scrolling navigation
  initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = anchor.getAttribute('href');
        const target = document.querySelector(targetId);
        
        if (target) {
          const headerHeight = document.querySelector('.site-header').offsetHeight || 80;
          const targetPosition = target.offsetTop - headerHeight - 20;
          
          // Use smooth scrolling with proper offset calculation
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
          
          // Update URL without page reload
          history.pushState(null, null, targetId);
        }
      });
    });
    
    // Handle browser back/forward buttons
    window.addEventListener('popstate', () => {
      const hash = window.location.hash;
      if (hash) {
        const target = document.querySelector(hash);
        if (target) {
          const headerHeight = document.querySelector('.site-header').offsetHeight || 80;
          const targetPosition = target.offsetTop - headerHeight - 20;
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  }

  // Form handling with premium feedback
  initFormHandling() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Premium form validation
        const inputs = form.querySelectorAll('input, textarea');
        let isValid = true;
        
        inputs.forEach(input => {
          if (!input.value.trim()) {
            this.showValidationError(input, 'This field is required');
            isValid = false;
          } else if (input.type === 'email' && !this.isValidEmail(input.value)) {
            this.showValidationError(input, 'Please enter a valid email');
            isValid = false;
          }
        });
        
        if (isValid) {
          this.showSuccessMessage(form, 'Thank you! Your message has been sent.');
          form.reset();
        }
      });
      
      // Real-time validation
      form.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('blur', () => {
          this.clearValidationError(input);
        });
      });
    });
  }

  // Validation helpers
  showValidationError(element, message) {
    this.clearValidationError(element);
    
    const errorElement = document.createElement('div');
    errorElement.className = 'text-red-400 text-sm mt-1';
    errorElement.textContent = message;
    errorElement.style.color = '#ff6b6b';
    
    element.parentNode.appendChild(errorElement);
    element.style.borderColor = '#ff6b6b';
  }

  clearValidationError(element) {
    const existingError = element.parentNode.querySelector('.text-red-400');
    if (existingError) {
      existingError.remove();
    }
    element.style.borderColor = '';
  }

  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  showSuccessMessage(form, message) {
    const messageElement = document.createElement('div');
    messageElement.className = 'premium-success-message';
    messageElement.textContent = message;
    messageElement.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 16px 24px;
      background-color: var(--accent);
      color: var(--black);
      border-radius: var(--radius);
      font-weight: var(--font-weight-bold);
      z-index: 10000;
      transform: translateX(100%);
      transition: transform var(--transition);
      box-shadow: var(--shadow-lg);
    `;
    
    document.body.appendChild(messageElement);
    
    // Animate in
    setTimeout(() => {
      messageElement.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after delay
    setTimeout(() => {
      messageElement.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (messageElement.parentNode) {
          messageElement.parentNode.removeChild(messageElement);
        }
      }, 300);
    }, 5000);
  }

  // Performance monitoring
  initPerformanceMonitoring() {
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

  // Initialize project expansion functionality
  initProjectExpansion() {
    const expandButtons = document.querySelectorAll('.expand-project');
    const closeButtons = document.querySelectorAll('.close-project');
    const projectOverlay = document.createElement('div');
    projectOverlay.className = 'project-overlay';
    document.body.appendChild(projectOverlay);
    
    // Add click event to expand buttons
    expandButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        e.stopPropagation();
        const projectItem = button.closest('.portfolio-item');
        this.expandProject(projectItem, projectOverlay);
      });
    });
    
    // Add click event to close buttons
    closeButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        e.stopPropagation();
        const projectItem = button.closest('.portfolio-item');
        this.closeProject(projectItem, projectOverlay);
      });
    });
    
    // Close when clicking overlay
    projectOverlay.addEventListener('click', () => {
      this.closeAllProjects(projectOverlay);
    });
    
    // Close with Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeAllProjects(projectOverlay);
      }
    });
  }

  // Expand project card
  expandProject(projectItem, overlay) {
    // Add expanded class to project item
    projectItem.classList.add('expanded');
    
    // Show overlay
    overlay.classList.add('active');
    
    // Disable body scroll
    document.body.style.overflow = 'hidden';
    
    // Update cursor for expanded state
    if (this.cursorElements.dot) {
      this.cursorElements.dot.classList.add('hidden');
      this.cursorElements.ring.classList.add('hidden');
      this.cursorElements.label.classList.add('hidden');
    }
    
    // Add close button focus
    const closeButton = projectItem.querySelector('.close-project');
    if (closeButton) {
      setTimeout(() => closeButton.focus(), 300);
    }
  }

  // Close individual project
  closeProject(projectItem, overlay) {
    projectItem.classList.remove('expanded');
    
    // Check if any projects are still expanded
    const expandedProjects = document.querySelectorAll('.portfolio-item.expanded');
    if (expandedProjects.length === 0) {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
      
      // Re-enable cursor
      if (this.cursorElements.dot) {
        this.cursorElements.dot.classList.remove('hidden');
        this.cursorElements.ring.classList.remove('hidden');
        this.cursorElements.label.classList.remove('hidden');
      }
    }
  }

  // Close all projects
  closeAllProjects(overlay) {
    const expandedProjects = document.querySelectorAll('.portfolio-item.expanded');
    expandedProjects.forEach(project => {
      project.classList.remove('expanded');
    });
    
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    
    // Re-enable cursor
    if (this.cursorElements.dot) {
      this.cursorElements.dot.classList.remove('hidden');
      this.cursorElements.ring.classList.remove('hidden');
      this.cursorElements.label.classList.remove('hidden');
    }
  }

  // Optimize scroll performance
  optimizeScrollPerformance() {
    // Throttle scroll events for better performance
    let ticking = false;
    
    const updateScroll = () => {
      // Scroll-based animations can be handled here
      ticking = false;
    };
    
    const requestTick = () => {
      if (!ticking) {
        requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };
    
    // Add scroll event listener with throttling
    window.addEventListener('scroll', requestTick, { passive: true });
    
    // Optimize portfolio grid rendering
    const portfolioGrid = document.querySelector('.portfolio-grid');
    if (portfolioGrid) {
      // Use Intersection Observer for better performance
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // Add performance class when in viewport
            entry.target.style.willChange = 'transform';
          } else {
            // Remove performance optimization when out of viewport
            entry.target.style.willChange = 'auto';
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '50px'
      });
      
      observer.observe(portfolioGrid);
    }
  }

  // Initialize portfolio filtering
  initPortfolioFiltering() {
    const categoryTags = document.querySelectorAll('.category-tag');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    categoryTags.forEach(tag => {
      tag.addEventListener('click', () => {
        const category = tag.dataset.category;
        
        // Update active state
        categoryTags.forEach(t => t.classList.remove('active'));
        tag.classList.add('active');
        
        // Filter portfolio items
        portfolioItems.forEach(item => {
          if (category === 'all' || item.dataset.category === category) {
            item.style.display = 'flex';
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          } else {
            item.style.display = 'none';
            item.style.opacity = '0.3';
            item.style.transform = 'scale(0.95)';
          }
        });
      });
    });
  }

  // Utility functions
  detectTouchDevice() {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  }

  throttle(func, limit) {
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

  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }
  
  // Initialize contact form with premium functionality
  initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
      
    // Form submission handling
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
        
      // Premium form validation
      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData);
        
      if (this.validateContactForm(data)) {
        this.submitContactForm(data);
      }
    });
      
    // Real-time validation
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      input.addEventListener('blur', () => {
        this.validateField(input);
      });
        
      input.addEventListener('input', () => {
        this.clearFieldError(input);
      });
    });
  }
    
  // Validate contact form
  validateContactForm(data) {
    let isValid = true;
    const requiredFields = ['name', 'email', 'projectType', 'budget', 'timeline', 'message'];
      
    requiredFields.forEach(field => {
      if (!data[field] || data[field].trim() === '') {
        this.showFieldError(document.querySelector(`[name="${field}"]`), 'This field is required');
        isValid = false;
      }
    });
      
    // Email validation
    if (data.email && !this.isValidEmail(data.email)) {
      this.showFieldError(document.querySelector('[name="email"]'), 'Please enter a valid email address');
      isValid = false;
    }
      
    return isValid;
  }
    
  // Validate individual field
  validateField(field) {
    const value = field.value.trim();
      
    if (field.hasAttribute('required') && !value) {
      this.showFieldError(field, 'This field is required');
      return false;
    }
      
    if (field.type === 'email' && value && !this.isValidEmail(value)) {
      this.showFieldError(field, 'Please enter a valid email address');
      return false;
    }
      
    this.clearFieldError(field);
    return true;
  }
    
  // Show field error
  showFieldError(field, message) {
    this.clearFieldError(field);
      
    field.classList.add('error');
      
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.style.cssText = `
      color: #ff6b6b;
      font-size: 12px;
      margin-top: 4px;
      animation: fadeIn 0.3s ease;
    `;
      
    field.parentNode.appendChild(errorElement);
  }
    
  // Clear field error
  clearFieldError(field) {
    field.classList.remove('error');
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
      errorElement.remove();
    }
  }
    
  // Submit contact form
  submitContactForm(data) {
    const submitButton = document.querySelector('#contactForm .btn-primary');
    const originalText = submitButton.textContent;
      
    // Show loading state
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
      
    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
      // Success feedback
      this.showFormSuccess();
        
      // Reset form
      document.getElementById('contactForm').reset();
        
      // Reset button
      submitButton.textContent = originalText;
      submitButton.disabled = false;
    }, 1500);
  }
    
  // Show form success message
  showFormSuccess() {
    const successMessage = document.createElement('div');
    successMessage.className = 'form-success';
    successMessage.innerHTML = `
      <div style="text-align: center; padding: 32px; background: rgba(217, 255, 63, 0.1); border: 1px solid #D9FF3F; border-radius: 16px; margin: 24px 0;">
        <div style="font-size: 48px; margin-bottom: 16px;">✓</div>
        <h3 style="color: #D9FF3F; margin-bottom: 8px;">Message Sent Successfully!</h3>
        <p style="color: #aaa; margin-bottom: 0;">I'll get back to you within 2 hours. Thank you for reaching out.</p>
      </div>
    `;
      
    const formCard = document.querySelector('.form-card');
    formCard.innerHTML = '';
    formCard.appendChild(successMessage);
      
    // Auto-reset after 5 seconds
    setTimeout(() => {
      window.location.reload();
    }, 5000);
  }
    
  // Initialize consultation booking functionality
  initConsultationBooking() {
    const consultationButton = document.querySelector('.btn-consultation');
    if (!consultationButton) return;
      
    consultationButton.addEventListener('click', (e) => {
      e.preventDefault();
      this.showConsultationModal();
    });
  }
    
  // Show consultation booking modal
  showConsultationModal() {
    const modal = document.createElement('div');
    modal.className = 'consultation-modal';
    modal.innerHTML = `
      <div class="modal-overlay">
        <div class="modal-content">
          <button class="modal-close">×</button>
          <div class="modal-header">
            <h3>Book Your Strategy Call</h3>
            <p>Schedule a 30-minute consultation to discuss your project vision</p>
          </div>
          <div class="modal-body">
            <div class="booking-options">
              <div class="booking-option">
                <h4>📅 Available Times</h4>
                <div class="time-slots">
                  <button class="time-slot">Mon, 2:00 PM IST</button>
                  <button class="time-slot">Tue, 4:00 PM IST</button>
                  <button class="time-slot">Wed, 10:00 AM IST</button>
                  <button class="time-slot">Thu, 3:00 PM IST</button>
                  <button class="time-slot">Fri, 11:00 AM IST</button>
                </div>
              </div>
              <div class="booking-info">
                <h4>📋 What to Expect</h4>
                <ul>
                  <li>Project scope discussion</li>
                  <li>Creative direction insights</li>
                  <li>Timeline and budget alignment</li>
                  <li>Next steps recommendation</li>
                </ul>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary modal-action">Book Selected Time</button>
            <div class="modal-note">You'll receive calendar confirmation via email</div>
          </div>
        </div>
      </div>
    `;
      
    document.body.appendChild(modal);
      
    // Add modal styles
    const modalStyles = `
      <style>
        .consultation-modal {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
        }
          
        .modal-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          animation: fadeIn 0.3s ease;
        }
          
        .modal-content {
          background: var(--layer-surface);
          border: 1px solid var(--border-primary);
          border-radius: var(--radius-xl);
          width: 90%;
          max-width: 600px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: var(--shadow-2xl);
          animation: slideUp 0.3s ease;
        }
          
        .modal-close {
          position: absolute;
          top: 16px;
          right: 16px;
          background: none;
          border: none;
          color: var(--text-secondary);
          font-size: 24px;
          cursor: pointer;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition);
        }
          
        .modal-close:hover {
          background: var(--deep-surface);
          color: var(--text-primary);
        }
          
        .modal-header {
          padding: 32px;
          text-align: center;
          border-bottom: 1px solid var(--border-primary);
        }
          
        .modal-header h3 {
          font-size: 24px;
          font-weight: bold;
          color: var(--text-primary);
          margin-bottom: 8px;
        }
          
        .modal-header p {
          color: var(--text-secondary);
          line-height: 1.6;
        }
          
        .modal-body {
          padding: 32px;
        }
          
        .booking-options {
          display: grid;
          gap: 24px;
        }
          
        .booking-option h4 {
          font-size: 18px;
          font-weight: bold;
          color: var(--text-primary);
          margin-bottom: 16px;
        }
          
        .time-slots {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
          gap: 12px;
        }
          
        .time-slot {
          padding: 12px;
          background: var(--deep-surface);
          border: 1px solid var(--border-secondary);
          border-radius: 8px;
          color: var(--text-primary);
          font-size: 14px;
          text-align: center;
          transition: all var(--transition);
          cursor: pointer;
        }
          
        .time-slot:hover {
          border-color: var(--accent);
          background: rgba(217, 255, 63, 0.1);
        }
          
        .booking-info ul {
          list-style: none;
          padding: 0;
        }
          
        .booking-info li {
          padding: 8px 0;
          padding-left: 24px;
          position: relative;
          color: var(--text-secondary);
        }
          
        .booking-info li::before {
          content: "✓";
          position: absolute;
          left: 0;
          color: var(--accent);
          font-weight: bold;
        }
          
        .modal-footer {
          padding: 24px 32px;
          border-top: 1px solid var(--border-primary);
          text-align: center;
        }
          
        .modal-action {
          width: 100%;
          max-width: 280px;
          margin: 0 auto 12px;
        }
          
        .modal-note {
          font-size: 12px;
          color: var(--text-tertiary);
          font-style: italic;
        }
          
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
          
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      </style>
    `;
      
    document.head.insertAdjacentHTML('beforeend', modalStyles);
      
    // Add event listeners
    const closeModal = modal.querySelector('.modal-close');
    const modalOverlay = modal.querySelector('.modal-overlay');
      
    const closeFunction = () => {
      modal.remove();
      document.head.querySelector('style:last-of-type').remove();
    };
      
    closeModal.addEventListener('click', closeFunction);
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeFunction();
    });
      
    // Time slot selection
    const timeSlots = modal.querySelectorAll('.time-slot');
    timeSlots.forEach(slot => {
      slot.addEventListener('click', () => {
        timeSlots.forEach(s => s.classList.remove('selected'));
        slot.classList.add('selected');
      });
    });
      
    // Add selected style
    const selectedStyle = document.createElement('style');
    selectedStyle.textContent = `
      .time-slot.selected {
        background: var(--accent);
        color: var(--black);
        border-color: var(--accent);
      }
    `;
    document.head.appendChild(selectedStyle);
  }
}
  
// Initialize premium portfolio when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.premiumPortfolio = new PremiumPortfolio();
});

// Export for global access
window.PremiumPortfolio = PremiumPortfolio;