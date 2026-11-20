export default function CategoryFilter({ activeCategory, onSelectCategory }) {
  const categories = [
    { id: 'coffee', label: 'Coffee', icon: '☕', color: '#fff9c4', activeColor: '#f5c518' },
    { id: 'activities', label: 'Activities', icon: '📈', color: '#c8e6c9', activeColor: '#43a047' },
    { id: 'sights', label: 'Sights', icon: '👁️', color: '#bbdefb', activeColor: '#42a5f5' }
  ];

  return (
    <div className="category-filter-row">
      {categories.map((cat) => {
        const isActive = activeCategory === cat.id;
        return (
          <button
            key={cat.id}
            className={`category-pill ${isActive ? 'active' : ''}`}
            style={{
              backgroundColor: isActive ? cat.activeColor : cat.color,
              color: isActive && cat.id !== 'coffee' ? '#ffffff' : '#212121'
            }}
            onClick={() => onSelectCategory(isActive ? '' : cat.id)}
          >
            <span className="category-icon">{cat.icon}</span>
            <span className="category-label">{cat.label}</span>
          </button>
        );
      })}
    </div>
  );
}
