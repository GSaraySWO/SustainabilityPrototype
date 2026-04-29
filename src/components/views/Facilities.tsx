import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  AreaChart, 
  Area 
} from 'recharts';
import { 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  Zap, 
  Fuel, 
  Droplets, 
  AlertTriangle as Warning, 
  Lightbulb, 
  Verified, 
  Clock,
  Plus,
  ArrowUpRight,
  MonitorCheck
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

const hourlyEmissions = [
  { h: '00', v: 2.1 }, { h: '02', v: 1.8 }, { h: '04', v: 1.5 },
  { h: '06', v: 2.3 }, { h: '08', v: 2.8 }, { h: '10', v: 3.1 },
  { h: '12', v: 2.9 }, { h: '14', v: 2.4 }, { h: '16', v: 2.6 },
  { h: '18', v: 2.2 }, { h: '20', v: 2.0 }, { h: '22', v: 1.9 },
];

export default function FacilitiesView() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 space-y-8 max-w-[1600px] mx-auto"
    >
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-neutral-800 pb-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-emerald-500/20 text-emerald-500 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase border border-emerald-500/20">Operational</span>
            <span className="bg-neutral-800 text-neutral-400 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase border border-neutral-700">ID: BOG-M-02</span>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Facility Detail: Bogota Manufacturing Plant</h1>
          <div className="flex gap-4 mt-3">
            <div className="flex items-center gap-1.5 text-neutral-500 text-xs font-semibold">
              <MapPin size={14} className="text-emerald-500" />
              Cundinamarca, Colombia
            </div>
            <div className="flex items-center gap-1.5 text-neutral-500 text-xs font-semibold">
              <Calendar size={14} className="text-emerald-500" />
              Last Audit: Oct 14, 2023
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <div className="px-4 py-2 bg-neutral-900 border border-emerald-500/30 rounded-xl flex flex-col items-center shadow-lg">
            <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-tighter">GRI Status</span>
            <span className="text-xs font-bold text-emerald-500 tracking-tight">GRI ALIGNED</span>
          </div>
          <div className="px-4 py-2 bg-neutral-900 border border-emerald-500/30 rounded-xl flex flex-col items-center shadow-lg">
            <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-tighter">BRSR Status</span>
            <span className="text-xs font-bold text-emerald-500 tracking-tight">BRSR ALIGNED</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8 space-y-6">
          {/* Main Analytics Card */}
          <section className="bg-neutral-900 p-6 rounded-2xl border border-neutral-800 relative overflow-hidden group shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-xl font-bold text-white mb-1">Real-time Emission Tracking</h3>
                <p className="text-neutral-400 text-xs font-medium">Hourly monitoring of tCO2e across all facility nodes</p>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-[10px] font-bold rounded-lg text-white transition-colors">1H</button>
                <button className="px-3 py-1.5 bg-emerald-500 text-[10px] font-bold rounded-lg text-neutral-900 transition-colors">24H</button>
                <button className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-[10px] font-bold rounded-lg text-white transition-colors">7D</button>
              </div>
            </div>

            <div className="h-[300px] w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={hourlyEmissions}>
                  <defs>
                    <linearGradient id="emissionsColor" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
                  <XAxis 
                    dataKey="h" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#525252', fontSize: 10, fontWeight: 'bold' }} 
                  />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#171717', border: '1px solid #262626', borderRadius: '8px' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="v" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#emissionsColor)" 
                    dot={{ r: 4, fill: '#10b981' }}
                    activeDot={{ r: 6, fill: '#10b981', stroke: '#fff', strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>

              <div className="absolute top-4 right-4 bg-neutral-800/90 backdrop-blur p-4 rounded-xl border border-neutral-700 shadow-2xl">
                <div className="text-[9px] uppercase font-bold text-neutral-400 tracking-widest mb-1">Live Carbon Load</div>
                <div className="text-2xl font-black text-white">2.41 <span className="text-xs text-emerald-500 font-bold">tCO2e/h</span></div>
                <div className="text-[10px] text-red-500 flex items-center gap-1 mt-1 font-bold italic">
                  <ArrowUpRight size={12} />
                  12% vs hourly avg
                </div>
              </div>
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: Zap, label: 'Electricity', value: '95.3', unit: 'tCO2e', status: '65% of budget', progress: 65, color: 'text-yellow-500', bar: 'bg-yellow-500' },
              { icon: Fuel, label: 'Fuel', value: '120.5', unit: 'tCO2e', status: '82% of budget', progress: 82, color: 'text-orange-500', bar: 'bg-orange-500' },
              { icon: Droplets, label: 'Water', value: '5000', unit: 'm³', status: '40% of budget', progress: 40, color: 'text-blue-500', bar: 'bg-blue-500' }
            ].map((stat, idx) => (
              <motion.div key={idx} whileHover={{ y: -4 }} className="bg-neutral-900 p-5 rounded-2xl border border-neutral-800 hover:border-emerald-500/30 transition-all shadow-xl">
                <div className="flex justify-between items-start mb-4">
                  <div className={cn("p-2 rounded-lg bg-white/5", stat.color)}>
                    <stat.icon size={18} />
                  </div>
                  <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">{stat.label}</span>
                </div>
                <div className="text-2xl font-black text-white">{stat.value} <span className="text-xs text-neutral-500 font-medium">{stat.unit}</span></div>
                <div className="mt-4 w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                  <div className={cn("h-full rounded-full", stat.bar)} style={{ width: `${stat.progress}%` }}></div>
                </div>
                <div className={cn("mt-2 text-[10px] font-bold uppercase", stat.progress > 75 ? "text-orange-500" : "text-neutral-500")}>
                  {stat.status}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="h-48 rounded-2xl overflow-hidden border border-neutral-800 relative shadow-2xl group cursor-crosshair">
            <img 
              alt="Map View" 
              className="w-full h-full object-cover grayscale opacity-40 group-hover:opacity-60 transition-opacity" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBA80aDWy4HJ1uftsq08yv3yUVfkHGl5G2T4NZqWv3QgtXP2xBXIxjO6wkCZy0cS6oDBImX2ug0dMKBGlJNVzeTFYGW6AKje9olppTs42e-ONQ49pIIGlTnuDdxobsb6plV9LYxwnZHdyDZ4yPYBshSsuyLZV9PlxWRKqWLTal_NaYZ7Kik-mxbp0k6V57rZDBYsH0t7OKlxeenj0Tlh7Z3falGHdOCEViVCdmHipuwOORAcplBpLUqscNlWLLhsV-9LTi6qYR_T_Y" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 to-transparent"></div>
            <div className="absolute bottom-4 left-4 flex items-center gap-2">
              <div className="p-1 w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
              <span className="text-[10px] font-bold text-white uppercase tracking-widest">Live System Status: Normal</span>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
               <MapPin className="text-emerald-500 drop-shadow-[0_0_10px_rgba(16,185,129,0.5)]" size={32} />
            </div>
          </div>

          <div className="bg-neutral-900 rounded-2xl p-6 border border-neutral-800 space-y-8 shadow-2xl">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <ArrowUpRight className="text-amber-500" size={20} />
                <h4 className="text-lg font-bold text-white tracking-tight">Optimization Alert</h4>
              </div>
              <div className="p-4 bg-amber-500/5 border-l-4 border-amber-500 rounded-r-xl">
                <p className="text-sm text-white font-bold leading-tight">High peak electricity usage detected in Production Line B.</p>
                <p className="text-[10px] text-neutral-500 font-bold uppercase mt-2">Triggered 14m ago • Impact: High</p>
              </div>
            </div>

            <div className="pt-6 border-t border-neutral-800">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="text-emerald-500" size={20} />
                <h4 className="text-lg font-bold text-white tracking-tight">AI Recommendation</h4>
              </div>
              <div className="p-5 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl group cursor-default">
                <p className="text-sm text-neutral-300 leading-relaxed italic">
                  "Shift heavy machinery operation to <span className="text-emerald-500 font-bold">22:00 - 04:00</span> to utilize lower-intensity grid mix."
                </p>
                <div className="mt-6 flex justify-between items-center bg-neutral-800/50 p-3 rounded-lg">
                  <div className="text-[9px] text-neutral-500 uppercase font-black tracking-widest">Est. Carbon Saving</div>
                  <div className="text-xs font-black text-emerald-500">-12.4 tCO2e/mo</div>
                </div>
                <button className="w-full mt-4 py-2.5 border border-emerald-500/50 text-emerald-500 text-[10px] font-bold uppercase tracking-[0.2em] rounded-xl hover:bg-emerald-500/10 transition-all active:scale-95">
                  Apply Schedule Change
                </button>
              </div>
            </div>

            <div className="pt-6 border-t border-neutral-800">
              <h4 className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-5">Recent Audit Log</h4>
              <div className="space-y-5">
                {[
                  { icon: Verified, title: 'Annual Sustainability Audit', sub: 'Completed by EY • Oct 14, 2023', done: true },
                  { icon: Clock, title: 'Water Discharge Check', sub: 'Scheduled • Nov 22, 2023', done: false }
                ].map((log, idx) => (
                  <div key={idx} className={cn("flex items-start gap-3 transition-opacity", !log.done && "opacity-40")}>
                    <log.icon className="text-neutral-400 mt-0.5" size={18} />
                    <div>
                      <div className="text-xs font-bold text-white">{log.title}</div>
                      <div className="text-[9px] text-neutral-500 font-medium uppercase mt-0.5">{log.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <button className="fixed bottom-8 right-8 z-[100] bg-emerald-500 text-neutral-900 w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-90 transition-all duration-300">
        <Plus size={32} strokeWidth={3} />
      </button>
    </motion.div>
  );
}
