# Designer Portfolio with Supabase Integration

## Overview
This is a modern graphic designer portfolio website with dynamic project management through Supabase database integration. The portfolio features a clean, contemporary design with smooth animations and responsive layout.

## Features

### Main Portfolio Page
- Modern, responsive design with contemporary aesthetics
- Dynamic project loading from Supabase database
- Project filtering by category (Branding, Print Design, Digital, Web Design)
- Project detail modals with expandable information
- Contact form with database integration
- Smooth animations and scroll effects
- Mobile-responsive layout

### Admin Panel
- Secure admin dashboard for project management
- Add, edit, and delete projects
- View and manage contact messages
- Dashboard analytics and statistics
- Real-time data synchronization with Supabase

## Technology Stack
- **Frontend**: HTML5, CSS3, JavaScript (ES6+ modules)
- **Database**: Supabase (PostgreSQL)
- **Fonts**: Google Fonts (Inter)
- **Icons**: Font Awesome
- **Hosting**: Any static hosting platform

## Setup Instructions

### 1. Database Setup (Supabase)
1. Create a Supabase account at [supabase.com](https://supabase.com)
2. Create a new project
3. Run the SQL schema from `database-schema.sql` in the Supabase SQL editor
4. Note your project URL and API keys

### 2. Configuration
Update the Supabase configuration in `supabase.js`:
```javascript
const SUPABASE_URL = 'your-supabase-url';
const SUPABASE_ANON_KEY = 'your-anon-key';
```

### 3. Project Structure
```
designer-portfolio/
├── index.html          # Main portfolio page
├── portfolio.css       # Main stylesheet
├── portfolio.js        # Main JavaScript
├── supabase.js         # Supabase integration
├── database-schema.sql # Database schema
├── admin/              # Admin panel
│   ├── index.html
│   ├── admin.css
│   ├── admin.js
│   └── api.js
└── images/             # Project images
```

## Usage

### For Visitors
- Browse projects through the portfolio grid
- Filter projects by category
- View detailed project information
- Contact through the contact form
- Responsive design works on all devices

### For Admin
1. Navigate to `/admin` directory
2. Click "Access Admin Panel" 
3. Manage projects:
   - Add new projects with title, description, category, image
   - Edit existing projects
   - Delete projects
   - Mark featured projects
4. Manage messages from contact form
5. View dashboard statistics

## Database Schema

### Projects Table
```sql
projects (
  id UUID PRIMARY KEY,
  created_at TIMESTAMP,
  updated_at TIMESTAMP,
  title TEXT,
  description TEXT,
  category TEXT,
  image_url TEXT,
  featured BOOLEAN,
  tags TEXT[],
  client TEXT,
  year INTEGER,
  link TEXT,
  impact TEXT
)
```

### Messages Table
```sql
messages (
  id UUID PRIMARY KEY,
  created_at TIMESTAMP,
  read_at TIMESTAMP,
  name TEXT,
  email TEXT,
  project_type TEXT,
  budget TEXT,
  timeline TEXT,
  message TEXT,
  read BOOLEAN
)
```

## Customization

### Styling
- Modify `portfolio.css` for design changes
- Update color variables in `:root`
- Adjust responsive breakpoints as needed

### Content
- Update personal information in HTML files
- Modify project categories in JavaScript
- Customize contact form fields

### Database
- Add new fields to database schema
- Update corresponding JavaScript services
- Modify admin panel forms

## Deployment

### Static Hosting Options
- **Netlify**: Drag and drop the folder
- **Vercel**: Connect GitHub repository
- **GitHub Pages**: Push to gh-pages branch
- **Firebase Hosting**: Use Firebase CLI

### Environment Variables
Set the following environment variables for production:
```
SUPABASE_URL=your-production-url
SUPABASE_ANON_KEY=your-production-key
```

## Development

### Local Development
1. Start local server: `npx serve . -p 8000`
2. Open `http://localhost:8000`
3. For admin panel: `http://localhost:8000/admin`

### Testing
- Test responsive design on different screen sizes
- Verify form submissions work correctly
- Check database connections
- Test admin panel functionality

## Performance Optimization
- Lazy loading for images
- Efficient CSS animations
- Optimized JavaScript bundles
- Database query optimization
- Caching strategies

## Security Considerations
- Use environment variables for API keys
- Implement proper authentication for admin panel
- Validate all form inputs
- Use HTTPS in production
- Regular security updates

## Support
For issues or questions, please contact the developer or check the documentation.

## License
This project is for personal/portfolio use. Feel free to customize and modify for your needs.