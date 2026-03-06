import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      toast.error('Please fill in all fields');
      return;
    }
    setLoading(true);
    try {
      await login(form);
      toast.success('Welcome back!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-obsidian-950 flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-obsidian-900 border-r border-obsidian-800 flex-col justify-between p-12">
        <div>
          <div className="flex items-center gap-3 mb-16">
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
              <span className="text-obsidian-950 font-display font-bold text-xl">F</span>
            </div>
            <span className="font-display font-bold text-obsidian-50 text-2xl">FinTrack</span>
          </div>
          <h2 className="font-display text-4xl font-bold text-obsidian-50 leading-tight mb-6">
            Your finances,<br />
            <span className="text-emerald-400">beautifully</span> tracked.
          </h2>
          <p className="text-obsidian-400 text-lg leading-relaxed">
            Gain clarity over every dollar. Monitor income, expenses, and trends — all in one place.
          </p>
        </div>

        {/* Feature pills */}
        <div className="space-y-3">
          {['JWT-secured authentication', 'Real-time spending charts', 'Full transaction history'].map((f) => (
            <div key={f} className="flex items-center gap-3 text-obsidian-300 text-sm">
              <span className="text-emerald-500">✓</span> {f}
            </div>
          ))}
        </div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-sm animate-fade-in">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-10 lg:hidden">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <span className="text-obsidian-950 font-bold">F</span>
            </div>
            <span className="font-display font-bold text-obsidian-50 text-xl">FinTrack</span>
          </div>

          <h1 className="font-display text-3xl font-bold text-obsidian-50 mb-2">Sign in</h1>
          <p className="text-obsidian-400 text-sm mb-8">
            Don't have an account?{' '}
            <Link to="/register" className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors">
              Create one
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-obsidian-400 text-xs mb-1.5">Email address</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className="input-field"
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>
            <div>
              <label className="block text-obsidian-400 text-xs mb-1.5">Password</label>
              <input
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                className="input-field"
                placeholder="••••••••"
                autoComplete="current-password"
              />
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full mt-6 py-3 text-base">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-obsidian-950 border-t-transparent rounded-full animate-spin" />
                  Signing in...
                </span>
              ) : 'Sign in'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
