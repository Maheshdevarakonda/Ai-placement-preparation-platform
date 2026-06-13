import { Link } from 'react-router-dom';
import { Share2, Globe, MessageCircle, Mail } from 'lucide-react';

const links = {
  Product: [
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'FAQ', href: '#faq' },
  ],
  Resources: [
    { label: 'DSA Tracker', href: '/dashboard/dsa-tracker' },
    { label: 'Company Prep', href: '/dashboard/company-prep' },
    { label: 'Mock Interview', href: '/dashboard/mock-interview' },
    { label: 'Career Coach', href: '/dashboard/career-coach' },
  ],
  Company: [
    { label: 'About', href: '#' },
    { label: 'Contact', href: '#contact' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-gray-950/50">
      <div className="container-custom section-padding !py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="text-2xl font-bold gradient-text">PlaceAI</Link>
            <p className="text-sm text-gray-400 mt-3 max-w-xs">AI-powered placement preparation platform helping students land their dream jobs.</p>
            <div className="flex gap-3 mt-4">
              {[Share2, Globe, MessageCircle, Mail].map((Icon, i) => (
                <a key={i} href="#" className="p-2 rounded-lg glass hover:bg-white/10 transition-colors">
                  <Icon className="w-4 h-4 text-gray-400" />
                </a>
              ))}
            </div>
          </div>
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="font-semibold mb-3">{title}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="text-sm text-gray-400 hover:text-primary-400 transition-colors">{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} PlaceAI. All rights reserved. Built with ❤️ for students.
        </div>
      </div>
    </footer>
  );
}
