"use client";

import {
  LayoutDashboard,
  Map as MapIcon,
  Cpu,
  Database,
  FileText,
  Settings,
  LogOut,
  UserCircle,
  Users
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const getLinkClass = (path) => {
    const isActive = pathname === path;
    
    // Padding (px-3 py-2.5) dan ukuran font (text-sm) disesuaikan agar pas di sidebar yang lebih kecil
    if (isActive) {
      return "flex items-center gap-3 px-3 py-2.5 rounded-lg bg-indigo-600/20 text-indigo-100 font-bold border border-indigo-500/20 shadow-sm transition-all text-sm";
    }
    
    return "flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer transition-all text-indigo-200/70 hover:text-white text-sm font-medium";
  };

  return (
    // Mengubah w-64 menjadi w-56
    <aside className="w-56 bg-[#1e1b4b] text-white flex flex-col shadow-xl hidden lg:flex sticky top-0 h-screen flex-shrink-0 overflow-hidden">
      
      {/* Branding Section - Padding dikurangi dari p-8 ke p-6, ukuran teks dikecilkan sedikit */}
      <div className="p-6 border-b border-indigo-900/50 text-center flex-shrink-0">
        <h1 className="text-xl font-black text-white tracking-tighter italic">
          AEROSENSE V3
        </h1>
        <p className="text-[9px] uppercase tracking-widest mt-1 text-indigo-300 opacity-80 font-bold">
          Air & Temperature Monitoring
        </p>
      </div>

      {/* Menu Section - Padding kontainer dikurangi ke p-4 */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto [ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        
        <p className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest px-3 mb-2 opacity-60">
          Main Menu
        </p>

        {/* Ukuran ikon disesuaikan dari 18 menjadi 16 */}
        <Link href="/" className={getLinkClass("/")}>
          <LayoutDashboard size={16} /> <span>Dashboard</span>
        </Link>

        <Link href="/geotagging" className={getLinkClass("/geotagging")}>
          <MapIcon size={16} /> <span>Geotagging</span>
        </Link>

        <p className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest px-3 mt-6 mb-2 opacity-60">
          Management
        </p>

        <Link href="/node-management" className={getLinkClass("/node-management")}>
          <Cpu size={16} /> <span>Node Management</span>
        </Link>

        <Link href="/data-history" className={getLinkClass("/data-history")}>
          <Database size={16} /> <span>Data History</span>
        </Link>

        <Link href="/analytical-reports" className={getLinkClass("/analytical-reports")}>
          <FileText size={16} /> <span>Analytical Reports</span>
        </Link>

        <p className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest px-3 mt-6 mb-2 opacity-60">
          System
        </p>

        <Link href="/user-management" className={getLinkClass("/user-management")}>
          <Users size={16} /> <span>User Management</span>
        </Link>

        {/* <Link href="/user-profile" className={getLinkClass("/user-profile")}>
          <UserCircle size={16} /> <span>User Profile</span>
        </Link> */}
        
        <Link href="/configuration" className={getLinkClass("/configuration")}>
          <Settings size={16} /> <span>Configuration</span>
        </Link>
      </nav>
    </aside>
  );
}