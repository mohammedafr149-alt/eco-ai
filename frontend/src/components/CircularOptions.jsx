import React from 'react';
import { Wrench } from 'lucide-react';
import useStore from '../store/useStore';

export default function CircularOptions() {
  const { circularOptions } = useStore();

  return (
    <section className="glass-card p-6 space-y-5">
      <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
        <Wrench className="w-6 h-6 text-emerald-400" />
        <div>
          <h2 className="text-lg font-semibold text-white">Buy-or-Reuse Intelligence</h2>
          <p className="text-xs text-slate-400">Before buying new, evaluate circular options to save money and emissions.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
        {circularOptions.length === 0 ? (
          <p className="text-slate-400 text-sm">Analyze a product need to see options.</p>
        ) : (
          circularOptions.map((opt, i) => (
            <div key={i} className={`p-6 rounded-xl border shadow-lg hover:shadow-xl transition-all ${opt.option_type === 'repair' ? 'bg-emerald-950/20 border-emerald-500/30' : 'bg-slate-900/50 border-slate-800'}`}>
              <span className={`text-xs font-bold uppercase tracking-widest block mb-2 ${opt.option_type === 'repair' ? 'text-emerald-400' : 'text-slate-400'}`}>
                {opt.title}
              </span>
              <p className="text-sm text-slate-200 leading-relaxed min-h-[40px]">{opt.recommendation_reason}</p>
              <div className="mt-4 flex justify-between items-center text-xs font-mono text-slate-400 border-t border-slate-800/80 pt-4">
                <span className="bg-slate-950 px-3 py-1.5 rounded border border-slate-800 font-bold">Cost: ₹{opt.cost_inr}</span>
                <span className="text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded">{opt.co2e_impact_kg === 0 ? 'Zero Emissions' : `${opt.co2e_impact_kg} kg CO₂e`}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
