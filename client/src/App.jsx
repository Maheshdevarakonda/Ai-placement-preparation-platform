import { lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUser } from './store/slices/authSlice';
import ProtectedRoute from './components/layout/ProtectedRoute';

const LandingPage = lazy(() => import('./pages/LandingPage'));
const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage'));
const AuthCallback = lazy(() => import('./pages/auth/AuthCallback'));
const DashboardLayout = lazy(() => import('./components/layout/DashboardLayout'));
const DashboardPage = lazy(() => import('./pages/dashboard/DashboardPage'));
const ResumeAnalyzer = lazy(() => import('./pages/dashboard/ResumeAnalyzer'));
const ResumeBuilder = lazy(() => import('./pages/dashboard/ResumeBuilder'));
const MockInterview = lazy(() => import('./pages/dashboard/MockInterview'));
const DSAProgress = lazy(() => import('./pages/dashboard/DSAProgress'));
const CompanyPrep = lazy(() => import('./pages/dashboard/CompanyPrep'));
const StudyPlanner = lazy(() => import('./pages/dashboard/StudyPlanner'));
const CareerCoach = lazy(() => import('./pages/dashboard/CareerCoach'));
const Gamification = lazy(() => import('./pages/dashboard/Gamification'));
const AdminPanel = lazy(() => import('./pages/admin/AdminPanel'));

function App() {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);

  useEffect(() => {
    if (token) dispatch(fetchUser());
  }, [dispatch, token]);

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/auth/callback" element={<AuthCallback />} />

      <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        <Route index element={<DashboardPage />} />
        <Route path="resume-analyzer" element={<ResumeAnalyzer />} />
        <Route path="resume-builder" element={<ResumeBuilder />} />
        <Route path="mock-interview" element={<MockInterview />} />
        <Route path="dsa-tracker" element={<DSAProgress />} />
        <Route path="company-prep" element={<CompanyPrep />} />
        <Route path="study-planner" element={<StudyPlanner />} />
        <Route path="career-coach" element={<CareerCoach />} />
        <Route path="gamification" element={<Gamification />} />
      </Route>

      <Route path="/admin" element={<ProtectedRoute adminOnly><AdminPanel /></ProtectedRoute>} />
    </Routes>
  );
}

export default App;
