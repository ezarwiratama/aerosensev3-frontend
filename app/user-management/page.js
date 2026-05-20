"use client";

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '@/components/layout/Sidebar';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Plus, Trash2, Save, X, Mail, ShieldAlert } from 'lucide-react';

export default function UserManagementPage() {
  // State diisi dengan dummy data awal agar desain bisa langsung terlihat
  const [users, setUsers] = useState([
    { id: 'usr-1', name: 'Ezar Hardin W.', email: 'admin.aerosense@undip.ac.id', role: 'Super Admin', status: 'Active' },
    { id: 'usr-2', name: 'Radhito', email: 'radhito@undip.ac.id', role: 'Admin', status: 'Active' },
    { id: 'usr-3', name: 'Redista', email: 'redista@undip.ac.id', role: 'Viewer', status: 'Active' }
  ]);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'Admin' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Nantinya aktifkan ini jika rute backend '/api/users' sudah dibuat
  /*
  const fetchUsers = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/users');
      setUsers(response.data);
    } catch (err) {
      console.error("Gagal mengambil data user:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);
  */

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Simulasi request POST ke backend
      // await axios.post('http://localhost:5000/api/users', formData);
      
      // Simulasi update state lokal (Hapus ini jika sudah pakai axios)
      const newUser = {
        id: `usr-${Date.now()}`,
        name: formData.name,
        email: formData.email,
        role: formData.role,
        status: 'Active'
      };
      setUsers([...users, newUser]);
      
      // fetchUsers(); // Refresh data asli dari server
      closeModal();
    } catch (err) {
      alert("Gagal menambahkan admin baru.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Yakin ingin mencabut akses untuk ${name}?`)) {
      try {
        // Simulasi request DELETE ke backend
        // await axios.delete(`http://localhost:5000/api/users/${id}`);
        
        // Update state lokal
        setUsers(users.filter(user => user.id !== id));
      } catch (err) {
        console.error("Gagal menghapus user:", err);
      }
    }
  };

  const openAddModal = () => {
    setFormData({ name: '', email: '', password: '', role: 'Admin' });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#f8fafc] font-sans">
      <Sidebar />

      <main className="flex-1 p-8 overflow-y-auto relative">
        <header className="mb-8 flex justify-between items-end border-b border-indigo-100 pb-6 shrink-0">
          <div>
            <h2 className="text-3xl font-black text-indigo-950 tracking-tighter uppercase flex items-center gap-3">
              <Users className="text-indigo-600" size={32} />
              User Management
            </h2>
            <p className="text-indigo-400 text-sm italic font-medium mt-1">Kelola hak akses dan akun administrator sistem</p>
          </div>
          <button 
            onClick={openAddModal}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-indigo-200 transition-all hover:translate-y-[-2px]"
          >
            <Plus size={18} /> Tambah Admin Baru
          </button>
        </header>

        {/* Tabel Data Panel */}
        <Card className="border-none shadow-xl shadow-indigo-100/50 bg-white overflow-hidden max-w-6xl">
          <CardHeader className="bg-indigo-50/50 border-b border-indigo-100 py-5">
            <CardTitle className="text-sm font-bold text-indigo-950">Daftar Administrator Terdaftar</CardTitle>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-indigo-50/30 text-xs uppercase tracking-wider text-indigo-900 border-b border-indigo-100">
                  <th className="p-4 font-black">Nama Pengguna</th>
                  <th className="p-4 font-black">Email Akses</th>
                  <th className="p-4 font-black">Tingkat Hak Akses</th>
                  <th className="p-4 font-black">Status</th>
                  <th className="p-4 font-black text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-indigo-50">
                {users.length > 0 ? users.map((user) => (
                  <tr key={user.id} className="hover:bg-indigo-50/20 transition-colors group">
                    <td className="p-4 font-black text-indigo-950">{user.name}</td>
                    <td className="p-4 text-xs font-bold text-slate-600 flex items-center gap-2">
                      <Mail size={14} className="text-indigo-400"/> {user.email}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-indigo-700">
                        {user.role === 'Super Admin' && <ShieldAlert size={14} className="text-amber-500" />}
                        {user.role}
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge className={
                        user.status === 'Active' ? 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200' : 'bg-slate-100 text-slate-500'
                      }>
                        {user.status}
                      </Badge>
                    </td>
                    <td className="p-4 text-right">
                      {user.role !== 'Super Admin' ? (
                        <button onClick={() => handleDelete(user.id, user.name)} className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors opacity-0 group-hover:opacity-100" title="Cabut Akses">
                          <Trash2 size={16} />
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400 italic">Protected</span>
                      )}
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="5" className="p-10 text-center text-sm text-slate-400 italic">Belum ada user yang terdaftar.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </main>

      {/* DIALOG MODAL TAMBAH ADMIN */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-indigo-950/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col">
            <div className="bg-indigo-50/80 px-6 py-4 border-b border-indigo-100 flex justify-between items-center">
              <h3 className="font-bold text-indigo-950 text-lg flex items-center gap-2">
                <Users size={20} className="text-indigo-600" />
                Registrasi Akses Admin
              </h3>
              <button onClick={closeModal} className="text-slate-400 hover:text-red-500 transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-indigo-900 mb-1">Nama Lengkap</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} required
                    className="w-full px-3 py-2.5 border border-indigo-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50" placeholder="Masukkan nama..." />
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-indigo-900 mb-1">Email (Username)</label>
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} required
                    className="w-full px-3 py-2.5 border border-indigo-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50" placeholder="email@undip.ac.id" />
                </div>

                <div>
                  <label className="block text-xs font-bold text-indigo-900 mb-1">Kata Sandi Sementara</label>
                  <input type="password" name="password" value={formData.password} onChange={handleInputChange} required
                    className="w-full px-3 py-2.5 border border-indigo-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50" placeholder="••••••••" />
                </div>

                <div>
                  <label className="block text-xs font-bold text-indigo-900 mb-1">Hak Akses (Role)</label>
                  <select name="role" value={formData.role} onChange={handleInputChange} className="w-full px-3 py-2.5 border border-indigo-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                    <option value="Admin">Admin (Bisa tambah/edit data alat)</option>
                    <option value="Viewer">Viewer (Hanya bisa melihat dashboard)</option>
                  </select>
                </div>

                <div className="pt-4 border-t border-indigo-50 flex justify-end gap-3">
                  <button type="button" onClick={closeModal} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-bold transition-colors">
                    Batal
                  </button>
                  <button type="submit" disabled={isSubmitting} className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white rounded-xl text-sm font-bold transition-colors flex items-center gap-2">
                    <Save size={16} /> {isSubmitting ? 'Memproses...' : 'Buat Akun'}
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