"use client";
import { MapContainer, TileLayer, Marker, Popup, LayersControl } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Cpu, Battery, Signal } from 'lucide-react';

// Perbaikan Bug: Ikon marker bawaan Leaflet sering tidak muncul di Next.js
const customIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

export default function NodeMap({ nodes }) {
  // Titik pusat peta: Koordinat Fakultas Teknik Universitas Diponegoro
  const undipCenter = [-7.0536, 110.4378];

  return (
    <div className="h-[450px] w-full rounded-2xl overflow-hidden border border-slate-100 shadow-inner relative">
      <MapContainer 
        center={undipCenter} 
        zoom={15} 
        scrollWheelZoom={true}
        className="h-full w-full"
      >
        {/* Layer Peta Menggunakan OpenStreetMap
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        /> */}

        <LayersControl position="topright">
          
          <LayersControl.BaseLayer checked name="Mode Peta Jalan (OSM)">
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
          </LayersControl.BaseLayer>

          <LayersControl.BaseLayer name="Mode Satelit (Esri)">
            <TileLayer
              attribution='Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            />
          </LayersControl.BaseLayer>

        </LayersControl>

        {/* Pemetaan Setiap Node WSN Lapangan */}
        {nodes.map((node) => {
          // Pastikan koordinat valid sebelum merender marker
          if (!node.latitude || !node.longitude) return null;

          return (
            <Marker 
              key={node.id} 
              position={[node.latitude, node.longitude]} 
              icon={customIcon}
            >
              <Popup minWidth={200}>
                <div className="p-1 font-sans">
                  {/* Header Popup */}
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-2 mb-2">
                    <Cpu size={16} className="text-indigo-600" />
                    <div>
                      <h4 className="font-black text-indigo-950 m-0 text-sm leading-tight">{node.id}</h4>
                      <p className="text-[10px] text-slate-400 font-bold uppercase m-0 tracking-wider">{node.name}</p>
                    </div>
                  </div>

                  {/* Konten Parameter Spesifikasi Perangkat */}
                  <div className="space-y-1.5 text-xs text-slate-600">
                    <div className="flex justify-between items-center">
                      <span>Status Sistem:</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold text-white ${
                        node.status === 'Active' ? 'bg-green-500' : 'bg-slate-400'
                      }`}>
                        {node.status}
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="flex items-center gap-1"><Battery size={12} /> Daya Baterai:</span>
                      <span className="font-bold text-slate-800">{node.battery}%</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="flex items-center gap-1"><Signal size={12} /> Kekuatan Sinyal:</span>
                      <span className="font-bold text-slate-800">{node.rssi} dBm</span>
                    </div>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}