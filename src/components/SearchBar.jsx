export default function SearchBar({ value, onChange, placeholder = 'Search username, experience' }) {
  return (
    <div className="search-bar-container">
      <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#757575" strokeWidth="2">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
      <input
        type="text"
        className="search-input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button className="search-clear-btn" onClick={() => onChange('')}>
          ×
        </button>
      )}
    </div>
  );
}
