import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

/** M-13: first page of the app. */
export default function EntryPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  if (user) return <Navigate to="/home" replace />;
  return (
    <main className="page entry">
      <img src="/logo.png" alt="PinStory logo" className="logo-big" />
      <h1 className="brand">PinStory</h1>
      <p className="tagline">Map your moments</p>
      <button type="button" className="btn btn-yellow wide" onClick={() => navigate('/login')}>Sign In</button>
    </main>
  );
}
