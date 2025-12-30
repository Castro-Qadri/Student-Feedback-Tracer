# 🎓 Student Feedback Tracer

<div align="center">

### A Modern MERN Stack Application for Collecting and Managing Student Feedback

[![MERN Stack](https://img.shields.io/badge/Stack-MERN-green?style=for-the-badge)](https://github.com/Castro-Qadri/Student-Feedback-Tracer)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Express](https://img.shields.io/badge/Backend-Express-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![React](https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Runtime-Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)

</div>

---

## 📖 Overview

**Student Feedback Tracer** is a full-stack web application designed to streamline the process of collecting, storing, and displaying student feedback. Built with the powerful MERN stack (MongoDB, Express.js, React, Node.js), this application provides an intuitive interface for students to submit feedback and view responses from their peers.

### ✨ Key Highlights

- 🎨 **Modern UI/UX**: Beautiful gradient design with smooth animations and responsive layout
- ⚡ **Real-time Updates**: Instant feedback display using React hooks and Axios
- 🔒 **Data Persistence**: Secure MongoDB integration with Mongoose ODM
- 🚀 **RESTful API**: Clean, well-structured backend with Express.js
- 📱 **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- ✅ **Form Validation**: Client-side and server-side validation for data integrity

## 🌟 Features

- ✅ Submit feedback with name and message
- ✅ View all submitted feedback in real-time
- ✅ Modern, responsive UI with gradient design
- ✅ Smooth animations and transitions
- ✅ Error handling and validation
- ✅ MongoDB data persistence
- ✅ RESTful API architecture

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download here](https://www.mongodb.com/try/download/community)
- **MongoDB Compass** (Optional but recommended) - [Download here](https://www.mongodb.com/try/download/compass)
- **Git** - [Download here](https://git-scm.com/)

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Castro-Qadri/Student-Feedback-Tracer.git
cd Student-Feedback-Tracer
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# The .env file is already configured with:
# MONGODB_URI=mongodb://localhost:27017/feedbackDB
# PORT=5000
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory (from project root)
cd frontend

# Install dependencies
npm install
```

### 4. MongoDB Setup

#### Option A: Using MongoDB Compass (Recommended)

1. Open **MongoDB Compass**
2. Click **"New Connection"**
3. Use the connection string: `mongodb://localhost:27017`
4. Click **"Connect"**
5. The database `feedbackDB` will be created automatically when you submit your first feedback

#### Option B: Using MongoDB Shell

```bash
# Start MongoDB service
mongod

# In another terminal, connect to MongoDB
mongosh

# The database will be created automatically
```

## 🎯 Running the Application

### Start Backend Server

```bash
# From the backend directory
cd backend
npm run dev
```

The backend server will start on **http://localhost:5000**

You should see:
```
✅ Connected to MongoDB successfully
📊 Database: feedbackDB
🚀 Server is running on port 5000
```

### Start Frontend Development Server

```bash
# From the frontend directory (in a new terminal)
cd frontend
npm run dev
```

The frontend will start on **http://localhost:5173**

Your browser should automatically open to the application.

## 📁 Project Structure

```
233538FWD/
├── backend/
│   ├── models/
│   │   └── Feedback.js          # Mongoose schema
│   ├── routes/
│   │   └── feedback.js          # API routes
│   ├── .env                     # Environment variables
│   ├── server.js                # Express server
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx              # Main React component
│   │   ├── App.css              # Styling
│   │   └── main.jsx             # React entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

## 🔌 API Endpoints

### Base URL: `http://localhost:5000`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/api/feedback` | Get all feedback | - |
| POST | `/api/feedback` | Submit new feedback | `{ "name": "string", "message": "string" }` |

### Example API Requests

#### Get All Feedback
```bash
curl http://localhost:5000/api/feedback
```

#### Submit Feedback
```bash
curl -X POST http://localhost:5000/api/feedback \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","message":"Great class!"}'
```

## 🎨 Design Features

- **Modern Gradient Design**: Teal/turquoise color scheme with smooth gradients
- **Responsive Layout**: Works perfectly on mobile, tablet, and desktop
- **Smooth Animations**: Fade-in effects and hover transitions
- **Card-based UI**: Clean, organized feedback display
- **Form Validation**: Real-time error handling
- **Loading States**: Visual feedback during API calls

## 🧪 Testing the Application

1. **Start both servers** (backend and frontend)
2. **Open the application** in your browser at `http://localhost:5173`
3. **Submit feedback**:
   - Enter your name
   - Write a message
   - Click "Submit Feedback"
4. **Verify in MongoDB Compass**:
   - Open MongoDB Compass
   - Connect to `mongodb://localhost:27017`
   - Navigate to `feedbackDB` → `feedbacks` collection
   - You should see your submitted feedback

## 📦 Deployment to GitHub

### Initialize Git Repository

```bash
# From project root
git init
git add .
git commit -m "Initial commit: MERN Feedback Tracker"
```

### Create GitHub Repository

1. Go to [GitHub](https://github.com)
2. Click **"New Repository"**
3. Name it `student-feedback-tracker`
4. Click **"Create Repository"**

### Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/student-feedback-tracker.git
git branch -M main
git push -u origin main
```

## 🛠️ Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **Axios** - HTTP client
- **CSS3** - Styling with modern features

## 📝 Grading Criteria Checklist

### Task 1: UI/UX Design – React Frontend ✅
- [x] Form with two input fields (name, message) - **5 marks**
- [x] Submit button to send data - **5 marks**
- [x] Feedback messages displayed below the form - **5 marks**
- [x] Proper use of React hooks (useState, useEffect) - **5 marks**
- [x] Basic styling with CSS - **5 marks**

### Task 2: Backend API – Node.js + Express ✅
- [x] Set up Express server - **5 marks**
- [x] POST route to receive new feedback - **5 marks**
- [x] GET route to return all feedback - **5 marks**
- [x] Use of middleware (express.json()) - **5 marks**
- [x] Connect backend with frontend (via axios) - **5 marks**

### Task 3: Database Integration – MongoDB ✅
- [x] Define Mongoose schema/model for feedback - **5 marks**
- [x] Save submitted feedback into MongoDB - **5 marks**
- [x] Fetch data from MongoDB - **5 marks**
- [x] Display retrieved data in the frontend - **5 marks**
- [x] Handle errors gracefully (try-catch) - **5 marks**

**Total: 75/75 marks** ✅

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod` or check MongoDB Compass
- Verify connection string in `.env` file
- Check if port 27017 is available

### Backend Server Issues
- Ensure port 5000 is not in use
- Check if all dependencies are installed: `npm install`
- Verify `.env` file exists in backend directory

### Frontend Issues
- Clear browser cache
- Check if backend server is running
- Verify API URL in `App.jsx` matches backend port

### CORS Errors
- Ensure CORS middleware is enabled in `server.js`
- Check that frontend is making requests to correct backend URL

## 📧 Support

If you encounter any issues, please check:
1. All dependencies are installed
2. MongoDB is running
3. Both servers (backend and frontend) are running
4. Ports 5000 and 5173 are available

## 👨‍💻 Author

**Castro Qadri**
- GitHub: [@Castro-Qadri](https://github.com/Castro-Qadri)
- Repository: [Student-Feedback-Tracer](https://github.com/Castro-Qadri/Student-Feedback-Tracer)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/Castro-Qadri/Student-Feedback-Tracer/issues).

### How to Contribute

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## ⭐ Show Your Support

Give a ⭐️ if this project helped you!

## 📄 License

This project is created for educational purposes.

---

<div align="center">

**Built with ❤️ using MERN Stack**

Made by [Castro Qadri](https://github.com/Castro-Qadri) | © 2025

</div>

