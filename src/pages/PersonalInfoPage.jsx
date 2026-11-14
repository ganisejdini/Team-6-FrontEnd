import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Avatar from '../components/Avatar.jsx';
import Loader from '../components/Loader.jsx';
import Message from '../components/Message.jsx';
import useApi from '../hooks/useApi.js';
import { useAuth } from '../context/AuthContext.jsx';
import { getUser, updateUser } from '../api/usersApi.js';
import { isValidImage, validatePersonalInfo } from '../utils/validators.js';

/** M-15 / M-16: enter personal information (story S-4, R-21). */
export default function PersonalInfoPage() {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();
  const photoInput = useRef(null);
  const { data: profile, loading } = useApi(() => getUser(user.id), [user.id]);
  const [form, setForm] = useState(null);
  const [error, setError] = useState(null);
  const [saved, setSaved] = useState(null);

  useEffect(() => {
    if (!profile) return;
    const [yyyy = '', mm = '', dd = ''] = (profile.dateOfBirth || '').split('-');
    setForm({
      name: profile.name || '',
      surname: profile.surname || '',
      dd, mm, yyyy,
      nationality: profile.nationality || '',
      gender: profile.gender || '',
      profilePhoto: profile.profilePhoto || null,
    });
  }, [profile]);

  if (loading || !form) return <main className="page"><Header /><Loader /></main>;

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });
  const dateOfBirth = form.dd && form.mm && form.yyyy
    ? `${form.yyyy.padStart(4, '0')}-${form.mm.padStart(2, '0')}-${form.dd.padStart(2, '0')}`
    : '';

  const handlePhoto = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!isValidImage(file)) {
      setError('Please upload a valid image file');
      return;
    }
    if (file.size > 500 * 1024) {
      setError('Please choose a photo smaller than 500KB');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setForm((f) => ({ ...f, profilePhoto: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaved(null);
    const payload = {
      name: form.name, surname: form.surname, dateOfBirth, nationality: form.nationality, gender: form.gender, profilePhoto: form.profilePhoto,
    };
    const validation = validatePersonalInfo(payload);
    if (validation) {
      setError(validation);
      return;
    }
    setError(null);
    try {
      const res = await updateUser(user.id, payload);
      refreshUser(res.data);
      setSaved(res.message);
    } catch (err) {
      setError(err.message);
    }
  };

  if (saved) {
    return (
      <main className="page">
        <Header />
        <div className="card center confirm">
          <div className="confirm-icon">✓</div>
          <h2 className="title">{saved}</h2>
          <button type="button" className="btn btn-yellow" onClick={() => navigate('/profile/privacy')}>Continue</button>
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      <Header />
      <form className="card form" onSubmit={handleSubmit} noValidate>
        <h2 className="title center">Personal Information</h2>
        <span className="label">Profile Photo</span>
        <button type="button" className="photo-btn" onClick={() => photoInput.current?.click()} title="Upload profile photo">
          {form.profilePhoto ? <Avatar user={{ ...user, profilePhoto: form.profilePhoto }} size={72} /> : <span className="photo-plus">＋</span>}
        </button>
        <input ref={photoInput} type="file" accept=".jpg,.jpeg,.png" hidden onChange={handlePhoto} />
        <label htmlFor="name">Name</label>
        <input id="name" value={form.name} onChange={set('name')} />
        <label htmlFor="surname">Surname</label>
        <input id="surname" value={form.surname} onChange={set('surname')} />
        <span className="label">Date of birth</span>
        <div className="row">
          <input aria-label="Day" placeholder="DD" maxLength={2} value={form.dd} onChange={set('dd')} />
          <input aria-label="Month" placeholder="MM" maxLength={2} value={form.mm} onChange={set('mm')} />
          <input aria-label="Year" placeholder="YYYY" maxLength={4} value={form.yyyy} onChange={set('yyyy')} />
        </div>
        <label htmlFor="nationality">Nationality</label>
        <input id="nationality" value={form.nationality} onChange={set('nationality')} />
        <label htmlFor="gender">Gender</label>
        <select id="gender" value={form.gender} onChange={set('gender')}>
          <option value="">Select</option>
          <option>Female</option>
          <option>Male</option>
          <option>Other</option>
        </select>
        <Message type="error">{error}</Message>
        <button type="submit" className="btn btn-yellow">Create Profile</button>
      </form>
    </main>
  );
}
