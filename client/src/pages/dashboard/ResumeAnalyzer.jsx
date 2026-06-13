import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Upload, FileText, AlertTriangle, CheckCircle, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import { resumeAPI } from '../../services/api';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import ProgressRing from '../../components/ui/ProgressRing';
import Badge from '../../components/ui/Badge';
import Skeleton from '../../components/ui/Skeleton';

export default function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const onDrop = useCallback((accepted) => {
    if (accepted[0]) setFile(accepted[0]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: { 'application/pdf': ['.pdf'] }, maxFiles: 1,
  });

  const handleAnalyze = async () => {
    if (!file) { toast.error('Please upload a resume'); return; }
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('resume', file);
      formData.append('jobDescription', jobDescription);
      const { data } = await resumeAPI.upload(formData);
      setAnalysis(data.resume.analysis);
      toast.success('Resume analyzed successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Analysis failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet><title>Resume ATS Analyzer - PlaceAI</title></Helmet>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">AI Resume ATS Analyzer</h1>
          <p className="text-gray-400 mt-1">Upload your resume and get AI-powered ATS optimization feedback</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div {...getRootProps()} className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all ${isDragActive ? 'border-primary-500 bg-primary-500/10' : 'border-gray-700 hover:border-primary-500/50'}`}>
              <input {...getInputProps()} />
              <Upload className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              {file ? (
                <div className="flex items-center justify-center gap-2">
                  <FileText className="w-5 h-5 text-primary-400" />
                  <span className="font-medium">{file.name}</span>
                </div>
              ) : (
                <>
                  <p className="text-lg font-medium">Drop your resume here</p>
                  <p className="text-gray-400 text-sm mt-1">PDF files up to 5MB</p>
                </>
              )}
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium mb-2">Target Job Description (Optional)</label>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="input-field min-h-[100px] resize-none"
                placeholder="Paste the job description for targeted keyword analysis..."
              />
            </div>

            <Button onClick={handleAnalyze} loading={loading} className="w-full mt-4">
              <Sparkles className="w-4 h-4 mr-2" /> Analyze Resume
            </Button>
          </Card>

          {loading ? (
            <Card className="p-6"><Skeleton className="h-64" /></Card>
          ) : analysis ? (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <Card className="p-6">
                <div className="flex items-center justify-center mb-6">
                  <ProgressRing score={analysis.atsScore} size={140} />
                </div>

                <div className="space-y-4">
                  {analysis.missingKeywords?.length > 0 && (
                    <div>
                      <h4 className="font-semibold flex items-center gap-2 mb-2"><AlertTriangle className="w-4 h-4 text-amber-500" /> Missing Keywords</h4>
                      <div className="flex flex-wrap gap-2">
                        {analysis.missingKeywords.map((kw, i) => <Badge key={i} variant="warning">{kw}</Badge>)}
                      </div>
                    </div>
                  )}

                  {analysis.formattingIssues?.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-2">Formatting Issues</h4>
                      <ul className="space-y-1">{analysis.formattingIssues.map((issue, i) => (
                        <li key={i} className="text-sm text-gray-400 flex items-start gap-2"><AlertTriangle className="w-3 h-3 text-red-400 mt-1 shrink-0" />{issue}</li>
                      ))}</ul>
                    </div>
                  )}

                  {analysis.grammarIssues?.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-2">Grammar Issues</h4>
                      <ul className="space-y-1">{analysis.grammarIssues.map((issue, i) => (
                        <li key={i} className="text-sm text-gray-400">{issue}</li>
                      ))}</ul>
                    </div>
                  )}

                  {analysis.improvementSuggestions?.length > 0 && (
                    <div>
                      <h4 className="font-semibold flex items-center gap-2 mb-2"><CheckCircle className="w-4 h-4 text-emerald-500" /> Suggestions</h4>
                      <ul className="space-y-1">{analysis.improvementSuggestions.map((s, i) => (
                        <li key={i} className="text-sm text-gray-300">{s}</li>
                      ))}</ul>
                    </div>
                  )}

                  {analysis.aiFeedback && (
                    <div className="p-4 rounded-xl bg-primary-500/10 border border-primary-500/20">
                      <h4 className="font-semibold mb-2">AI Feedback</h4>
                      <p className="text-sm text-gray-300">{analysis.aiFeedback}</p>
                    </div>
                  )}

                  {analysis.recruiterPerspective && (
                    <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20">
                      <h4 className="font-semibold mb-2">Recruiter Perspective</h4>
                      <p className="text-sm text-gray-300">{analysis.recruiterPerspective}</p>
                    </div>
                  )}
                </div>
              </Card>
            </motion.div>
          ) : (
            <Card className="p-6 flex items-center justify-center min-h-[400px]">
              <div className="text-center text-gray-400">
                <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>Upload a resume to see ATS analysis results</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
