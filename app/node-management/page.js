"use client";

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '@/components/layout/Sidebar';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cpu, Plus, Edit2, Trash2, Save, X, Battery, Signal } from 'lucide-react';

export default function NodeManagementPage() {
  const [nodes, setNodes] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  
  const [formData, setFormData] = useState({
    id: '', name: '', latitude: '', longitude: '', status: 'Active', battery: '', rssi: ''
  });

  const fetchNodes = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/nodes');
      setNodes(response.data);
    } catch (err) {
      console.error("Gagal mengambil data nodes:", err);
    }
  };

  useEffect(() => {
    fetchNodes();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        battery: formData.battery ? parseInt(formData.battery) : 100,
        rssi: formData.rssi ? parseInt(formData.rssi) : -50
      };

      if (isEditing) {
        await axios.put(`http://localhost:5000/api/nodes/${formData.id}`, payload);
      } else {
        await axios.post('http://localhost:5000/api/nodes', payload);
      }
      
      fetchNodes();
      closeModal();
    } catch (err) {
      console.error(err);
      alert("Gagal menyimpan data. Pastikan server aktif.");
    }
  };

  const openAddModal = () => {
    setFormData({ id: '', name: '', latitude: '', longitude: '', status: 'Active', battery: '100', rssi: '-50' });
    setIsEditing(false);
    setIsModalOpen(true);
  };

  const openEditModal = (node) => {
    setFormData(node);
    setIsEditing(true);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm(`Yakin ingin menghapus seluruh data perangkat ${id}?`)) {
      try {
        await axios.delete(`http://localhost:5000/api/nodes/${id}`);
        fetchNodes();
      } catch (err) {
        console.error("Gagal menghapus data:", err);
      }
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
        {/* Header */}
        <header className="mb-8 flex justify-between items-end border-b border-indigo-100 pb-6">
          <div>
            <h2 className="text-3xl font-black text-indigo-950 tracking-tighter uppercase flex items-center gap-3">
              <Cpu className="text-indigo-600" size={32} />
              Node Management
            </h2>
            <p className="text-indigo-400 text-sm italic font-medium mt-1">Registrasi dan konfigurasi hardware node WSN</p>
          </div>
          <button 
            onClick={openAddModal}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-indigo-200 transition-all hover:translate-y-[-2px]"
          >
            <Plus size={18} /> Registrasi Node
          </button>
        </header>

        {/* Tabel Data Panel */}
        <Card className="border-none shadow-xl shadow-indigo-100/50 bg-white overflow-hidden">
          <CardHeader className="bg-indigo-50/50 border-b border-indigo-100 py-5">
            <CardTitle className="text-sm font-bold text-indigo-950">Inventaris Perangkat AeroSense V3</CardTitle>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-indigo-50/30 text-xs uppercase tracking-wider text-indigo-900 border-b border-indigo-100">
                  <th className="p-4 font-black">Node ID</th>
                  <th className="p-4 font-black">Nama/Lokasi</th>
                  <th className="p-4 font-black">Koordinat (Lat, Lng)</th>
                  <th className="p-4 font-black">Telemetri (Batt/RSSI)</th>
                  <th className="p-4 font-black">Status</th>
                  <th className="p-4 font-black text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-indigo-50">
                {nodes.length > 0 ? nodes.map((node) => (
                  <tr key={node.id} className="hover:bg-indigo-50/20 transition-colors group">
                    <td className="p-4 font-black text-indigo-950">{node.id}</td>
                    <td className="p-4 text-xs font-bold text-slate-600 uppercase">{node.name}</td>
                    <td className="p-4 text-xs font-mono text-indigo-500">
                      {node.latitude}, {node.longitude}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-3 text-xs font-bold text-slate-600">
                        <span className="flex items-center gap-1"><Battery size={14} className="text-green-500"/> {node.battery || '--'}%</span>
                        <span className="flex items-center gap-1"><Signal size={14} className="text-blue-500"/> {node.rssi || '--'} dBm</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge className={
                        node.status === 'Active' ? 'bg-indigo-600 hover:bg-indigo-700 text-white' : 
                        node.status === 'Sleep' ? 'bg-amber-500 text-white' : 'bg-slate-300 text-slate-700'
                      }>
                        {node.status}
                      </Badge>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => openEditModal(node)} className="p-2 bg-amber-100 text-amber-600 rounded-lg hover:bg-amber-200 transition-colors" title="Edit">
                          <Edit2 size={16} />
                        </button>
                        <button onClick={() => handleDelete(node.id)} className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors" title="Hapus">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="6" className="p-10 text-center text-sm text-slate-400 italic">Data perangkat kosong atau gagal dimuat.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </main>

      {/* DIALOG / MODAL FORM */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-indigo-950/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col">
            <div className="bg-indigo-50/80 px-6 py-4 border-b border-indigo-100 flex justify-between items-center shrink-0">
              <h3 className="font-bold text-indigo-950 text-lg flex items-center gap-2">
                {isEditing ? <Edit2 size={20} className="text-amber-500" /> : <Cpu size={20} className="text-indigo-600" />}
                {isEditing ? "Konfigurasi Ulang Node" : "Registrasi Node Baru"}
              </h3>
              <button onClick={closeModal} className="text-slate-400 hover:text-red-500 transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto">
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-indigo-900 mb-1">Node ID</label>
                    <input type="text" name="id" value={formData.id} onChange={handleInputChange} required readOnly={isEditing}
                      className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${isEditing ? 'bg-slate-100 text-slate-500' : 'border-indigo-100 bg-white'}`} placeholder="e.g., NODE-01" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-indigo-900 mb-1">Status Sistem</label>
                    <select name="status" value={formData.status} onChange={handleInputChange} className="w-full px-3 py-2 border border-indigo-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                      <option value="Active">Active</option>
                      <option value="Sleep">Sleep</option>
                      <option value="Offline">Offline</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-indigo-900 mb-1">Nama/Deskripsi Lokasi</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} required
                    className="w-full px-3 py-2 border border-indigo-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="e.g., Ruang Rapat Dekanat" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-indigo-900 mb-1">Latitude</label>
                    <input type="number" step="any" name="latitude" value={formData.latitude} onChange={handleInputChange} required
                      className="w-full px-3 py-2 border border-indigo-100 rounded-lg text-sm font-mono" placeholder="-7.0536" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-indigo-900 mb-1">Longitude</label>
                    <input type="number" step="any" name="longitude" value={formData.longitude} onChange={handleInputChange} required
                      className="w-full px-3 py-2 border border-indigo-100 rounded-lg text-sm font-mono" placeholder="110.4378" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-indigo-50">
                  <div>
                    <label className="block text-xs font-bold text-indigo-900 mb-1">Battery Level (%)</label>
                    <input type="number" name="battery" value={formData.battery} onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-indigo-100 rounded-lg text-sm" placeholder="100" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-indigo-900 mb-1">RSSI (dBm)</label>
                    <input type="number" name="rssi" value={formData.rssi} onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-indigo-100 rounded-lg text-sm" placeholder="-50" />
                  </div>
                </div>

                <div className="pt-6 flex justify-end gap-3">
                  <button type="button" onClick={closeModal} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-bold transition-colors">
                    Batal
                  </button>
                  <button type="submit" className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold transition-colors flex items-center gap-2">
                    <Save size={16} /> {isEditing ? "Simpan Pembaruan" : "Simpan Node"}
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