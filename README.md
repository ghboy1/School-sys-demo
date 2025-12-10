
# 🎓 Konongo School Management System

A comprehensive, modern school management system built with React and Node.js.

## 📋 Prerequisites

* Node.js 18+ installed
* PostgreSQL 14+ installed
* Git installed
* VS Code (recommended)

## 🚀 Installation Steps

### 1. Clone or Create Project

```bash
# Create project directory
mkdir konongo-school-sms
cd konongo-school-sms
```

### 2. Frontend Setup

```bash
# Create React app with Vite
npm create vite@latest frontend -- --template react
cd frontend

# Install dependencies
npm install
npm install react-router-dom lucide-react axios
npm install -D tailwindcss postcss autoprefixer

# Initialize Tailwind
npx tailwindcss init -p

# Go back to root
cd ..
```

### 3. Backend Setup

```bash
# Create backend directory
mkdir backend
cd backend

# Initialize Node.js project
npm init -y

# Install dependencies
npm install express cors dotenv bcryptjs jsonwebtoken
npm install pg sequelize
npm install -D nodemon

# Go back to root
cd ..
```

### 4. Database Setup

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE konongo_school_db;

# Exit psql
\q
```

### 5. Configure Environment Variables

Create `backend/.env` file:

```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=konongo_school_db
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_secret_key
```

### 6. File Structure Setup

Copy all the provided code files to their respective locations:

```
konongo-school-sms/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Layout/
│   │   │       └── Layout.jsx
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   └── StudentsPage.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── tailwind.config.js
│   └── package.json
│
└── backend/
    ├── src/
    │   ├── controllers/
    │   │   └── studentController.js
    │   ├── routes/
    │   │   └── studentRoutes.js
    │   └── server.js
    ├── .env
    └── package.json
```

### 7. Update Package.json Scripts

**Frontend `package.json`:**

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

**Backend `package.json`:**

```json
{
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js"
  }
}
```

### 8. Run the Application

**Terminal 1 - Backend:**

```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**

```bash
cd frontend
npm run dev
```

### 9. Access the Application

Open your browser and go to:

```
http://localhost:5173
```

## 📁 Complete File Structure

```
konongo-school-sms/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout/
│   │   │   │   ├── Layout.jsx
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   └── Header.jsx
│   │   │   ├── Students/
│   │   │   │   ├── StudentList.jsx
│   │   │   │   └── StudentForm.jsx
│   │   │   └── Common/
│   │   │       ├── Modal.jsx
│   │   │       └── Table.jsx
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── StudentsPage.jsx
│   │   │   ├── TeachersPage.jsx
│   │   │   └── FeesPage.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── studentService.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── studentController.js
│   │   │   ├── teacherController.js
│   │   │   └── feeController.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Student.js
│   │   │   └── Teacher.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── studentRoutes.js
│   │   │   └── teacherRoutes.js
│   │   ├── middleware/
│   │   │   └── authMiddleware.js
│   │   └── server.js
│   ├── .env
│   └── package.json
│
├── database/
│   └── schema.sql
│
├── .gitignore
└── README.md
```

## 🔧 Additional Setup

### Install VS Code Extensions (Recommended)

1. ES7+ React/Redux/React-Native snippets
2. Tailwind CSS IntelliSense
3. ESLint
4. Prettier
5. GitLens

### Git Setup

```bash
# Initialize git
git init

# Create .gitignore
echo "node_modules/
.env
dist/
build/
.DS_Store" > .gitignore

# First commit
git add .
git commit -m "Initial commit: Konongo School SMS"
```

## 📝 Next Steps

1. **Add Authentication** : Implement JWT-based auth
2. **Connect Database** : Set up Sequelize models
3. **Add More Pages** : Teachers, Fees, Attendance, Exams
4. **API Integration** : Connect frontend to backend
5. **Add Features** : File upload, reports, notifications

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Kill process on port 5000 (backend)
lsof -ti:5000 | xargs kill -9

# Kill process on port 5173 (frontend)
lsof -ti:5173 | xargs kill -9
```

### Database Connection Error

* Verify PostgreSQL is running
* Check credentials in `.env`
* Ensure database exists

### Module Not Found

```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## 📞 Support

For issues or questions, please create an issue in the repository.

## 📄 License

MIT License - feel free to use for your school!
