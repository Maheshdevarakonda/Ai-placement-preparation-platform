import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone } from 'lucide-react';
import toast from 'react-hot-toast';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill all fields');
      return;
    }
    toast.success('Message sent! We\'ll get back to you soon.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl font-bold">Get in <span className="gradient-text">Touch</span></h2>
            <p className="text-gray-400 mt-4 mb-8">Have questions? We'd love to hear from you.</p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-400"><Mail className="w-5 h-5 text-primary-400" /> support@placeai.com</div>
              <div className="flex items-center gap-3 text-gray-400"><Phone className="w-5 h-5 text-primary-400" /> +91 98765 43210</div>
              <div className="flex items-center gap-3 text-gray-400"><MapPin className="w-5 h-5 text-primary-400" /> Bangalore, India</div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <Card className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea className="input-field min-h-[120px] resize-none" value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })} required />
                </div>
                <Button type="submit" className="w-full"><Send className="w-4 h-4 mr-1" /> Send Message</Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
