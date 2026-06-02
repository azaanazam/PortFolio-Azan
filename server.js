// 1. Sab se pehle environment variables load karein
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// Middleware Settings - Live deployment ke liye CORS ko simple aur open rakha hai
app.use(cors());
app.use(express.json());

// 2. Database ko connect karein
connectDB();

// Base / Root Route (Vercel ke health check aur landing page ke liye)
app.get('/', (req, res) => {
  res.send('🚀 Azan Portfolio Backend is running successfully!');
});

// API Routes
app.use('/api/contact', require('./routes/contact'));
app.use('/api/projects', require('./routes/projects'));

// Health Check Route
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running successfully',
  });
});

// 3. Port Listen Controller
const PORT = process.env.PORT || 5000;

// Yeh check Vercel ke liye zaroori hai (Vercel serverless functions listen nahi karte, normal server karta hai)
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`🚀 Backend Server running successfully on port ${PORT}`);
  });
}

module.exports = app;