// API Mock for Admin Panel Integration
// This simulates what a real backend API would provide

class AdminAPI {
  static async login(username, password) {
    // Simulate API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (username === 'admin' && password === 'rasheequ123') {
          resolve({
            success: true,
            token: 'admin-jwt-token',
            user: { id: 1, name: 'Rasheequ', email: 'rasheequ.designs@gmail.com' }
          });
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 800);
    });
  }

  static async getProjects() {
    return new Promise((resolve) => {
      setTimeout(() => {
        const projects = JSON.parse(localStorage.getItem('admin-projects') || '[]');
        resolve(projects);
      }, 500);
    });
  }

  static async addProject(projectData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const projects = JSON.parse(localStorage.getItem('admin-projects') || '[]');
        const newProject = {
          id: Date.now(),
          ...projectData,
          date: new Date().toISOString()
        };
        projects.push(newProject);
        localStorage.setItem('admin-projects', JSON.stringify(projects));
        resolve(newProject);
      }, 800);
    });
  }

  static async updateProject(projectId, projectData) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const projects = JSON.parse(localStorage.getItem('admin-projects') || '[]');
        const projectIndex = projects.findIndex(p => p.id === projectId);
        
        if (projectIndex === -1) {
          reject(new Error('Project not found'));
          return;
        }
        
        projects[projectIndex] = {
          ...projects[projectIndex],
          ...projectData,
          updatedAt: new Date().toISOString()
        };
        
        localStorage.setItem('admin-projects', JSON.stringify(projects));
        resolve(projects[projectIndex]);
      }, 800);
    });
  }

  static async deleteProject(projectId) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const projects = JSON.parse(localStorage.getItem('admin-projects') || '[]');
        const project = projects.find(p => p.id === projectId);
        
        if (!project) {
          reject(new Error('Project not found'));
          return;
        }
        
        const filteredProjects = projects.filter(p => p.id !== projectId);
        localStorage.setItem('admin-projects', JSON.stringify(filteredProjects));
        resolve({ success: true, deletedId: projectId });
      }, 800);
    });
  }

  static async getMessages(filter = 'all') {
    return new Promise((resolve) => {
      setTimeout(() => {
        let messages = JSON.parse(localStorage.getItem('admin-messages') || '[]');
        
        // Add some sample messages if none exist
        if (messages.length === 0) {
          messages = [
            {
              id: 1,
              name: 'John Smith',
              email: 'john@example.com',
              message: 'I\'m interested in your logo design services. Can you provide a quote?',
              date: new Date(Date.now() - 86400000).toISOString(),
              read: false
            },
            {
              id: 2,
              name: 'Sarah Johnson',
              email: 'sarah@company.com',
              message: 'Looking for a complete brand identity package for our startup.',
              date: new Date(Date.now() - 172800000).toISOString(),
              read: true
            },
            {
              id: 3,
              name: 'Mike Wilson',
              email: 'mike@creative.co',
              message: 'Do you work with international clients? I\'m based in Dubai.',
              date: new Date(Date.now() - 259200000).toISOString(),
              read: false
            }
          ];
          localStorage.setItem('admin-messages', JSON.stringify(messages));
        }
        
        // Apply filter
        if (filter === 'unread') {
          messages = messages.filter(m => !m.read);
        } else if (filter === 'read') {
          messages = messages.filter(m => m.read);
        }
        
        resolve(messages);
      }, 500);
    });
  }

  static async markMessageAsRead(messageId) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const messages = JSON.parse(localStorage.getItem('admin-messages') || '[]');
        const message = messages.find(m => m.id === messageId);
        
        if (!message) {
          reject(new Error('Message not found'));
          return;
        }
        
        message.read = true;
        message.readAt = new Date().toISOString();
        localStorage.setItem('admin-messages', JSON.stringify(messages));
        resolve(message);
      }, 300);
    });
  }

  static async getAnalytics() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          totalViews: 1247,
          uniqueVisitors: 856,
          pageViews: {
            '/': 420,
            '/about': 280,
            '/work': 320,
            '/contact': 227
          },
          referralSources: {
            'Direct': 45,
            'Social Media': 30,
            'Search': 20,
            'Other': 5
          },
          topCountries: [
            { country: 'India', visitors: 340 },
            { country: 'USA', visitors: 180 },
            { country: 'UK', visitors: 120 },
            { country: 'UAE', visitors: 95 },
            { country: 'Canada', visitors: 80 }
          ]
        });
      }, 1000);
    });
  }

  static async getStats() {
    return new Promise((resolve) => {
      setTimeout(() => {
        const projects = JSON.parse(localStorage.getItem('admin-projects') || '[]');
        const messages = JSON.parse(localStorage.getItem('admin-messages') || '[]');
        
        resolve({
          totalProjects: projects.length,
          totalMessages: messages.length,
          unreadMessages: messages.filter(m => !m.read).length,
          totalViews: 1247,
          uniqueVisitors: 856
        });
      }, 500);
    });
  }

  static async updateSettings(settings) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const currentSettings = JSON.parse(localStorage.getItem('admin-settings') || '{}');
        const updatedSettings = { ...currentSettings, ...settings };
        localStorage.setItem('admin-settings', JSON.stringify(updatedSettings));
        resolve(updatedSettings);
      }, 800);
    });
  }

  // Simulate real-time updates
  static subscribeToUpdates(callback) {
    // In a real app, this would use WebSocket or Server-Sent Events
    const interval = setInterval(() => {
      // Check for new messages
      const messages = JSON.parse(localStorage.getItem('admin-messages') || '[]');
      const unreadCount = messages.filter(m => !m.read).length;
      
      callback({
        type: 'MESSAGES_UPDATE',
        unreadCount
      });
    }, 5000);

    // Return cleanup function
    return () => clearInterval(interval);
  }
}

// Export for use in admin panel
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AdminAPI;
}