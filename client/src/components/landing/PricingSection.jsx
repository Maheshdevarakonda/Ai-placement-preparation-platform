import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const plans = [
  {
    name: 'Free', price: '$0', period: 'forever',
    features: ['Resume ATS Analyzer (3/month)', 'Basic DSA Tracker', 'Company Question Bank', 'Community Leaderboard'],
    cta: 'Get Started', popular: false,
  },
  {
    name: 'Pro', price: '$19', period: '/month',
    features: ['Unlimited Resume Analysis', 'AI Resume Builder', 'Mock Interviews (10/month)', 'AI Study Planner', 'AI Career Coach', 'All DSA Sheets', 'Priority Support'],
    cta: 'Start Pro Trial', popular: true,
  },
  {
    name: 'Enterprise', price: '$49', period: '/month',
    features: ['Everything in Pro', 'Unlimited Mock Interviews', 'Custom Company Prep', 'Team Dashboard', 'Admin Analytics', 'API Access', 'Dedicated Support'],
    cta: 'Contact Sales', popular: false,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="section-padding">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-4xl font-bold">Simple, Transparent <span className="gradient-text">Pricing</span></h2>
          <p className="text-gray-400 mt-4">Start free, upgrade when you're ready</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div key={plan.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <Card className={`p-8 h-full relative ${plan.popular ? 'ring-2 ring-primary-500 scale-105' : ''}`}>
                {plan.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full gradient-bg text-xs font-bold">Most Popular</span>}
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <div className="mt-4 mb-6">
                  <span className="text-4xl font-black">{plan.price}</span>
                  <span className="text-gray-400">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />{f}
                    </li>
                  ))}
                </ul>
                <Link to="/register"><Button variant={plan.popular ? 'primary' : 'secondary'} className="w-full">{plan.cta}</Button></Link>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
