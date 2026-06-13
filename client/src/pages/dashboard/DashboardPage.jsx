import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { FileSearch, Code2, Mic, FileText, Target, Flame, Trophy, Zap } from 'lucide-react';
import { dashboardAPI } from '../../services/api';
import Card from '../../components/ui/Card';
import ProgressRing from '../../components/ui/ProgressRing';
import Skeleton from '../../components/ui/Skeleton';
import { getScoreColor } from '../../utils';

const statCards = [
  { key: 'atsScore', label: 'ATS Score', icon: FileSearch, color: 'from-blue-500 to-cyan-500' },
  { key: 'dsaProgress', label: 'DSA Progress', icon: Code2, color: 'from-purple-500 to-pink-500' },
  { key: 'interviewReadiness', label: 'Interview Ready', icon: Mic, color: 'from-emerald-500 to-teal-500' },
  { key: 'resumeStrength', label: 'Resume Strength', icon: FileText, color: 'from-orange-500 to-red-500' },
  { key: 'weeklyGoalsCompleted', label: 'Weekly Goals', icon: Target, color: 'from-indigo-500 to-purple-500' },
];

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardAPI.getDashboard()
      .then(({ data: res }) => setData(res.dashboard))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const progressData = [
    { name: 'Mon', score: 65 }, { name: 'Tue', score: 72 }, { name: 'Wed', score: 68 },
    { name: 'Thu', score: 78 }, { name: 'Fri', score: 82 }, { name: 'Sat', score: 85 }, { name: 'Sun', score: data?.stats?.atsScore || 80 },
  ];

  const topicData = [
    { topic: 'Arrays', progress: 48 }, { topic: 'Strings', progress: 40 },
    { topic: 'Trees', progress: 35 }, { topic: 'Graphs', progress: 22 }, { topic: 'DP', progress: 14 },
  ];

  if (loading) return (
    <div className="space-y-6">
      <Skeleton className="h-8 w-64" />
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-32" />)}
      </div>
    </div>
  );

  return (
    <>
      <Helmet><title>Dashboard - PlaceAI</title></Helmet>
      <div className="space-y-8">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold">Welcome back! 👋</h1>
          <p className="text-gray-400 mt-1">Track your placement preparation progress</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {statCards.map((card, i) => {
            const Icon = card.icon;
            const value = data?.stats?.[card.key] || 0;
            return (
              <motion.div key={card.key} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <Card className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${card.color}`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className={`text-2xl font-bold ${getScoreColor(value)}`}>{value}{card.key !== 'weeklyGoalsCompleted' ? '%' : ''}</span>
                  </div>
                  <p className="text-sm text-gray-400">{card.label}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 p-6">
            <h3 className="text-lg font-semibold mb-4">Weekly Progress</h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={progressData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip contentStyle={{ background: '#1f2937', border: 'none', borderRadius: '12px' }} />
                <Area type="monotone" dataKey="score" stroke="#6366f1" fill="url(#colorScore)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6 flex flex-col items-center justify-center">
            <h3 className="text-lg font-semibold mb-4 self-start">Overall Readiness</h3>
            <ProgressRing score={Math.round(((data?.stats?.atsScore || 0) + (data?.stats?.dsaProgress || 0) + (data?.stats?.interviewReadiness || 0)) / 3)} size={160} />
            <div className="mt-4 flex items-center gap-4 text-sm text-gray-400">
              <span className="flex items-center gap-1"><Flame className="w-4 h-4 text-orange-500" /> {data?.dailyStreak || 0} day streak</span>
              <span className="flex items-center gap-1"><Zap className="w-4 h-4 text-yellow-500" /> Level {data?.gamification?.level || 1}</span>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Topic Progress</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={topicData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis type="number" stroke="#9CA3AF" />
                <YAxis dataKey="topic" type="category" stroke="#9CA3AF" width={60} />
                <Tooltip contentStyle={{ background: '#1f2937', border: 'none', borderRadius: '12px' }} />
                <Bar dataKey="progress" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><Trophy className="w-5 h-5 text-yellow-500" /> Recent Interviews</h3>
            {data?.recentInterviews?.length > 0 ? (
              <div className="space-y-3">
                {data.recentInterviews.map((interview, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-gray-800/50">
                    <div>
                      <p className="font-medium capitalize">{interview.type} Interview</p>
                      <p className="text-xs text-gray-400">{new Date(interview.createdAt).toLocaleDateString()}</p>
                    </div>
                    <span className={`font-bold ${getScoreColor(interview.evaluation?.overallScore || 0)}`}>
                      {interview.evaluation?.overallScore || 0}%
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-400 text-center py-8">No interviews yet. Start a mock interview!</p>
            )}
          </Card>
        </div>
      </div>
    </>
  );
}
