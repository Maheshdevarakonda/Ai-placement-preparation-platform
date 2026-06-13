import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, FileSearch, Mic, Bot } from 'lucide-react';
import Card from '../ui/Card';

const demos = [
  { id: 'resume', icon: FileSearch, title: 'Resume Analysis', preview: 'Analyzing resume... ATS Score: 87/100. Missing keywords: Kubernetes, CI/CD, Microservices. Strong action verbs detected.' },
  { id: 'interview', icon: Mic, title: 'Mock Interview', preview: 'Q: Explain the difference between process and thread.\n\nEvaluation: Technical Score 85%, Communication 90%. Great explanation with real-world examples.' },
  { id: 'coach', icon: Bot, title: 'Career Coach', preview: 'Based on your profile, I recommend focusing on Graph algorithms this week. Here\'s a personalized 7-day plan targeting Google\'s frequently asked topics...' },
];

export default function AIFeaturesDemo() {
  const [active, setActive] = useState('resume');
  const current = demos.find((d) => d.id === active);

  return (
    <section className="section-padding bg-gray-900/50">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="text-4xl font-bold">See AI in <span className="gradient-text">Action</span></h2>
          <p className="text-gray-400 mt-4">Experience the power of our AI-driven features</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="space-y-3">
            {demos.map((demo) => {
              const Icon = demo.icon;
              return (
                <button key={demo.id} onClick={() => setActive(demo.id)}
                  className={`w-full flex items-center gap-3 p-4 rounded-xl transition-all text-left ${active === demo.id ? 'glass-card ring-2 ring-primary-500' : 'hover:bg-gray-800/50'}`}>
                  <Icon className={`w-5 h-5 ${active === demo.id ? 'text-primary-400' : 'text-gray-400'}`} />
                  <span className="font-medium">{demo.title}</span>
                </button>
              );
            })}
          </div>

          <Card className="lg:col-span-2 p-6 min-h-[250px]">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-primary-400 animate-pulse" />
              <span className="text-sm text-primary-400">AI Processing...</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <pre className="text-sm text-gray-300 whitespace-pre-wrap font-sans leading-relaxed">{current.preview}</pre>
              </motion.div>
            </AnimatePresence>
          </Card>
        </div>
      </div>
    </section>
  );
}
