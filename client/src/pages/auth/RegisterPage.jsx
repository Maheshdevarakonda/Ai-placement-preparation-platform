import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import { registerUser, clearError } from '../../store/slices/authSlice';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((s) => s.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    dispatch(clearError());
    const result = await dispatch(registerUser({ name: form.name, email: form.email, password: form.password }));
    if (registerUser.fulfilled.match(result)) {
      toast.success('Account created successfully!');
      navigate('/dashboard');
    } else {
      toast.error(result.payload || 'Registration failed');
    }
  };

  return (
    <>
      <Helmet><title>Sign Up - PlaceAI</title></Helmet>
      <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gray-950">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-purple-900/20 to-cyan-900/20" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 w-full max-w-md mx-4">
          <div className="glass-card p-8">
            <div className="text-center mb-8">
              <Link to="/" className="text-2xl font-bold gradient-text">PlaceAI</Link>
              <p className="text-gray-400 mt-2">Start your placement journey today</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input label="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="John Doe" required />
              <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" required />
              <Input label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Min 6 characters" required />
              <Input label="Confirm Password" type="password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} placeholder="Confirm password" required />
              <Button type="submit" loading={loading} className="w-full mt-2">Create Account</Button>
            </form>
            <p className="text-center text-gray-400 mt-6 text-sm">
              Already have an account? <Link to="/login" className="text-primary-400 hover:text-primary-300">Sign in</Link>
            </p>
          </div>
        </motion.div>
      </div>
    </>
  );
}
