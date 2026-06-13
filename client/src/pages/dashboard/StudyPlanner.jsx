import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Calendar, Sparkles, CheckCircle2, Circle } from 'lucide-react';
import toast from 'react-hot-toast';
import { studyPlanAPI } from '../../services/api';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Skeleton from '../../components/ui/Skeleton';

export default function StudyPlanner() {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [form, setForm] = useState({
    skillLevel: 'intermediate', placementTarget: 'Product Based Company',
    availableHours: 4, weakAreas: ['Dynamic Programming', 'System Design'], strongAreas: ['Arrays', 'Strings'],
  });
  const [activeView, setActiveView] = useState('daily');

  useEffect(() => {
    studyPlanAPI.getActive()
      .then(({ data }) => setPlan(data.plan))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const generatePlan = async () => {
    setGenerating(true);
    try {
      const { data } = await studyPlanAPI.generate(form);
      setPlan(data.plan);
      toast.success('Study plan generated!');
    } catch {
      toast.error('Failed to generate plan. Check AI API key.');
    } finally {
      setGenerating(false);
    }
  };

  const toggleTask = async (type, index) => {
    if (!plan) return;
    const item = plan[`${type}Plan`][index];
    try {
      const { data } = await studyPlanAPI.updateTask({ planId: plan._id, type, index, completed: !item.completed });
      setPlan(data.plan);
    } catch {
      toast.error('Failed to update task');
    }
  };

  if (loading) return <Skeleton className="h-96" />;

  if (!plan) {
    return (
      <>
        <Helmet><title>Study Planner - PlaceAI</title></Helmet>
        <div className="max-w-2xl mx-auto space-y-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold">AI Study Planner</h1>
            <p className="text-gray-400 mt-2">Get a personalized roadmap for your placement preparation</p>
          </div>
          <Card className="p-8 space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Skill Level</label>
              <div className="flex gap-2">
                {['beginner', 'intermediate', 'advanced'].map((l) => (
                  <button key={l} onClick={() => setForm({ ...form, skillLevel: l })}
                    className={`flex-1 py-2 rounded-lg capitalize text-sm ${form.skillLevel === l ? 'bg-primary-500 text-white' : 'glass'}`}>{l}</button>
                ))}
              </div>
            </div>
            <Input label="Placement Target" value={form.placementTarget} onChange={(e) => setForm({ ...form, placementTarget: e.target.value })} />
            <Input label="Available Hours/Day" type="number" value={form.availableHours} onChange={(e) => setForm({ ...form, availableHours: Number(e.target.value) })} />
            <div>
              <label className="block text-sm font-medium mb-2">Weak Areas (comma separated)</label>
              <input className="input-field" value={form.weakAreas.join(', ')}
                onChange={(e) => setForm({ ...form, weakAreas: e.target.value.split(',').map((s) => s.trim()) })} />
            </div>
            <Button onClick={generatePlan} loading={generating} className="w-full">
              <Sparkles className="w-4 h-4 mr-2" /> Generate Study Plan
            </Button>
          </Card>
        </div>
      </>
    );
  }

  const planItems = plan[`${activeView}Plan`] || [];

  return (
    <>
      <Helmet><title>Study Planner - PlaceAI</title></Helmet>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Your Study Plan</h1>
            <p className="text-gray-400 mt-1">Target: {plan.placementTarget} • {plan.availableHours}h/day • Progress: {plan.progress || 0}%</p>
          </div>
          <Button variant="secondary" onClick={() => setPlan(null)}>Generate New Plan</Button>
        </div>

        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
          <motion.div initial={{ width: 0 }} animate={{ width: `${plan.progress || 0}%` }}
            className="h-full bg-gradient-to-r from-primary-500 to-emerald-500 rounded-full" />
        </div>

        <div className="flex gap-2">
          {['daily', 'weekly', 'monthly'].map((view) => (
            <button key={view} onClick={() => setActiveView(view)}
              className={`px-4 py-2 rounded-lg capitalize text-sm transition-colors flex items-center gap-2 ${activeView === view ? 'bg-primary-500 text-white' : 'text-gray-400 hover:text-white'}`}>
              <Calendar className="w-4 h-4" /> {view}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {planItems.map((item, i) => (
            <Card key={i} className="p-4">
              <div className="flex items-start gap-3">
                <button onClick={() => toggleTask(activeView, i)} className="mt-1">
                  {item.completed ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <Circle className="w-5 h-5 text-gray-600" />}
                </button>
                <div className="flex-1">
                  <p className={`font-medium ${item.completed ? 'line-through text-gray-500' : ''}`}>
                    {activeView === 'daily' ? item.day : activeView === 'weekly' ? `Week ${item.week}` : `Month ${item.month}`}
                  </p>
                  <div className="mt-2 space-y-1">
                    {(item.tasks || item.goals || item.milestones)?.map((task, j) => (
                      <p key={j} className="text-sm text-gray-400">• {task}</p>
                    ))}
                  </div>
                  {item.focus && <p className="text-xs text-primary-400 mt-2">Focus: {item.focus}</p>}
                  {item.duration && <p className="text-xs text-gray-500 mt-1">Duration: {item.duration}</p>}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {plan.recommendations?.length > 0 && (
          <Card className="p-6">
            <h3 className="font-semibold mb-3">AI Recommendations</h3>
            <ul className="space-y-2">{plan.recommendations.map((r, i) => (
              <li key={i} className="text-sm text-gray-300">• {r}</li>
            ))}</ul>
          </Card>
        )}
      </div>
    </>
  );
}
