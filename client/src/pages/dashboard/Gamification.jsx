import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Trophy, Zap, Flame, Medal, Target } from 'lucide-react';
import { dashboardAPI } from '../../services/api';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Skeleton from '../../components/ui/Skeleton';
import { useSelector } from 'react-redux';

export default function Gamification() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [badges, setBadges] = useState([]);
  const [challenge, setChallenge] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useSelector((s) => s.auth);

  useEffect(() => {
    Promise.all([
      dashboardAPI.getLeaderboard(),
      dashboardAPI.getAchievements(),
      dashboardAPI.getDailyChallenge(),
    ]).then(([lb, ach, ch]) => {
      setLeaderboard(lb.data.leaderboard);
      setBadges(ach.data.badges);
      setChallenge(ch.data.challenge);
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  const xp = user?.gamification?.xp || 0;
  const level = user?.gamification?.level || 1;
  const xpForNext = level * 500;
  const xpProgress = ((xp % 500) / 500) * 100;

  if (loading) return <Skeleton className="h-96" />;

  return (
    <>
      <Helmet><title>Achievements - PlaceAI</title></Helmet>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Achievements & Gamification</h1>
          <p className="text-gray-400 mt-1">Track your progress, earn badges, and compete on the leaderboard</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-6 text-center">
            <Zap className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
            <p className="text-3xl font-bold">{xp}</p>
            <p className="text-sm text-gray-400">Total XP</p>
          </Card>
          <Card className="p-6 text-center">
            <Trophy className="w-8 h-8 text-primary-400 mx-auto mb-2" />
            <p className="text-3xl font-bold">Level {level}</p>
            <div className="mt-2 h-2 bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full bg-primary-500 rounded-full transition-all" style={{ width: `${xpProgress}%` }} />
            </div>
            <p className="text-xs text-gray-500 mt-1">{xp % 500}/{500} XP to Level {level + 1}</p>
          </Card>
          <Card className="p-6 text-center">
            <Flame className="w-8 h-8 text-orange-500 mx-auto mb-2" />
            <p className="text-3xl font-bold">{user?.gamification?.streak || 0}</p>
            <p className="text-sm text-gray-400">Day Streak</p>
          </Card>
        </div>

        {challenge && (
          <Card className="p-6 bg-gradient-to-r from-primary-500/10 to-purple-500/10 border-primary-500/20">
            <div className="flex items-center gap-4">
              <Target className="w-8 h-8 text-primary-400" />
              <div className="flex-1">
                <h3 className="font-semibold">Daily Challenge</h3>
                <p className="text-sm text-gray-400">{challenge.title}</p>
              </div>
              <Badge variant="primary">+{challenge.xp} XP</Badge>
            </div>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2"><Medal className="w-5 h-5 text-yellow-500" /> Badges</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {badges.map((badge, i) => (
                <motion.div key={badge.name} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
                  className={`p-4 rounded-xl text-center transition-all ${badge.earned ? 'bg-primary-500/10 border border-primary-500/20' : 'bg-gray-800/30 opacity-50'}`}>
                  <span className="text-3xl">{badge.icon}</span>
                  <p className="text-sm font-medium mt-2">{badge.name}</p>
                  <p className="text-xs text-gray-500 mt-1">{badge.description}</p>
                </motion.div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2"><Trophy className="w-5 h-5 text-yellow-500" /> Leaderboard</h3>
            <div className="space-y-2">
              {leaderboard.slice(0, 10).map((entry) => (
                <div key={entry.rank} className={`flex items-center gap-3 p-3 rounded-xl ${entry.isCurrentUser ? 'bg-primary-500/10 border border-primary-500/20' : 'hover:bg-gray-800/50'}`}>
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${entry.rank <= 3 ? 'bg-yellow-500/20 text-yellow-500' : 'bg-gray-800 text-gray-400'}`}>
                    {entry.rank}
                  </span>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{entry.name}</p>
                    <p className="text-xs text-gray-500">Level {entry.level}</p>
                  </div>
                  <span className="text-sm font-semibold text-primary-400">{entry.xp} XP</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
