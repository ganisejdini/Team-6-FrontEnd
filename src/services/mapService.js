/**
 * Map Service implementing the Proxy Pattern (DP-2 / R-16 / R-20)
 * 
 * Interposes MapServiceProxy to check network connectivity
 * before requesting external map tile rendering or coordinates.
 */

// Thessaloniki Default Coordinates
export const THESSALONIKI_CENTER = [40.6401, 22.9444];

// Predefined mock coordinates for Thessaloniki experiences
export const EXPERIENCE_COORDINATES = {
  'exp-1': [40.6350, 22.9400], // Hipsters Cafe
  'exp-2': [40.6264, 22.9484], // White Tower
  'exp-3': [40.6324, 22.9410], // Aristotelous Square
  'exp-4': [40.6358, 22.9358], // Ladadika
  'exp-5': [40.6050, 22.9550], // Nea Paralia
};

class RealMapService {
  /**
   * Initializes the Leaflet map instance on a given DOM element
   */
  createMap(elementId, center = THESSALONIKI_CENTER, zoom = 14) {
    const L = window.L;
    if (!L) {
      throw new Error('Leaflet library is not loaded');
    }

    const map = L.map(elementId, {
      zoomControl: false,
      attributionControl: false,
    }).setView(center, zoom);

    // OpenStreetMap Tile Layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
    }).addTo(map);

    // Re-position zoom control to top-right
    L.control.zoom({ position: 'topright' }).addTo(map);

    return map;
  }

  /**
   * Adds custom styled experience markers with popups
   */
  addMarker(map, lat, lng, options = {}) {
    const L = window.L;
    if (!L || !map) return null;

    // Custom Pin HTML Icon
    const customIcon = L.divIcon({
      className: 'custom-map-pin',
      html: `
        <div class="pin-marker-wrapper">
          <div class="pin-marker-head">
            <span class="pin-marker-dot"></span>
          </div>
          <div class="pin-marker-pointer"></div>
        </div>
      `,
      iconSize: [28, 36],
      iconAnchor: [14, 36],
      popupAnchor: [0, -36],
    });

    const marker = L.marker([lat, lng], { icon: customIcon }).addTo(map);

    if (options.popupContent) {
      marker.bindPopup(options.popupContent);
    }

    if (options.onClick) {
      marker.on('click', options.onClick);
    }

    return marker;
  }
}

/**
 * DP-2 Protection / Smart Proxy
 * Intercepts map operations and gracefully handles network unavailability (R-20).
 */
class MapServiceProxy {
  constructor() {
    this.realService = new RealMapService();
  }

  isOnline() {
    return typeof navigator !== 'undefined' && navigator.onLine;
  }

  createMap(elementId, center, zoom) {
    if (!this.isOnline()) {
      console.warn('[MapServiceProxy] Offline detected. External map service cannot be initialized.');
      return null;
    }
    try {
      return this.realService.createMap(elementId, center, zoom);
    } catch (err) {
      console.error('[MapServiceProxy] Failed to initialize external map service:', err);
      return null;
    }
  }

  addMarker(map, lat, lng, options) {
    if (!this.isOnline() || !map) {
      return null;
    }
    return this.realService.addMarker(map, lat, lng, options);
  }
}

export const mapService = new MapServiceProxy();
