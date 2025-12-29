# Harekrishna Sonography Centre Website

A complete full-stack web application for Harekrishna Sonography Centre featuring appointment booking, patient management, and service information.

## Project Structure

```
harekrishna-sonography-website/
├── frontend/                 # React.js frontend application
├── backend/                  # Node.js Express backend API
├── database/                 # Database schema and seeders
├── README.md                 # This file
└── docker-compose.yml        # Docker configuration for easy deployment
```

## Features

### Frontend (React.js)
- Modern responsive design matching brand colors (Orange & Green)
- Interactive appointment booking form
- Service information pages
- Doctor profile and credentials
- Contact information with Google Maps integration
- Patient portal for report viewing

### Backend (Node.js + Express)
- RESTful API for all operations
- JWT authentication for secure access
- Appointment booking system
- Patient management
- Report generation and storage
- Email notifications
- File upload for medical reports

### Database (SQLite/PostgreSQL)
- Patient records management
- Appointment scheduling
- Service categories and pricing
- User authentication and roles
- Medical reports storage

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Git

### Installation

1. **Clone and navigate to project:**
   ```bash
   cd harekrishna-sonography-website
   ```

2. **Install Frontend Dependencies:**
   ```bash
   cd frontend
   npm install
   ```

3. **Install Backend Dependencies:**
   ```bash
   cd ../backend
   npm install
   ```

4. **Setup Database:**
   ```bash
   npm run setup-db
   ```

5. **Start Development Servers:**

   **Backend (Terminal 1):**
   ```bash
   cd backend
   npm run dev
   ```

   **Frontend (Terminal 2):**
   ```bash
   cd frontend
   npm start
   ```

6. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - API Documentation: http://localhost:5000/api-docs

## Environment Variables

Create `.env` files in both frontend and backend directories:

### Backend `.env`:
```
NODE_ENV=development
PORT=5000
JWT_SECRET=your_jwt_secret_here
DATABASE_URL=sqlite:./database.db
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
FRONTEND_URL=http://localhost:3000
```

### Frontend `.env`:
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_GOOGLE_MAPS_KEY=your_google_maps_api_key
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/verify` - Verify JWT token

### Appointments
- `GET /api/appointments` - Get all appointments
- `POST /api/appointments` - Book new appointment
- `PUT /api/appointments/:id` - Update appointment
- `DELETE /api/appointments/:id` - Cancel appointment

### Patients
- `GET /api/patients` - Get all patients
- `POST /api/patients` - Create patient record
- `GET /api/patients/:id` - Get patient details
- `PUT /api/patients/:id` - Update patient

### Reports
- `GET /api/reports` - Get all reports
- `POST /api/reports` - Upload new report
- `GET /api/reports/:id` - Download report

## Development

### Frontend Technologies
- React.js 18
- React Router for navigation
- Axios for API calls
- Material-UI for components
- React Hook Form for form handling
- React Query for state management

### Backend Technologies
- Node.js with Express.js
- SQLite/PostgreSQL database
- Sequelize ORM
- JWT for authentication
- Multer for file uploads
- Nodemailer for emails
- Swagger for API documentation

## Deployment

### Production Build
```bash
# Build frontend
cd frontend
npm run build

# Start production server
cd ../backend
npm run start
```

### Docker Deployment
```bash
docker-compose up -d
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is proprietary software for Harekrishna Sonography Centre.

## Contact

- **Dr. Arvind A. Aghav**
- **Phone:** 9356115517, 8390584294
- **Email:** drarvind.radiology@gmail.com
- **Address:** Eklavya Chowk, In front of SBI Bank, Tembhurni Road, Jafrabad, District Jalna – 431206, Maharashtra, India

## Support

For technical support or feature requests, please contact the development team or create an issue in the project repository.
