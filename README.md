# PlaceAI - AI Placement Preparation Platform

A production-grade SaaS web application for placement preparation, combining AI-powered resume analysis, mock interviews, DSA tracking, company prep, study planning, career coaching, and gamification.

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React, Vite, Tailwind CSS, Framer Motion, Three.js, GSAP, Redux Toolkit, Recharts |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Auth | JWT, Google OAuth |
| AI | Gemini API / OpenAI API |
| Deployment | Vercel (Frontend), Render (Backend) |

## Project Structure

```
placement-prep-platform/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # UI, layout, 3D, landing sections
│   │   ├── pages/          # Landing, auth, dashboard, admin
│   │   ├── store/          # Redux slices
│   │   ├── services/       # API client
│   │   └── utils/          # Helpers & constants
│   └── public/
├── server/                 # Express backend
│   ├── src/
│   │   ├── config/         # DB, Passport
│   │   ├── controllers/    # Route handlers
│   │   ├── middleware/     # Auth, validation, upload
│   │   ├── models/         # Mongoose schemas
│   │   ├── routes/         # API routes
│   │   ├── services/       # AI service
│   │   └── scripts/        # Seed data
│   └── uploads/            # Resume uploads
├── vercel.json
└── README.md
```

## Features

1. **AI Resume ATS Analyzer** - Upload PDF, get ATS score, keywords, formatting/grammar feedback
2. **AI Resume Builder** - Create resumes with templates, live preview, PDF/DOCX export
3. **AI Mock Interview** - HR/Technical/Behavioral interviews with voice input and AI evaluation
4. **DSA Progress Tracker** - Topic tracking, streaks, heatmaps, Striver/Blind75/LeetCode sheets
5. **Company-wise Prep** - Google, Microsoft, Amazon, Adobe, Atlassian, Walmart, Goldman Sachs
6. **AI Study Planner** - Personalized daily/weekly/monthly plans
7. **AI Career Coach** - ChatGPT-style career guidance chatbot
8. **Gamification** - XP, levels, badges, leaderboards, daily challenges
9. **Admin Panel** - User management, analytics, data export

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas account
- Gemini or OpenAI API key

### Backend Setup

```bash
cd server
cp .env.example .env
# Edit .env with your MongoDB URI, JWT secret, and AI API keys
npm install
npm run seed    # Seed companies and demo users
npm run dev     # Start on http://localhost:5000
```

### Frontend Setup

```bash
cd client
cp .env.example .env
npm install
npm run dev     # Start on http://localhost:5173
```

### Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@placementprep.com | admin123 |
| User | demo@placementprep.com | demo123 |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/google | Google OAuth |
| GET | /api/dashboard | Dashboard stats |
| POST | /api/resumes/upload | Upload & analyze resume |
| POST | /api/interviews/start | Start mock interview |
| GET | /api/dsa/analytics | DSA progress analytics |
| GET | /api/companies | List companies |
| POST | /api/study-plans/generate | Generate study plan |
| POST | /api/coach/message | Chat with AI coach |
| GET | /api/admin/stats | Admin analytics |

## Deployment

### Frontend (Vercel)

1. Push to GitHub
2. Import project in Vercel
3. Set root directory to `client`
4. Add env: `VITE_API_URL=https://your-backend.onrender.com/api`

### Backend (Render)

1. Create Web Service from `server/` directory
2. Set build: `npm install`, start: `npm start`
3. Add environment variables from `.env.example`
4. Run seed script after first deploy

### MongoDB Atlas

1. Create cluster and database user
2. Whitelist IP (0.0.0.0/0 for cloud deploy)
3. Copy connection string to `MONGODB_URI`

## Security

- JWT authentication with protected routes
- Role-based access control (user/admin)
- Rate limiting on AI endpoints
- Input validation with express-validator
- Helmet, CORS, mongo sanitization, HPP protection

## License

MIT
