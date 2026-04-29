import React from 'react';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar
} from 'recharts';
import { 
  Cloud, 
  Droplets, 
  Trash2, 
  Bolt, 
  Target,
  TrendingDown,
  TrendingUp,
  Globe,
  LayoutDashboard,
  Activity
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

const scopeData = [
  { name: 'Scope 1', value: 25, color: '#53e076' },
  { name: 'Scope 2', value: 35, color: '#1db954' },
  { name: 'Scope 3', value: 40, color: '#003914' },
];

const timeData = [
  { mon: 'JAN', actual: 85 },
  { mon: 'FEB', actual: 78 },
  { mon: 'MAR', actual: 82 },
  { mon: 'APR', actual: 70 },
  { mon: 'MAY', actual: 65 },
  { mon: 'JUN', actual: 55 },
  { mon: 'JUL', forecast: 48 },
  { mon: 'AUG', forecast: 42 },
  { mon: 'SEP', forecast: 38 },
  { mon: 'OCT', forecast: 32 },
  { mon: 'NOV', forecast: 28 },
  { mon: 'DEC', forecast: 25 },
];

export default function DashboardView() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 space-y-10 max-w-[1600px] mx-auto min-h-screen"
    >
      <section>
        <div className="flex justify-between items-end mb-6">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Global Command Center</h1>
            <p className="text-neutral-400 text-sm mt-1">Real-time facility monitoring and emission hot-spot detection</p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-neutral-800 text-[10px] font-bold rounded-full border border-neutral-700 hover:bg-neutral-700 transition-colors uppercase tracking-widest text-white">Live Feed</button>
            <button className="px-4 py-2 bg-emerald-500 text-neutral-900 text-[10px] font-bold rounded-full hover:scale-105 transition-transform uppercase tracking-widest">Facility List</button>
          </div>
        </div>

        <div className="h-[400px] w-full rounded-3xl overflow-hidden relative border border-neutral-800 group shadow-2xl">
          <img 
            className="w-full h-full object-cover opacity-50 grayscale brightness-50 contrast-125" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsfN6AnOBv2GIY5jUSDRX5NP21yw8fJyte9UfOB7chWh8Kteav6bY-WC3scyEI9Rbql7TtEba7U9dIVlKs5nIUNr1XXFW1b5K0L7USIRRNuVQ4qB8SPVWSCG8QR-faoFskJ9sa7jMJS0ZGTY5DMAlWwfuuYoWqJRG6ifZ2MbGn6wgnDqkDp6jWVaOGAqJCPYsuGccXyfsftvDOq2JUW4fx5j0vxNLOCkfJfDTLObk96X8ahkHw9v1zCZnuiYTOmABFlWOfuPHRxDE" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent"></div>
          
          {/* Animated Pulsing Pointers */}
          <div className="absolute top-1/4 left-1/4">
            <div className="relative flex items-center justify-center">
              <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-emerald-400 opacity-20"></span>
              <div className="h-4 w-4 bg-emerald-500 rounded-full border-2 border-white shadow-[0_0_15px_rgba(16,185,129,0.8)]"></div>
            </div>
          </div>
          <div className="absolute top-1/2 left-1/2">
            <div className="relative flex items-center justify-center">
              <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-amber-400 opacity-20"></span>
              <div className="h-4 w-4 bg-amber-500 rounded-full border-2 border-white shadow-[0_0_15px_rgba(245,158,11,0.8)]"></div>
            </div>
          </div>
          <div className="absolute bottom-1/3 right-1/4">
            <div className="relative flex items-center justify-center">
              <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-red-400 opacity-20"></span>
              <div className="h-4 w-4 bg-red-500 rounded-full border-2 border-white shadow-[0_0_15px_rgba(239,68,68,0.8)]"></div>
            </div>
          </div>

          <div className="absolute bottom-6 left-6 flex gap-4">
            <div className="px-5 py-4 bg-neutral-900/80 backdrop-blur-xl rounded-2xl border border-neutral-700/50 shadow-2xl">
              <p className="text-[10px] font-black text-neutral-500 uppercase tracking-[0.2em] mb-1">Active Clusters</p>
              <p className="text-3xl font-black text-white">124</p>
            </div>
            <div className="px-5 py-4 bg-neutral-900/80 backdrop-blur-xl rounded-2xl border border-neutral-700/50 shadow-2xl">
              <p className="text-[10px] font-black text-neutral-500 uppercase tracking-[0.2em] mb-1">Efficiency Avg</p>
              <p className="text-3xl font-black text-emerald-500">92%</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Emissions', val: '1.2M', unit: 'tCO2e', trend: -4, icon: Cloud, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
          { label: 'Water Usage', val: '5.4M', unit: 'm³', trend: +2, icon: Droplets, color: 'text-blue-400', bg: 'bg-blue-400/10' },
          { label: 'Waste Generated', val: '420k', unit: 'tons', trend: -8, icon: Trash2, color: 'text-amber-500', bg: 'bg-amber-500/10' },
          { label: 'Renewable Energy', val: '42%', unit: '', status: 'TARGET ON TRACK', icon: Bolt, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
        ].map((kpi, idx) => (
          <div key={idx} className="p-6 bg-neutral-900 rounded-2xl border border-neutral-800 hover:border-emerald-500/30 transition-all group shadow-xl">
            <div className="flex justify-between items-start mb-4">
              <div className={cn("p-2.5 rounded-xl", kpi.bg)}>
                <kpi.icon className={kpi.color} size={20} />
              </div>
              {kpi.trend !== undefined ? (
                <span className={cn("text-xs font-black flex items-center gap-1", kpi.trend < 0 ? "text-emerald-500" : "text-red-500")}>
                  {kpi.trend < 0 ? <TrendingDown size={14} /> : <TrendingUp size={14} />}
                  {kpi.trend > 0 ? `+${kpi.trend}` : kpi.trend}%
                </span>
              ) : (
                <span className="text-[9px] font-black text-emerald-500 uppercase tracking-[0.1em]">{kpi.status}</span>
              )}
            </div>
            <p className="text-[10px] font-black text-neutral-500 uppercase tracking-[0.2em] mb-1">{kpi.label}</p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-black text-white">{kpi.val}</h3>
              {kpi.unit && <span className="text-xs text-neutral-500 font-bold uppercase">{kpi.unit}</span>}
            </div>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="p-8 bg-neutral-900 rounded-3xl border border-neutral-800 shadow-2xl">
          <h4 className="text-xl font-bold text-white mb-10 flex items-center gap-2">
            <Activity className="text-emerald-500" size={24} />
            Emission Sources by Scope
          </h4>
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="relative w-48 h-48 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={scopeData}
                    innerRadius={65}
                    outerRadius={85}
                    paddingAngle={8}
                    dataKey="value"
                    stroke="none"
                  >
                    {scopeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute text-center">
                <span className="text-4xl font-black text-white tracking-tighter">GHG</span>
                <p className="text-[10px] text-neutral-500 font-bold tracking-[0.2em]">TOTAL MIX</p>
              </div>
            </div>
            <div className="flex-1 space-y-6 w-full">
              {scopeData.map((scope, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: scope.color }}></div>
                      <span className="text-xs font-bold text-white">{scope.name} <span className="text-neutral-500 font-medium ml-1">({idx === 2 ? 'Value Chain' : idx === 1 ? 'Indirect' : 'Direct'})</span></span>
                    </div>
                    <span className="text-sm font-black text-white">{scope.value}%</span>
                  </div>
                  <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-1000" style={{ backgroundColor: scope.color, width: `${scope.value}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-8 bg-neutral-900 rounded-3xl border border-neutral-800 relative overflow-hidden shadow-2xl">
          <h4 className="text-xl font-bold text-white mb-2">2030 Net Zero Progress</h4>
          <p className="text-sm text-neutral-400 mb-12">Accelerated target tracking against 2022 baseline</p>
          
          <div className="relative flex flex-col items-center">
            {/* Simple Gauge implementation */}
            <div className="relative w-64 h-32 overflow-hidden mb-4">
              <div className="absolute top-0 w-64 h-64 rounded-full border-[18px] border-neutral-800"></div>
              <div className="absolute top-0 w-64 h-64 rounded-full border-[18px] border-emerald-500 rotate-[122deg]" 
                   style={{ clipPath: 'inset(0 0 50% 0)' }}></div>
              <div className="absolute bottom-0 w-full text-center">
                <span className="text-6xl font-black text-white tracking-tighter">68%</span>
                <p className="text-[10px] font-black text-emerald-500 tracking-[0.4em] mt-2 mb-1">COMPLETE</p>
              </div>
            </div>
            <div className="flex justify-between w-full max-w-[300px] text-[10px] font-black text-neutral-500 uppercase tracking-widest mt-2">
              <span>2022 Baseline</span>
              <span>2030 Goal</span>
            </div>
          </div>

          <div className="mt-10 flex gap-4">
            <div className="flex-1 p-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/20 text-center">
              <p className="text-[10px] font-black text-emerald-400 mb-1 tracking-widest uppercase">REDUCTION RATE</p>
              <p className="text-xl font-black text-white">12.4% /yr</p>
            </div>
            <div className="flex-1 p-4 bg-neutral-800/50 rounded-2xl border border-neutral-700/50 text-center">
              <p className="text-[10px] font-black text-neutral-400 mb-1 tracking-widest uppercase">FORECAST REACH</p>
              <p className="text-xl font-black text-white">Q3 2029</p>
            </div>
          </div>
        </div>
      </section>

      <section className="p-8 bg-neutral-900 rounded-3xl border border-neutral-800 shadow-2xl">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h4 className="text-xl font-bold text-white mb-1">Emissions Over Time</h4>
            <p className="text-sm text-neutral-400">Actual performance vs. Projected forecast path</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-1 bg-emerald-500 rounded-full"></div>
              <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Actual</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-0.5 border-t border-dashed border-neutral-500"></div>
              <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Forecast</span>
            </div>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={timeData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
              <XAxis 
                dataKey="mon" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#525252', fontSize: 10, fontWeight: 'bold' }} 
              />
              <YAxis hide />
              <Tooltip 
                cursor={{ fill: 'rgba(255,255,255,0.05)' }} 
                contentStyle={{ backgroundColor: '#171717', border: '1px solid #262626', borderRadius: '12px' }}
              />
              <Bar dataKey="actual" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40} />
              <Bar dataKey="forecast" fill="#262626" stroke="#525252" strokeDasharray="4 4" radius={[4, 4, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </motion.div>
  );
}
