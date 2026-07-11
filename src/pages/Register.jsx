import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { AuthLayout, GoogleIcon } from './Login';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      toast.success('Account created! Let\'s build your resume.');
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = () => {
    window.location.href = `${API_URL}/auth/google`;
  };

  return (
    <AuthLayout>
      <h1 style={{ fontSize: 26, marginBottom: 6 }}>Create your account</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 28 }}>Start building a resume that gets noticed.</p>

      <button className="btn btn-outline btn-block" onClick={handleGoogleSignup} style={{ marginBottom: 18, padding: '12px' }}>
        <GoogleIcon /> Continue with Google
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '20px 0', color: 'var(--text-faint)', fontSize: 12.5 }}>
        <div style={{ flex: 1, height: 1, background: 'var(--line)' }} />
        OR
        <div style={{ flex: 1, height: 1, background: 'var(--line)' }} />
      </div>

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label className="input-label">Full name</label>
          <input className="input" required value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Urooj Fatima" />
        </div>
        <div className="input-group">
          <label className="input-label">Email</label>
          <input className="input" type="email" required value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
        </div>
        <div className="input-group">
          <label className="input-label">Password</label>
          <div style={{ position: 'relative' }}>
            <input className="input" type={showPassword ? 'text' : 'password'} required value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="At least 6 characters" style={{ width: '100%' }} />
            <button type="button" onClick={() => setShowPassword(!showPassword)}
              style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-faint)' }}>
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {error && <div className="input-error" style={{ marginBottom: 14 }}>{error}</div>}

        <button className="btn btn-primary btn-block" type="submit" disabled={loading} style={{ padding: 13, marginTop: 6 }}>
          {loading ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p style={{ textAlign: 'center', fontSize: 13.5, color: 'var(--text-muted)', marginTop: 22 }}>
        Already have an account? <Link to="/login" style={{ color: 'var(--slate)', fontWeight: 600 }}>Log in</Link>
      </p>
    </AuthLayout>
  );
}
