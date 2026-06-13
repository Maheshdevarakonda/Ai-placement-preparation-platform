import { motion } from 'framer-motion';
import { FileSearch, FileText, Mic, Code2, Building2, Calendar, Bot, Trophy } from 'lucide-react';
import Card from '../ui/Card';

const features = [
  { icon: FileSearch, title: 'AI Resume ATS Analyzer', desc: 'Upload your resume and get instant ATS scoring with keyword analysis and improvement suggestions.', color: 'from-blue-500 to-cyan-500' },
  { icon: FileText, title: 'AI Resume Builder', desc: 'Create ATS-friendly resumes with live preview, multiple templates, and PDF/DOCX export.', color: 'from-purple-500 to-pink-500' },
  { icon: Mic, title: 'Mock Interview System', desc: 'Practice HR, technical, and behavioral interviews with AI evaluation and voice support.', color: 'from-emerald-500 to-teal-500' },
  { icon: Code2, title: 'DSA Progress Tracker', desc: 'Track Striver SDE Sheet, Blind 75, and LeetCode progress with streaks and heatmaps.', color: 'from-orange-500 to-red-500' },
  { icon: Building2, title: 'Company-wise Prep', desc: 'Curated questions and interview experiences from Google, Amazon, Microsoft, and more.', color: 'from-indigo-500 to-purple-500' },
  { icon: Calendar, title: 'AI Study Planner', desc: 'Personalized daily, weekly, and monthly study plans that adapt to your progress.', color: 'from-rose-500 to-pink-500' },
  { icon: Bot, title: 'AI Career Coach', desc: 'ChatGPT-style career coach for resume reviews, roadmaps, and placement strategies.', color: 'from-cyan-500 to-blue-500' },
  { icon: Trophy, title: 'Gamification', desc: 'Earn XP, unlock badges, compete on leaderboards, and complete daily challenges.', color: 'from-yellow-500 to-amber-500' },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="section-padding relative">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold">Everything You Need to <span className="gradient-text">Get Placed</span></h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">AI-driven tools designed to maximize your placement success rate</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div key={feature.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <Card hover className="p-6 h-full group">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-400">{feature.desc}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
