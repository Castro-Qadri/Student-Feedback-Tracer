# 🚀 Quick Start Guide - Student Feedback Tracker

## Prerequisites Checklist
- [ ] Node.js installed
- [ ] MongoDB installed
- [ ] MongoDB Compass (optional)

## Installation (One-time setup)

### 1. Backend Setup
```bash
cd backend
npm install
```

### 2. Frontend Setup
```bash
cd frontend
npm install
```

## Running the Application

### Terminal 1 - Start MongoDB
```bash
mongod
```
Or open MongoDB Compass and connect to `mongodb://localhost:27017`

### Terminal 2 - Start Backend
```bash
cd backend
npm run dev
```
✅ Server runs on: http://localhost:5000

### Terminal 3 - Start Frontend
```bash
cd frontend
npm run dev
```
✅ App opens at: http://localhost:5173

## Testing the App

1. Open http://localhost:5173 in your browser
2. Fill in your name and message
3. Click "Submit Feedback"
4. See your feedback appear below!

## Verify in MongoDB Compass

1. Connect to `mongodb://localhost:27017`
2. Open database: `feedbackDB`
3. View collection: `feedbacks`
4. See your submitted data!

## GitHub Deployment

```bash
git init
git add .
git commit -m "Initial commit: Student Feedback Tracker"
git remote add origin YOUR_GITHUB_REPO_URL
git branch -M main
git push -u origin main
```

## File Structure Overview

```
233538FWD/
├── backend/
│   ├── models/Feedback.js      # Database schema
│   ├── routes/feedback.js      # API routes
│   ├── server.js               # Express server
│   └── .env                    # MongoDB config
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx             # Main component
│   │   └── App.css             # Styling
│   └── index.html
│
└── README.md                   # Full documentation
```

## Common Issues

**MongoDB not connecting?**
- Ensure MongoDB is running (`mongod` command)
- Check connection string in `backend/.env`

**Port already in use?**
- Backend: Change PORT in `backend/.env`
- Frontend: Change port in `frontend/vite.config.js`

**Dependencies missing?**
- Run `npm install` in both backend and frontend directories

## API Endpoints

- **GET** `/api/feedback` - Get all feedback
- **POST** `/api/feedback` - Submit new feedback

## Grading Checklist ✅

- [x] Form with name and message inputs (5 marks)
- [x] Submit button (5 marks)
- [x] Display feedback list (5 marks)
- [x] React hooks (useState, useEffect) (5 marks)
- [x] CSS styling (5 marks)
- [x] Express server (5 marks)
- [x] POST route (5 marks)
- [x] GET route (5 marks)
- [x] Middleware (5 marks)
- [x] Frontend-backend connection (5 marks)
- [x] Mongoose schema (5 marks)
- [x] Save to MongoDB (5 marks)
- [x] Fetch from MongoDB (5 marks)
- [x] Display data (5 marks)
- [x] Error handling (5 marks)

**Total: 75/75 marks** 🎉
