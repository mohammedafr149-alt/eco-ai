import React, { useState } from 'react';
import { Search, Sparkles, Loader2 } from 'lucide-react';
import useStore from '../store/useStore';
import { searchProducts, getCircularOptions, simulateImpact } from '../services/api';

export default function SearchBox() {
  const { query, setQuery, setProducts, setCircularOptions, setSimulationResult, setActiveTab } = useStore();
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async () => {
    setIsLoading(true);
    try {
      const data = await searchProducts(query);
      setProducts(data.top_products);
      
      const reuseData = await getCircularOptions('water_bottle');
      setCircularOptions(reuseData);
      
      const simData = await simulateImpact('1', 3, 2);
      setSimulationResult(simData);
      
      setActiveTab('compare');
    } catch (error) {
      console.error("Search failed:", error);
    }
    setIsLoading(false);
  };

  return (
    <section className="glass-card p-4 md:p-6 transition-all hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]">
      <label className="block text-xs font-semibold uppercase text-emerald-400 mb-2 tracking-wider">
        Enter Your Need (Budget + Item)
      </label>
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-5 h-5 absolute left-4 top-3 text-slate-500" />
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., I need a stainless steel water bottle under ₹500"
            className="w-full bg-slate-950/50 border border-slate-800 rounded-xl pl-12 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors shadow-inner"
          />
        </div>
        <button 
          onClick={handleSearch}
          disabled={isLoading}
          className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-medium text-sm rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg disabled:opacity-50"
        >
          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          Analyze & Compare
        </button>
      </div>
    </section>
  );
}
