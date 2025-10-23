# HRIS - Human Resource Information System

A comprehensive Human Resource Information System built with modern technologies for managing employees, departments, attendance, leave requests, and payroll.

## 🚀 Features

- **Employee Management** - Add, update, and manage employee records
- **Department Management** - Organize employees into departments
- **Attendance Tracking** - Track employee check-ins and check-outs
- **Leave Management** - Handle leave requests and approvals
- **Payroll System** - Process and manage employee payroll
- **Role-Based Access Control** - Admin, HR, Manager, and Employee roles
- **Authentication & Authorization** - Secure JWT-based authentication

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB with Mongoose
- JWT for authentication
- bcrypt for password hashing

### Frontend
- React 18
- TypeScript
- Vite
- React Router v6
- Zustand (State Management)
- Tailwind CSS
- React Hook Form
- Axios
- React Icons

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher)
- MongoDB (v6 or higher)
- Git

## 🔧 Installation

### 1. Clone the repository

```bash
git clone https://github.com/HRBUILD/HRIS.git
cd HRIS
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update the .env file with your configuration:
# PORT=5000
# NODE_ENV=development
# MONGODB_URI=mongodb://localhost:27017/hris
# JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
# CLIENT_URL=http://localhost:3000

# Build the project
npm run build

# Start the development server
npm run dev
```

The backend server will start on http://localhost:5000

### 3. Frontend Setup

Open a new terminal window:

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend application will start on http://localhost:3000

## 🎯 Usage

### Default Login Credentials

After setting up the database and creating your first admin user, you can login with those credentials.

### Creating the First Admin User

You can use the registration endpoint to create the first admin user:

**Endpoint:** `POST http://localhost:5000/api/auth/register`

**Request Body:**
```json
{
  "firstName": "Admin",
  "lastName": "User",
  "email": "admin@example.com",
  "password": "password123",
  "phoneNumber": "1234567890",
  "dateOfBirth": "1990-01-01",
  "gender": "Male",
  "department": "<department_id>",
  "position": "Administrator",
  "dateOfJoining": "2024-01-01",
  "salary": 100000,
  "role": "Admin"
}
```

Note: You'll need to create a department first or update this later.

## 📁 Project Structure

```
HRIS/
├── backend/
│   ├── src/
│   │   ├── config/          # Configuration files
│   │   ├── controllers/     # Route controllers
│   │   ├── middleware/      # Custom middleware
│   │   ├── models/          # Database models
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   ├── types/           # TypeScript types
│   │   └── server.ts        # Entry point
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   ├── store/           # State management
│   │   ├── styles/          # CSS files
│   │   ├── types/           # TypeScript types
│   │   ├── App.tsx          # Main app component
│   │   └── main.tsx         # Entry point
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new employee
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Employees
- `GET /api/employees` - Get all employees
- `GET /api/employees/:id` - Get employee by ID
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### Departments
- `POST /api/departments` - Create department
- `GET /api/departments` - Get all departments
- `GET /api/departments/:id` - Get department by ID
- `PUT /api/departments/:id` - Update department
- `DELETE /api/departments/:id` - Delete department

### Attendance
- `POST /api/attendance/checkin` - Check in
- `POST /api/attendance/checkout` - Check out
- `GET /api/attendance/employee/:employeeId` - Get employee attendance
- `GET /api/attendance` - Get all attendance records

### Leave
- `POST /api/leave` - Apply for leave
- `GET /api/leave` - Get all leave requests
- `GET /api/leave/employee/:employeeId` - Get employee leaves
- `PUT /api/leave/:id/status` - Update leave status
- `DELETE /api/leave/:id` - Delete leave request

### Payroll
- `POST /api/payroll` - Create payroll
- `GET /api/payroll` - Get all payroll records
- `GET /api/payroll/employee/:employeeId` - Get employee payroll
- `PUT /api/payroll/:id` - Update payroll
- `DELETE /api/payroll/:id` - Delete payroll

## 🎨 UI Features

- Modern and responsive design
- Intuitive navigation
- Real-time updates
- Beautiful data visualizations
- Form validation
- Loading states
- Error handling

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Role-based access control
- Protected API routes
- Input validation
- Security headers with Helmet

## 🚧 Development

### Backend Development

```bash
cd backend
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
npm run format   # Format code with Prettier
```

### Frontend Development

```bash
cd frontend
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
npm run format   # Format code with Prettier
```

## 📝 Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/hris
JWT_SECRET=your-super-secret-jwt-key
CLIENT_URL=http://localhost:3000
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👥 Authors

HRBUILD Team

## 🙏 Acknowledgments

- Express.js team for the amazing framework
- React team for the powerful UI library
- MongoDB team for the flexible database
- All open-source contributors

## 📞 Support

For support, email support@hrbuild.com or create an issue in the repository.

---

Made with ❤️ by HRBUILD Team

