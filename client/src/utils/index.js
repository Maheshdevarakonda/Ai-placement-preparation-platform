import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function getScoreColor(score) {
  if (score >= 80) return 'text-emerald-500';
  if (score >= 60) return 'text-amber-500';
  return 'text-red-500';
}

export function getScoreBg(score) {
  if (score >= 80) return 'bg-emerald-500';
  if (score >= 60) return 'bg-amber-500';
  return 'bg-red-500';
}

export const API_URL = import.meta.env.VITE_API_URL || '/api';

export const NAV_ITEMS = [
  { path: '/dashboard', label: 'Overview', icon: 'LayoutDashboard' },
  { path: '/dashboard/resume-analyzer', label: 'Resume Analyzer', icon: 'FileSearch' },
  { path: '/dashboard/resume-builder', label: 'Resume Builder', icon: 'FileText' },
  { path: '/dashboard/mock-interview', label: 'Mock Interview', icon: 'Mic' },
  { path: '/dashboard/dsa-tracker', label: 'DSA Tracker', icon: 'Code2' },
  { path: '/dashboard/company-prep', label: 'Company Prep', icon: 'Building2' },
  { path: '/dashboard/study-planner', label: 'Study Planner', icon: 'Calendar' },
  { path: '/dashboard/career-coach', label: 'Career Coach', icon: 'Bot' },
  { path: '/dashboard/gamification', label: 'Achievements', icon: 'Trophy' },
];

export const INTERVIEW_TYPES = [
  { value: 'hr', label: 'HR Interview', color: 'bg-blue-500' },
  { value: 'technical', label: 'Technical Interview', color: 'bg-purple-500' },
  { value: 'behavioral', label: 'Behavioral Interview', color: 'bg-emerald-500' },
];

export const RESUME_TEMPLATES = [
  { id: 'modern', name: 'Modern', preview: 'bg-gradient-to-br from-blue-500 to-purple-600' },
  { id: 'classic', name: 'Classic', preview: 'bg-gradient-to-br from-gray-700 to-gray-900' },
  { id: 'minimal', name: 'Minimal', preview: 'bg-gradient-to-br from-emerald-500 to-teal-600' },
  { id: 'creative', name: 'Creative', preview: 'bg-gradient-to-br from-orange-500 to-pink-600' },
];

export const RESUME_THEMES = [
  { id: 'blue', color: '#3b82f6' },
  { id: 'purple', color: '#8b5cf6' },
  { id: 'emerald', color: '#10b981' },
  { id: 'rose', color: '#f43f5e' },
  { id: 'amber', color: '#f59e0b' },
];
