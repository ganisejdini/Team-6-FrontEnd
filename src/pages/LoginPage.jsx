import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Message from '../components/Message.jsx';

/** M-14: sign in with email and password (POST /auth/login). */
export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('katie@pinstory.com');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!email.trim() || !password) {
      setError('Email and password are required');
      return;
    }
    setBusy(true);
    try {
      await login(email, password);
      navigate('/home');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="page entry">
      <img src="/logo.png" alt="PinStory logo" className="logo-small" />
      <h1 className="brand">PinStory</h1>
      <form className="card form" onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <label htmlFor="password">Password</label>
        <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Message type="error">{error}</Message>
        <button type="submit" className="btn btn-yellow" disabled={busy}>{busy ? 'Signing in...' : 'Sign In'}</button>
        <button type="button" className="link-btn" onClick={() => setError('Demo: use password 123456')}>Forgot password?</button>
        <p className="muted small">Demo users: katie, maria, orestis, anna, alex @pinstory.com / 123456</p>
      </form>
    </main>
  );
}
