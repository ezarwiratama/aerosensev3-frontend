"use client";

import React from 'react';
import Sidebar from '@/components/layout/Sidebar';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserCircle, Mail, Shield, Building, Save } from 'lucide-react';

export default function UserProfilePage() {
  return (
    <div className="flex h-screen overflow-hidden bg-[#f8fafc] font-sans">
      <Sidebar />

      <main className="flex-1 p-8 overflow-y-auto relative">
        <header className="mb-8 flex justify-between items-end border-b border-indigo-100 pb-6 shrink-0">
          <div>
            <h2 className="text-3xl font-black text-indigo-950 tracking-tighter uppercase flex items-center gap-3">
              <UserCircle className="text-indigo-600" size={32} /> Administrator Profile
            </h2>
            <p className="text-indigo-400 text-sm italic font-medium mt-1">Manajemen kredensial dan informasi pengguna sistem</p>
          </div>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Kolom Kiri: Kartu Profil Utama */}
          <div className="xl:col-span-1 space-y-6">
            <Card className="border-none shadow-xl shadow-indigo-100/50 bg-white overflow-hidden text-center">
              <div className="h-24 bg-gradient-to-r from-indigo-900 to-indigo-600"></div>
              <CardContent className="px-6 pb-6 pt-0">
                <div className="w-24 h-24 mx-auto rounded-full bg-indigo-100 border-4 border-white shadow-md -mt-12 flex items-center justify-center">
                  <span className="text-3xl font-black text-indigo-600">EH</span>
                </div>
                <h3 className="mt-4 text-xl font-black text-indigo-950">Ezar Hardin W.</h3>
                <p className="text-sm font-bold text-indigo-500 uppercase tracking-widest mt-1">System Administrator</p>
                <div className="mt-6 pt-6 border-t border-indigo-50 space-y-3 text-left">
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <Building size={16} className="text-indigo-400" />
                    <span className="font-medium">Universitas Diponegoro</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <Mail size={16} className="text-indigo-400" />
                    <span className="font-medium">admin.aerosense@undip.ac.id</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Kolom Kanan: Form Pengaturan */}
          <div className="xl:col-span-2 space-y-6">
            <Card className="border-none shadow-xl shadow-indigo-100/50 bg-white">
              <CardHeader className="bg-indigo-50/50 border-b border-indigo-100 py-4">
                <CardTitle className="text-sm font-bold text-indigo-950 flex items-center gap-2">
                  <UserCircle size={18} className="text-indigo-600" /> Informasi Dasar
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <form className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-indigo-900 mb-1">Nama Lengkap</label>
                      <input type="text" defaultValue="Ezar Hardin W." className="w-full px-4 py-2.5 border border-indigo-100 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 bg-slate-50" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-indigo-900 mb-1">Email Resmi</label>
                      <input type="email" defaultValue="admin.aerosense@undip.ac.id" className="w-full px-4 py-2.5 border border-indigo-100 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 bg-slate-50" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-indigo-900 mb-1">Departemen / Fakultas</label>
                      <input type="text" defaultValue="Teknik Komputer - Fakultas Teknik" className="w-full px-4 py-2.5 border border-indigo-100 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 bg-slate-50" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-indigo-900 mb-1">Nomor Kontak (Opsional)</label>
                      <input type="text" placeholder="+62 812-XXXX-XXXX" className="w-full px-4 py-2.5 border border-indigo-100 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 bg-slate-50" />
                    </div>
                  </div>
                  <div className="flex justify-end pt-2">
                    <button type="button" className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-bold transition-colors flex items-center gap-2">
                      <Save size={16} /> Simpan Profil
                    </button>
                  </div>
                </form>
              </CardContent>
            </Card>

            <Card className="border-none shadow-xl shadow-indigo-100/50 bg-white">
              <CardHeader className="bg-indigo-50/50 border-b border-indigo-100 py-4">
                <CardTitle className="text-sm font-bold text-indigo-950 flex items-center gap-2">
                  <Shield size={18} className="text-amber-500" /> Keamanan & Kata Sandi
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <form className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-indigo-900 mb-1">Kata Sandi Saat Ini</label>
                    <input type="password" placeholder="••••••••" className="w-full max-w-md px-4 py-2.5 border border-indigo-100 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 bg-slate-50" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-indigo-900 mb-1">Kata Sandi Baru</label>
                    <input type="password" placeholder="Minimal 8 karakter" className="w-full max-w-md px-4 py-2.5 border border-indigo-100 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 bg-slate-50" />
                  </div>
                  <div className="flex justify-start pt-2">
                    <button type="button" className="px-6 py-2.5 bg-indigo-950 hover:bg-indigo-800 text-white rounded-lg text-sm font-bold transition-colors">
                      Perbarui Kata Sandi
                    </button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}