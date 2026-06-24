import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in React-Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const PickupTrackerMap = ({ pickupLocation, status }) => {
  // Default to a central location (e.g., New Delhi, India for our culturally relevant update)
  const defaultCenter = [28.6139, 77.2090]; 
  const position = pickupLocation || defaultCenter;

  return (
    <div style={{ height: '300px', width: '100%', borderRadius: '1rem', overflow: 'hidden' }} className="shadow-sm border">
      <MapContainer center={position} zoom={13} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position}>
          <Popup>
            <strong>Pickup Location</strong> <br />
            Status: {status || 'Pending'}
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default PickupTrackerMap;
