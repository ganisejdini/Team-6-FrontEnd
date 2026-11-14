import { Link } from 'react-router-dom';
import Avatar from './Avatar.jsx';
import StarRating from './StarRating.jsx';
import { capitalize, formatDate } from '../utils/formatters.js';

/**
 * Card of one experience in the home page list.
 * @param {{experience: Object}} props
 */
export default function ExperienceCard({ experience }) {
  const { id, owner, title, location, date, category, rating, coverPicture, visibility, pictureCount, commentCount } = experience;
  return (
    <Link to={`/experiences/${id}`} className="exp-card">
      <div className="exp-card-head">
        <Avatar user={owner} size={40} />
        <div>
          <strong>{owner?.name || owner?.username}</strong>
          <div className="muted small">{formatDate(date)}</div>
          <div className="muted small">in {location}</div>
        </div>
        {visibility === 'private' && <span className="badge">🔒 Private</span>}
      </div>
      <h3 className="exp-card-title">{title}</h3>
      {coverPicture && <img className="exp-card-img" src={coverPicture} alt={title} />}
      <div className="exp-card-foot">
        <span className="chip">{capitalize(category)}</span>
        <StarRating value={rating} />
      </div>
      <div className="muted small">📷 {pictureCount} · 💬 {commentCount}</div>
    </Link>
  );
}
