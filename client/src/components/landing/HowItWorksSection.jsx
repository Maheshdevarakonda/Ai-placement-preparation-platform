import { motion } from 'framer-motion';
import { UserPlus, Brain, Rocket, Award } from 'lucide-react';

const steps = [
  { icon: UserPlus, title: 'Create Your Profile', desc: 'Sign up and tell us your target companies, skill level, and preparation goals.' },
  { icon: Brain, title: 'AI Analyzes & Plans', desc: 'Our AI creates personalized study plans, resume feedback, and interview prep strategies.' },
  { icon: Rocket, title: 'Practice & Improve', desc: 'Use mock interviews, DSA tracker, and company prep to sharpen your skills daily.' },
  { icon: Award, title: 'Land Your Dream Job', desc: 'Track progress, earn achievements, and walk into interviews with confidence.' },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="section-padding bg-gray-900/50">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-4xl font-bold">How It <span className="gradient-text">Works</span></h2>
          <p className="text-gray-400 mt-4">Four simple steps to placement success</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          <div className="hidden md:block absolute top-16 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-primary-500 via-purple-500 to-cyan-500" />
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div key={step.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="text-center relative">
                <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-4 relative z-10">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <span className="text-xs font-bold text-primary-400">STEP {i + 1}</span>
                <h3 className="font-semibold text-lg mt-2 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-400">{step.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
