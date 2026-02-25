// Admin Panel JavaScript with Supabase Integration
import { ProjectsService, MessagesService, AnalyticsService } from '../supabase.js';

class AdminPanel {
  constructor() {
    this.currentSection = 'dashboard';
    this.projects = [];
    this.messages = [];
    this.isLoading = false;
    this.init();
  }

  async init() {
    this.bindEvents();
    this.checkAuth();
    await this.loadDashboardData();
  }

  // Load dashboard data from Supabase
  async loadDashboardData() {
    try {
      this.showLoading();
      
      // Load projects and messages
      const [projectsData, messagesData, analyticsData] = await Promise.all([
        ProjectsService.getProjects(),
        MessagesService.getMessages(),
        AnalyticsService.getAnalytics()
      ]);
      
      this.projects = projectsData;
      this.messages = messagesData;
      
      this.updateDashboardStats(analyticsData);
      this.renderProjectsList();
      this.renderMessagesList();
      this.hideLoading();
      
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      this.showErrorMessage('Failed to load dashboard data');
      this.hideLoading();
    }
  }

  // Update dashboard statistics
  updateDashboardStats(analytics) {
    document.getElementById('total-projects').textContent = analytics.totalProjects || 0;
    document.getElementById('total-messages').textContent = analytics.totalMessages || 0;
    document.getElementById('total-views').textContent = analytics.totalViews || 0;
    document.getElementById('unique-visitors').textContent = analytics.uniqueVisitors || 0;
  }

