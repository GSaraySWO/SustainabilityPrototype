import React from 'react';
import { 
  FileText, 
  PlusCircle, 
  ArrowRight, 
  Download, 
  Eye as Visibility, 
  History, 
  AlertCircle, 
  Edit,
  Share2 as Hub,
  ShieldCheck as VerifiedUser,
  ClipboardCheck as Rule,
  FileBarChart,
  Table as TableIcon,
  Globe,
  Clock,
  CheckCircle2,
  Cpu,
  Database,
  Unplug
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';
import { Report } from '../../types';

const reports: Report[] = [
  { id: '1', name: 'GRI Annual Report 2023', framework: 'GRI Standard', dateGenerated: 'Oct 12, 2023', status: 'Ready for Export' },
  { id: '2', name: 'BRSR Q3 Disclosure', framework: 'SEBI BRSR', dateGenerated: 'Nov 04, 2023', status: 'Audit in Progress' },
  { id: '3', name: 'Carbon Footprint Analysis', framework: 'GHG Protocol', dateGenerated: 'Nov 18, 2023', status: 'Data Incomplete' },
];

export default function ReportingView() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 max-w-[1400px] mx-auto w-full space-y-10"
    >
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Automated ESG Reporting</h2>
          <p className="text-neutral-400 max-w-lg">Unified platform for compliance, disclosure management, and verified sustainability data tracking.</p>
        </div>
        <button className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3 rounded-xl flex items-center gap-2 transition-transform active:scale-95 shadow-lg shadow-emerald-500/10">
          <PlusCircle size={20} />
          Generate New Report
        </button>
      </div>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <FileText className="text-emerald-500" size={24} />
            Report Library
          </h3>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 rounded-lg border border-border text-neutral-400 text-sm hover:bg-surface transition-colors">Last 30 Days</button>
            <button className="px-3 py-1.5 rounded-lg border border-border text-neutral-400 text-sm hover:bg-surface transition-colors">Filter</button>
          </div>
        </div>
        
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-800/50 border-b border-border">
                <th className="px-6 py-4 text-[10px] font-bold text-neutral-500 uppercase tracking-[0.2em]">Report Name</th>
                <th className="px-6 py-4 text-[10px] font-bold text-neutral-500 uppercase tracking-[0.2em]">Framework</th>
                <th className="px-6 py-4 text-[10px] font-bold text-neutral-500 uppercase tracking-[0.2em]">Date Generated</th>
                <th className="px-6 py-4 text-[10px] font-bold text-neutral-500 uppercase tracking-[0.2em]">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-neutral-500 uppercase tracking-[0.2em] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800">
              {reports.map((report) => (
                <tr key={report.id} className="hover:bg-neutral-800/30 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "p-2 rounded bg-neutral-800 shadow-inner",
                        report.id === '1' ? "text-emerald-500" : report.id === '2' ? "text-amber-500" : "text-red-500"
                      )}>
                        <FileText size={18} />
                      </div>
                      <span className="font-bold text-white">{report.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-neutral-400 font-medium">{report.framework}</td>
                  <td className="px-6 py-5 text-neutral-400 font-medium">{report.dateGenerated}</td>
                  <td className="px-6 py-5">
                    <span className={cn(
                      "inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold border",
                      report.status === 'Ready for Export' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                      report.status === 'Audit in Progress' ? "bg-amber-500/10 text-amber-500 border-amber-500/20" :
                      "bg-red-500/10 text-red-500 border-red-500/20"
                    )}>
                      {report.status}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                       {report.status === 'Data Incomplete' ? (
                         <>
                           <button className="p-2 text-red-500 hover:text-red-400 transition-colors"><AlertCircle size={18} /></button>
                           <button className="p-2 text-neutral-500 hover:text-white transition-colors"><Edit size={18} /></button>
                         </>
                       ) : (
                         <>
                           <button className="p-2 text-neutral-500 hover:text-white transition-colors"><Download size={18} /></button>
                           {report.id === '1' ? <button className="p-2 text-neutral-500 hover:text-white transition-colors"><Visibility size={18} /></button> : <button className="p-2 text-neutral-500 hover:text-white transition-colors"><History size={18} /></button>}
                         </>
                       )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel rounded-3xl p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h4 className="text-xl font-bold text-white">Data Lineage & Audit Trail</h4>
              <p className="text-xs text-neutral-400 mt-1">Traceability for BRSR Q3 Disclosure</p>
            </div>
            <span className="text-emerald-500 font-mono text-[10px] px-2 py-1 bg-emerald-500/5 rounded border border-emerald-500/10">REF: AUD-8829-X</span>
          </div>

          <div className="relative space-y-12">
            <div className="absolute left-[27px] top-4 bottom-4 w-px bg-gradient-to-b from-emerald-500/50 via-emerald-500/20 to-transparent"></div>

            {/* Input Sources */}
            <div className="relative flex gap-6">
              <div className="z-10 w-14 h-14 rounded-2xl bg-neutral-800 border border-neutral-700 flex items-center justify-center shadow-xl">
                <Hub className="text-neutral-400" size={24} />
              </div>
              <div className="flex-1">
                <p className="text-[10px] font-bold text-emerald-500 mb-3 uppercase tracking-widest">Input Sources</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { icon: Cpu, label: 'IoT Grid Monitoring' },
                    { icon: Database, label: 'ERP - SAP Integration' },
                    { icon: Unplug, label: 'Utility APIs' }
                  ].map((source, idx) => (
                    <div key={idx} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-800/80 border border-neutral-700 hover:border-emerald-500/30 transition-colors">
                      <source.icon className="text-neutral-500" size={14} />
                      <span className="text-xs text-white font-medium">{source.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Validation Steps */}
            <div className="relative flex gap-6">
              <div className="z-10 w-14 h-14 rounded-2xl bg-neutral-800 border border-neutral-700 flex items-center justify-center shadow-xl">
                <VerifiedUser className="text-emerald-500" size={24} />
              </div>
              <div className="flex-1">
                <p className="text-[10px] font-bold text-emerald-500 mb-3 uppercase tracking-widest">Validation Steps</p>
                <div className="space-y-3">
                  {[
                    { label: 'Anomaly Detection (AI)', value: '99.2% Confidence' },
                    { label: 'Cross-Reference Validation', value: 'Completed' }
                  ].map((step, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-neutral-800/40 border border-neutral-700">
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="text-emerald-500" size={18} />
                        <span className="text-xs text-white font-medium">{step.label}</span>
                      </div>
                      <span className="text-[10px] font-bold text-neutral-500 uppercase">{step.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Pending Audit */}
            <div className="relative flex gap-6">
              <div className="z-10 w-14 h-14 rounded-2xl bg-neutral-800 border border-neutral-700 flex items-center justify-center shadow-xl">
                <Rule className="text-amber-500" size={24} />
              </div>
              <div className="flex-1">
                <p className="text-[10px] font-bold text-amber-500 mb-2 uppercase tracking-widest">Pending Audit</p>
                <p className="text-sm text-neutral-400">Waiting for secondary human verification by Regional Sustainability Lead.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="bg-neutral-900 rounded-3xl p-6 border border-neutral-800">
            <h4 className="text-lg font-bold text-white mb-6">Export Options</h4>
            <div className="space-y-3">
              {[
                { label: 'Export as PDF', sub: 'Formal presentation', icon: FileBarChart, color: 'text-red-500' },
                { label: 'Export as Excel', sub: 'Data analysis & raw logs', icon: TableIcon, color: 'text-emerald-500' },
                { label: 'Webhook / API', sub: 'Direct push to regulators', icon: Globe, color: 'text-sky-500' }
              ].map((opt, idx) => (
                <button key={idx} className="w-full flex items-center justify-between p-4 rounded-2xl bg-neutral-800/50 hover:bg-neutral-800 border border-neutral-700 transition-all group active:scale-95">
                  <div className="flex items-center gap-3">
                    <opt.icon className={opt.color} size={24} />
                    <div className="text-left">
                      <p className="text-xs font-bold text-white leading-tight">{opt.label}</p>
                      <p className="text-[10px] text-neutral-500 uppercase mt-0.5">{opt.sub}</p>
                    </div>
                  </div>
                  <ArrowRight className="text-neutral-600 group-hover:translate-x-1 transition-transform" size={16} />
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#10b981]/10 rounded-3xl p-6 relative overflow-hidden group border border-emerald-500/20">
            <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <h4 className="text-lg font-bold text-white mb-2">Automated Scheduling</h4>
            <p className="text-xs text-neutral-400 mb-4 leading-relaxed">Set recurring reporting cycles to ensure compliance deadlines are never missed.</p>
            <button className="text-emerald-500 font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all">
              Configure Schedule
              <Clock size={18} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
