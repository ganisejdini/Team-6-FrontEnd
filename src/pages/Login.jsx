import { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { api, inputData } from '../api/client';
export default function Login({ onLogin }) {
  const [error, setError] = useState(''),
    [busy, setBusy] = useState(false),
    [registering, setRegistering] = useState(false);
  const navigate = useNavigate();
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { token, user } = await api(
        'post',
        registering ? '/accounts' : '/sessions',
        inputData(e.currentTarget),
      );
      sessionStorage.setItem('pin-token', token);
      if (registering) navigate('/', { replace: true });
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
        <h2>{registering ? 'Create an account' : 'Sign in'}</h2>
        <form key={String(registering)} onSubmit={submit}>
          {registering && (
            <>
              <label>
                Name
                <input
                  name="name"
                  autoComplete="given-name"
                  maxLength={200}
                  required
                />
              </label>
              <label>
                Surname
                <input
                  name="surname"
                  autoComplete="family-name"
                  maxLength={200}
                  required
                />
              </label>
            </>
          )}
          <label>
            Email
            <input
              type="email"
              name="email"
              autoComplete="username"
              defaultValue={registering ? '' : 'katie@pinstory.example'}
              maxLength={254}
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              autoComplete={registering ? 'new-password' : 'current-password'}
              defaultValue={registering ? '' : 'PinStoryDemo1!'}
              minLength={registering ? 8 : undefined}
              maxLength={128}
              required
            />
          </label>
          {error && <p role="alert">{error}</p>}
          <button className="primary" disabled={busy}>
            {registering ? 'Sign up' : 'Sign in'} <ArrowRight size={18} />
          </button>
        </form>
        <p className="auth-switch">
          {registering ? 'Already have an account?' : 'New to PinStory?'}{' '}
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              setError('');
              setRegistering(!registering);
            }}
          >
            {registering ? 'Back to sign in' : 'Create an account'}
          </button>
        </p>
        {!registering && (
          <small>The form is prefilled with Katie’s demo credentials.</small>
        )}
      </section>
    </main>
  );
}
