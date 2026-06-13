import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Plus, Trash2, Download, Save, Eye } from 'lucide-react';
import toast from 'react-hot-toast';
import { resumeAPI } from '../../services/api';
import { RESUME_TEMPLATES, RESUME_THEMES } from '../../utils';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const emptyResume = {
  title: 'My Resume',
  template: 'modern',
  theme: 'blue',
  personalInfo: { fullName: '', email: '', phone: '', location: '', linkedin: '', github: '', summary: '' },
  experience: [],
  education: [],
  skills: [],
  projects: [],
};

export default function ResumeBuilder() {
  const [resume, setResume] = useState(emptyResume);
  const [resumeId, setResumeId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('personal');

  const updateField = (section, field, value) => {
    setResume((prev) => ({ ...prev, [section]: { ...prev[section], [field]: value } }));
  };

  const addItem = (section, item) => {
    setResume((prev) => ({ ...prev, [section]: [...prev[section], item] }));
  };

  const removeItem = (section, index) => {
    setResume((prev) => ({ ...prev, [section]: prev[section].filter((_, i) => i !== index) }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (resumeId) {
        await resumeAPI.update(resumeId, resume);
      } else {
        const { data } = await resumeAPI.create(resume);
        setResumeId(data.resume._id);
      }
      toast.success('Resume saved!');
    } catch {
      toast.error('Failed to save resume');
    } finally {
      setSaving(false);
    }
  };

  const handleDownload = async (format) => {
    if (!resumeId) { toast.error('Save resume first'); return; }
    try {
      const api = format === 'pdf' ? resumeAPI.downloadPDF : resumeAPI.downloadDOCX;
      const { data } = await api(resumeId);
      const url = window.URL.createObjectURL(new Blob([data]));
      const a = document.createElement('a');
      a.href = url;
      a.download = `${resume.title}.${format === 'pdf' ? 'pdf' : 'docx'}`;
      a.click();
    } catch {
      toast.error('Download failed');
    }
  };

  const themeColor = RESUME_THEMES.find((t) => t.id === resume.theme)?.color || '#3b82f6';

  const tabs = [
    { id: 'personal', label: 'Personal' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
  ];

  return (
    <>
      <Helmet><title>Resume Builder - PlaceAI</title></Helmet>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">AI Resume Builder</h1>
            <p className="text-gray-400 mt-1">Create ATS-friendly resumes with live preview</p>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => handleDownload('pdf')}><Download className="w-4 h-4 mr-1" /> PDF</Button>
            <Button variant="secondary" onClick={() => handleDownload('docx')}><Download className="w-4 h-4 mr-1" /> DOCX</Button>
            <Button onClick={handleSave} loading={saving}><Save className="w-4 h-4 mr-1" /> Save</Button>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap">
          {RESUME_TEMPLATES.map((t) => (
            <button key={t.id} onClick={() => setResume({ ...resume, template: t.id })}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${resume.template === t.id ? 'ring-2 ring-primary-500' : 'opacity-70 hover:opacity-100'}`}>
              <div className={`w-8 h-8 rounded-lg ${t.preview} mb-1`} />
              {t.name}
            </button>
          ))}
          <div className="flex gap-1 ml-4">
            {RESUME_THEMES.map((t) => (
              <button key={t.id} onClick={() => setResume({ ...resume, theme: t.id })}
                className={`w-8 h-8 rounded-full transition-all ${resume.theme === t.id ? 'ring-2 ring-white ring-offset-2 ring-offset-gray-900' : ''}`}
                style={{ backgroundColor: t.color }} />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex gap-2 mb-6 overflow-x-auto">
              {tabs.map((tab) => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${activeTab === tab.id ? 'bg-primary-500 text-white' : 'text-gray-400 hover:text-white'}`}>
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === 'personal' && (
              <div className="space-y-4">
                <Input label="Full Name" value={resume.personalInfo.fullName} onChange={(e) => updateField('personalInfo', 'fullName', e.target.value)} />
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Email" value={resume.personalInfo.email} onChange={(e) => updateField('personalInfo', 'email', e.target.value)} />
                  <Input label="Phone" value={resume.personalInfo.phone} onChange={(e) => updateField('personalInfo', 'phone', e.target.value)} />
                </div>
                <Input label="Location" value={resume.personalInfo.location} onChange={(e) => updateField('personalInfo', 'location', e.target.value)} />
                <Input label="LinkedIn" value={resume.personalInfo.linkedin} onChange={(e) => updateField('personalInfo', 'linkedin', e.target.value)} />
                <Input label="GitHub" value={resume.personalInfo.github} onChange={(e) => updateField('personalInfo', 'github', e.target.value)} />
                <div>
                  <label className="block text-sm font-medium mb-2">Summary</label>
                  <textarea className="input-field min-h-[80px]" value={resume.personalInfo.summary}
                    onChange={(e) => updateField('personalInfo', 'summary', e.target.value)} placeholder="Professional summary..." />
                </div>
              </div>
            )}

            {activeTab === 'experience' && (
              <div className="space-y-4">
                {resume.experience.map((exp, i) => (
                  <div key={i} className="p-4 rounded-xl bg-gray-800/50 space-y-3">
                    <div className="flex justify-between"><span className="text-sm font-medium">Experience {i + 1}</span>
                      <button onClick={() => removeItem('experience', i)}><Trash2 className="w-4 h-4 text-red-400" /></button></div>
                    <Input label="Company" value={exp.company} onChange={(e) => { const u = [...resume.experience]; u[i].company = e.target.value; setResume({ ...resume, experience: u }); }} />
                    <Input label="Role" value={exp.role} onChange={(e) => { const u = [...resume.experience]; u[i].role = e.target.value; setResume({ ...resume, experience: u }); }} />
                    <textarea className="input-field min-h-[60px]" value={exp.description} placeholder="Description"
                      onChange={(e) => { const u = [...resume.experience]; u[i].description = e.target.value; setResume({ ...resume, experience: u }); }} />
                  </div>
                ))}
                <Button variant="secondary" onClick={() => addItem('experience', { company: '', role: '', description: '', startDate: '', endDate: '' })}>
                  <Plus className="w-4 h-4 mr-1" /> Add Experience
                </Button>
              </div>
            )}

            {activeTab === 'education' && (
              <div className="space-y-4">
                {resume.education.map((edu, i) => (
                  <div key={i} className="p-4 rounded-xl bg-gray-800/50 space-y-3">
                    <div className="flex justify-between"><span className="text-sm font-medium">Education {i + 1}</span>
                      <button onClick={() => removeItem('education', i)}><Trash2 className="w-4 h-4 text-red-400" /></button></div>
                    <Input label="Institution" value={edu.institution} onChange={(e) => { const u = [...resume.education]; u[i].institution = e.target.value; setResume({ ...resume, education: u }); }} />
                    <Input label="Degree" value={edu.degree} onChange={(e) => { const u = [...resume.education]; u[i].degree = e.target.value; setResume({ ...resume, education: u }); }} />
                  </div>
                ))}
                <Button variant="secondary" onClick={() => addItem('education', { institution: '', degree: '', field: '' })}>
                  <Plus className="w-4 h-4 mr-1" /> Add Education
                </Button>
              </div>
            )}

            {activeTab === 'skills' && (
              <div className="space-y-4">
                {resume.skills.map((skill, i) => (
                  <div key={i} className="flex gap-2">
                    <Input value={skill.name} placeholder="Skill name" onChange={(e) => { const u = [...resume.skills]; u[i].name = e.target.value; setResume({ ...resume, skills: u }); }} />
                    <button onClick={() => removeItem('skills', i)} className="mt-6"><Trash2 className="w-4 h-4 text-red-400" /></button>
                  </div>
                ))}
                <Button variant="secondary" onClick={() => addItem('skills', { name: '', level: 'Intermediate' })}>
                  <Plus className="w-4 h-4 mr-1" /> Add Skill
                </Button>
              </div>
            )}

            {activeTab === 'projects' && (
              <div className="space-y-4">
                {resume.projects.map((proj, i) => (
                  <div key={i} className="p-4 rounded-xl bg-gray-800/50 space-y-3">
                    <div className="flex justify-between"><span className="text-sm font-medium">Project {i + 1}</span>
                      <button onClick={() => removeItem('projects', i)}><Trash2 className="w-4 h-4 text-red-400" /></button></div>
                    <Input label="Name" value={proj.name} onChange={(e) => { const u = [...resume.projects]; u[i].name = e.target.value; setResume({ ...resume, projects: u }); }} />
                    <textarea className="input-field min-h-[60px]" value={proj.description} placeholder="Description"
                      onChange={(e) => { const u = [...resume.projects]; u[i].description = e.target.value; setResume({ ...resume, projects: u }); }} />
                  </div>
                ))}
                <Button variant="secondary" onClick={() => addItem('projects', { name: '', description: '', technologies: [] })}>
                  <Plus className="w-4 h-4 mr-1" /> Add Project
                </Button>
              </div>
            )}
          </Card>

          <Card className="p-6 sticky top-24">
            <div className="flex items-center gap-2 mb-4 text-gray-400"><Eye className="w-4 h-4" /> Live Preview</div>
            <motion.div layout className="bg-white text-gray-900 rounded-xl p-8 min-h-[500px] shadow-2xl" style={{ borderTop: `4px solid ${themeColor}` }}>
              <h2 className="text-2xl font-bold" style={{ color: themeColor }}>{resume.personalInfo.fullName || 'Your Name'}</h2>
              <p className="text-sm text-gray-600 mt-1">
                {[resume.personalInfo.email, resume.personalInfo.phone, resume.personalInfo.location].filter(Boolean).join(' | ')}
              </p>
              {resume.personalInfo.summary && (
                <div className="mt-4"><h3 className="font-semibold text-sm uppercase tracking-wide" style={{ color: themeColor }}>Summary</h3>
                  <p className="text-sm mt-1 text-gray-700">{resume.personalInfo.summary}</p></div>
              )}
              {resume.experience.length > 0 && (
                <div className="mt-4"><h3 className="font-semibold text-sm uppercase tracking-wide" style={{ color: themeColor }}>Experience</h3>
                  {resume.experience.map((exp, i) => (
                    <div key={i} className="mt-2"><p className="font-medium text-sm">{exp.role} - {exp.company}</p>
                      <p className="text-xs text-gray-600">{exp.description}</p></div>
                  ))}</div>
              )}
              {resume.education.length > 0 && (
                <div className="mt-4"><h3 className="font-semibold text-sm uppercase tracking-wide" style={{ color: themeColor }}>Education</h3>
                  {resume.education.map((edu, i) => (
                    <p key={i} className="text-sm mt-1">{edu.degree} - {edu.institution}</p>
                  ))}</div>
              )}
              {resume.skills.length > 0 && (
                <div className="mt-4"><h3 className="font-semibold text-sm uppercase tracking-wide" style={{ color: themeColor }}>Skills</h3>
                  <div className="flex flex-wrap gap-1 mt-1">{resume.skills.filter((s) => s.name).map((s, i) => (
                    <span key={i} className="text-xs px-2 py-1 rounded-full text-white" style={{ backgroundColor: themeColor }}>{s.name}</span>
                  ))}</div></div>
              )}
            </motion.div>
          </Card>
        </div>
      </div>
    </>
  );
}
