/*'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { colleges } from '@/lib/colleges';
import L from 'leaflet';

// Fix default Leaflet icons in Next.js
import 'leaflet/dist/leaflet.css';
delete (L.Icon.Default as any).prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: '/leaflet/marker-icon.png',
  iconRetinaUrl: '/leaflet/marker-icon-2x.png',
  shadowUrl: '/leaflet/marker-shadow.png',
});

export default function MapView() {
  return (
    <MapContainer
      center={[19.7515, 75.7139]} // Maharashtra center
      zoom={6}
      scrollWheelZoom={true}
      className="h-full w-full rounded-lg"
    >
      <TileLayer
        attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {colleges.map((college) => (
        <Marker key={college.id} position={[college.lat, college.lng]}>
          <Popup>
            <strong>{college.name}</strong>
            <br />
            {college.location}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
*/