import { useNavigate } from 'react-router-dom';
import UserAvatar from './UserAvatar';

export default function ExperienceCard({ experience }) {
  const navigate = useNavigate();

  return (
    <div 
      className="experience-card"
      onClick={() => navigate(`/experience/${experience.id}`)}
    >
      <div className="experience-card-header">
        <UserAvatar name={experience.creatorName || 'Katie'} size="42px" />
        <div className="experience-card-meta">
          <h4 className="experience-card-author">{experience.creatorName || 'Katie'}</h4>
          <p className="experience-card-subtitle">
            {experience.date || 'Recent'} in <strong>{experience.location || 'Thessaloniki'}</strong>
          </p>
        </div>
        <button className="more-options-btn" onClick={(e) => { e.stopPropagation(); }}>
          •••
        </button>
      </div>

      <p className="experience-card-title">{experience.title}</p>
      {experience.description && (
        <p className="experience-card-desc">{experience.description}</p>
      )}

      {/* Photo previews */}
      <div className="experience-card-photos">
        <div className="photo-preview placeholder-photo-1">
          <span>☕ Hipsters</span>
        </div>
        <div className="photo-preview placeholder-photo-2">
          <span>📸 Moments</span>
        </div>
      </div>

      <div className="experience-card-footer">
        <span className="card-rating">⭐ {experience.rating ? `${experience.rating}/5` : 'Not rated'}</span>
        <span className="card-badge">{experience.category || 'Experience'}</span>
      </div>
    </div>
  );
}
