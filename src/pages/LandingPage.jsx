import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-page-container">
      <div className="landing-content">
        {/* PinStory Logo representation */}
        <div className="landing-logo-card">
          <div className="map-book-icon">
            <svg viewBox="0 0 100 100" width="120" height="120">
              <rect x="10" y="10" width="80" height="80" rx="16" fill="#e3f2fd" stroke="#1a237e" strokeWidth="4" />
              <path d="M20,30 Q50,20 80,30 L80,80 Q50,70 20,80 Z" fill="#ffffff" stroke="#1a237e" strokeWidth="3" />
              <circle cx="50" cy="50" r="10" fill="#1a237e" />
              <circle cx="50" cy="50" r="4" fill="#ffffff" />
            </svg>
          </div>
          <h1 className="landing-brand-title">PinStory</h1>
          <p className="landing-brand-tagline">Map your moments</p>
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
