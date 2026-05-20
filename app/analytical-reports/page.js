"use client";

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '@/components/layout/Sidebar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileText, TrendingUp, AlertTriangle, CheckCircle, Wind } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function AnalyticalReportsPage() {
  const [reportData, setReportData] = useState([]);
  const [summary, setSummary] = useState({
    avgCo2: 0,
    maxCo2: 0,
    avgTemp: 0,
    status: 'Memuat...',
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAndAnalyzeData = async () => {
      try {
        // Ambil data 7 hari terakhir menggunakan endpoint history yang sudah ada
        const today = new Date();
        const lastWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
        
        const response = await axios.get('http://localhost:5000/api/sensor-data/history', {
          params: {
            start: lastWeek.toISOString().split('T')[0],
            end: today.toISOString().split('T')[0]
          }
        });

        const data = response.data;
        if (data.length === 0) {
          setIsLoading(false);
          return;
        }

        // 1. Hitung Analitik Dasar
        let totalCo2 = 0;
        let totalTemp = 0;
        let maxCo2Value = 0;

        data.forEach(item => {
          const co2 = item.co2_ppm || 0;
          const temp = item.temperature || 0;
          totalCo2 += co2;
          totalTemp += temp;
          if (co2 > maxCo2Value) maxCo2Value = co2;
        });

        const avgCo2 = Math.round(totalCo2 / data.length);
        const avgTemp = (totalTemp / data.length).toFixed(1);

        // Penentuan Status UI GreenMetric
        let statusKualitas = 'Sangat Baik';
        if (avgCo2 > 1000) statusKualitas = 'Buruk (Lebihi Ambang)';
        else if (avgCo2 > 800) statusKualitas = 'Sedang (Perlu Ventilasi)';

        setSummary({ avgCo2, maxCo2: maxCo2Value, avgTemp, status: statusKualitas });

        // 2. Olah Data untuk Bar Chart (Kelompokkan per Hari)
        const dailyData = {};
        data.forEach(item => {
          // Ambil nama hari (Senin, Selasa, dll)
          const dayName = new Date(item.timestamp).toLocaleDateString('id-ID', { weekday: 'short' });
          if (!dailyData[dayName]) {
            dailyData[dayName] = { day: dayName, totalCo2: 0, count: 0 };
          }
          dailyData[dayName].totalCo2 += (item.co2_ppm || 0);
          dailyData[dayName].count += 1;
        });

        // Ubah objek menjadi array untuk Recharts
        const chartFormatted = Object.values(dailyData).map(d => ({
          day: d.day,
          avgCo2: Math.round(d.totalCo2 / d.count)
        })).reverse(); // Balik agar berurutan dari hari terlama ke terbaru

        setReportData(chartFormatted);
      } catch (error) {
        console.error("Gagal mengambil data laporan:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAndAnalyzeData();
  }, []);

  return (
    <div className="flex h-screen overflow-hidden bg-[#f8fafc] font-sans">
      <Sidebar />

      <main className="flex-1 p-8 overflow-y-auto relative">
        <header className="mb-8 flex justify-between items-end border-b border-indigo-100 pb-6 shrink-0">
          <div>
            <h2 className="text-3xl font-black text-indigo-950 tracking-tighter uppercase flex items-center gap-3">
              <FileText className="text-indigo-600" size={32} /> Analytical Reports
            </h2>
            <p className="text-indigo-400 text-sm italic font-medium mt-1">Ringkasan Eksekutif & Kinerja Indikator UI GreenMetric 7 Hari Terakhir</p>
          </div>
        </header>

        {isLoading ? (
          <div className="flex justify-center items-center h-64 text-indigo-400 font-bold animate-pulse">
            Menganalisis Data Lingkungan...
          </div>
        ) : (
          <div className="space-y-8">
            
            {/* Top Cards: Insight Analitik */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border-none shadow-xl shadow-indigo-100/50 bg-white">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="p-4 bg-indigo-50 rounded-2xl text-indigo-600">
                    <TrendingUp size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Rata-rata CO2 (Mingguan)</p>
                    <h3 className="text-3xl font-black text-indigo-950">{summary.avgCo2} <span className="text-sm font-bold text-slate-400">ppm</span></h3>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-xl shadow-indigo-100/50 bg-white">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="p-4 bg-amber-50 rounded-2xl text-amber-500">
                    <AlertTriangle size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Puncak Tertinggi CO2</p>
                    <h3 className="text-3xl font-black text-indigo-950">{summary.maxCo2} <span className="text-sm font-bold text-slate-400">ppm</span></h3>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-xl shadow-indigo-100/50 bg-white">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className={`p-4 rounded-2xl ${summary.avgCo2 > 1000 ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-500'}`}>
                    <CheckCircle size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Status UI GreenMetric</p>
                    <h3 className={`text-xl font-black ${summary.avgCo2 > 1000 ? 'text-red-600' : 'text-green-600'}`}>
                      {summary.status}
                    </h3>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Bagian Tengah: Bar Chart Analitik */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              <Card className="border-none shadow-xl shadow-indigo-100/50 bg-white xl:col-span-2">
                <CardHeader className="bg-indigo-50/30 border-b border-indigo-50">
                  <CardTitle className="text-lg font-bold text-indigo-950">Distribusi Rata-rata CO2 Harian</CardTitle>
                  <CardDescription>Analisis tren mingguan berdasarkan gabungan seluruh data node lapangan.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[320px] w-full mt-6">
                    <ResponsiveContainer width="100%" height="100%" minHeight={0} minWidth={0}>
                      <BarChart data={reportData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="day" tick={{fontSize: 12, fill: '#64748b'}} axisLine={false} tickLine={false} />
                        <YAxis tick={{fontSize: 12, fill: '#64748b'}} axisLine={false} tickLine={false} />
                        <Tooltip 
                          cursor={{fill: '#eef2ff'}}
                          contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Bar dataKey="avgCo2" radius={[6, 6, 0, 0]}>
                          {reportData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.avgCo2 > 1000 ? '#ef4444' : '#4f46e5'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Panel Rekomendasi Sistem */}
              <Card className="border-none shadow-xl shadow-indigo-100/50 bg-white">
                <CardHeader className="bg-indigo-50/30 border-b border-indigo-50">
                  <CardTitle className="text-lg font-bold text-indigo-950 flex items-center gap-2">
                    <Wind className="text-indigo-600" size={18}/> Rekomendasi Sistem
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <ul className="space-y-4 text-sm font-medium text-slate-600">
                    <li className="flex gap-3">
                      <div className="mt-0.5"><div className="w-2 h-2 rounded-full bg-indigo-600"></div></div>
                      <p>Rata-rata suhu lingkungan minggu ini stabil di angka <b>{summary.avgTemp}°C</b>.</p>
                    </li>
                    <li className="flex gap-3">
                      <div className="mt-0.5"><div className={`w-2 h-2 rounded-full ${summary.maxCo2 > 1000 ? 'bg-red-500' : 'bg-green-500'}`}></div></div>
                      <p>
                        {summary.maxCo2 > 1000 
                          ? `Terdapat lonjakan CO2 mencapai ${summary.maxCo2} ppm. Disarankan untuk menambah sirkulasi udara pada lokasi node terkait.`
                          : `Sirkulasi udara tergolong sangat baik. Kualitas udara memenuhi standar UI GreenMetric.`}
                      </p>
                    </li>
                    <li className="flex gap-3">
                      <div className="mt-0.5"><div className="w-2 h-2 rounded-full bg-amber-500"></div></div>
                      <p>Jadwal kalibrasi sensor MH-Z19B disarankan dalam waktu 30 hari ke depan untuk menjaga akurasi laporan.</p>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
            
          </div>
        )}
      </main>
    </div>
  );
}