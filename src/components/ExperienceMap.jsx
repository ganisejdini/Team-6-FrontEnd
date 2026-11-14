import { CircleMarker, MapContainer, Popup, TileLayer, useMapEvents } from 'react-leaflet';
import { Link } from 'react-router-dom';
import 'leaflet/dist/leaflet.css';
import { MAP_CENTER } from '../utils/constants.js';

/** Listens for map clicks and reports the clicked coordinates. */
function ClickHandler({ onPick }) {
  useMapEvents({ click: (e) => onPick([e.latlng.lat, e.latlng.lng]) });
  return null;
}

/**
 * Map with a pin for every experience (R-16), using OpenStreetMap tiles.
 * If onPick is given, clicking the map selects a point (used when creating an experience).
 * @param {{experiences?: Object[], picked?: number[], onPick?: Function, height?: number}} props
 */
export default function ExperienceMap({ experiences = [], picked, onPick, height = 220 }) {
  return (
    <div className="map-wrap" style={{ height }}>
      <MapContainer center={MAP_CENTER} zoom={14} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {experiences.map((exp) => (
          <CircleMarker key={exp.id} center={[exp.lat, exp.lng]} radius={9} pathOptions={{ color: '#2b3a8f', fillColor: '#4a5bd4', fillOpacity: 0.9 }}>
            <Popup>
              <strong>{exp.title}</strong><br />
              {exp.location}<br />
              <Link to={`/experiences/${exp.id}`}>Open</Link>
            </Popup>
          </CircleMarker>
        ))}
        {picked && (
          <CircleMarker center={picked} radius={10} pathOptions={{ color: '#d9363e', fillColor: '#ff5a5f', fillOpacity: 0.9 }} />
        )}
        {onPick && <ClickHandler onPick={onPick} />}
      </MapContainer>
    </div>
  );
}
