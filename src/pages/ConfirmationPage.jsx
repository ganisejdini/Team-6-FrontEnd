import { useNavigate } from 'react-router-dom';

export default function ConfirmationPage() {
  const navigate = useNavigate();

  return (
    <div className="confirmation-page-container">
      <div className="confirmation-content">
        <div className="check-circle-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#212121" strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <h2 className="confirmation-message">
          Personal Information saved successfully
        </h2>

        <button
          className="btn btn-yellow btn-full"
          style={{ marginTop: '32px' }}
          onClick={() => navigate('/profile-privacy')}
        >
          Next: Privacy Settings
        </button>
      </div>
    </div>
  );
}
