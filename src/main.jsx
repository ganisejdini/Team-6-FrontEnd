import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, NavLink, Route, Routes, Link } from 'react-router-dom';
import { Compass, Users, UserRound, LogOut, Moon } from 'lucide-react';
import { api } from './api/client';
import Login from './pages/Login';
import Home from './pages/Home';
import Details, { Members } from './pages/Details';
import Create from './pages/Create';
import Profile from './pages/Profile';
import People from './pages/People';
import './style.css';

function App() {
  const [signed, setSigned] = useState(!!sessionStorage.getItem('pin-token')),
    [model, setModel] = useState(null);
  const [message, setMessage] = useState(''),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false);
  const [dark, setDark] = useState(
    localStorage.getItem('pin-theme') === 'dark',
  );
  const pending = useRef(false);
  const reset = useCallback(() => {
    sessionStorage.removeItem('pin-token');
    setSigned(false);
    setModel(null);
    setError('');
    setMessage('');
  }, []);
  const refresh = useCallback(async () => {
    const [me, items, users] = await Promise.all([
      api('get', '/me'),
      api('get', '/experiences'),
      api('get', '/users'),
    ]);
    setModel({ me, items, users });
  }, []);
  useEffect(() => {
    if (signed) refresh().catch((e) => setError(e.message));
  }, [signed, refresh]);
  useEffect(() => {
    window.addEventListener('session-expired', reset);
    return () => window.removeEventListener('session-expired', reset);
  }, [reset]);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem('pin-theme', dark ? 'dark' : 'light');
  }, [dark]);
  async function run(action, success) {
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    setError('');
    setMessage('');
    try {
      await action();
      await refresh();
      setMessage(success);
    } catch (e) {
      setError(e.message);
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  async function logout() {
    try {
      await api('delete', '/sessions/current');
      reset();
    } catch (e) {
      setError(e.message);
    }
  }
  if (!signed)
    return (
      <Login
        onLogin={() => {
          setSigned(true);
          setError('');
        }}
      />
    );
  const props = { ...model, run, busy };
  return (
    <>
      <header>
        <div className="bar">
          <Link className="wordmark" to="/">
            <img src="/pinstory.png" alt="" />
            PinStory
          </Link>
          <nav>
            {[
              [Compass, 'Explore', '/'],
              [Users, 'People', '/people'],
              [UserRound, 'Profile', '/profile'],
            ].map(([Icon, label, path]) => (
              <NavLink end key={path} to={path}>
                <Icon size={18} />
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="actions">
            <button
              aria-label="Toggle dark mode"
              onClick={() => setDark(!dark)}
            >
              <Moon size={18} />
            </button>
            <button aria-label="Sign out" onClick={logout}>
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </header>
      <main className="content" aria-busy={busy}>
        {error && (
          <p className="alert" role="alert">
            {error} <button onClick={() => setError('')}>Dismiss</button>
          </p>
        )}
        {message && (
          <p className="notice" role="status">
            {message}
            <button aria-label="Dismiss message" onClick={() => setMessage('')}>
              ×
            </button>
          </p>
        )}
        {model ? (
          <Routes>
            <Route path="/" element={<Home {...props} />} />
            <Route path="/new" element={<Create {...props} />} />
            <Route path="/experience/:id" element={<Details {...props} />} />
            <Route
              path="/experience/:id/people"
              element={<Members {...props} />}
            />
            <Route path="/profile" element={<Profile {...props} />} />
            <Route path="/people" element={<People {...props} />} />
            <Route
              path="*"
              element={<Link to="/">Return to your PinStory</Link>}
            />
          </Routes>
        ) : error ? (
          <button
            onClick={() =>
              refresh()
                .then(() => setError(''))
                .catch((e) => setError(e.message))
            }
          >
            Retry
          </button>
        ) : (
          <p>Loading your journal…</p>
        )}
      </main>
    </>
  );
}
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
