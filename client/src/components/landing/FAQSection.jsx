import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  { q: 'How does the AI Resume Analyzer work?', a: 'Upload your PDF resume and our AI extracts the content, analyzes it against ATS standards, identifies missing keywords, formatting issues, and provides actionable improvement suggestions powered by Gemini/OpenAI.' },
  { q: 'Are mock interviews realistic?', a: 'Yes! Our AI generates company-specific questions based on interview type and difficulty. You get detailed evaluation on confidence, communication, and technical scores with an improvement roadmap.' },
  { q: 'Which companies are covered?', a: 'We cover Google, Microsoft, Amazon, Adobe, Atlassian, Walmart, Goldman Sachs, and more. Each company page includes previous questions, interview experiences, and frequently asked topics.' },
  { q: 'How is the study plan personalized?', a: 'Our AI considers your skill level, target companies, available study hours, and weak areas to generate daily, weekly, and monthly plans that auto-adjust as you progress.' },
  { q: 'Is my data secure?', a: 'Yes. We use JWT authentication, encrypted connections, rate limiting, and role-based access control. Your resumes and interview data are stored securely.' },
];

export default function FAQSection() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="section-padding bg-gray-900/50">
      <div className="container-custom max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="text-4xl font-bold">Frequently Asked <span className="gradient-text">Questions</span></h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="glass-card overflow-hidden">
              <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex items-center justify-between p-5 text-left">
                <span className="font-medium pr-4">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                    <p className="px-5 pb-5 text-sm text-gray-400">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
