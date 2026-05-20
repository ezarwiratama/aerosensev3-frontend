"use client";
import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

const customIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

// Helper component untuk menangani event klik di peta
function LocationFinder({ onLocationFound }) {
  useMapEvents({
    click(e) {
      onLocationFound(e.latlng);
    },
  });
  return null;
}

export default function MapPicker({ onSelectLocation, initialPosition }) {
  const [position, setPosition] = useState(initialPosition);
  
  // Koordinat default: Kampus UNDIP
  const center = initialPosition ? [initialPosition.lat, initialPosition.lng] : [-7.0536, 110.4378];

  const handleLocationFound = (latlng) => {
    setPosition(latlng);
    if (onSelectLocation) {
      onSelectLocation(latlng);
    }
  };

  return (
    <div className="h-[250px] w-full rounded-xl overflow-hidden border-2 border-indigo-100 relative z-0">
      <MapContainer center={center} zoom={16} scrollWheelZoom={true} className="h-full w-full">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <LocationFinder onLocationFound={handleLocationFound} />
        {position && <Marker position={[position.lat, position.lng]} icon={customIcon} />}
      </MapContainer>
    </div>
  );
}