import React from 'react';
import { Search, Bell, Settings } from 'lucide-react';
import { View } from '../../types';

interface HeaderProps {
  currentView: View;
}

export default function Header({ currentView }: HeaderProps) {
  const viewTitles: Record<View, string> = {
    dashboard: 'Executive Overview',
    facilities: 'Operational Hub',
    analytics: 'Sustainability Command Center',
    reporting: 'Compliance'
  };

  return (
    <header className="sticky top-0 z-40 flex justify-between items-center px-6 h-16 w-full bg-neutral-900/80 backdrop-blur-md border-b border-neutral-800 shadow-lg shadow-black/20">
      <div className="flex items-center gap-8">
        <h1 className="text-xl font-bold text-emerald-500 tracking-tighter">EcoControl Pro</h1>
        <div className="hidden md:flex items-center gap-6">
          <nav className="flex gap-6 font-semibold tracking-tight text-sm">
            <span className="text-emerald-500 border-b-2 border-emerald-500 pb-1 cursor-default">
              {viewTitles[currentView]}
            </span>
            <button className="text-neutral-400 font-medium hover:text-emerald-400 hover:bg-neutral-800/50 transition-colors px-2 rounded">
              Operational Hub
            </button>
            <button className="text-neutral-400 font-medium hover:text-emerald-400 hover:bg-neutral-800/50 transition-colors px-2 rounded">
              Benchmarks
            </button>
          </nav>
        </div>
        
        <div className="relative hidden lg:block ml-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={16} />
          <input 
            className="bg-neutral-800/50 border-none rounded-full pl-10 pr-4 py-1.5 text-xs text-neutral-300 w-64 focus:ring-1 focus:ring-emerald-500 outline-none" 
            placeholder="Search parameters..." 
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden sm:flex items-center gap-4 text-neutral-400 font-semibold tracking-tight text-sm">
          <span className="text-neutral-500">Region: Global</span>
          <span className="h-4 w-px bg-neutral-700"></span>
          <span className="text-emerald-500">Q4 2023</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-neutral-400 hover:text-emerald-400 hover:bg-neutral-800/50 rounded-full transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full border border-neutral-900"></span>
          </button>
          <button className="p-2 text-neutral-400 hover:text-emerald-400 hover:bg-neutral-800/50 rounded-full transition-colors">
            <Settings size={20} />
          </button>
          <div className="w-8 h-8 rounded-full overflow-hidden border border-neutral-700 cursor-pointer hover:border-emerald-500 transition-colors">
            <img 
              alt="User profile" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQtvHmXcofiMc4vKagNSX6KpDcIGL1BVDgf__scanoXglFMOX4tmMJW2p1jOBbRRPvc-PLPtuUoHRfKvT9ImjI-BXjpCyqkaTDPBXJtxHDJYlxUVo6ku0epMXeQIKswi5ZDWkNkw4-KOEaeN6OG9yfFSUzBUzjVAMiezvODDWRKqRI_amLbxwHiMLGiMEZuzqC2Fuw4OL4wcW8SS99tEYHANYnrIpA9_gJZIYHtG4DVt-IXi2lks9nB025zqP74OSgkrGzzCzWnf4" 
            />
          </div>
        </div>
      </div>
    </header>
  );
}
