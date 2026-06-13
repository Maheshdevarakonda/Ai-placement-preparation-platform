import { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Clock, Play, CheckCircle, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { interviewAPI } from '../../services/api';
import { INTERVIEW_TYPES } from '../../utils';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import ProgressRing from '../../components/ui/ProgressRing';
import Badge from '../../components/ui/Badge';
import { getScoreColor } from '../../utils';

export default function MockInterview() {
  const [phase, setPhase] = useState('setup');
  const [config, setConfig] = useState({ type: 'technical', difficulty: 'medium', topic: '' });
  const [interview, setInterview] = useState(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [answer, setAnswer] = useState('');
  const [timer, setTimer] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [loading, setLoading] = useState(false);
  const recognitionRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (phase === 'interview') {
      timerRef.current = setInterval(() => setTimer((t) => t + 1), 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [phase]);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.onresult = (e) => {
        const transcript = Array.from(e.results).map((r) => r[0].transcript).join('');
        setAnswer(transcript);
      };
    }
  }, []);

  const toggleRecording = () => {
    if (!recognitionRef.current) { toast.error('Speech recognition not supported'); return; }
    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    } else {
      recognitionRef.current.start();
      setIsRecording(true);
    }
  };

  const startInterview = async () => {
    setLoading(true);
    try {
      const { data } = await interviewAPI.start(config);
      setInterview(data.interview);
      setPhase('interview');
      setTimer(0);
      toast.success('Interview started!');
    } catch {
      toast.error('Failed to start interview');
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = async () => {
    if (!answer.trim()) { toast.error('Please provide an answer'); return; }
    try {
      await interviewAPI.submitAnswer(interview._id, { questionIndex: currentQ, answer, duration: timer });
      if (currentQ < interview.questions.length - 1) {
        setCurrentQ(currentQ + 1);
        setAnswer('');
        setTimer(0);
      } else {
        setLoading(true);
        const { data } = await interviewAPI.complete(interview._id, { duration: timer });
        setInterview(data.interview);
        setPhase('results');
        toast.success('Interview completed!');
        setLoading(false);
      }
    } catch {
      toast.error('Failed to submit answer');
    }
  };

  const formatTime = (s) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  if (phase === 'results' && interview?.evaluation) {
    const ev = interview.evaluation;
    return (
      <>
        <Helmet><title>Interview Results - PlaceAI</title></Helmet>
        <div className="max-w-4xl mx-auto space-y-8">
          <h1 className="text-3xl font-bold text-center">Interview Evaluation</h1>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Overall', score: ev.overallScore },
              { label: 'Confidence', score: ev.confidenceScore },
              { label: 'Communication', score: ev.communicationScore },
              { label: 'Technical', score: ev.technicalScore },
            ].map((item) => (
              <Card key={item.label} className="p-4 flex flex-col items-center">
                <ProgressRing score={item.score} size={80} />
                <p className="mt-2 text-sm text-gray-400">{item.label}</p>
              </Card>
            ))}
          </div>
          <Card className="p-6">
            <h3 className="font-semibold mb-3">Feedback</h3>
            <p className="text-gray-300">{ev.feedback}</p>
          </Card>
          {ev.improvementRoadmap?.length > 0 && (
            <Card className="p-6">
              <h3 className="font-semibold mb-3">Improvement Roadmap</h3>
              <ul className="space-y-2">{ev.improvementRoadmap.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm"><ArrowRight className="w-4 h-4 text-primary-400 mt-0.5 shrink-0" />{item}</li>
              ))}</ul>
            </Card>
          )}
          <Button onClick={() => { setPhase('setup'); setInterview(null); setCurrentQ(0); }} className="mx-auto block">Start New Interview</Button>
        </div>
      </>
    );
  }

  if (phase === 'interview' && interview) {
    const question = interview.questions[currentQ];
    return (
      <>
        <Helmet><title>Mock Interview - PlaceAI</title></Helmet>
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <Badge variant="primary">Question {currentQ + 1}/{interview.questions.length}</Badge>
            <div className="flex items-center gap-2 text-gray-400"><Clock className="w-4 h-4" /> {formatTime(timer)}</div>
          </div>
          <Card className="p-8">
            <AnimatePresence mode="wait">
              <motion.div key={currentQ} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="text-xl font-semibold mb-4">{question.question}</h2>
                {question.followUp && <p className="text-gray-400 text-sm mb-4">Follow-up: {question.followUp}</p>}
              </motion.div>
            </AnimatePresence>
            <textarea className="input-field min-h-[150px] mt-4" value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="Type or speak your answer..." />
            <div className="flex items-center justify-between mt-4">
              <Button variant={isRecording ? 'danger' : 'secondary'} onClick={toggleRecording}>
                {isRecording ? <MicOff className="w-4 h-4 mr-1" /> : <Mic className="w-4 h-4 mr-1" />}
                {isRecording ? 'Stop Recording' : 'Voice Input'}
              </Button>
              <Button onClick={submitAnswer} loading={loading}>
                {currentQ < interview.questions.length - 1 ? 'Next Question' : 'Complete Interview'}
              </Button>
            </div>
          </Card>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet><title>Mock Interview - PlaceAI</title></Helmet>
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold">AI Mock Interview</h1>
          <p className="text-gray-400 mt-2">Practice with AI-powered interview simulations</p>
        </div>
        <Card className="p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium mb-3">Interview Type</label>
            <div className="grid grid-cols-3 gap-3">
              {INTERVIEW_TYPES.map((t) => (
                <button key={t.value} onClick={() => setConfig({ ...config, type: t.value })}
                  className={`p-4 rounded-xl text-center transition-all ${config.type === t.value ? 'ring-2 ring-primary-500 bg-primary-500/10' : 'glass hover:bg-white/5'}`}>
                  <div className={`w-3 h-3 rounded-full ${t.color} mx-auto mb-2`} />
                  <span className="text-sm font-medium">{t.label}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-3">Difficulty</label>
            <div className="flex gap-3">
              {['easy', 'medium', 'hard'].map((d) => (
                <button key={d} onClick={() => setConfig({ ...config, difficulty: d })}
                  className={`flex-1 py-3 rounded-xl capitalize transition-all ${config.difficulty === d ? 'bg-primary-500 text-white' : 'glass hover:bg-white/5'}`}>
                  {d}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Topic (Optional)</label>
            <input className="input-field" value={config.topic} onChange={(e) => setConfig({ ...config, topic: e.target.value })} placeholder="e.g., Dynamic Programming, System Design" />
          </div>
          <Button onClick={startInterview} loading={loading} className="w-full">
            <Play className="w-4 h-4 mr-2" /> Start Interview
          </Button>
        </Card>
      </div>
    </>
  );
}
