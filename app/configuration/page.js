"use client";

import React, { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Settings, Sliders, BellRing, Zap, Save, RefreshCw } from 'lucide-react';

export default function ConfigurationPage() {
  const [isSaving, setIsSaving] = useState(false);

  // Mock simulasi penyimpanan konfigurasi
  const handleSaveSettings = (e) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert("Konfigurasi sistem berhasil diperbarui secara lokal!");
    }, 1000);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#f8fafc] font-sans">
      <Sidebar />

      <main className="flex-1 p-8 overflow-y-auto relative">
        <header className="mb-8 flex justify-between items-end border-b border-indigo-100 pb-6 shrink-0">
          <div>
            <h2 className="text-3xl font-black text-indigo-950 tracking-tighter uppercase flex items-center gap-3">
              <Settings className="text-indigo-600" size={32} /> System Configuration
            </h2>
            <p className="text-indigo-400 text-sm italic font-medium mt-1">Pengaturan global parameter sensor dan operasional sistem WSN</p>
          </div>
          <button 
            onClick={handleSaveSettings}
            disabled={isSaving}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-indigo-200 transition-all"
          >
            {isSaving ? <RefreshCw size={18} className="animate-spin" /> : <Save size={18} />}
            {isSaving ? 'Menyimpan...' : 'Simpan Semua Konfigurasi'}
          </button>
        </header>

        <div className="space-y-6 max-w-5xl">
          
          {/* Parameter Sensor Thresholds */}
          <Card className="border-none shadow-xl shadow-indigo-100/50 bg-white">
            <CardHeader className="bg-indigo-50/50 border-b border-indigo-100 py-5">
              <CardTitle className="text-base font-bold text-indigo-950 flex items-center gap-2">
                <Sliders size={20} className="text-indigo-600" /> Ambang Batas Sensor (Thresholds)
              </CardTitle>
              <CardDescription className="text-xs">Atur batas toleransi untuk indikator bahaya pada Dashboard dan Laporan Analitik.</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-bold text-indigo-950 mb-1">Batas Maksimal CO2 (ppm)</label>
                  <p className="text-xs text-slate-500 mb-3">Nilai default standar UI GreenMetric: 1000 ppm</p>
                  <div className="flex items-center">
                    <input type="number" defaultValue={1000} className="w-full max-w-[200px] px-4 py-2 border border-indigo-100 rounded-l-lg text-sm font-bold focus:ring-2 focus:ring-indigo-500 bg-slate-50" />
                    <span className="px-4 py-2 bg-indigo-100 text-indigo-800 font-bold text-sm rounded-r-lg border-y border-r border-indigo-100">ppm</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-indigo-950 mb-1">Batas Suhu Maksimal Perangkat (°C)</label>
                  <p className="text-xs text-slate-500 mb-3">Peringatan *overheating* komponen hardware node.</p>
                  <div className="flex items-center">
                    <input type="number" defaultValue={45} className="w-full max-w-[200px] px-4 py-2 border border-indigo-100 rounded-l-lg text-sm font-bold focus:ring-2 focus:ring-indigo-500 bg-slate-50" />
                    <span className="px-4 py-2 bg-indigo-100 text-indigo-800 font-bold text-sm rounded-r-lg border-y border-r border-indigo-100">°C</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Polling & Jaringan */}
          <Card className="border-none shadow-xl shadow-indigo-100/50 bg-white">
            <CardHeader className="bg-indigo-50/50 border-b border-indigo-100 py-5">
              <CardTitle className="text-base font-bold text-indigo-950 flex items-center gap-2">
                <Zap size={20} className="text-amber-500" /> Operasional & Transmisi Data
              </CardTitle>
              <CardDescription className="text-xs">Konfigurasi interval siklus pengiriman data LoRa dari perangkat keras.</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="max-w-md">
                <label className="block text-sm font-bold text-indigo-950 mb-1">Interval Pengambilan Data (Polling)</label>
                <p className="text-xs text-slate-500 mb-3">Mempengaruhi ketahanan baterai node. Semakin cepat, baterai semakin boros.</p>
                <select className="w-full px-4 py-2.5 border border-indigo-100 rounded-lg text-sm font-medium focus:ring-2 focus:ring-indigo-500 bg-slate-50">
                  <option value="1">Setiap 1 Jam</option>
                  <option value="3" selected>Setiap 3 Jam (Optimal)</option>
                  <option value="6">Setiap 6 Jam</option>
                  <option value="12">Setiap 12 Jam</option>
                </select>
              </div>
            </CardContent>
          </Card>

          {/* Pengaturan Notifikasi */}
          <Card className="border-none shadow-xl shadow-indigo-100/50 bg-white">
            <CardHeader className="bg-indigo-50/50 border-b border-indigo-100 py-5">
              <CardTitle className="text-base font-bold text-indigo-950 flex items-center gap-2">
                <BellRing size={20} className="text-green-500" /> Pengaturan Peringatan Dini (Alerts)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-bold text-indigo-950 mb-1">Email Peringatan Darurat</label>
                  <p className="text-xs text-slate-500 mb-3">Email yang akan menerima pesan saat sensor melebihi ambang batas.</p>
                  <input type="email" defaultValue="admin.aerosense@undip.ac.id" className="w-full px-4 py-2.5 border border-indigo-100 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 bg-slate-50" />
                </div>
              </div>
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  );
}