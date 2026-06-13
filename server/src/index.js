require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const cookieParser = require('cookie-parser');
const mongoSanitize = require('express-mongo-sanitize');
const hpp = require('hpp');
const rateLimit = require('express-rate-limit');
const passport = require('passport');
const fs = require('fs');
const path = require('path');

const connectDB = require('./config/db');
const configurePassport = require('./config/passport');
const { initAI } = require('./services/aiService');
const { errorHandler } = require('./middleware/validate');

const authRoutes = require('./routes/auth');
const resumeRoutes = require('./routes/resume');
const interviewRoutes = require('./routes/interview');
const dsaRoutes = require('./routes/dsa');
const companyRoutes = require('./routes/company');
const studyPlanRoutes = require('./routes/studyPlan');
const coachRoutes = require('./routes/coach');
const dashboardRoutes = require('./routes/dashboard');
const adminRoutes = require('./routes/admin');

const app = express();
const PORT = process.env.PORT || 5000;

const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

connectDB();
configurePassport();
initAI();

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(compression());
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(mongoSanitize());
app.use(hpp());
app.use(passport.initialize());

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100, message: { success: false, message: 'Too many requests' } });
const aiLimiter = rateLimit({ windowMs: 60 * 1000, max: 10, message: { success: false, message: 'AI rate limit exceeded' } });

app.use('/api/', limiter);
app.use('/api/resumes/upload', aiLimiter);
app.use('/api/resumes/:id/analyze', aiLimiter);
app.use('/api/interviews/start', aiLimiter);
app.use('/api/coach/message', aiLimiter);
app.use('/api/study-plans/generate', aiLimiter);

app.get('/api/health', (_req, res) => {
  res.json({ success: true, message: 'AI Placement Prep API is running', timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/resumes', resumeRoutes);
app.use('/api/interviews', interviewRoutes);
app.use('/api/dsa', dsaRoutes);
app.use('/api/companies', companyRoutes);
app.use('/api/study-plans', studyPlanRoutes);
app.use('/api/coach', coachRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/admin', adminRoutes);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
});

module.exports = app;
