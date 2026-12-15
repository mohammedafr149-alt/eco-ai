import React, { useState, useEffect } from 'react';
import { BarChart3, ArrowLeft, RefreshCw, Plus, Trash2, ArrowRight, CheckCircle2, ChevronRight, Info } from 'lucide-react';
import useStore from '../store/useStore';

// Simple calculation logic for Simulator
const calculateScenario = (scenario, analysisPeriod) => {
  const period = parseFloat(analysisPeriod) || 5;
  const price = parseFloat(scenario.price) || 0;
  const lifespan = parseFloat(scenario.lifespan) || 1;
  const repairCost = parseFloat(scenario.repairCost) || 0;
  
  // Calculate how many times it needs to be replaced in the analysis period
  const replacements = Math.max(1, Math.ceil(period / lifespan));
  
  // Calculate total cost
  let totalCost = 0;
  if (scenario.optionType === 'repair') {
    totalCost = repairCost; // Just repair cost for existing item
  } else {
    totalCost = price * replacements;
  }

  // Base emissions based on category and option type (rough estimates)
  let baseEmissions = 0;
  if (scenario.category === 'electronics') baseEmissions = 50;
  else if (scenario.category === 'clothing') baseEmissions = 15;
  else if (scenario.category === 'furniture') baseEmissions = 80;
  else baseEmissions = 10; // generic

  let totalEmissions = 0;
  if (scenario.optionType === 'repair') {
    totalEmissions = baseEmissions * 0.1; // Repair is 10% of new product footprint
  } else if (scenario.optionType === 'second-hand') {
    totalEmissions = baseEmissions * 0.2; // Second hand is 20% (transport/cleaning)
  } else {
    totalEmissions = baseEmissions * replacements;
  }

  return {
    replacements,
    totalCost: Number(totalCost.toFixed(2)),
    totalEmissions: Number(totalEmissions.toFixed(2))
  };
};

