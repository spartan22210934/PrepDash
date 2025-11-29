# Interview Preparation & Tracking Platform

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) application for job interview preparation and tracking. This platform helps candidates manage their interview preparation, track progress, upload resumes, access course curriculum, and take practice tests.

## 🚀 Features

### Frontend Features

- **Dashboard**
  - Search bar for companies and roles
  - Summary cards showing:
    - Recent Interviews count
    - Upcoming Mock interview date
    - Latest test score
  - Interview cards with filtering (role, date range, package)
  - Add new interview functionality

- **Interview Detail Page**
  - Tabs for Topics Required, Past Questions, and Candidate Notes
  - Topic checklist with importance labels (Core, Optional)
  - Action buttons: "Start Full Mock", "Practice Rounds", "Complete PAQ"
  - Add and manage past interview questions

- **Resume Manager**
  - Drag & drop resume upload
  - Create new resume
  - AI suggestions with "Improve phrasing" and "Apply suggestion" functionality
  - LinkedIn import (UI ready)
  - Progress tracker

- **Course Curriculum**
  - Modules: Arrays & Hashing, Advanced DS, System Design, etc.
  - Completion tracking (e.g., 5/8 completed)
  - Watch video buttons
  - Progress visualization

- **Test Interface**
  - Aptitude round with timer
  - Progress bar
  - MCQ layout with selected answers
  - Score breakdown and performance analysis
  - Strengths and weaknesses identification
  - Recommended learning path

### Backend Features

- **Authentication**
  - JWT-based login/logout
  - User registration
  - Role-based access (Admin/User)

- **API Endpoints**
  - `/api/auth` - Authentication routes
  - `/api/users` - User management (Admin only)
  - `/api/interviews` - Interview CRUD operations
  - `/api/resumes` - Resume upload and management
  - `/api/curriculum` - Course curriculum and progress
  - `/api/tests` - Test submission and results

- **Models**
  - User (with role-based access)
  - Interview (with topics, questions, notes)
  - Resume (with AI suggestions)
  - Curriculum (with progress tracking)
  - TestResult (with analysis)

## 🛠️ Tech Stack

### Frontend
- **React.js** 18.2.0 - UI library
- **React Router** 6.20.1 - Routing
- **Tailwind CSS** 3.3.6 - Styling
- **Axios** 1.6.2 - HTTP client
- **Vite** 5.0.8 - Build tool

### Backend
- **Node.js** - Runtime environment
- **Express.js** 4.18.2 - Web framework
- **MongoDB** - Database
- **Mongoose** 8.0.3 - ODM
- **JWT** 9.0.2 - Authentication
- **bcryptjs** 2.4.3 - Password hashing
- **Multer** 1.4.5 - File uploads

## 📁 Project Structure

```
project-root/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   └── PrivateRoute.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── InterviewDetail.jsx
│   │   │   ├── AddInterview.jsx
│   │   │   ├── ResumeManager.jsx
│   │   │   ├── Curriculum.jsx
│   │   │   ├── TestInterface.jsx
│   │   │   └── TestResult.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── interviewController.js
│   │   ├── resumeController.js
│   │   ├── curriculumController.js
│   │   └── testController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Interview.js
│   │   ├── Resume.js
│   │   ├── Curriculum.js
│   │   └── TestResult.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── interviewRoutes.js
│   │   ├── resumeRoutes.js
│   │   ├── curriculumRoutes.js
│   │   └── testRoutes.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── uploads/
│   │   └── resumes/
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── README.md
```

## 🚦 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd todo-app-list
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your configuration:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/interview-prep
   JWT_SECRET=your_jwt_secret_key_here_change_in_production
   JWT_EXPIRE=30d
   NODE_ENV=development
   ```

4. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start MongoDB**
   - Make sure MongoDB is running on your system
   - Or use MongoDB Atlas connection string in `.env`

2. **Start Backend Server**
   ```bash
   cd backend
   npm start
   # or for development with auto-reload
   npm run dev
   ```
   Backend will run on `http://localhost:5000`

