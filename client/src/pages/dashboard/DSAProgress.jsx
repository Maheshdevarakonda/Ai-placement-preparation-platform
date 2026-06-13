import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Flame, CheckCircle2, Circle } from 'lucide-react';
import toast from 'react-hot-toast';
import { dsaAPI } from '../../services/api';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Skeleton from '../../components/ui/Skeleton';

const SHEET_TABS = [
  { id: 'striverSDE', label: 'Striver SDE Sheet' },
  { id: 'blind75', label: 'Blind 75' },
  { id: 'leetcode', label: 'LeetCode 150' },
];

export default function DSAProgress() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeSheet, setActiveSheet] = useState('striverSDE');

  const fetchData = () => {
    dsaAPI.getAnalytics()
      .then(({ data }) => setAnalytics(data.analytics))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchData(); }, []);

  const toggleProblem = async (sheet, problemId) => {
    try {
      const { data } = await dsaAPI.toggleProblem({ sheet, problemId });
      setAnalytics((prev) => ({ ...prev, sheets: data.progress.sheets }));
      toast.success('Progress updated!');
    } catch {
      toast.error('Failed to update');
    }
  };

  if (loading) return <div className="space-y-4">{[...Array(3)].map((_, i) => <Skeleton key={i} className="h-32" />)}</div>;

  const sheet = analytics?.sheets?.[activeSheet];

  return (
    <>
      <Helmet><title>DSA Progress Tracker - PlaceAI</title></Helmet>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">DSA Progress Tracker</h1>
          <p className="text-gray-400 mt-1">Track your coding preparation across topics and sheets</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="p-5 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-orange-500/20"><Flame className="w-6 h-6 text-orange-500" /></div>
            <div><p className="text-2xl font-bold">{analytics?.dailyStreak || 0}</p><p className="text-sm text-gray-400">Day Streak</p></div>
          </Card>
          <Card className="p-5 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-emerald-500/20"><CheckCircle2 className="w-6 h-6 text-emerald-500" /></div>
            <div><p className="text-2xl font-bold">{analytics?.totalSolved || 0}</p><p className="text-sm text-gray-400">Problems Solved</p></div>
          </Card>
          <Card className="p-5 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-purple-500/20"><Flame className="w-6 h-6 text-purple-500" /></div>
            <div><p className="text-2xl font-bold">{analytics?.longestStreak || 0}</p><p className="text-sm text-gray-400">Longest Streak</p></div>
          </Card>
        </div>

        <Card className="p-6">
          <h3 className="font-semibold mb-4">Topic Progress</h3>
          <div className="space-y-4">
            {analytics?.topicStats?.map((topic, i) => (
              <motion.div key={topic.name} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{topic.name}</span>
                  <span className="text-gray-400">{topic.solved}/{topic.total} ({topic.percentage}%)</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${topic.percentage}%` }}
                    className="h-full bg-gradient-to-r from-primary-500 to-purple-500 rounded-full" transition={{ duration: 0.8, delay: i * 0.05 }} />
                </div>
              </motion.div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold mb-4">Activity Heatmap</h3>
          <div className="flex flex-wrap gap-1">
            {Array.from({ length: 90 }, (_, i) => {
              const date = new Date(Date.now() - (89 - i) * 86400000).toISOString().split('T')[0];
              const entry = analytics?.heatmap?.find((h) => h.date === date);
              const intensity = entry ? Math.min(entry.count / 5, 1) : 0;
              return (
                <div key={i} title={`${date}: ${entry?.count || 0} problems`}
                  className="w-3 h-3 rounded-sm" style={{ backgroundColor: intensity > 0 ? `rgba(99, 102, 241, ${0.2 + intensity * 0.8})` : 'rgba(55, 65, 81, 0.5)' }} />
              );
            })}
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex gap-2 mb-6 overflow-x-auto">
            {SHEET_TABS.map((tab) => (
              <button key={tab.id} onClick={() => setActiveSheet(tab.id)}
                className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${activeSheet === tab.id ? 'bg-primary-500 text-white' : 'text-gray-400 hover:text-white'}`}>
                {tab.label} ({sheet?.completed || 0}/{sheet?.total || 0})
              </button>
            ))}
          </div>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {sheet?.problems?.map((problem) => (
              <button key={problem.id} onClick={() => toggleProblem(activeSheet, problem.id)}
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-800/50 transition-colors text-left">
                {problem.completed ? <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" /> : <Circle className="w-5 h-5 text-gray-600 shrink-0" />}
                <div className="flex-1 min-w-0">
                  <p className={`text-sm truncate ${problem.completed ? 'line-through text-gray-500' : ''}`}>{problem.title}</p>
                  <p className="text-xs text-gray-500">{problem.topic}</p>
                </div>
                <Badge variant={problem.difficulty === 'easy' ? 'success' : problem.difficulty === 'medium' ? 'warning' : 'danger'}>{problem.difficulty}</Badge>
              </button>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
