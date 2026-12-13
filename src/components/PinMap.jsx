import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

/** A map of saved experiences, or a draggable pin when choosing a location. */
export default function PinMap({ items = [], onOpen, onPick, position }) {
  const element = useRef(null),
    map = useRef(null),
    callbacks = useRef({});
  callbacks.current = { onOpen, onPick };
  useEffect(() => {
    const view = L.map(element.current, { scrollWheelZoom: false }).setView(
      [40.631, 22.946],
      15,
    );
    map.current = view;
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(view);
    view.on('click', (e) =>
      callbacks.current.onPick?.([e.latlng.lat, e.latlng.lng]),
    );
    return () => {
      // Σταματάμε τυχόν κίνηση (zoom/pan) πριν αφαιρεθεί ο χάρτης,
      // αλλιώς το Leaflet πετάει σφάλμα '_leaflet_pos' σε χάρτη που δεν υπάρχει.
      view.stop();
      view.off();
      view.remove();
    };
  }, []);
  const signature = JSON.stringify(
    items.map(({ id, title, lat, lng }) => [id, title, lat, lng]),
  );
  const selected = JSON.stringify(position || null);
  useEffect(() => {
    const view = map.current,
      layer = L.layerGroup().addTo(view);
    const place = JSON.parse(selected);
    const pins = place
      ? [['', 'Selected location', ...place]]
      : JSON.parse(signature);
    const points = [];
    for (const [id, title, lat, lng] of pins) {
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;
      const point = [lat, lng];
      points.push(point);
      const icon = L.divIcon({
        className: 'map-marker',
        html: '<span></span>',
        iconSize: [24, 28],
        iconAnchor: [12, 28],
      });
      const marker = L.marker(point, { icon, title, draggable: !!place }).addTo(
        layer,
      );
      const label = document.createElement('strong');
      label.textContent = title;
      marker.bindTooltip(label);
      marker.on('click', () => {
        if (id) callbacks.current.onOpen?.(id);
      });
      marker.on('dragend', () => {
        const p = marker.getLatLng();
        callbacks.current.onPick?.([p.lat, p.lng]);
      });
    }
    if (points.length && !place)
      view.fitBounds(points, { padding: [45, 45], maxZoom: 15, animate: false });
    return () => layer.remove();
  }, [signature, selected]);
  return <div className="map" aria-label="Experience map" ref={element} />;
}