export default function SimulatorPanel({ onNavigate }) {
  const [analysisPeriod, setAnalysisPeriod] = useState(5);
  const [scenarios, setScenarios] = useState([
    {
      id: 'A',
      name: 'Scenario A - Standard Product',
      category: 'electronics',
      optionType: 'new',
      price: 500,
      lifespan: 2,
      repairCost: 0
    },
    {
      id: 'B',
      name: 'Scenario B - Durable Alternative',
      category: 'electronics',
      optionType: 'new-durable',
      price: 800,
      lifespan: 5,
      repairCost: 0
    }
  ]);

  const [results, setResults] = useState([]);

  useEffect(() => {
    // Recalculate results whenever inputs change
    const newResults = scenarios.map(s => ({
      ...s,
      ...calculateScenario(s, analysisPeriod)
    }));
    setResults(newResults);
  }, [scenarios, analysisPeriod]);

  const handleScenarioChange = (id, field, value) => {
    setScenarios(scenarios.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const addScenario = () => {
    if (scenarios.length >= 3) return;
    const newId = String.fromCharCode(65 + scenarios.length); // C, D...
    setScenarios([...scenarios, {
      id: newId,
      name: `Scenario ${newId} - Repair or Reuse`,
      category: scenarios[0]?.category || 'electronics',
      optionType: 'repair',
      price: 0,
      lifespan: 3,
      repairCost: 150
    }]);
  };

  const removeScenario = (id) => {
    if (scenarios.length <= 1) return;
    setScenarios(scenarios.filter(s => s.id !== id));
  };

  const renderHeader = () => (
    <div className="mb-10 text-center animate-in fade-in zoom-in duration-500">
      <div className="flex items-center justify-center gap-2 text-sm font-bold text-slate-500 mb-6 cursor-pointer">
        <span className="hover:text-purple-600 transition-colors" onClick={() => onNavigate('home')}>Home</span>
        <ChevronRight className="w-4 h-4"/>
        <span className="text-slate-800">What-If Impact Simulator</span>
      </div>
      <div className="w-20 h-20 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-purple-100">
        <BarChart3 className="w-10 h-10 text-purple-600" fill="currentColor"/>
      </div>
      <h1 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">What-If Impact Simulator</h1>
      <p className="text-slate-600 font-medium max-w-2xl mx-auto mb-6">
        Compare your options before you buy. Understand the potential cost, useful life, and environmental impact of different decisions.
      </p>
      <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-purple-700 uppercase bg-purple-50 px-4 py-2 rounded-full border border-purple-200">
        Interactive Comparison
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        {renderHeader()}
        
        {/* Top Controls */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 mb-8 flex flex-col md:flex-row items-center justify-between gap-6 animate-in slide-in-from-bottom-8 duration-500">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <label className="font-bold text-slate-700 whitespace-nowrap">Analysis Period:</label>
            <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 w-full md:w-48 focus-within:ring-2 focus-within:ring-purple-500 transition-shadow">
              <input type="number" min="1" max="20" value={analysisPeriod} onChange={(e) => setAnalysisPeriod(e.target.value)} className="w-full bg-transparent focus:outline-none font-bold text-slate-900"/>
              <span className="text-slate-500 font-medium">Years</span>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <button onClick={addScenario} disabled={scenarios.length >= 3} className="flex-1 md:flex-none bg-purple-100 hover:bg-purple-200 text-purple-700 disabled:opacity-50 px-6 py-2.5 rounded-xl font-bold transition-colors flex items-center justify-center gap-2">
              <Plus className="w-4 h-4"/> Add Scenario
            </button>
            <button onClick={() => window.location.reload()} className="flex-1 md:flex-none bg-slate-100 hover:bg-slate-200 text-slate-600 px-6 py-2.5 rounded-xl font-bold transition-colors flex items-center justify-center gap-2">
              <RefreshCw className="w-4 h-4"/> Reset
            </button>
          </div>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12 animate-in slide-in-from-bottom-8 duration-700 delay-100">
          {/* Inputs */}
          <div className="space-y-6">
            <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3">
              1. Adjust Assumptions
            </h2>
            {scenarios.map((scenario, index) => (
              <div key={scenario.id} className={`bg-white rounded-3xl p-6 shadow-sm border-2 transition-colors relative ${index === 0 ? 'border-purple-200 bg-purple-50/30' : index === 1 ? 'border-emerald-200 bg-emerald-50/30' : 'border-blue-200 bg-blue-50/30'}`}>
                {scenarios.length > 1 && (
                  <button onClick={() => removeScenario(scenario.id)} className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors">
                    <Trash2 className="w-5 h-5"/>
                  </button>
                )}
                <input type="text" value={scenario.name} onChange={(e) => handleScenarioChange(scenario.id, 'name', e.target.value)} className={`text-lg font-black bg-transparent border-b border-transparent hover:border-slate-300 focus:border-slate-500 focus:outline-none mb-6 w-10/12 ${index === 0 ? 'text-purple-900' : index === 1 ? 'text-emerald-900' : 'text-blue-900'}`}/>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-slate-700 mb-1">Purchase Option</label>
                    <select value={scenario.optionType} onChange={(e) => handleScenarioChange(scenario.id, 'optionType', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500">
                      <option value="new">Buy New</option>
                      <option value="new-durable">Buy More Durable Alternative</option>
                      <option value="repair">Repair Existing</option>
                      <option value="second-hand">Buy Second-hand</option>
                    </select>
                  </div>

                  {scenario.optionType !== 'repair' && (
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Purchase Price (₹)</label>
                      <input type="number" min="0" value={scenario.price} onChange={(e) => handleScenarioChange(scenario.id, 'price', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"/>
                    </div>
                  )}

                  {scenario.optionType === 'repair' && (
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Repair Cost (₹)</label>
                      <input type="number" min="0" value={scenario.repairCost} onChange={(e) => handleScenarioChange(scenario.id, 'repairCost', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"/>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Expected Useful Life (Years)</label>
                    <input type="number" min="1" value={scenario.lifespan} onChange={(e) => handleScenarioChange(scenario.id, 'lifespan', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"/>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Results side */}
          <div className="space-y-6">
            <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3">
              2. Side-by-Side Comparison
            </h2>

            {/* Metrics Chart / Cards */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 h-[calc(100%-3rem)] flex flex-col">
              {/* Cost Comparison */}
              <div className="mb-8">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Estimated Total Cost</h3>
                <div className="space-y-4">
                  {results.map((r, i) => {
                    const maxCost = Math.max(...results.map(res => res.totalCost)) || 1;
                    const widthPct = Math.max(5, (r.totalCost / maxCost) * 100);
                    return (
                      <div key={r.id}>
                        <div className="flex justify-between text-sm font-bold mb-1">
                          <span className={i === 0 ? 'text-purple-700' : i === 1 ? 'text-emerald-700' : 'text-blue-700'}>{r.name}</span>
                          <span className="text-slate-900">₹{r.totalCost.toLocaleString()}</span>
                        </div>
                        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                          <div className={`h-full transition-all duration-500 ${i === 0 ? 'bg-purple-500' : i === 1 ? 'bg-emerald-500' : 'bg-blue-500'}`} style={{ width: `${widthPct}%` }}></div>
                        </div>
                        <div className="text-[10px] text-slate-400 mt-1 font-medium">{r.replacements} unit(s) needed over {analysisPeriod} years.</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Emissions Comparison */}
              <div className="mb-8">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Estimated Lifecycle Emissions</h3>
                <div className="space-y-4">
                  {results.map((r, i) => {
                    const maxEmi = Math.max(...results.map(res => res.totalEmissions)) || 1;
                    const widthPct = Math.max(5, (r.totalEmissions / maxEmi) * 100);
                    return (
                      <div key={r.id}>
                        <div className="flex justify-between text-sm font-bold mb-1">
                          <span className={i === 0 ? 'text-purple-700' : i === 1 ? 'text-emerald-700' : 'text-blue-700'}>{r.name}</span>
                          <span className="text-slate-900">{r.totalEmissions.toLocaleString()} kg CO₂e</span>
                        </div>
                        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                          <div className={`h-full transition-all duration-500 ${i === 0 ? 'bg-purple-500/70' : i === 1 ? 'bg-emerald-500/70' : 'bg-blue-500/70'}`} style={{ width: `${widthPct}%` }}></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              
              <div className="mt-auto pt-6 border-t border-slate-100">
                <h3 className="font-black text-slate-900 mb-2">Which Option Fits Your Priorities?</h3>
                {(() => {
                  if (results.length === 0) return null;
                  const sortedCost = [...results].sort((a,b) => a.totalCost - b.totalCost);
                  const sortedEmi = [...results].sort((a,b) => a.totalEmissions - b.totalEmissions);
                  
                  if (sortedCost[0].id === sortedEmi[0].id) {
                    return (
                      <p className="text-sm text-slate-600 font-medium leading-relaxed bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                        <strong className="text-emerald-800">{sortedCost[0].name}</strong> is the clear winner! It offers both the lowest estimated total cost and the lowest lifecycle emissions over the {analysisPeriod}-year period.
                      </p>
                    );
                  } else {
                    return (
                      <p className="text-sm text-slate-600 font-medium leading-relaxed bg-amber-50 p-4 rounded-xl border border-amber-100">
                        There is a trade-off. <strong className="text-amber-800">{sortedCost[0].name}</strong> is the cheapest option, but <strong className="text-emerald-800">{sortedEmi[0].name}</strong> is better for the environment. Choose based on whether cost or sustainability is your immediate priority.
                      </p>
                    );
                  }
                })()}
              </div>
            </div>
          </div>
        </div>
        
        {/* Methodology Footer */}
        <div className="bg-slate-100 border border-slate-200 rounded-2xl p-6 text-sm text-slate-600 font-medium animate-in fade-in duration-1000 delay-300">
          <div className="flex items-center gap-2 font-bold text-slate-800 mb-2">
            <Info className="w-5 h-5"/> Methodology & Assumptions
          </div>
          <p className="mb-2">Calculations are generic estimates for comparative purposes only. Total cost includes purchase or repair cost multiplied by the required replacements to fulfill the {analysisPeriod}-year analysis period. End of life and transportation costs are excluded from this simple model.</p>
          <p>Emissions are based on generalized category averages. Repairing is assumed to incur 10% of the emissions of a new product, and buying second-hand incurs 20% (for transport and refurbishment). Actual verified LCAs should be referenced for precise organizational reporting.</p>
        </div>

      </div>
    </div>
  );
}
