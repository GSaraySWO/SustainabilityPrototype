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
  Zap, 
  ShieldCheck, 
  Cpu, 
  Settings, 
  Activity, 
  ArrowUpRight, 
  Bolt,
  Target,
  Sparkles,
  TrendingDown
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

const trajectoryData = [
  { year: '2020', historical: 180 },
  { year: '2021', historical: 160 },
  { year: '2022', historical: 140 },
  { year: '2023', historical: 120, prediction: 120 },
  { year: '2024', prediction: 110 },
  { year: '2025', prediction: 90 },
  { year: '2026', prediction: 75 },
];

export default function AnalyticsView() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="p-8 space-y-8 bg-neutral-900/40 relative"
    >
      <div className="flex justify-between items-end">
        <div>
          <p className="text-[10px] font-bold text-emerald-500 mb-1 uppercase tracking-widest">Predictive Intelligence</p>
          <h2 className="text-3xl font-bold text-white tracking-tight">Sustainability Command Center</h2>
        </div>
        <div className="flex gap-4">
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest">ML Model Status</span>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-sm font-mono text-emerald-400 font-bold">OPTIMIZED_V4.2</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Main Chart */}
        <div className="col-span-12 lg:col-span-8 bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-2xl">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Net Zero Trajectory Forecast</h3>
              <p className="text-neutral-400 text-xs">Time-series projection of Scope 1, 2, & 3 emissions (tCO2e)</p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-emerald-500 rounded-full"></span>
                <span className="text-[10px] font-bold text-neutral-500 uppercase">Historical</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-0.5 border-t-2 border-dashed border-cyan-500"></span>
                <span className="text-[10px] font-bold text-neutral-500 uppercase">ML Prediction</span>
              </div>
            </div>
          </div>
          
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trajectoryData}>
                <defs>
                  <linearGradient id="historicalColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
                <XAxis 
                  dataKey="year" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#525252', fontSize: 10, fontWeight: 'bold' }} 
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#171717', border: '1px solid #262626', borderRadius: '8px' }}
                  itemStyle={{ fontSize: '12px' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="historical" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#historicalColor)" 
                  dot={{ r: 4, fill: '#10b981' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="prediction" 
                  stroke="#0891b2" 
                  strokeWidth={3}
                  strokeDasharray="5 5"
                  fillOpacity={0}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-tight">SBTi Milestone Tracker</h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-[10px] font-bold text-neutral-400 uppercase">2025 Goal: -30% Intensity</span>
                <span className="text-xs font-mono text-emerald-500 font-bold">82% Complete</span>
              </div>
              <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-[82%] relative">
                   <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-[10px] font-bold text-neutral-400 uppercase">2030 Goal: Net Zero Transition</span>
                <span className="text-xs font-mono text-amber-500 font-bold">On Track</span>
              </div>
              <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 w-[45%]" />
              </div>
            </div>

            <div className="mt-8 p-4 bg-neutral-800/50 rounded-xl border border-neutral-700">
              <div className="flex items-center gap-3 mb-2">
                <ShieldCheck className="text-cyan-400" size={20} />
                <span className="text-[10px] font-bold text-white uppercase tracking-tight">Certification Status</span>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed">Compliance with SBTi Sectoral Decarbonization Approach (SDA) is currently at <span className="text-white font-bold">94.8%</span>.</p>
            </div>
          </div>
        </div>

        {/* Scenario Simulation */}
        <div className="col-span-12 lg:col-span-5 bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <Settings className="text-emerald-500" size={20} />
            <h3 className="text-lg font-bold text-white uppercase tracking-tight">Scenario Simulation</h3>
          </div>
          <div className="space-y-8">
            {[
              { label: 'Renewable Energy Adoption', value: '65%', color: 'bg-emerald-500' },
              { label: 'Supplier Logistics Efficiency', value: '42%', color: 'bg-emerald-500' },
              { label: 'Carbon Offset Investment', value: '$2.4M', color: 'bg-cyan-500' }
            ].map((sim, idx) => (
              <div key={idx} className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-medium text-neutral-400 uppercase tracking-wider">{sim.label}</label>
                  <span className={cn("text-xs font-bold font-mono", sim.color.replace('bg-', 'text-'))}>{sim.value}</span>
                </div>
                <div className="h-1.5 bg-neutral-800 rounded-full relative group cursor-pointer">
                   <div className={cn("h-full rounded-full transition-all", sim.color)} style={{ width: sim.value.includes('%') ? sim.value : '70%' }} />
                   <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full border-2 border-emerald-500 shadow-lg scale-0 group-hover:scale-100 transition-transform" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-neutral-800">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Projected Reduction</span>
              <span className="text-2xl font-black text-cyan-400 tracking-tighter">-12.4%</span>
            </div>
            <button className="w-full mt-4 py-3 border border-emerald-500/30 text-emerald-500 hover:bg-emerald-500/10 font-bold text-[10px] uppercase tracking-[0.2em] rounded-xl transition-all">
              Save Scenario Profile
            </button>
          </div>
        </div>

        {/* AI Actions */}
        <div className="col-span-12 lg:col-span-7 space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-2">
            <Bolt className="text-emerald-500" size={20} fill="currentColor" />
            AI Recommended Actions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { type: 'Immediate Action', id: 'ML-092', title: 'Switch to 100% wind power in Nordic facilities', impact: '-450 tCO2e', roi: '18.4%', urgent: true },
              { type: 'Strategic Pivot', id: 'ML-104', title: 'Optimize Last-Mile Logistics in SEA Region', impact: '-120 tCO2e', roi: '12.2%', urgent: false },
              { type: 'High Impact', id: 'ML-211', title: 'Retrofit Heating Systems in Berlin Campus', impact: '-890 tCO2e', roi: '9.8%', urgent: true },
              { type: 'New Opportunity', id: 'ML-087', title: 'Blockchain-based Offset Verification', impact: 'High Risk Reduction', roi: 'N/A', urgent: false }
            ].map((action, idx) => (
              <motion.div 
                whileHover={{ y: -4 }}
                key={idx} 
                className={cn(
                  "bg-neutral-800/50 hover:bg-neutral-800 transition-colors rounded-2xl p-5 border-l-4 shadow-xl cursor-pointer group",
                  action.urgent ? "border-emerald-500" : "border-neutral-700"
                )}
              >
                <div className="flex justify-between items-start mb-4">
                  <span className={cn(
                    "px-2 py-0.5 text-[9px] font-bold uppercase rounded tracking-wider",
                    action.urgent ? "bg-emerald-500/10 text-emerald-500" : "bg-neutral-700 text-neutral-400"
                  )}>
                    {action.type}
                  </span>
                  <span className="text-[10px] font-mono text-neutral-500 font-bold">{action.id}</span>
                </div>
                <h4 className="text-sm font-bold text-white mb-6 leading-snug group-hover:text-emerald-400 transition-colors">{action.title}</h4>
                <div className="flex justify-between items-end border-t border-neutral-700/50 pt-4">
                  <div>
                    <p className="text-[9px] text-neutral-500 uppercase font-bold mb-1">ROI Est.</p>
                    <p className="text-xs font-bold text-emerald-400">{action.roi}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] text-neutral-500 uppercase font-bold mb-1">Carbon Impact</p>
                    <p className="text-xs font-bold text-cyan-400">{action.impact}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Background Decor */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none z-0"></div>
    </motion.div>
  );
}
