"use client";

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '@/components/layout/Sidebar';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Database, Download, Filter, Search } from 'lucide-react';

export default function DataHistoryPage() {
  const [historyData, setHistoryData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  
  // Set default rentang waktu (7 hari terakhir)
  const today = new Date().toISOString().split('T')[0];
  const lastWeek = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  
  const [filters, setFilters] = useState({
    startDate: lastWeek,
    endDate: today,
    nodeId: ''
  });

  // Fungsi untuk menarik data dari backend berdasarkan filter
  const fetchHistory = async () => {
    setIsLoading(true);
    try {
      // Mengirim filter sebagai query parameter URL
      const response = await axios.get('http://localhost:5000/api/sensor-data/history', {
        params: {
          start: filters.startDate,
          end: filters.endDate,
          node: filters.nodeId
        }
      });
      setHistoryData(response.data);
    } catch (error) {
      console.error("Gagal mengambil histori data:", error);
      alert("Gagal memuat data. Periksa koneksi backend.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleApplyFilter = (e) => {
    e.preventDefault();
    fetchHistory();
  };

  // Logika Ekspor Data ke CSV
  const downloadCSV = () => {
    if (historyData.length === 0) {
      alert("Tidak ada data untuk di-download.");
      return;
    }

    // Membuat header kolom CSV
    let csvContent = "Timestamp,Node ID,CO2 (ppm),Temperature (°C),Humidity (%)\n";

    // Memasukkan setiap baris data ke dalam format CSV
    historyData.forEach(row => {
      const date = new Date(row.timestamp).toLocaleString('id-ID');
      const co2 = row.co2_ppm || 0;
      const temp = row.temperature || 0;
      const hum = row.humidity || 0;
      // Kolom dipisah dengan koma (,)
      csvContent += `"${date}","${row.node_id}",${co2},${temp},${hum}\n`;
    });

    // Membuat Blob file dan memicu proses download di browser
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `AeroSense_Data_${filters.startDate}_to_${filters.endDate}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#f8fafc] font-sans">
      <Sidebar />

      <main className="flex-1 p-8 overflow-y-auto relative flex flex-col">
        {/* Header */}
        <header className="mb-8 flex justify-between items-end border-b border-indigo-100 pb-6 shrink-0">
          <div>
            <h2 className="text-3xl font-black text-indigo-950 tracking-tighter uppercase flex items-center gap-3">
              <Database className="text-indigo-600" size={32} /> Data History
            </h2>
            <p className="text-indigo-400 text-sm italic font-medium mt-1">Rekapitulasi dan arsip data telemetri WSN</p>
          </div>
          <button 
            onClick={downloadCSV}
            disabled={historyData.length === 0}
            className="bg-green-600 hover:bg-green-700 disabled:bg-slate-300 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-green-200/50 transition-all hover:translate-y-[-2px]"
          >
            <Download size={18} /> Ekspor CSV
          </button>
        </header>

        {/* Panel Filter */}
        <Card className="border-none shadow-md shadow-indigo-100/30 bg-white mb-6 shrink-0">
          <CardContent className="p-5">
            <form onSubmit={handleApplyFilter} className="flex flex-wrap items-end gap-4">
              <div className="flex-1 min-w-[150px]">
                <label className="block text-xs font-bold text-indigo-900 mb-1">Mulai Tanggal</label>
                <input 
                  type="date" name="startDate" value={filters.startDate} onChange={handleFilterChange} required
                  className="w-full px-3 py-2 border border-indigo-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50"
                />
              </div>
              <div className="flex-1 min-w-[150px]">
                <label className="block text-xs font-bold text-indigo-900 mb-1">Sampai Tanggal</label>
                <input 
                  type="date" name="endDate" value={filters.endDate} onChange={handleFilterChange} required
                  className="w-full px-3 py-2 border border-indigo-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50"
                />
              </div>
              <div className="flex-1 min-w-[150px]">
                <label className="block text-xs font-bold text-indigo-900 mb-1">Filter Node ID (Opsional)</label>
                <input 
                  type="text" name="nodeId" value={filters.nodeId} onChange={handleFilterChange} placeholder="Semua Node"
                  className="w-full px-3 py-2 border border-indigo-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50 uppercase"
                />
              </div>
              <button type="submit" className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-bold transition-colors flex items-center gap-2">
                <Filter size={16} /> Terapkan Filter
              </button>
            </form>
          </CardContent>
        </Card>

        {/* Tabel Data History */}
        <Card className="border-none shadow-xl shadow-indigo-100/50 bg-white flex-1 overflow-hidden flex flex-col">
          <CardHeader className="bg-indigo-50/50 border-b border-indigo-100 py-4 shrink-0 flex flex-row justify-between items-center">
            <CardTitle className="text-sm font-bold text-indigo-950 flex items-center gap-2">
              <Search size={16} className="text-indigo-500" />
              Menampilkan {historyData.length} Baris Data
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 overflow-auto flex-1 custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 bg-indigo-50/90 backdrop-blur-sm z-10 border-b border-indigo-100">
                <tr className="text-xs uppercase tracking-wider text-indigo-900 shadow-sm">
                  <th className="p-4 font-black">Waktu Rekam (Timestamp)</th>
                  <th className="p-4 font-black">ID Node</th>
                  <th className="p-4 font-black">CO2 (ppm)</th>
                  <th className="p-4 font-black">Suhu (°C)</th>
                  <th className="p-4 font-black">Kelembapan (%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-indigo-50">
                {isLoading ? (
                  <tr><td colSpan="5" className="p-10 text-center text-slate-400 italic">Mengambil data...</td></tr>
                ) : historyData.length > 0 ? (
                  historyData.map((row, index) => (
                    <tr key={index} className="hover:bg-indigo-50/20 transition-colors">
                      <td className="p-4 text-xs font-mono text-indigo-600 font-medium">
                        {new Date(row.timestamp).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'medium' })}
                      </td>
                      <td className="p-4 font-bold text-indigo-950">{row.node_id}</td>
                      <td className="p-4 text-sm font-bold text-slate-700">{row.co2_ppm}</td>
                      <td className="p-4 text-sm font-bold text-slate-700">{row.temperature}</td>
                      <td className="p-4 text-sm font-bold text-slate-700">{row.humidity}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="p-10 text-center text-slate-400 italic">
                      Tidak ada rekaman data pada rentang waktu ini.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}