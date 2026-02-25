// Contact Form Handler
class ContactHandler {
  constructor() {
    this.init();
  }

  init() {
    this.bindContactForm();
  }

  bindContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => this.handleContactSubmit(e));
    }
  }

  async handleContactSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const contactData = {
      id: Date.now(),
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
      date: new Date().toISOString(),
      read: false
    };

    try {
      // In a real implementation, this would send to your backend
      // For demo, we'll store in localStorage and simulate API call
      await this.simulateApiCall(contactData);
      
      // Add to admin panel messages
      if (window.adminPanel) {
        window.adminPanel.messages.unshift(contactData);
        window.adminPanel.saveData();
        window.adminPanel.logActivity(`New message from ${contactData.name}`);
      }
      
      // Show success message
      this.showSuccessMessage(contactData.name, contactData.email);
      contactForm.reset();
      
    } catch (error) {
      console.error('Error submitting contact form:', error);
      this.showErrorMessage('Failed to send message. Please try again.');
    }
  }

  simulateApiCall(data) {
    return new Promise((resolve) => {
      // Simulate network delay
      setTimeout(() => {
        // Store in localStorage for persistence
        let messages = JSON.parse(localStorage.getItem('contact-messages') || '[]');
        messages.push(data);
        localStorage.setItem('contact-messages', JSON.stringify(messages));
        resolve(data);
      }, 1000);
    });
  }

  showSuccessMessage(name, email) {
    const notification = this.createNotification(
      `Thank you ${name}! Your message has been received. I'll get back to you soon at ${email}`,
      'success'
    );
    document.body.appendChild(notification);
    this.removeNotificationAfterDelay(notification);
  }

  showErrorMessage(message) {
    const notification = this.createNotification(message, 'error');
    document.body.appendChild(notification);
    this.removeNotificationAfterDelay(notification);
  }

  createNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `contact-notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 1rem 1.5rem;
      border-radius: 8px;
      color: white;
      font-weight: 500;
      z-index: 1000;
      max-width: 400px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      animation: slideInRight 0.3s ease;
      ${type === 'success' ? 'background: #10b981;' : 'background: #ef4444;'}
    `;
    
    return notification;
  }

  removeNotificationAfterDelay(notification) {
    setTimeout(() => {
      notification.style.animation = 'slideOutRight 0.3s ease';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 5000);
  }
}

// Initialize contact handler
document.addEventListener('DOMContentLoaded', () => {
  window.contactHandler = new ContactHandler();
});

// Add notification animations
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
  @keyframes slideInRight {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  
  @keyframes slideOutRight {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
  }
  
  .contact-notification {
    animation: slideInRight 0.3s ease;
  }
`;
document.head.appendChild(notificationStyles);