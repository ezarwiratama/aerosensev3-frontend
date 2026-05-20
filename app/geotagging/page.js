"use client";

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import dynamic from 'next/dynamic';
import Sidebar from '@/components/layout/Sidebar';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Plus, Edit2, Trash2, Save, X, MousePointerClick } from 'lucide-react';

// Load peta utama dan peta picker secara dinamis
const NodeMap = dynamic(() => import('@/components/map/NodeMap'), { ssr: false });
const MapPicker = dynamic(() => import('@/components/map/MapPicker'), { ssr: false, loading: () => <div className="h-[250px] bg-slate-100 animate-pulse rounded-xl" /> });

export default function GeotaggingPage() {
  const [nodes, setNodes] = useState([]);
  
  // State untuk kontrol Modal/Dialog
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  
  const [formData, setFormData] = useState({
    id: '', name: '', latitude: '', longitude: '', status: 'Active'
  });

  const fetchNodes = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/nodes');
      setNodes(response.data);
    } catch (err) {
      console.error("Gagal mengambil data:", err);
    }
  };

  useEffect(() => { fetchNodes(); }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Fungsi ini dipanggil saat user mengklik MapPicker di dalam dialog
  const handleMapPick = (latlng) => {
    setFormData(prev => ({
      ...prev,
      latitude: latlng.lat.toFixed(6),
      longitude: latlng.lng.toFixed(6)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await axios.put(`http://localhost:5000/api/nodes/${formData.id}`, formData);
      } else {
        await axios.post('http://localhost:5000/api/nodes', formData);
      }
      fetchNodes();
      closeModal();
    } catch (err) {
      alert("Gagal menyimpan. Pastikan server aktif dan ID unik.");
    }
  };

  const openAddModal = () => {
    setFormData({ id: '', name: '', latitude: '', longitude: '', status: 'Active' });
    setIsEditing(false);
    setIsModalOpen(true);
  };

  const openEditModal = (node) => {
    setFormData(node);
    setIsEditing(true);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm(`Yakin hapus node ${id}?`)) {
      await axios.delete(`http://localhost:5000/api/nodes/${id}`);
      fetchNodes();
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setIsEditing(false);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#f8fafc] font-sans">
      <Sidebar />

      <main className="flex-1 p-8 overflow-y-auto relative">
        <header className="mb-8 flex justify-between items-end border-b border-indigo-100 pb-6">
          <div>
            <h2 className="text-3xl font-black text-indigo-950 tracking-tighter uppercase flex items-center gap-3">
              <MapPin className="text-indigo-600" size={32} /> Geotagging Management
            </h2>
            <p className="text-indigo-400 text-sm italic font-medium mt-1">Kelola dan petakan lokasi node WSN AeroSense V3</p>
          </div>
          <button 
            onClick={openAddModal}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-indigo-200 transition-all hover:translate-y-[-2px]"
          >
            <Plus size={18} /> Tambah Lokasi
          </button>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Peta Utama - Memakan lebih banyak ruang sekarang */}
          <div className="xl:col-span-2">
            <Card className="border-none shadow-xl shadow-indigo-100/50 bg-white p-4">
              <div className="h-[600px]">
                <NodeMap nodes={nodes} />
              </div>
            </Card>
          </div>

          {/* Daftar Node Lapangan */}
          <div className="space-y-6">
            <Card className="border-none shadow-xl shadow-indigo-100/50 bg-white overflow-hidden h-full max-h-[635px] flex flex-col">
              <CardHeader className="bg-indigo-50/50 border-b border-indigo-100 py-4 shrink-0">
                <CardTitle className="text-sm font-bold text-indigo-950">Daftar Koordinat Aktif</CardTitle>
              </CardHeader>
              <CardContent className="p-0 overflow-y-auto custom-scrollbar flex-1">
                {nodes.length > 0 ? (
                  <ul className="divide-y divide-indigo-50">
                    {nodes.map(node => (
                      <li key={node.id} className="p-5 hover:bg-indigo-50/50 transition-colors flex justify-between items-center group">
                        <div>
                          <p className="text-sm font-black text-indigo-950">{node.id}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase">{node.name}</p>
                          <p className="text-[10px] text-indigo-500 font-mono mt-1">Lat: {node.latitude} <br/> Lng: {node.longitude}</p>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => openEditModal(node)} className="p-2 bg-amber-100 text-amber-600 rounded-lg hover:bg-amber-200 transition-colors">
                            <Edit2 size={16} />
                          </button>
                          <button onClick={() => handleDelete(node.id)} className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="p-10 text-center text-sm text-slate-400 italic">Belum ada titik koordinat.</div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* DIALOG / MODAL FORM */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-indigo-950/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="bg-indigo-50/80 px-6 py-4 border-b border-indigo-100 flex justify-between items-center shrink-0">
              <h3 className="font-bold text-indigo-950 text-lg flex items-center gap-2">
                {isEditing ? <Edit2 size={20} className="text-amber-500" /> : <MapPin size={20} className="text-indigo-600" />}
                {isEditing ? "Edit Lokasi Alat" : "Pilih Lokasi Alat Baru"}
              </h3>
              <button onClick={closeModal} className="text-slate-400 hover:text-red-500 transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1">
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Peta Interaktif di dalam Form */}
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <p className="text-xs font-bold text-indigo-900 mb-2 flex items-center gap-1.5">
                    <MousePointerClick size={14} className="text-indigo-600"/>
                    Klik pada peta untuk menetapkan koordinat
                  </p>
                  <MapPicker 
                    onSelectLocation={handleMapPick} 
                    initialPosition={isEditing ? { lat: parseFloat(formData.latitude), lng: parseFloat(formData.longitude) } : null}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-indigo-900 mb-1">Node ID</label>
                    <input type="text" name="id" value={formData.id} onChange={handleInputChange} required readOnly={isEditing}
                      className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${isEditing ? 'bg-slate-100 text-slate-500' : 'border-indigo-100 bg-white'}`} placeholder="e.g., NODE-01" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-indigo-900 mb-1">Nama Lokasi</label>
                    <input type="text" name="name" value={formData.name} onChange={handleInputChange} required
                      className="w-full px-3 py-2 border border-indigo-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="e.g., Gedung Dekanat FT" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-indigo-900 mb-1">Latitude</label>
                    <input type="number" step="any" name="latitude" value={formData.latitude} onChange={handleInputChange} required readOnly
                      className="w-full px-3 py-2 border border-indigo-100 bg-indigo-50/50 rounded-lg text-sm font-mono text-indigo-700" placeholder="-7.0536" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-indigo-900 mb-1">Longitude</label>
                    <input type="number" step="any" name="longitude" value={formData.longitude} onChange={handleInputChange} required readOnly
                      className="w-full px-3 py-2 border border-indigo-100 bg-indigo-50/50 rounded-lg text-sm font-mono text-indigo-700" placeholder="110.4378" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-indigo-900 mb-1">Status Perangkat</label>
                  <select name="status" value={formData.status} onChange={handleInputChange} className="w-full px-3 py-2 border border-indigo-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="Active">Active (Beroperasi)</option>
                    <option value="Sleep">Sleep (Standby)</option>
                    <option value="Offline">Offline (Mati)</option>
                  </select>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end gap-3 shrink-0">
                  <button type="button" onClick={closeModal} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-bold transition-colors">
                    Batal
                  </button>
                  <button type="submit" className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold transition-colors flex items-center gap-2">
                    <Save size={16} /> {isEditing ? "Simpan Perubahan" : "Simpan Node"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}