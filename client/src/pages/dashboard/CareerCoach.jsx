import { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Send, Bot, User, Plus, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { coachAPI } from '../../services/api';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const SUGGESTIONS = [
  'Review my resume for FAANG companies',
  'Create a 30-day DSA study plan',
  'Tips for behavioral interviews',
  'How to negotiate salary offers?',
];

export default function CareerCoach() {
  const [chats, setChats] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [chatId, setChatId] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    coachAPI.getChats().then(({ data }) => setChats(data.chats)).catch(console.error);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text) => {
    if (!text.trim()) return;
    setLoading(true);
    const userMsg = { role: 'user', content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    try {
      const { data } = await coachAPI.sendMessage({ message: text, chatId });
      setChatId(data.chat._id);
      setMessages(data.chat.messages);
      coachAPI.getChats().then(({ data: d }) => setChats(d.chats));
    } catch {
      toast.error('Failed to send message. Check AI API key.');
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setLoading(false);
    }
  };

  const loadChat = async (id) => {
    try {
      const { data } = await coachAPI.getChat(id);
      setActiveChat(id);
      setChatId(id);
      setMessages(data.chat.messages);
    } catch {
      toast.error('Failed to load chat');
    }
  };

  const newChat = () => {
    setActiveChat(null);
    setChatId(null);
    setMessages([]);
  };

  const deleteChat = async (id) => {
    try {
      await coachAPI.deleteChat(id);
      setChats((prev) => prev.filter((c) => c._id !== id));
      if (activeChat === id) newChat();
    } catch {
      toast.error('Failed to delete chat');
    }
  };

  return (
    <>
      <Helmet><title>AI Career Coach - PlaceAI</title></Helmet>
      <div className="flex h-[calc(100vh-8rem)] gap-4">
        <Card className="w-64 shrink-0 p-4 hidden md:flex flex-col">
          <Button onClick={newChat} variant="secondary" className="w-full mb-4"><Plus className="w-4 h-4 mr-1" /> New Chat</Button>
          <div className="flex-1 overflow-y-auto space-y-1">
            {chats.map((chat) => (
              <div key={chat._id} className={`group flex items-center gap-2 p-2 rounded-lg cursor-pointer text-sm transition-colors ${activeChat === chat._id ? 'bg-primary-500/20 text-primary-300' : 'hover:bg-gray-800/50'}`}>
                <button onClick={() => loadChat(chat._id)} className="flex-1 text-left truncate">{chat.title}</button>
                <button onClick={() => deleteChat(chat._id)} className="opacity-0 group-hover:opacity-100"><Trash2 className="w-3 h-3 text-red-400" /></button>
              </div>
            ))}
          </div>
        </Card>

        <Card className="flex-1 flex flex-col p-0 overflow-hidden">
          <div className="p-4 border-b border-gray-800 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary-500/20"><Bot className="w-5 h-5 text-primary-400" /></div>
            <div><h2 className="font-semibold">AI Career Coach</h2><p className="text-xs text-gray-400">Ask anything about placements</p></div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <Bot className="w-16 h-16 text-gray-600 mb-4" />
                <h3 className="text-xl font-semibold mb-2">How can I help you today?</h3>
                <p className="text-gray-400 mb-6">Get personalized career guidance and placement strategies</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-lg">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} onClick={() => sendMessage(s)}
                      className="p-3 rounded-xl glass text-sm text-left hover:bg-white/5 transition-colors">{s}</button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                  {msg.role === 'assistant' && <div className="p-2 rounded-lg bg-primary-500/20 h-fit"><Bot className="w-4 h-4 text-primary-400" /></div>}
                  <div className={`max-w-[75%] p-4 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-primary-500 text-white' : 'bg-gray-800/80 text-gray-200'}`}>
                    {msg.content}
                  </div>
                  {msg.role === 'user' && <div className="p-2 rounded-lg bg-gray-700 h-fit"><User className="w-4 h-4" /></div>}
                </motion.div>
              ))
            )}
            {loading && (
              <div className="flex gap-3">
                <div className="p-2 rounded-lg bg-primary-500/20"><Bot className="w-4 h-4 text-primary-400" /></div>
                <div className="bg-gray-800/80 p-4 rounded-2xl"><div className="flex gap-1"><div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" /><div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} /><div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} /></div></div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t border-gray-800">
            <form onSubmit={(e) => { e.preventDefault(); sendMessage(input); }} className="flex gap-2">
              <input className="input-field flex-1" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask your career coach..." disabled={loading} />
              <Button type="submit" disabled={loading || !input.trim()}><Send className="w-4 h-4" /></Button>
            </form>
          </div>
        </Card>
      </div>
    </>
  );
}
