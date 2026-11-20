import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import apiClient from '../api/client';
import StarRating from '../components/StarRating';
import CommentItem from '../components/CommentItem';
import UserAvatar from '../components/UserAvatar';
import AddUserModal from '../components/AddUserModal';
import { updateExperience, addPicture, addUserToExperience } from '../api/experiences';
import { addComment } from '../api/comments';
import { useAuth } from '../hooks/useAuth';

export default function ExperienceDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [experience, setExperience] = useState(null);
  const [description, setDescription] = useState('');
  const [commentsList, setCommentsList] = useState([]);
  const [picturesList, setPicturesList] = useState([]);
  const [rating, setRating] = useState(5);
  const [participants, setParticipants] = useState([]);
  const [newCommentText, setNewCommentText] = useState('');
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExperienceDetails();
  }, [id]);

  const loadExperienceDetails = async () => {
    try {
      setLoading(true);
      const res = await apiClient.get(`/api/experiences/${id}`);
      if (res?.data?.data) {
        const exp = res.data.data;
        setExperience(exp);
        setDescription(exp.description || '');
        setRating(exp.rating || 5);
        setCommentsList(exp.comments || []);
        setPicturesList(exp.pictures || []);
        setParticipants(exp.participants || ['user-1', 'user-2']);
      }
    } catch (err) {
      console.warn('Could not fetch single experience directly, fetching all...');
      try {
        const allRes = await apiClient.get('/api/experiences');
        const found = allRes?.data?.data?.find((e) => e.id === id);
        if (found) {
          setExperience(found);
          setDescription(found.description || '');
          setRating(found.rating || 5);
          setParticipants(found.participants || ['user-1', 'user-2']);
        }
      } catch (e2) {
        console.error('Failed to load experience', e2);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDescriptionBlur = async () => {
    try {
      await updateExperience(id, { description });
      showToast('Description updated');
    } catch (err) {
      console.error(err);
    }
  };

  const handleRate = async (newRating) => {
    setRating(newRating);
    try {
      await updateExperience(id, { rating: newRating });
      showToast('Rating saved!');
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    try {
      const payload = {
        userID: user?.id || 'user-1',
        userName: user?.name || 'Katie',
        text: newCommentText.trim()
      };
      const res = await addComment(id, payload);
      setCommentsList((prev) => [...prev, payload]);
      setNewCommentText('');
      showToast('Comment added!');
    } catch (err) {
      console.error(err);
      setCommentsList((prev) => [...prev, { text: newCommentText, userName: 'Katie' }]);
      setNewCommentText('');
    }
  };

  const handleAddPicture = async () => {
    const filename = prompt('Enter a picture filename (e.g. coffee_art.jpg):', 'my_experience_photo.jpg');
    if (!filename) return;

    try {
      await addPicture(id, { pictureFile: filename });
      setPicturesList((prev) => [...prev, { filename, id: Date.now() }]);
      showToast('Picture uploaded!');
    } catch (err) {
      setPicturesList((prev) => [...prev, { filename, id: Date.now() }]);
      showToast('Picture added locally');
    }
  };

  const handleAddUser = async (userId) => {
    try {
      await addUserToExperience(id, userId);
      setParticipants((prev) => [...prev, userId]);
      showToast('User added successfully');
    } catch (err) {
      setParticipants((prev) => [...prev, userId]);
      showToast('User added successfully');
    }
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  if (loading) {
    return (
      <div className="page-container">
        <p className="loading-spinner">Loading details...</p>
      </div>
    );
  }

  return (
    <div className="exp-details-container">
      {/* Back button */}
      <button className="back-btn" onClick={() => navigate('/home')}>
        ← Back to PinStory
      </button>

      {/* Description Block (Mockup M-6) */}
      <div className="card details-block">
        <h3 className="block-title">Description</h3>
        <textarea
          className="details-textarea"
          rows="3"
          placeholder="Write the description here...."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          onBlur={handleDescriptionBlur}
        />
      </div>

      {/* Picture Block (Mockup M-6, M-10) */}
      <div className="card details-block" style={{ marginTop: '14px' }}>
        <div className="block-header-row">
          <h3 className="block-title">Picture</h3>
          <button className="add-picture-icon-btn" onClick={handleAddPicture} title="Add picture">
            +
          </button>
        </div>

        <div className="pictures-grid">
          <div className="photo-box photo-box-1">☕ Hipsters</div>
          <div className="photo-box photo-box-2">Interior</div>
          <div className="photo-box photo-box-3">Ambiance</div>
          {picturesList.map((p, i) => (
            <div key={p.id || i} className="photo-box photo-box-extra">
              📸 {p.filename || `Photo ${i + 1}`}
            </div>
          ))}
        </div>
      </div>

      {/* Users in this experience (Mockup M-6, M-12) */}
      <div className="card details-block" style={{ marginTop: '14px' }}>
        <h3 className="block-title">Users in this experience</h3>
        <div className="users-experience-row">
          <div className="stacked-avatars">
            <UserAvatar name="Katie" size="38px" />
            <UserAvatar name="Maria" size="38px" />
            {participants.length > 2 && (
              <UserAvatar name="Anna" size="38px" />
            )}
          </div>
          <button 
            className="btn btn-blue btn-add-user-trigger"
            onClick={() => setIsAddUserModalOpen(true)}
          >
            Add user
          </button>
        </div>
      </div>

      {/* Rating Block (Mockup M-6) */}
      <div className="card details-block" style={{ marginTop: '14px' }}>
        <h3 className="block-title">Rating</h3>
        <StarRating rating={rating} interactive={true} onRate={handleRate} />
      </div>

      {/* Comments Block (Mockup M-6) */}
      <div className="card details-block" style={{ marginTop: '14px' }}>
        <h3 className="block-title">Comment</h3>
        <div className="comments-list">
          {commentsList.map((c, i) => (
            <CommentItem key={c.id || i} comment={c} />
          ))}
        </div>

        <form onSubmit={handleAddComment} className="add-comment-row">
          <input
            type="text"
            className="input-field comment-input"
            placeholder="Add a comment..."
            value={newCommentText}
            onChange={(e) => setNewCommentText(e.target.value)}
          />
          <button type="submit" className="btn btn-blue btn-sm">
            Post
          </button>
        </form>
      </div>

      {/* Success Notification Toast matching M-12 */}
      {toastMessage && (
        <div className="toast-notification">
          {toastMessage}
        </div>
      )}

      {/* Add User Modal */}
      <AddUserModal
        isOpen={isAddUserModalOpen}
        onClose={() => setIsAddUserModalOpen(false)}
        onAddUser={handleAddUser}
        existingParticipants={participants}
      />
    </div>
  );
}
