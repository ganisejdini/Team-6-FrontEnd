import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { login } from '../api/auth';

export default function SignInPage() {
  const navigate = useNavigate();
  const { loginUser } = useAuth();
  
  const [email, setEmail] = useState('katie@example.com');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please provide both email and password.');
      return;
    }

    try {
      setLoading(true);
      const res = await login(email, password);
      if (res?.data) {
        loginUser(res.data);
        navigate('/home');
      } else {
        setError(res?.message || 'Login failed. Please check credentials.');
      }
    } catch (err) {
      setError(err?.response?.data?.message || 'Network or server error during sign in.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signin-page-container">
      <div className="signin-logo-header">
        <svg viewBox="0 0 100 100" width="80" height="80">
          <rect x="10" y="10" width="80" height="80" rx="16" fill="#e3f2fd" stroke="#1a237e" strokeWidth="4" />
          <circle cx="50" cy="50" r="10" fill="#1a237e" />
          <circle cx="50" cy="50" r="4" fill="#ffffff" />
        </svg>
        <h1 className="landing-brand-title" style={{ fontSize: '2rem' }}>PinStory</h1>
      </div>

      <div className="signin-form-card card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="input-field"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. katie@example.com"
            />
          </div>

          <div className="form-group" style={{ marginTop: '16px' }}>
            <label className="form-label">Password</label>
            <input
              type="password"
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          {error && <p className="error-text" style={{ marginTop: '12px' }}>{error}</p>}

          <button
            type="submit"
            className="btn btn-yellow btn-full"
            style={{ marginTop: '24px' }}
            disabled={loading}
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>

          <div style={{ textAlign: 'center', marginTop: '16px' }}>
            <span 
              className="forgot-password-link"
              onClick={() => alert('Password recovery link sent to your registered email.')}
            >
              Forgot password?
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}
