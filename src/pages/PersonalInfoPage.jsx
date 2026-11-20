import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { updateUser } from '../api/users';

export default function PersonalInfoPage() {
  const navigate = useNavigate();
  const { user, updateUser: updateAuthContext } = useAuth();

  const [formData, setFormData] = useState({
    name: user?.name || 'Katie',
    surname: user?.surname || 'Papadopoulou',
    birthDay: '15',
    birthMonth: '03',
    birthYear: '1998',
    nationality: user?.nationality || 'Greek',
    gender: user?.gender || 'Female'
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (field, val) => {
    setFormData((prev) => ({ ...prev, [field]: val }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.surname || !formData.nationality) {
      setError('Please fill in all required personal information fields!');
      return;
    }

    try {
      setLoading(true);
      const userId = user?.id || 'user-1';
      const payload = {
        name: formData.name,
        surname: formData.surname,
        nationality: formData.nationality,
        gender: formData.gender,
        dateOfBirth: `${formData.birthYear}-${formData.birthMonth}-${formData.birthDay}`
      };

      const res = await updateUser(userId, payload);
      if (res?.data) {
        updateAuthContext(res.data);
      }
      navigate('/confirmation');
    } catch (err) {
      setError('Could not save personal info. Proceeding locally.');
      setTimeout(() => navigate('/confirmation'), 1000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="personal-info-container">
      <div className="card personal-info-card">
        <h2 className="page-heading">Personal Information</h2>
        <hr className="divider" />

        {/* Profile Photo Placeholder */}
        <div className="photo-upload-container">
          <label className="photo-upload-label">Profile Photo</label>
          <div className="photo-circle-upload">
            <span className="photo-add-icon">+</span>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="input-field"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
            />
          </div>

          <div className="form-group" style={{ marginTop: '12px' }}>
            <label className="form-label">Surname</label>
            <input
              type="text"
              className="input-field"
              value={formData.surname}
              onChange={(e) => handleChange('surname', e.target.value)}
            />
          </div>

          <div className="form-group" style={{ marginTop: '12px' }}>
            <label className="form-label">Date of birth</label>
            <div className="dob-row">
              <input
                type="text"
                placeholder="DD"
                className="input-field dob-input"
                value={formData.birthDay}
                onChange={(e) => handleChange('birthDay', e.target.value)}
              />
              <input
                type="text"
                placeholder="MM"
                className="input-field dob-input"
                value={formData.birthMonth}
                onChange={(e) => handleChange('birthMonth', e.target.value)}
              />
              <input
                type="text"
                placeholder="YYYY"
                className="input-field dob-input-year"
                value={formData.birthYear}
                onChange={(e) => handleChange('birthYear', e.target.value)}
              />
            </div>
          </div>

          <div className="form-group" style={{ marginTop: '12px' }}>
            <label className="form-label">Nationality</label>
            <input
              type="text"
              className="input-field"
              value={formData.nationality}
              onChange={(e) => handleChange('nationality', e.target.value)}
            />
          </div>

          <div className="form-group" style={{ marginTop: '12px' }}>
            <label className="form-label">Gender</label>
            <select
              className="input-field"
              value={formData.gender}
              onChange={(e) => handleChange('gender', e.target.value)}
            >
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {error && <p className="error-text" style={{ marginTop: '12px' }}>{error}</p>}

          <button
            type="submit"
            className="btn btn-yellow btn-full"
            style={{ marginTop: '24px' }}
            disabled={loading}
          >
            Create Profile
          </button>
        </form>
      </div>
    </div>
  );
}
