import { useState } from 'react';
import UserAvatar from './UserAvatar';

export default function CommentItem({ comment }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="comment-item">
      <UserAvatar name={comment.userName || 'User'} size="36px" />
      <div className="comment-content">
        <span className="comment-text">{comment.text}</span>
      </div>
      <button 
        className="comment-heart-btn"
        onClick={() => setLiked(!liked)}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill={liked ? '#e53935' : 'none'}
          stroke={liked ? '#e53935' : '#757575'}
          strokeWidth="1.5"
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </button>
    </div>
  );
}
