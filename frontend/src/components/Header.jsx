import React from 'react';
import { Leaf } from 'lucide-react';
import useStore from '../store/useStore';

export default function Header() {
  const { healthStatus } = useStore();
  
  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
          <Leaf className="w-8 h-8" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            EcoChoice AI 
            <span className="text-xs font-normal px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Carbon-Aware Shopping
            </span>
          </h1>
          <p className="text-sm text-slate-400">Smart comparison, repair intelligence, and greenwash auditing</p>
        </div>
      </div>
      <div className="flex items-center gap-3 text-xs">
        <div className="flex items-center gap-2 px-3 py-2 glass-card">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-slate-300 font-mono">Backend: {healthStatus ? healthStatus.status : 'Connecting...'}</span>
        </div>
      </div>
    </header>
  );
}
