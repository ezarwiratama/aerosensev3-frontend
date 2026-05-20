"use client";

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import dynamic from 'next/dynamic';
import Link from 'next/link'; // Tambahkan import Link

// Impor Komponen Modular
import Sidebar from '@/components/layout/Sidebar';
import SensorChart from '@/components/charts/SensorChart';
import { Wind, Thermometer, Droplets, Circle, ChevronDown, UserCircle, LogOut } from 'lucide-react'; // Tambahkan icon baru
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// LOAD PETA SECARA DINAMIS
const NodeMap = dynamic(() => import('@/components/map/NodeMap'), { 
  ssr: false,
  loading: () => (
    <div className="h-[450px] w-full bg-slate-50 animate-pulse rounded-2xl flex items-center justify-center text-slate-400 font-medium">
      Mengonfigurasi Sistem Pemetaan Spasial WSN...
    </div>
  )
});

export default function Dashboard() {
  const [nodes, setNodes] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // State untuk mengontrol dropdown profil
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Fungsi Fetch Data dari Backend Express
  const fetchData = async () => {
    try {
      const [resNodes, resSensors] = await Promise.all([
        axios.get('http://localhost:5000/api/nodes'),
        axios.get('http://localhost:5000/api/sensor-data/latest')
      ]);

      setNodes(resNodes.data);
      
      const formatted = resSensors.data.map(d => ({
        time: d.timestamp ? new Date(d.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '',
        co2: d.co2_ppm || 0,
        temp: d.temperature || 0,
        humidity: d.humidity || 0
      })).reverse();
      
      setChartData(formatted);
      setLoading(false);
    } catch (err) {
      console.error("Gagal sinkronisasi data AeroSense:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  const latestData = chartData[chartData.length - 1];

  return (
    <div className="flex h-screen overflow-hidden bg-[#f8fafc] font-sans">
      
      <Sidebar />

      <main className="flex-1 p-8 overflow-y-auto relative">
        
        {/* Header Dashboard dengan Dropdown Profil */}
        <header className="mb-10 flex justify-between items-end border-b border-indigo-100 pb-6 relative z-50">
          <div>
            <h2 className="text-3xl font-black text-indigo-950 tracking-tighter uppercase">Dashboard Overview</h2>
            <p className="text-indigo-400 text-sm italic font-medium">Advanced Air Quality Monitoring — Universitas Diponegoro</p>
          </div>
          
          {/* Bagian Kanan Header (Dropdown Profile) */}
          <div className="relative">
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-3 focus:outline-none group rounded-xl p-1.5 hover:bg-indigo-50 transition-colors"
            >
              <div className="hidden md:block text-right mr-1">
                <p className="text-sm font-bold text-indigo-950 group-hover:text-indigo-700 transition-colors">Ezar Hardin W.</p>
                <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest">System Administrator</p>
              </div>
              
              {/* Foto Profil Inisial */}
              <div className="w-10 h-10 rounded-full bg-indigo-100 border-2 border-indigo-200 flex items-center justify-center text-indigo-700 font-black shadow-sm group-hover:scale-105 transition-transform">
                EH
              </div>
              
              <ChevronDown 
                size={16} 
                className={`text-indigo-400 transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''}`} 
              />
            </button>

            {/* Menu Dropdown */}
            {isProfileOpen && (
              <>
                {/* Overlay transparan untuk menutup dropdown saat klik di luar */}
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setIsProfileOpen(false)}
                ></div>
                
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl shadow-indigo-100/50 border border-indigo-50 z-50 overflow-hidden transform opacity-100 scale-100 transition-all">
                  <div className="p-4 border-b border-indigo-50 md:hidden bg-slate-50/50">
                    <p className="text-sm font-bold text-indigo-950">Ezar Hardin W.</p>
                    <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest">System Administrator</p>
                  </div>
                  <div className="p-2 space-y-1">
                    <Link 
                      href="/user-profile" 
                      onClick={() => setIsProfileOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 text-sm font-bold text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 rounded-lg transition-colors"
                    >
                      <UserCircle size={18} /> User Profile
                    </Link>
                    <button 
                      onClick={() => {
                        setIsProfileOpen(false);
                        alert("Fungsi Logout akan diimplementasikan");
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-bold text-red-500 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors text-left"
                    >
                      <LogOut size={18} /> Log Out Account
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </header>

        {/* Barisan Kartu Statistik (StatCards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 relative z-0">
          <StatCard 
            title="CO2 Concentration" 
            value={latestData?.co2 || "--"} 
            unit="ppm" 
            icon={<Wind className="text-indigo-600" />} 
            desc="Safety Limit: < 1000 ppm"
          />
          <StatCard 
            title="Ambient Temp" 
            value={latestData?.temp || "--"} 
            unit="°C" 
            icon={<Thermometer className="text-indigo-500" />} 
            desc="Suhu operasional perangkat"
          />
          <StatCard 
            title="Relative Humidity" 
            value={latestData?.humidity || "--"} 
            unit="%" 
            icon={<Droplets className="text-indigo-400" />} 
            desc="Kelembapan atmosfer sekitar"
          />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 relative z-0">
          
          <SensorChart data={chartData} />
          
          <Card className="border-none shadow-xl shadow-indigo-100/50 bg-white overflow-hidden">
            <CardHeader className="bg-indigo-50/30 border-b border-indigo-50">
              <CardTitle className="text-lg font-bold text-indigo-950 flex items-center gap-2">
                <Circle size={10} className="fill-green-500 text-green-500 animate-pulse" />
                WSN Node Status
              </CardTitle>
              <CardDescription>Status real-time infrastruktur lapangan</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              {nodes.length > 0 ? nodes.map(node => (
                <div key={node.id} className="flex justify-between items-center p-4 bg-white rounded-xl border border-indigo-50 hover:border-indigo-200 transition-all shadow-sm">
                  <div className="space-y-0.5">
                    <p className="text-sm font-black text-indigo-950 tracking-tight">{node.id}</p>
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">{node.name}</p>
                  </div>
                  <Badge className={
                    node.status === 'Active' ? 'bg-indigo-600 hover:bg-indigo-700 text-white' : 
                    node.status === 'Sleep' ? 'bg-amber-500 text-white' : 'bg-slate-300 text-slate-700'
                  }>
                    {node.status}
                  </Badge>
                </div>
              )) : (
                <div className="py-10 text-center text-slate-400 text-sm italic">Mencari koneksi node...</div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 relative z-0">
          <Card className="border-none shadow-xl shadow-indigo-100/50 p-8 bg-white overflow-hidden">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-black text-indigo-950 uppercase tracking-tight">Geotagging Distribusi Alat</h3>
                <p className="text-xs text-slate-400 font-medium">Visualisasi sebaran spasial koordinat node LoRa</p>
              </div>
              <Badge variant="outline" className="text-indigo-600 border-indigo-200 bg-indigo-50/50 font-bold px-3 py-1">Live Mapping</Badge>
            </div>
            <NodeMap nodes={nodes} />
          </Card>
        </div>

        <footer className="mt-12 text-center text-indigo-200 text-[10px] uppercase tracking-[0.2em] pb-4 font-bold relative z-0">
          AeroSense V3 &copy; 2026 - Computer Engineering UNDIP
        </footer>
      </main>
    </div>
  );
}

function StatCard({ title, value, unit, icon, desc }) {
  return (
    <Card className="border-none shadow-xl shadow-indigo-100/50 p-6 bg-white flex items-center gap-5 hover:translate-y-[-4px] transition-all duration-300 cursor-default border border-transparent hover:border-indigo-100">
      <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100 shadow-inner">
        {icon}
      </div>
      <div>
        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">{title}</p>
        <div className="flex items-baseline gap-1">
          <h3 className="text-3xl font-black text-indigo-950">{value}</h3>
          <span className="text-sm font-bold text-indigo-300">{unit}</span>
        </div>
        <p className="text-[9px] text-indigo-300 italic font-medium mt-1">{desc}</p>
      </div>
    </Card>
  );
}