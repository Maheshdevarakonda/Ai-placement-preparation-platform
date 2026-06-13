import { Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import Button from '../ui/Button';
import HeroBackground from '../3d/HeroBackground';



export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Suspense fallback={<div className="absolute inset-0 bg-gray-950" />}>
        <HeroBackground />
      </Suspense>

      <div className="relative z-10 container-custom section-padding text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 text-sm">
            <Sparkles className="w-4 h-4 text-primary-400" />
            <span>AI-Powered Placement Preparation</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-tight">
            Ace Your Dream{' '}
            <span className="gradient-text">Placement</span>
            <br />with AI
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto">
            The most advanced platform combining resume optimization, mock interviews,
            DSA tracking, and AI career coaching — all in one place.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register"><Button size="lg">Get Started Free <ArrowRight className="w-5 h-5" /></Button></Link>
            <Link to="/dashboard/resume-analyzer"><Button variant="secondary" size="lg">Try AI Resume Analyzer</Button></Link>
          </div>
        </motion.div>


      </div>
    </section>
  );
}
