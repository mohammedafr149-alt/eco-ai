import React from 'react';
import { ArrowLeft, Trash2, CheckCircle2, ShieldCheck, XCircle, AlertCircle, ShoppingCart } from 'lucide-react';
import useStore from '../store/useStore';

export default function ComparisonCards({ onNavigate }) {
  const { compareItems, toggleCompareItem, clearCompare } = useStore();

  const handleRemove = (item) => {
    toggleCompareItem(item);
  };

  if (!compareItems || compareItems.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 font-sans p-6 md:p-10 flex flex-col items-center justify-center">
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
          <ShieldCheck className="w-12 h-12 text-slate-300" />
        </div>
        <h2 className="text-3xl font-black text-slate-900 mb-4">No Products Selected</h2>
        <p className="text-slate-500 font-medium mb-8 max-w-md text-center">
          Go back to the Shop Smart page to browse sustainable products and add them to your comparison.
        </p>
        <button 
          onClick={() => onNavigate('home')} 
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3.5 rounded-full font-bold shadow-lg transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="w-5 h-5"/> Back to Shop
        </button>
      </div>
    );
  }

  // Determine winners
  const lowestPriceItem = [...compareItems].sort((a, b) => parseFloat(a.price) - parseFloat(b.price))[0];
  const lowestCo2Item = [...compareItems].sort((a, b) => parseFloat(a.co2) - parseFloat(b.co2))[0];
  const highestEcoScoreItem = [...compareItems].sort((a, b) => parseFloat(b.ecoScore) - parseFloat(a.ecoScore))[0];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button onClick={() => onNavigate('home')} className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-200 hover:bg-slate-50 transition-colors">
              <ArrowLeft className="w-5 h-5 text-slate-600"/>
            </button>
            <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Compare Sustainable Products</h1>
          </div>
          <div className="flex gap-4">
            <button onClick={clearCompare} className="text-sm font-bold text-slate-500 hover:text-slate-800 transition-colors">Clear All</button>
            <button onClick={() => onNavigate('home')} className="bg-white border border-slate-200 text-slate-700 px-6 py-2.5 rounded-full font-bold shadow-sm hover:bg-slate-50 transition-colors hidden sm:block">Add Another Product</button>
          </div>
        </div>

        {/* Summary Banner */}
        <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-6 md:p-8 mb-10 shadow-sm flex flex-col md:flex-row items-center gap-8">
          <div className="shrink-0 bg-white p-4 rounded-full shadow-sm">
            <ShieldCheck className="w-8 h-8 text-emerald-600"/>
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-black text-emerald-900 mb-2">Comparison Summary</h2>
            <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-emerald-800 font-medium">
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500"/> Lowest Upfront Price: <strong className="text-emerald-950">{lowestPriceItem.title}</strong></div>
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500"/> Lowest Estimated Emissions: <strong className="text-emerald-950">{lowestCo2Item.title}</strong></div>
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500"/> Highest Eco-Score: <strong className="text-emerald-950">{highestEcoScoreItem.title}</strong></div>
            </div>
            {compareItems.length > 1 && (
              <p className="text-xs text-emerald-700 mt-4 bg-white/60 p-3 rounded-lg border border-white">
                <strong>Note:</strong> Products may have different data completeness or incompatible lifecycle boundaries. Always review detailed sustainability methodologies before making a final decision.
              </p>
            )}
          </div>
        </div>

        {/* Comparison Grid */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                <th className="p-6 border-b border-r border-slate-100 w-1/5 min-w-[200px] align-bottom bg-slate-50/50">
                  <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">Features</span>
                </th>
                {compareItems.map(item => (
                  <th key={item.id} className="p-6 border-b border-slate-100 w-1/4 min-w-[280px] relative group">
                    <button onClick={() => handleRemove(item)} className="absolute top-4 right-4 text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"><Trash2 className="w-5 h-5"/></button>
                    <div className="aspect-[4/3] w-full mb-4 bg-slate-50 rounded-2xl overflow-hidden flex items-center justify-center p-4">
                      <img src={item.image} alt={item.title} className="max-h-full max-w-full object-contain mix-blend-multiply" />
                    </div>
                    <div className="text-xs font-black text-slate-400 tracking-wider uppercase mb-1">{item.brand || 'EcoBrand'}</div>
                    <h3 className="text-lg font-black text-slate-900 leading-tight mb-2">{item.title}</h3>
                    <div className="text-2xl font-black text-emerald-600 mb-4">₹{item.price}</div>
                    <button className="w-full bg-slate-900 hover:bg-slate-800 text-white py-2.5 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2">
                      <ShoppingCart className="w-4 h-4"/> Buy Now
                    </button>
                  </th>
                ))}
                {/* Empty slots if less than 4 */}
                {Array.from({ length: 4 - compareItems.length }).map((_, i) => (
                  <th key={`empty-${i}`} className="p-6 border-b border-slate-100 w-1/4 min-w-[280px] align-middle text-center bg-slate-50/30">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-dashed border-slate-300">
                      <span className="text-2xl font-light text-slate-400">+</span>
                    </div>
                    <button onClick={() => onNavigate('home')} className="text-sm font-bold text-emerald-600 hover:text-emerald-700">Add Product</button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-sm">
              
              {/* Materials */}
              <tr>
                <td className="p-6 border-b border-r border-slate-100 font-bold text-slate-700 bg-slate-50/50">Materials & Composition</td>
                {compareItems.map(item => (
                  <td key={item.id} className="p-6 border-b border-slate-100 text-slate-600 font-medium">
                    {item.desc}
                  </td>
                ))}
                {Array.from({ length: 4 - compareItems.length }).map((_, i) => <td key={`e1-${i}`} className="p-6 border-b border-slate-100 bg-slate-50/30"></td>)}
              </tr>

              {/* Emissions */}
              <tr>
                <td className="p-6 border-b border-r border-slate-100 font-bold text-slate-700 bg-slate-50/50">Est. Lifecycle Emissions (CO₂e)</td>
                {compareItems.map(item => {
                  const isWinner = item.id === lowestCo2Item.id;
                  return (
                    <td key={item.id} className={`p-6 border-b border-slate-100 font-bold ${isWinner ? 'bg-emerald-50/50 text-emerald-700' : 'text-slate-700'}`}>
                      <div className="flex items-center gap-2">
                        {item.co2} {isWinner && <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded text-[10px] uppercase tracking-wider">Lowest</span>}
                      </div>
                    </td>
                  );
                })}
                {Array.from({ length: 4 - compareItems.length }).map((_, i) => <td key={`e2-${i}`} className="p-6 border-b border-slate-100 bg-slate-50/30"></td>)}
              </tr>

              {/* Eco Score */}
              <tr>
                <td className="p-6 border-b border-r border-slate-100 font-bold text-slate-700 bg-slate-50/50">Sustainability Score</td>
                {compareItems.map(item => {
                  const isWinner = item.id === highestEcoScoreItem.id;
                  return (
                    <td key={item.id} className={`p-6 border-b border-slate-100 ${isWinner ? 'bg-emerald-50/50' : ''}`}>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center font-black text-sm border-2 border-emerald-500 bg-emerald-50 text-emerald-700">
                          {item.ecoScore}
                        </div>
                        {isWinner && <span className="text-xs font-bold text-emerald-600 flex items-center gap-1"><CheckCircle2 className="w-3 h-3"/> Best</span>}
                      </div>
                    </td>
                  );
                })}
                {Array.from({ length: 4 - compareItems.length }).map((_, i) => <td key={`e3-${i}`} className="p-6 border-b border-slate-100 bg-slate-50/30"></td>)}
              </tr>

              {/* Verified Claim */}
              <tr>
                <td className="p-6 border-b border-r border-slate-100 font-bold text-slate-700 bg-slate-50/50">Green Claim Verified</td>
                {compareItems.map(item => (
                  <td key={item.id} className="p-6 border-b border-slate-100">
                    {parseFloat(item.ecoScore) > 85 ? (
                      <span className="flex items-center gap-2 text-emerald-600 font-bold text-xs"><ShieldCheck className="w-4 h-4"/> Independently Verified</span>
                    ) : (
                      <span className="flex items-center gap-2 text-amber-600 font-bold text-xs"><AlertCircle className="w-4 h-4"/> Self-Reported Data</span>
                    )}
                  </td>
                ))}
                {Array.from({ length: 4 - compareItems.length }).map((_, i) => <td key={`e4-${i}`} className="p-6 border-b border-slate-100 bg-slate-50/30"></td>)}
              </tr>

            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
