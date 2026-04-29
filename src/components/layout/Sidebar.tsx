import React from 'react';
import { 
  LayoutDashboard, 
  Factory, 
  BarChart3, 
  FileText, 
  Share2, 
  User, 
  LogOut,
  Leaf
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { View } from '../../types';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export default function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'facilities', label: 'Facilities', icon: Factory },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'reporting', label: 'Reporting', icon: FileText },
  ] as const;

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-neutral-900 border-r border-neutral-800 flex flex-col py-6 z-50">
      <div className="px-6 mb-8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
          <Leaf className="text-emerald-500" size={24} />
        </div>
        <div>
          <h2 className="text-lg font-black text-white leading-none">Mission Control</h2>
          <p className="text-[10px] text-neutral-400 font-medium tracking-widest uppercase mt-1">Carbon Management</p>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-sm font-medium",
                isActive 
                  ? "bg-emerald-500/10 text-emerald-500 border-r-4 border-emerald-500 font-bold" 
                  : "text-neutral-400 hover:text-neutral-100 hover:bg-neutral-800/50"
              )}
            >
              <Icon size={20} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="px-4 mt-auto pt-6 border-t border-neutral-800">
        <button className="w-full bg-emerald-500 hover:bg-emerald-400 text-neutral-900 font-bold py-2.5 rounded-lg text-sm transition-all flex items-center justify-center gap-2 mb-4 active:scale-95">
          <Share2 size={18} />
          Export ESG Data
        </button>
        
        <div className="space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-2 text-neutral-400 hover:text-white text-sm transition-colors">
            <User size={18} />
            Account
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 text-neutral-400 hover:text-white text-sm transition-colors">
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>
    </aside>
  );
}