  // Render projects list
  async renderProjectsList() {
    const projectsList = document.getElementById('projects-list');
    if (!projectsList) return;

    if (this.projects.length === 0) {
      projectsList.innerHTML = `
        <div class="empty-state">
          <i class="fas fa-folder-open"></i>
          <p>No projects yet</p>
          <button id="first-project-btn" class="btn btn-primary">Add Your First Project</button>
        </div>
      `;
      document.getElementById('first-project-btn')?.addEventListener('click', () => {
        this.openAddProjectModal();
      });
      return;
    }

    projectsList.innerHTML = `
      <div class="projects-grid">
        ${this.projects.map(project => `
          <div class="project-card" data-project-id="${project.id}">
            <div class="project-image">
              <img src="${project.image_url || 'placeholder.jpg'}" alt="${project.title}" onerror="this.src='placeholder.jpg'">
              ${project.featured ? '<span class="featured-badge">Featured</span>' : ''}
            </div>
            <div class="project-content">
              <h3>${project.title}</h3>
              <p class="project-category">${project.category}</p>
              <p class="project-description">${project.description?.substring(0, 100) || 'No description'}</p>
              <div class="project-actions">
                <button class="btn btn-secondary btn-sm" data-action="edit" data-id="${project.id}">
                  <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-danger btn-sm" data-action="delete" data-id="${project.id}">
                  <i class="fas fa-trash"></i> Delete
                </button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    // Add event listeners for edit and delete buttons
    projectsList.querySelectorAll('[data-action="edit"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const projectId = e.target.closest('[data-id]').dataset.id;
        this.editProject(projectId);
      });
    });

    projectsList.querySelectorAll('[data-action="delete"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const projectId = e.target.closest('[data-id]').dataset.id;
        this.deleteProject(projectId);
      });
    });
  }

  // Add new project
  async addProject(projectData) {
    try {
      this.showLoading();
      const newProject = await ProjectsService.addProject(projectData);
      this.projects.unshift(newProject);
      await this.renderProjectsList();
      this.showSuccessMessage('Project added successfully!');
      this.hideLoading();
      return newProject;
    } catch (error) {
      console.error('Error adding project:', error);
      this.showErrorMessage('Failed to add project: ' + error.message);
      this.hideLoading();
      throw error;
    }
  }

  // Edit project
  async editProject(projectId) {
    const project = this.projects.find(p => p.id === projectId);
    if (!project) return;

    // Open edit modal with project data
    this.openEditProjectModal(project);
  }

  // Update project
  async updateProject(projectId, projectData) {
    try {
      this.showLoading();
      const updatedProject = await ProjectsService.updateProject(projectId, projectData);
      const index = this.projects.findIndex(p => p.id === projectId);
      if (index !== -1) {
        this.projects[index] = updatedProject;
      }
      await this.renderProjectsList();
      this.showSuccessMessage('Project updated successfully!');
      this.hideLoading();
      return updatedProject;
    } catch (error) {
      console.error('Error updating project:', error);
      this.showErrorMessage('Failed to update project: ' + error.message);
      this.hideLoading();
      throw error;
    }
  }

  // Delete project
  async deleteProject(projectId) {
    if (!confirm('Are you sure you want to delete this project?')) return;

    try {
      this.showLoading();
      await ProjectsService.deleteProject(projectId);
      this.projects = this.projects.filter(p => p.id !== projectId);
      await this.renderProjectsList();
      this.showSuccessMessage('Project deleted successfully!');
      this.hideLoading();
    } catch (error) {
      console.error('Error deleting project:', error);
      this.showErrorMessage('Failed to delete project: ' + error.message);
      this.hideLoading();
    }
  }

  // Render messages list
  async renderMessagesList(filter = 'all') {
    const messagesList = document.getElementById('messages-list');
    if (!messagesList) return;

    let filteredMessages = this.messages;
    if (filter === 'unread') {
      filteredMessages = this.messages.filter(m => !m.read);
    } else if (filter === 'read') {
      filteredMessages = this.messages.filter(m => m.read);
    }

    if (filteredMessages.length === 0) {
      messagesList.innerHTML = `
        <div class="empty-state">
          <i class="fas fa-inbox"></i>
          <p>No messages found</p>
        </div>
      `;
      return;
    }

    messagesList.innerHTML = `
      <div class="messages-list">
        ${filteredMessages.map(message => `
          <div class="message-item ${message.read ? 'read' : 'unread'}" data-message-id="${message.id}">
            <div class="message-header">
              <h4>${message.name}</h4>
              <span class="message-date">${new Date(message.created_at).toLocaleDateString()}</span>
            </div>
            <p class="message-email">${message.email}</p>
            <p class="message-preview">${message.message.substring(0, 100)}...</p>
            <div class="message-actions">
              <button class="btn btn-secondary btn-sm" data-action="view-message" data-id="${message.id}">
                <i class="fas fa-eye"></i> View
              </button>
              ${!message.read ? `
                <button class="btn btn-success btn-sm" data-action="mark-read" data-id="${message.id}">
                  <i class="fas fa-check"></i> Mark Read
                </button>
              ` : ''}
              <button class="btn btn-danger btn-sm" data-action="delete-message" data-id="${message.id}">
                <i class="fas fa-trash"></i> Delete
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    // Add event listeners
    messagesList.querySelectorAll('[data-action="view-message"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const messageId = e.target.closest('[data-id]').dataset.id;
        this.viewMessage(messageId);
      });
    });

    messagesList.querySelectorAll('[data-action="mark-read"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const messageId = e.target.closest('[data-id]').dataset.id;
        this.markMessageAsRead(messageId);
      });
    });

    messagesList.querySelectorAll('[data-action="delete-message"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const messageId = e.target.closest('[data-id]').dataset.id;
        this.deleteMessage(messageId);
      });
    });
  }

  // View message details
  async viewMessage(messageId) {
    const message = this.messages.find(m => m.id === messageId);
    if (!message) return;

    const modal = document.getElementById('view-message-modal');
    const details = document.getElementById('message-details');
    
    details.innerHTML = `
      <div class="message-detail">
        <h3>${message.name}</h3>
        <div class="message-meta">
          <p><strong>Email:</strong> ${message.email}</p>
          ${message.project_type ? `<p><strong>Project Type:</strong> ${message.project_type}</p>` : ''}
          ${message.budget ? `<p><strong>Budget:</strong> ${message.budget}</p>` : ''}
          ${message.timeline ? `<p><strong>Timeline:</strong> ${message.timeline}</p>` : ''}
          <p><strong>Date:</strong> ${new Date(message.created_at).toLocaleString()}</p>
        </div>
        <div class="message-content">
          <h4>Message:</h4>
          <p>${message.message}</p>
        </div>
      </div>
    `;

    modal.classList.add('active');
    
    // Mark as read if not already read
    if (!message.read) {
      await this.markMessageAsRead(messageId);
    }
  }

  // Mark message as read
  async markMessageAsRead(messageId) {
    try {
      await MessagesService.markMessageAsRead(messageId);
      const message = this.messages.find(m => m.id === messageId);
      if (message) {
        message.read = true;
        message.read_at = new Date().toISOString();
      }
      this.renderMessagesList(); // Re-render to update UI
    } catch (error) {
      console.error('Error marking message as read:', error);
    }
  }

  // Delete message
  async deleteMessage(messageId) {
    if (!confirm('Are you sure you want to delete this message?')) return;

    try {
      await MessagesService.deleteMessage(messageId);
      this.messages = this.messages.filter(m => m.id !== messageId);
      this.renderMessagesList();
      this.showSuccessMessage('Message deleted successfully!');
    } catch (error) {
      console.error('Error deleting message:', error);
      this.showErrorMessage('Failed to delete message: ' + error.message);
    }
  }

  // Bind all event listeners
  bindEvents() {
    // Access admin button
    const accessBtn = document.getElementById('access-admin-btn');
    if (accessBtn) {
      accessBtn.addEventListener('click', () => this.handleAccessAdmin());
    }

    // Logout button
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => this.handleLogout());
    }

    // Navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => this.handleNavigation(e));
    });

    // Quick actions
    const quickActions = document.querySelectorAll('.quick-action-btn');
    quickActions.forEach(button => {
      button.addEventListener('click', (e) => this.handleQuickAction(e));
    });

    // Project management
    const addProjectBtn = document.getElementById('add-project-btn');
    const firstProjectBtn = document.getElementById('first-project-btn');
    const projectForm = document.getElementById('project-form');
    
    if (addProjectBtn) {
      addProjectBtn.addEventListener('click', () => this.openAddProjectModal());
    }
    
    if (firstProjectBtn) {
      firstProjectBtn.addEventListener('click', () => this.openAddProjectModal());
    }
    
    if (projectForm) {
      projectForm.addEventListener('submit', (e) => this.handleProjectFormSubmit(e));
    }

    // Modal controls
    const modalCloseButtons = document.querySelectorAll('.modal-close');
    const modalCancelButtons = document.querySelectorAll('[data-action="cancel"]');
    
    modalCloseButtons.forEach(button => {
      button.addEventListener('click', () => this.closeModal());
    });
    
    modalCancelButtons.forEach(button => {
      button.addEventListener('click', () => this.closeModal());
    });

    // Message filters
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
      button.addEventListener('click', (e) => this.handleMessageFilter(e));
    });
  }

  // Handle access admin
  handleAccessAdmin() {
    // Simple authentication for demo purposes
    localStorage.setItem('admin-authenticated', 'true');
    this.showDashboard();
  }

  // Check authentication
  checkAuth() {
    const isAuthenticated = localStorage.getItem('admin-authenticated');
    if (isAuthenticated) {
      this.showDashboard();
    } else {
      this.showLoginScreen();
    }
  }

  // Show dashboard
  showDashboard() {
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('admin-dashboard').classList.remove('hidden');
  }

  // Show login screen
  showLoginScreen() {
    document.getElementById('login-screen').classList.remove('hidden');
    document.getElementById('admin-dashboard').classList.add('hidden');
  }

  // Handle logout
  handleLogout() {
    localStorage.removeItem('admin-authenticated');
    this.showLoginScreen();
  }

  // Handle navigation
  handleNavigation(e) {
    e.preventDefault();
    const section = e.target.closest('.nav-link').dataset.section;
    this.switchSection(section);
  }

  // Switch section
  switchSection(sectionName) {
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
    });
    document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');
    
    // Update active content section
    document.querySelectorAll('.content-section').forEach(section => {
      section.classList.remove('active');
    });
    document.getElementById(`${sectionName}-section`).classList.add('active');
    
    // Update title
    const titles = {
      dashboard: 'Dashboard',
      projects: 'Projects Management',
      messages: 'Messages',
      analytics: 'Analytics',
      settings: 'Settings'
    };
    document.getElementById('current-section-title').textContent = titles[sectionName] || sectionName;
    
    this.currentSection = sectionName;
  }

  // Handle quick action
  handleQuickAction(e) {
    const action = e.target.closest('.quick-action-btn').dataset.action;
    switch (action) {
      case 'add-project':
        this.openAddProjectModal();
        break;
      case 'view-messages':
        this.switchSection('messages');
        break;
      case 'view-analytics':
        this.switchSection('analytics');
        break;
      case 'edit-settings':
        this.switchSection('settings');
        break;
    }
  }

  // Open add project modal
  openAddProjectModal() {
    const modal = document.getElementById('add-project-modal');
    const form = document.getElementById('project-form');
    
    // Reset form
    if (form) {
      form.reset();
      document.getElementById('project-id').value = '';
    }
    
    modal.classList.add('active');
  }

  // Open edit project modal
  openEditProjectModal(project) {
    const modal = document.getElementById('add-project-modal');
    const form = document.getElementById('project-form');
    
    // Populate form with project data
    if (form) {
      document.getElementById('project-id').value = project.id;
      document.getElementById('project-title').value = project.title;
      document.getElementById('project-description').value = project.description || '';
      document.getElementById('project-category').value = project.category;
      document.getElementById('project-featured').checked = project.featured || false;
    }
    
    modal.classList.add('active');
  }

  // Close modal
  closeModal() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
      modal.classList.remove('active');
    });
  }

  // Handle project form submit
  async handleProjectFormSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    
    const projectData = {
      title: formData.get('title'),
      description: formData.get('description'),
      category: formData.get('category'),
      featured: formData.get('featured') === 'on',
      image_url: formData.get('image_url') || null
    };
    
    const projectId = formData.get('id');
    
    try {
      if (projectId) {
        // Update existing project
        await this.updateProject(projectId, projectData);
      } else {
        // Add new project
        await this.addProject(projectData);
      }
      this.closeModal();
    } catch (error) {
      console.error('Error submitting project form:', error);
    }
  }

  // Handle message filter
  handleMessageFilter(e) {
    const filter = e.target.dataset.filter;
    
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.remove('active');
    });
    e.target.classList.add('active');
    
    // Render messages with filter
    this.renderMessagesList(filter);
  }

  // Show loading indicator
  showLoading() {
    this.isLoading = true;
    // Add loading overlay or indicator
    document.body.classList.add('loading');
  }

  // Hide loading indicator
  hideLoading() {
    this.isLoading = false;
    document.body.classList.remove('loading');
  }

  // Show success message
  showSuccessMessage(message) {
    this.showNotification(message, 'success');
  }

  // Show error message
  showErrorMessage(message) {
    this.showNotification(message, 'error');
  }

  // Show notification
  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
      <span>${message}</span>
      <button class="notification-close">&times;</button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 3000);
    
    // Close button handler
    notification.querySelector('.notification-close').addEventListener('click', () => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    });
  }
}

// Initialize admin panel when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.adminPanel = new AdminPanel();
});