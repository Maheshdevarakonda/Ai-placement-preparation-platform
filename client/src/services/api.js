import axios from 'axios';
import { API_URL } from '../utils';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/profile', data),
};

export const dashboardAPI = {
  getDashboard: () => api.get('/dashboard'),
  getLeaderboard: () => api.get('/dashboard/leaderboard'),
  getAchievements: () => api.get('/dashboard/achievements'),
  getDailyChallenge: () => api.get('/dashboard/daily-challenge'),
};

export const resumeAPI = {
  getAll: () => api.get('/resumes'),
  getOne: (id) => api.get(`/resumes/${id}`),
  create: (data) => api.post('/resumes', data),
  update: (id, data) => api.put(`/resumes/${id}`, data),
  delete: (id) => api.delete(`/resumes/${id}`),
  upload: (formData) => api.post('/resumes/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  analyze: (id, jobDescription) => api.post(`/resumes/${id}/analyze`, { jobDescription }),
  downloadPDF: (id) => api.get(`/resumes/${id}/download/pdf`, { responseType: 'blob' }),
  downloadDOCX: (id) => api.get(`/resumes/${id}/download/docx`, { responseType: 'blob' }),
};

export const interviewAPI = {
  getAll: () => api.get('/interviews'),
  getOne: (id) => api.get(`/interviews/${id}`),
  start: (data) => api.post('/interviews/start', data),
  submitAnswer: (id, data) => api.put(`/interviews/${id}/answer`, data),
  complete: (id, data) => api.post(`/interviews/${id}/complete`, data),
};

export const dsaAPI = {
  getProgress: () => api.get('/dsa'),
  getAnalytics: () => api.get('/dsa/analytics'),
  markSolved: (data) => api.post('/dsa/solve', data),
  toggleProblem: (data) => api.post('/dsa/toggle', data),
};

export const companyAPI = {
  getAll: () => api.get('/companies'),
  getOne: (slug) => api.get(`/companies/${slug}`),
  getQuestions: (slug, params) => api.get(`/companies/${slug}/questions`, { params }),
  getExperiences: (slug) => api.get(`/companies/${slug}/experiences`),
};

export const studyPlanAPI = {
  generate: (data) => api.post('/study-plans/generate', data),
  getActive: () => api.get('/study-plans/active'),
  getAll: () => api.get('/study-plans'),
  updateTask: (data) => api.put('/study-plans/task', data),
};

export const coachAPI = {
  getChats: () => api.get('/coach'),
  getChat: (id) => api.get(`/coach/${id}`),
  sendMessage: (data) => api.post('/coach/message', data),
  deleteChat: (id) => api.delete(`/coach/${id}`),
};

export const adminAPI = {
  getStats: () => api.get('/admin/stats'),
  getUsers: (params) => api.get('/admin/users', { params }),
  updateUser: (id, data) => api.put(`/admin/users/${id}`, data),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  getResumes: () => api.get('/admin/resumes'),
  exportData: (type) => api.get('/admin/export', { params: { type } }),
};

export default api;
