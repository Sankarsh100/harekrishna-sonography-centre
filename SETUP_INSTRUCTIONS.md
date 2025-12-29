# 🏥 Harekrishna Sonography Centre - Local Development Setup

## Quick Start Guide

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Git
- VS Code (recommended)

### 1. Project Structure
```
harekrishna-sonography-website/
├── backend/          # Node.js Express API
├── frontend/         # React.js application  
├── database/         # Database schemas
├── README.md         # Project documentation
└── docker-compose.yml # Docker setup
```

### 2. Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd harekrishna-sonography-website/backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Setup environment variables:**
   - Copy `.env` file and update with your values
   - Update email credentials for notifications
   - Set JWT secret for production

4. **Setup database:**
   ```bash
   npm run setup-db
   ```

5. **Start development server:**
   ```bash
   npm run dev
   ```

6. **Backend will be available at:**
   - API: http://localhost:5000
   - Documentation: http://localhost:5000/api-docs

### 3. Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd harekrishna-sonography-website/frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Update environment variables:**
   - Copy `.env` file and update API URL if needed
   - Add Google Maps API key for location features

4. **Start development server:**
   ```bash
   npm start
   ```

5. **Frontend will be available at:**
   - Website: http://localhost:3000

### 4. VS Code Setup

**Recommended Extensions:**
- ES7+ React/Redux/React-Native snippets
- Thunder Client (for API testing)
- Prettier - Code formatter
- ESLint
- Auto Rename Tag
- Bracket Pair Colorizer

**Workspace Settings (create .vscode/settings.json):**
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "emmet.includeLanguages": {
    "javascript": "javascriptreact"
  },
  "files.associations": {
    "*.js": "javascriptreact"
  }
}
```

### 5. Development Workflow

1. **Start both servers:**
   ```bash
   # Terminal 1 - Backend
   cd backend && npm run dev
   
   # Terminal 2 - Frontend
   cd frontend && npm start
   ```

2. **Default Login Credentials:**
   - Email: drarvind.radiology@gmail.com
   - Password: admin123

3. **API Testing:**
   - Use Thunder Client in VS Code
   - Or visit http://localhost:5000/api-docs for Swagger UI

### 6. Key Features Included

#### Backend API:
- ✅ JWT Authentication
- ✅ User Management (Admin/Doctor/Patient roles)
- ✅ Appointment Booking System
- ✅ Patient Records Management
- ✅ Service Management
- ✅ Report Generation
- ✅ File Upload Support
- ✅ Email Notifications
- ✅ API Documentation (Swagger)

#### Frontend React App:
- ✅ Material-UI Components
- ✅ Brand Colors (Orange & Green)
- ✅ Responsive Design
- ✅ Appointment Booking Form
- ✅ User Authentication
- ✅ Dashboard Interface
- ✅ Service Information Pages
- ✅ Contact Forms

### 7. Environment Variables

#### Backend (.env):
```
NODE_ENV=development
PORT=5000
JWT_SECRET=your_jwt_secret
DATABASE_URL=sqlite:./database.db
EMAIL_USER=drarvind.radiology@gmail.com
EMAIL_PASS=your_app_password
FRONTEND_URL=http://localhost:3000
```

#### Frontend (.env):
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_GOOGLE_MAPS_KEY=your_maps_key
```

### 8. Production Deployment

#### Using Docker:
```bash
docker-compose up -d
```

#### Manual Deployment:
```bash
# Build frontend
cd frontend && npm run build

# Start backend in production
cd backend && npm start
```

### 9. Common Issues & Solutions

**Backend won't start:**
- Check if port 5000 is available
- Verify Node.js version (v16+)
- Run `npm run setup-db` if database errors

**Frontend won't connect to API:**
- Verify backend is running on port 5000
- Check REACT_APP_API_URL in frontend .env
- Check CORS settings in backend

**Database errors:**
- Delete database.db file and run setup again
- Check write permissions in backend directory

### 10. File Structure Details

#### Backend Structure:
```
backend/
├── src/
│   ├── controllers/     # API logic
│   ├── models/         # Database models
│   ├── routes/         # API endpoints
│   ├── middleware/     # Auth & validation
│   ├── config/         # Database config
│   └── utils/          # Helper functions
├── uploads/            # File storage
└── package.json
```

#### Frontend Structure:
```
frontend/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/         # Page components
│   ├── services/      # API calls
│   ├── context/       # React context
│   ├── hooks/         # Custom hooks
│   └── utils/         # Helper functions
└── public/            # Static assets
```

### 11. Next Steps

1. **Customize branding** - Update colors, logos, and content
2. **Add payment integration** - Razorpay/Stripe for online payments
3. **SMS notifications** - Integrate SMS service for appointment reminders
4. **Reports** - Add PDF generation for medical reports
5. **Analytics** - Add Google Analytics or similar
6. **PWA** - Enable Progressive Web App features
7. **Testing** - Add unit and integration tests

### 12. Support

For technical support:
- Check the API documentation at /api-docs
- Review console logs for error messages
- Ensure all environment variables are set correctly

Happy coding! 🚀

---
**Harekrishna Sonography Centre**  
Dr. Arvind A. Aghav  
Phone: 9356115517, 8390584294  
Email: drarvind.radiology@gmail.com
