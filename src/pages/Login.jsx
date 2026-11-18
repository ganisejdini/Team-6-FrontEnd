import { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { api, inputData } from '../api/client';
export default function Login({ onLogin }) {
  const [error, setError] = useState(''),
    [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { token, user } = await api(
        'post',
        '/sessions',
        inputData(e.currentTarget),
      );
      sessionStorage.setItem('pin-token', token);
      onLogin(user);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="login">
      <section className="brandpanel">
        <img src="/pinstory.png" alt="PinStory illustrated map and journal" />
        <h1>PinStory</h1>
        <p>Map your moments</p>
      </section>
      <section className="loginform">
        <MapPin size={28} />
        <h2>Sign in</h2>
        <form onSubmit={submit}>
          <label>
            Email
            <input
              type="email"
              name="email"
              autoComplete="username"
              defaultValue="katie@pinstory.example"
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              defaultValue="PinStoryDemo1!"
              required
            />
          </label>
          {error && <p role="alert">{error}</p>}
          <button className="primary" disabled={busy}>
            {busy ? 'Signing in…' : 'Sign in'} <ArrowRight size={18} />
          </button>
        </form>
        <small>
          The demo opens with Katie’s account. You can also sign in as
          maria@pinstory.example with the same demo password.
        </small>
      </section>
    </main>
  );
}
