"use client";
import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function SensorChart({ data }) {
  const [isMounted, setIsMounted] = useState(false);

  // Gunakan useEffect untuk memastikan komponen sudah terpasang di browser
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Jika belum terpasang, tampilkan kotak kosong sementara (skeleton)
  if (!isMounted) {
    return <div className="h-[320px] w-full bg-slate-50 animate-pulse rounded-xl" />;
  }

  return (
    <Card className="border-none shadow-sm bg-white xl:col-span-2">
      <CardHeader>
        <CardTitle className="text-lg font-black text-blue-900 italic">Tren Konsentrasi CO2 (ppm)</CardTitle>
        <CardDescription>Siklus data real-time WSN AeroSense V3</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[450px] w-full mt-4">
          {/* Tambahkan minHeight={0} dan minWidth={0} untuk mematikan warning browser */}
          <ResponsiveContainer width="100%" height="100%" minHeight={0} minWidth={0}>
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorBlue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="time" tick={{fontSize: 12, fill: '#64748b'}} />
              <YAxis tick={{fontSize: 12, fill: '#64748b'}} />
              <Tooltip 
                contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Area 
                type="monotone" 
                dataKey="co2" 
                stroke="#4f46e5" 
                strokeWidth={3} 
                fill="url(#colorBlue)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}