3. **Start Frontend Development Server**
   ```bash
   cd frontend
   npm run dev
   ```
   Frontend will run on `http://localhost:3000`

4. **Access the Application**
   - Open your browser and navigate to `http://localhost:3000`
   - Register a new account or login

## 📝 API Documentation

### Authentication Endpoints

- `POST /api/auth/register` - Register new user
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```

- `POST /api/auth/login` - Login user
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```

- `POST /api/auth/logout` - Logout user (requires auth)
- `GET /api/auth/me` - Get current user (requires auth)

### Interview Endpoints

- `GET /api/interviews` - Get all interviews (with filters: role, dateFrom, dateTo, package)
- `GET /api/interviews/:id` - Get single interview
- `POST /api/interviews` - Create new interview
- `PUT /api/interviews/:id` - Update interview
- `DELETE /api/interviews/:id` - Delete interview

### Resume Endpoints

- `POST /api/resumes/upload` - Upload resume (multipart/form-data)
- `GET /api/resumes` - Get all resumes for user
- `GET /api/resumes/:id` - Get single resume
- `POST /api/resumes/:id/suggestions` - Add AI suggestions
- `PUT /api/resumes/:id/suggestions/:suggestionId` - Apply suggestion
- `PUT /api/resumes/:id/progress` - Update resume progress

### Curriculum Endpoints

- `GET /api/curriculum` - Get all curriculum modules with progress
- `GET /api/curriculum/:id` - Get single module
- `PUT /api/curriculum/:id/progress` - Update module progress
- `POST /api/curriculum` - Create module (Admin only)

### Test Endpoints

- `POST /api/tests` - Submit test results
- `GET /api/tests` - Get all test results (with optional testType filter)
- `GET /api/tests/latest` - Get latest test score
- `GET /api/tests/:id` - Get single test result

### User Endpoints (Admin Only)

- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get single user

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication. After successful login/registration, a token is stored in localStorage and automatically included in API requests.

### Protected Routes
All routes except `/api/auth/register` and `/api/auth/login` require authentication. Include the token in the Authorization header:
```
Authorization: Bearer <token>
```

### Role-Based Access
- **User**: Can access their own data (interviews, resumes, tests)
- **Admin**: Can access all users' data via `/api/users` endpoints

## 🎨 Frontend Routes

- `/` - Dashboard
- `/login` - Login page
- `/register` - Registration page
- `/interviews/:id` - Interview detail page
- `/interviews/new` - Add new interview
- `/resumes` - Resume manager
- `/curriculum` - Course curriculum
- `/tests` - Test interface
- `/tests/:id` - Test result page

## 📦 Building for Production

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
```
The built files will be in the `dist/` directory.

## 🧪 Testing

Currently, the application uses mock data for some features (like test questions). In production, you would:

1. Connect to a real question bank API
2. Integrate with an AI service for resume suggestions
3. Add proper video hosting for curriculum modules

## 🔧 Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `JWT_EXPIRE` - Token expiration time
- `NODE_ENV` - Environment (development/production)

### Frontend
- `VITE_API_URL` - Backend API URL (default: `/api`)

## 📝 Notes

- All code uses ES Module syntax (`import/export`)
- File uploads are stored in `backend/uploads/resumes/`
- The application includes error handling and validation
- CORS is enabled for development
- Password hashing uses bcryptjs

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check the connection string in `.env`
- Verify network access if using MongoDB Atlas

### Port Already in Use
- Change the PORT in backend `.env`
- Update the proxy URL in `frontend/vite.config.js` if needed

### CORS Errors
- Ensure backend CORS is configured correctly
- Check that frontend proxy settings match backend port

### File Upload Issues
- Ensure `backend/uploads/resumes/` directory exists
- Check file size limits (currently 5MB)
- Verify file types (PDF, DOC, DOCX only)

## 🚀 Future Enhancements

- [ ] Real-time notifications
- [ ] Video conferencing integration for mock interviews
- [ ] Advanced AI resume analysis
- [ ] Social features (share progress, leaderboards)
- [ ] Mobile app version
- [ ] Email notifications
- [ ] Calendar integration
- [ ] Advanced analytics and reporting

