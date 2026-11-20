import { useEffect, useRef, useState } from 'react';
import { mapService, THESSALONIKI_CENTER, EXPERIENCE_COORDINATES } from '../services/mapService';

export default function InteractiveMap({
  experiences = [],
  onPinClick,
  onAddClick,
  height = '240px',
  interactive = true,
  center = THESSALONIKI_CENTER,
  zoom = 14
}) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Check if Leaflet is ready
    if (!window.L) {
      const checkTimer = setInterval(() => {
        if (window.L && !mapInstanceRef.current) {
          initMap();
          clearInterval(checkTimer);
        }
      }, 100);
      return () => clearInterval(checkTimer);
    } else {
      initMap();
    }

    function initMap() {
      if (mapInstanceRef.current) return;

      const map = mapService.createMap(mapContainerRef.current, center, zoom);
      if (map) {
        mapInstanceRef.current = map;
        renderMarkers(map);
      }
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [isOffline]);

  // Update markers when experiences change
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    renderMarkers(mapInstanceRef.current);
  }, [experiences]);

  const renderMarkers = (map) => {
    if (!map || !window.L) return;

    // Clear existing markers if any
    map.eachLayer((layer) => {
      if (layer instanceof window.L.Marker) {
        map.removeLayer(layer);
      }
    });

    experiences.forEach((exp, index) => {
      // Find coordinates or assign distributed coordinates in central Thessaloniki
      const coords = EXPERIENCE_COORDINATES[exp.id] || [
        40.6340 + (index * 0.004) * (index % 2 === 0 ? 1 : -1),
        22.9420 + (index * 0.005) * (index % 2 === 0 ? -1 : 1)
      ];

      const popupHtml = `
        <div style="font-family: inherit; font-size: 13px; min-width: 140px;">
          <strong style="color: #1a237e; display: block; margin-bottom: 4px;">${exp.title || 'Experience'}</strong>
          <div style="color: #616161; font-size: 12px; margin-bottom: 6px;">📍 ${exp.location || 'Thessaloniki'}</div>
          ${exp.rating ? `<div style="color: #f57f17; font-weight: 700;">⭐ ${exp.rating}/5</div>` : ''}
          <button 
            id="view-exp-${exp.id}" 
            style="margin-top: 8px; width: 100%; padding: 4px 8px; background: #1a237e; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 11px; font-weight: 600;"
          >
            View Details
          </button>
        </div>
      `;

      const marker = mapService.addMarker(map, coords[0], coords[1], {
        popupContent: popupHtml
      });

      if (marker) {
        marker.on('popupopen', () => {
          const btn = document.getElementById(`view-exp-${exp.id}`);
          if (btn && onPinClick) {
            btn.onclick = () => onPinClick(exp.id);
          }
        });
      }
    });
  };

  return (
    <div className="interactive-map-wrapper" style={{ height }}>
      {isOffline ? (
        <div className="map-offline-banner">
          <span style={{ fontSize: '24px' }}>📡</span>
          <p>Map requires an active internet connection (R-20)</p>
          <small>Working via Proxy Pattern (DP-2)</small>
        </div>
      ) : (
        <div ref={mapContainerRef} className="leaflet-map-element" style={{ width: '100%', height: '100%' }} />
      )}

      {/* Floating Add Experience Action Button on map corner (Mockup M-1, M-4) */}
      {onAddClick && (
        <button className="map-add-btn" onClick={onAddClick} title="Add Experience">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
      )}
    </div>
  );
}
