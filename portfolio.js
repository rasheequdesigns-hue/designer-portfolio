// Main Portfolio Page JavaScript with Supabase Integration
import { ProjectsService } from './supabase.js';

class PortfolioApp {
  constructor() {
    this.projects = [];
    this.filteredProjects = [];
    this.currentCategory = 'all';
    this.isLoading = false;
    this.init();
  }

  async init() {
    this.setupEventListeners();
    await this.loadProjects();
    this.setupIntersectionObserver();
    this.setupScrollEffects();
    this.updateCurrentYear();
  }

  setupEventListeners() {
    // Category filtering
    const categoryTags = document.querySelectorAll('.category-tag');
    categoryTags.forEach(tag => {
      tag.addEventListener('click', (e) => {
        this.filterProjects(e.target.dataset.category);
      });
    });

    // Project expansion
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('expand-project')) {
        this.expandProject(e.target.closest('.portfolio-item'));
      }
      
      if (e.target.classList.contains('close-project')) {
        this.closeProject(e.target.closest('.project-details'));
      }
    });

    // Form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
    }

    // Navigation smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  async loadProjects() {
    try {
      this.showLoading();
      this.projects = await ProjectsService.getProjects();
      this.filteredProjects = [...this.projects];
      this.renderProjects();
      this.hideLoading();
    } catch (error) {
      console.error('Failed to load projects:', error);
      this.showErrorMessage('Failed to load projects. Please try again later.');
      this.hideLoading();
    }
  }

  renderProjects() {
    const portfolioGrid = document.querySelector('.portfolio-grid');
    if (!portfolioGrid) return;

    if (this.filteredProjects.length === 0) {
      portfolioGrid.innerHTML = `
        <div class="no-projects">
          <h3>No projects found</h3>
          <p>Check back later for new work</p>
        </div>
      `;
      return;
    }

    portfolioGrid.innerHTML = this.filteredProjects.map((project, index) => `
      <div class="portfolio-item animate-stagger ${project.featured ? 'featured' : ''}" 
           style="--stagger-delay: ${index + 1};" 
           data-category="${project.category}"
           data-project-id="${project.id}">
        <div class="project-interaction">
          <button class="expand-project">↗</button>
        </div>
        ${project.featured ? '<div class="project-badge">Featured</div>' : ''}
        <img src="${project.image_url || 'images/placeholder.jpg'}" 
             alt="${project.title}" 
             class="portfolio-img"
             loading="lazy">
        <div class="portfolio-overlay">
          <div class="portfolio-category">${this.formatCategory(project.category)}</div>
          <h3>${project.title}</h3>
          <p class="text-secondary">${project.description?.substring(0, 100) || 'Project details coming soon...'}</p>
          ${project.tags && project.tags.length > 0 ? `
            <div class="project-tags">
              ${project.tags.slice(0, 2).map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
          ` : ''}
        </div>
        <div class="project-details">
          <button class="close-project">×</button>
          <div class="project-content">
            <div class="project-header">
              <h2 class="project-title">${project.title}</h2>
              ${project.featured ? '<div class="project-featured-badge">Featured Project</div>' : ''}
            </div>
            <p class="project-description">${project.description || 'Detailed project information coming soon.'}</p>
            
            ${project.tags && project.tags.length > 0 ? `
              <div class="project-meta">
                ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
              </div>
            ` : ''}
            
            ${project.client || project.year ? `
              <div class="project-info">
                ${project.client ? `<div class="info-item"><strong>Client:</strong> ${project.client}</div>` : ''}
                ${project.year ? `<div class="info-item"><strong>Year:</strong> ${project.year}</div>` : ''}
                ${project.category ? `<div class="info-item"><strong>Category:</strong> ${this.formatCategory(project.category)}</div>` : ''}
              </div>
            ` : ''}
            
            ${project.impact ? `
              <div class="project-impact">
                <h4>Project Impact</h4>
                <p>${project.impact}</p>
              </div>
            ` : ''}
            
            ${project.link ? `
              <div class="project-link">
                <a href="${project.link}" target="_blank" class="btn btn-secondary">View Project</a>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    `).join('');
  }

  filterProjects(category) {
    this.currentCategory = category;
    
    // Update active category
    document.querySelectorAll('.category-tag').forEach(tag => {
      tag.classList.remove('active');
    });
    document.querySelector(`[data-category="${category}"]`).classList.add('active');
    
    // Filter projects
    if (category === 'all') {
      this.filteredProjects = [...this.projects];
    } else {
      this.filteredProjects = this.projects.filter(project => project.category === category);
    }
    
    this.renderProjects();
  }

  expandProject(projectElement) {
    const projectDetails = projectElement.querySelector('.project-details');
    if (projectDetails) {
      projectDetails.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  closeProject(projectDetails) {
    if (projectDetails) {
      projectDetails.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  async handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    try {
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;
      
      const messageData = {
        name: formData.get('name'),
        email: formData.get('email'),
        projectType: formData.get('projectType'),
        budget: formData.get('budget'),
        timeline: formData.get('timeline'),
        message: formData.get('message')
      };
      
      // Validate required fields
      if (!messageData.name || !messageData.email || !messageData.message) {
        throw new Error('Please fill in all required fields');
      }
      
      // Validate email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(messageData.email)) {
        throw new Error('Please enter a valid email address');
      }
      
      // Send to database
      await MessagesService.addMessage(messageData);
      
      // Show success message
      this.showSuccessMessage('Thank you! Your message has been sent successfully.');
      form.reset();
      
    } catch (error) {
      console.error('Form submission error:', error);
      this.showErrorMessage(error.message || 'Failed to send message. Please try again.');
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  }

  formatCategory(category) {
    const categories = {
      'branding': 'Brand Identity',
      'print': 'Print Design',
      'digital': 'Digital Design',
      'social': 'Social Impact',
      'web': 'Web Design',
      'packaging': 'Packaging Design'
    };
    return categories[category] || category;
  }

  setupIntersectionObserver() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    // Observe all sections and animated elements
    document.querySelectorAll('section, .animate-stagger, .animate-fade-in').forEach(el => {
      observer.observe(el);
    });
  }

  setupScrollEffects() {
    let lastScrollTop = 0;
    const header = document.querySelector('.site-header');
    
    window.addEventListener('scroll', () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      
      if (header) {
        if (scrollTop > lastScrollTop && scrollTop > 100) {
          header.style.transform = 'translateY(-100%)';
        } else {
          header.style.transform = 'translateY(0)';
        }
      }
      
      lastScrollTop = scrollTop;
    }, { passive: true });
  }

  showLoading() {
    this.isLoading = true;
    // Add loading indicator to portfolio grid
    const portfolioGrid = document.querySelector('.portfolio-grid');
    if (portfolioGrid) {
      portfolioGrid.innerHTML = `
        <div class="loading-projects">
          <div class="spinner"></div>
          <p>Loading projects...</p>
        </div>
      `;
    }
  }

  hideLoading() {
    this.isLoading = false;
  }

  showErrorMessage(message) {
    // Create error notification
    const errorDiv = document.createElement('div');
    errorDiv.className = 'notification error';
    errorDiv.innerHTML = `
      <span>${message}</span>
      <button class="close-notification">&times;</button>
    `;
    document.body.appendChild(errorDiv);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      if (errorDiv.parentNode) {
        errorDiv.parentNode.removeChild(errorDiv);
      }
    }, 5000);
    
    // Close button handler
    errorDiv.querySelector('.close-notification').addEventListener('click', () => {
      if (errorDiv.parentNode) {
        errorDiv.parentNode.removeChild(errorDiv);
      }
    });
  }

  showSuccessMessage(message) {
    // Create success notification
    const successDiv = document.createElement('div');
    successDiv.className = 'notification success';
    successDiv.innerHTML = `
      <span>${message}</span>
      <button class="close-notification">&times;</button>
    `;
    document.body.appendChild(successDiv);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
      if (successDiv.parentNode) {
        successDiv.parentNode.removeChild(successDiv);
      }
    }, 3000);
    
    // Close button handler
    successDiv.querySelector('.close-notification').addEventListener('click', () => {
      if (successDiv.parentNode) {
        successDiv.parentNode.removeChild(successDiv);
      }
    });
  }

  updateCurrentYear() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
    }
  }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.portfolioApp = new PortfolioApp();
});

// Export for potential reuse
export default PortfolioApp;