export default function MapPlaceholder({ experiences = [], onPinClick, onAddClick }) {
  return (
    <div className="map-container">
      <div className="map-graphic">
        {/* SVG Styled Map Representation */}
        <svg viewBox="0 0 400 200" className="map-svg">
          <rect width="400" height="200" fill="#e8f5e9" rx="16" />
          <path d="M0,80 Q100,50 200,90 T400,60" fill="none" stroke="#81c784" strokeWidth="18" />
          <path d="M50,0 Q120,100 220,130 T380,200" fill="none" stroke="#a5d6a7" strokeWidth="12" />
          <path d="M0,150 Q150,140 250,180 T400,160" fill="none" stroke="#64b5f6" strokeWidth="24" opacity="0.6" />
          
          {/* Street Grid Lines */}
          <line x1="80" y1="20" x2="160" y2="180" stroke="#ffffff" strokeWidth="4" />
          <line x1="180" y1="10" x2="240" y2="170" stroke="#ffffff" strokeWidth="4" />
          <line x1="280" y1="30" x2="340" y2="190" stroke="#ffffff" strokeWidth="4" />
          <line x1="30" y1="90" x2="360" y2="110" stroke="#ffffff" strokeWidth="5" />
          
          {/* Map Pins */}
          {experiences.slice(0, 5).map((exp, idx) => {
            const coords = [
              { x: 130, y: 70 },
              { x: 190, y: 90 },
              { x: 230, y: 60 },
              { x: 150, y: 130 },
              { x: 310, y: 100 }
            ][idx % 5];
            
            return (
              <g 
                key={exp.id || idx} 
                className="map-pin-group"
                onClick={() => onPinClick && onPinClick(exp.id)}
                style={{ cursor: 'pointer' }}
              >
                <circle cx={coords.x} cy={coords.y} r="10" fill="#1a237e" />
                <circle cx={coords.x} cy={coords.y} r="4" fill="#ffffff" />
                <path d={`M${coords.x - 6},${coords.y + 4} L${coords.x},${coords.y + 16} L${coords.x + 6},${coords.y + 4} Z`} fill="#1a237e" />
              </g>
            );
          })}
        </svg>

        {/* Floating Add Experience Action Button on map corner */}
        {onAddClick && (
          <button className="map-add-btn" onClick={onAddClick} title="Add Experience">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
