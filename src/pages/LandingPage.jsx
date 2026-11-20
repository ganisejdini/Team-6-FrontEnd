import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-page-container">
      <div className="landing-content">
        {/* Official PinStory Logo */}
        <div className="landing-logo-card">
          <img src="/logo.png" alt="PinStory - Map your moments" className="landing-logo-img" />
        </div>

        <div className="landing-actions">
          <button 
            className="btn btn-yellow btn-full landing-btn"
            onClick={() => navigate('/signin')}
          >
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}
