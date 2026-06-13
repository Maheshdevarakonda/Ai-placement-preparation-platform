import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Building2, Star, ChevronRight } from 'lucide-react';
import { companyAPI } from '../../services/api';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Skeleton from '../../components/ui/Skeleton';

export default function CompanyPrep() {
  const [companies, setCompanies] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    companyAPI.getAll()
      .then(({ data }) => setCompanies(data.companies))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const viewCompany = async (slug) => {
    setLoading(true);
    try {
      const { data } = await companyAPI.getOne(slug);
      setSelected(data.company);
    } catch (err) {
      console.error(err);
    } finally { setLoading(false); }
  };

  if (selected) {
    const filteredQuestions = filter === 'all' ? selected.questions : selected.questions.filter((q) => q.type === filter);
    return (
      <>
        <Helmet><title>{selected.name} Prep - PlaceAI</title></Helmet>
        <div className="space-y-6">
          <button onClick={() => setSelected(null)} className="text-primary-400 hover:text-primary-300 text-sm">← Back to Companies</button>
          <div className="flex items-center gap-4">
            <span className="text-4xl">{selected.logo}</span>
            <div>
              <h1 className="text-3xl font-bold">{selected.name}</h1>
              <p className="text-gray-400">{selected.avgPackage} • {selected.difficulty} difficulty</p>
            </div>
          </div>
          <p className="text-gray-300">{selected.description}</p>

          <div className="flex flex-wrap gap-2">
            {selected.frequentlyAskedTopics?.map((topic) => <Badge key={topic} variant="primary">{topic}</Badge>)}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Interview Questions</h3>
                <select value={filter} onChange={(e) => setFilter(e.target.value)} className="input-field w-auto text-sm py-1">
                  <option value="all">All Types</option>
                  <option value="dsa">DSA</option>
                  <option value="system-design">System Design</option>
                  <option value="behavioral">Behavioral</option>
                  <option value="hr">HR</option>
                </select>
              </div>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {filteredQuestions?.map((q, i) => (
                  <div key={i} className="p-4 rounded-xl bg-gray-800/50">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-medium text-sm">{q.title}</h4>
                      <Badge variant={q.frequency === 'very-high' ? 'danger' : 'warning'}>{q.frequency}</Badge>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{q.description}</p>
                    <div className="flex gap-1 mt-2">{q.tags?.map((t) => <Badge key={t} variant="default">{t}</Badge>)}</div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Interview Experiences</h3>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {selected.experiences?.map((exp, i) => (
                  <div key={i} className="p-4 rounded-xl bg-gray-800/50">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-sm">{exp.role} ({exp.year})</span>
                      <div className="flex">{[...Array(exp.rating)].map((_, j) => <Star key={j} className="w-3 h-3 text-yellow-500 fill-yellow-500" />)}</div>
                    </div>
                    <Badge variant={exp.outcome === 'Selected' ? 'success' : 'default'}>{exp.outcome}</Badge>
                    <p className="text-sm text-gray-400 mt-2">{exp.experience}</p>
                    {exp.tips?.length > 0 && (
                      <ul className="mt-2 space-y-1">{exp.tips.map((tip, j) => (
                        <li key={j} className="text-xs text-primary-400">• {tip}</li>
                      ))}</ul>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet><title>Company Prep - PlaceAI</title></Helmet>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Company-wise Interview Prep</h1>
          <p className="text-gray-400 mt-1">Prepare for top companies with curated questions and experiences</p>
        </div>
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-40" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {companies.map((company, i) => (
              <motion.div key={company.slug} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Card hover onClick={() => viewCompany(company.slug)} className="p-6 cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{company.logo}</span>
                    <div className="flex-1">
                      <h3 className="font-semibold group-hover:text-primary-400 transition-colors">{company.name}</h3>
                      <p className="text-sm text-gray-400">{company.avgPackage}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-primary-400 transition-colors" />
                  </div>
                  <div className="flex flex-wrap gap-1 mt-4">
                    {company.frequentlyAskedTopics?.slice(0, 3).map((t) => <Badge key={t} variant="default">{t}</Badge>)}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
