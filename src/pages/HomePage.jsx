import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import InteractiveMap from '../components/InteractiveMap';
import ExperienceCard from '../components/ExperienceCard';
import AddUserModal from '../components/AddUserModal';
import { getExperiences } from '../api/experiences';

export default function HomePage() {
  const navigate = useNavigate();
  const [experiences, setExperiences] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    loadExperiences();
  }, [category]);

  const loadExperiences = async () => {
    try {
      setLoading(true);
      const params = {};
      if (category) params.keyword = category;
      const res = await getExperiences(params);
      if (res?.data) {
        setExperiences(res.data);
      }
    } catch (err) {
      console.error('Failed to load experiences:', err);
    } finally {
      setLoading(false);
    }
  };

  const filtered = experiences.filter((exp) => {
    if (!search) return true;
    const term = search.toLowerCase();
    return (
      exp.title?.toLowerCase().includes(term) ||
      exp.location?.toLowerCase().includes(term) ||
      exp.description?.toLowerCase().includes(term)
    );
  });

  const handleUserAdded = (userId) => {
    setToastMessage('Mutual follower added successfully!');
    setTimeout(() => setToastMessage(''), 3000);
  };

  return (
    <div className="home-page-container">
      <Navbar onAddUserClick={() => setIsAddUserModalOpen(true)} />

      <SearchBar value={search} onChange={setSearch} />

      <CategoryFilter
        activeCategory={category}
        onSelectCategory={setCategory}
      />

      <div className="section-block">
        <h3 className="section-title-blue">Your PinStory</h3>
        <InteractiveMap
          experiences={filtered}
          onPinClick={(id) => navigate(`/experience/${id}`)}
          onAddClick={() => navigate('/create-experience')}
          height="230px"
        />
      </div>

      <div className="section-block" style={{ marginTop: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <h3 className="section-title-blue">Your Experience</h3>
          <button 
            className="btn btn-blue btn-sm"
            style={{ padding: '6px 14px', fontSize: '0.85rem' }}
            onClick={() => navigate('/create-experience')}
          >
            + Add New
          </button>
        </div>

        {loading ? (
          <div className="loading-spinner">Loading experiences...</div>
        ) : filtered.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#757575', padding: '24px 0' }}>
            No experiences found. Tap "+ Add New" to create one!
          </p>
        ) : (
          <div className="experience-list">
            {filtered.map((exp) => (
              <ExperienceCard key={exp.id} experience={exp} />
            ))}
          </div>
        )}
      </div>

      {/* Add User / Mutual Followers Modal (Mockup M-9, M-11) */}
      <AddUserModal
        isOpen={isAddUserModalOpen}
        onClose={() => setIsAddUserModalOpen(false)}
        onAddUser={handleUserAdded}
        existingParticipants={[]}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="toast-notification">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
