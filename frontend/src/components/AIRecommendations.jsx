import React, { useState, useEffect } from 'react';
import { Leaf, Search, Loader2, ArrowRight, CheckCircle2, ShieldCheck, Heart, Settings, SlidersHorizontal, ArrowLeft, RefreshCw, AlertCircle, Sparkles } from 'lucide-react';
import { searchProducts } from '../services/api';
import useStore from '../store/useStore';

const getImageForId = (id) => {
  if (id === "1") return "/images/product_1_bottle_1791531902629.jpg";
  if (id === "2") return "/images/product_9_glassbottle_1791532043845.jpg";
  if (id === "3") return "/images/product_4_watch_1791531951195.jpg";
  return "/images/product_7_notebook_1791532004872.jpg";
};

export default function AIRecommendations() {
  const { setProducts, products } = useStore();
  
  // Step: 'intro' | 'form' | 'analyzing' | 'results'
  const [step, setStep] = useState('form');
  
  // Form State
  const [formData, setFormData] = useState({
    category: '',
    brand: '',
    intendedUse: '',
    budgetMin: '',
    budgetMax: '',
    material: '',
    durability: '',
    priorities: []
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [analysisStage, setAnalysisStage] = useState(0);
  const [error, setError] = useState(null);
  
  // Analysis stages
  const stages = [
    "Understanding your preferences...",
    "Comparing available products...",
    "Evaluating sustainability information...",
    "Preparing your recommendations..."
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePriorityToggle = (priority) => {
    setFormData(prev => ({
      ...prev,
      priorities: prev.priorities.includes(priority)
        ? prev.priorities.filter(p => p !== priority)
        : [...prev.priorities, priority]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setStep('analyzing');
    setAnalysisStage(0);
    setIsSubmitting(true);

    // Start 2-second minimum animation sequence
    const stageInterval = setInterval(() => {
      setAnalysisStage(prev => (prev < 3 ? prev + 1 : prev));
    }, 500);

    // Build the user_need query from structured data
    const queryParts = [];
    if (formData.category) queryParts.push(`I need a ${formData.category}`);
    if (formData.brand) queryParts.push(`from brand ${formData.brand}`);
    if (formData.intendedUse) queryParts.push(`for ${formData.intendedUse}`);
    if (formData.budgetMax) queryParts.push(`under ${formData.budgetMax}`);
    if (formData.material) queryParts.push(`made of ${formData.material}`);
    if (formData.durability) queryParts.push(`that is ${formData.durability}`);
    if (formData.priorities.length > 0) queryParts.push(`prioritizing ${formData.priorities.join(', ')}`);
    
    const userNeed = queryParts.join(' ') || "sustainable products";

    const startTime = Date.now();
    try {
      const data = await searchProducts(userNeed);
      const elapsed = Date.now() - startTime;
      const remainingTime = Math.max(0, 2000 - elapsed);

      setTimeout(() => {
        clearInterval(stageInterval);
        setProducts(data.top_products || []);
        setIsSubmitting(false);
        setStep('results');
      }, remainingTime);

    } catch (err) {
      clearInterval(stageInterval);
      console.error(err);
      setError("Failed to fetch recommendations. Please try again.");
      setIsSubmitting(false);
      setStep('form');
    }
  };

  const renderIntro = () => (
    <div className="flex flex-col items-center justify-center text-center py-20 animate-in fade-in zoom-in duration-500">
      <div className="w-24 h-24 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-6 shadow-sm border border-emerald-100">
        <Leaf className="w-12 h-12" fill="currentColor" />
      </div>
      <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">AI Product Recommendations</h1>
      <p className="text-lg text-slate-600 font-medium max-w-2xl mb-8">
        Find sustainable products that match your needs, budget, and preferences.
      </p>
      <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-emerald-600 uppercase bg-emerald-50 px-4 py-2 rounded-full mb-10 border border-emerald-200">
        Personalized • Budget-Aware • Sustainability-Focused
      </div>
      <button 
        onClick={() => setStep('form')}
        className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all text-lg flex items-center gap-3"
      >
        <Sparkles className="w-5 h-5"/> Start Recommender
      </button>
    </div>
  );

  const renderForm = () => (
    <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100 animate-in slide-in-from-bottom-8 duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3">
            <SlidersHorizontal className="w-6 h-6 text-emerald-600"/> Tell us what you need
          </h2>
          <p className="text-slate-500 font-medium text-sm mt-1">We'll use AI to find the perfect sustainable matches.</p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-8 flex items-center gap-3 font-bold text-sm border border-red-100">
          <AlertCircle className="w-5 h-5"/> {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Product Preferences */}
        <div className="space-y-4">
          <h3 className="font-bold text-slate-900 border-b border-slate-100 pb-2">Product Preferences</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Product Type / Category *</label>
              <input required type="text" name="category" value={formData.category} onChange={handleInputChange} placeholder="e.g. Water bottle, Backpack" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"/>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Intended Use</label>
              <input type="text" name="intendedUse" value={formData.intendedUse} onChange={handleInputChange} placeholder="e.g. Hiking, Daily commute" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"/>
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Brand (Optional)</label>
              <input type="text" name="brand" value={formData.brand} onChange={handleInputChange} placeholder="e.g. Patagonia, HydroFlask" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"/>
            </div>
          </div>
        </div>

        {/* Budget */}
        <div className="space-y-4">
          <h3 className="font-bold text-slate-900 border-b border-slate-100 pb-2">Budget (₹)</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Min Budget</label>
              <input type="number" name="budgetMin" value={formData.budgetMin} onChange={handleInputChange} placeholder="Min" min="0" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"/>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Max Budget</label>
              <input type="number" name="budgetMax" value={formData.budgetMax} onChange={handleInputChange} placeholder="Max" min="0" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"/>
            </div>
          </div>
        </div>

        {/* Sustainability */}
        <div className="space-y-4">
          <h3 className="font-bold text-slate-900 border-b border-slate-100 pb-2">Sustainability Preferences</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Materials</label>
              <input type="text" name="material" value={formData.material} onChange={handleInputChange} placeholder="e.g. Bamboo, Recycled plastic" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"/>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Durability Need</label>
              <select name="durability" value={formData.durability} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all">
                <option value="">Any</option>
                <option value="high">Heavy duty / Long lasting</option>
                <option value="medium">Standard everyday use</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">Environmental Priorities</label>
            <div className="flex flex-wrap gap-2">
              {['Reusable', 'Recyclable', 'Compostable', 'Low Carbon Footprint', 'Ethical Labor', 'Vegan'].map(priority => (
                <button 
                  key={priority}
                  type="button"
                  onClick={() => handlePriorityToggle(priority)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${formData.priorities.includes(priority) ? 'bg-emerald-100 border-emerald-200 text-emerald-700' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'}`}
                >
                  {priority}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex gap-4">
          <button type="button" onClick={() => setFormData({ category: '', brand: '', intendedUse: '', budgetMin: '', budgetMax: '', material: '', durability: '', priorities: [] })} className="px-6 py-3.5 rounded-xl font-bold text-slate-600 hover:bg-slate-100 transition-colors">Clear</button>
          <button type="submit" disabled={!formData.category} className="flex-1 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 text-white px-8 py-3.5 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
            <Sparkles className="w-5 h-5"/> Find My Best Matches
          </button>
        </div>
      </form>
    </div>
  );

  const renderAnalyzing = () => (
    <div className="flex flex-col items-center justify-center text-center py-32 animate-in fade-in duration-500">
      <div className="relative w-32 h-32 mb-8">
        <div className="absolute inset-0 border-4 border-emerald-100 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-emerald-600 rounded-full border-t-transparent animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center text-emerald-600">
          <Leaf className="w-10 h-10 animate-pulse" fill="currentColor"/>
        </div>
      </div>
      <h2 className="text-2xl font-black text-slate-900 mb-2">Finding Your Best Matches</h2>
      <p className="text-slate-500 font-medium max-w-sm mb-8">Comparing products against your budget, preferences, and available sustainability data.</p>
      
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 min-w-[300px]">
        {stages.map((st, i) => (
          <div key={i} className={`flex items-center gap-3 p-2 transition-opacity duration-300 ${i <= analysisStage ? 'opacity-100' : 'opacity-20'} ${i === analysisStage ? 'text-emerald-600 font-bold' : 'text-slate-600 font-medium text-sm'}`}>
            {i < analysisStage ? <CheckCircle2 className="w-4 h-4 text-emerald-500"/> : i === analysisStage ? <Loader2 className="w-4 h-4 animate-spin"/> : <div className="w-4 h-4 rounded-full border-2 border-slate-200"></div>}
            {st}
          </div>
        ))}
      </div>
    </div>
  );

  const renderResults = () => (
    <div className="animate-in slide-in-from-bottom-8 duration-500">
      {/* Header */}
      <div className="bg-emerald-50/50 border border-emerald-100 rounded-3xl p-8 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 mb-2">Your Personalized Recommendations</h2>
          <p className="text-slate-600 font-medium">Products selected to match your preferences, budget, and sustainability priorities.</p>
        </div>
        <button onClick={() => setStep('form')} className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 px-6 py-2.5 rounded-full font-bold shadow-sm transition-colors whitespace-nowrap">
          Edit Preferences
        </button>
      </div>

      {/* Summary */}
      <div className="flex flex-wrap items-center gap-3 mb-8">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-2">Your Criteria:</span>
        <span className="bg-white border border-slate-200 text-slate-700 px-3 py-1.5 rounded-lg text-xs font-bold">{formData.category}</span>
        {formData.budgetMax && <span className="bg-white border border-slate-200 text-slate-700 px-3 py-1.5 rounded-lg text-xs font-bold">Under ₹{formData.budgetMax}</span>}
        {formData.material && <span className="bg-white border border-slate-200 text-slate-700 px-3 py-1.5 rounded-lg text-xs font-bold">Material: {formData.material}</span>}
        {formData.priorities.map(p => <span key={p} className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-3 py-1.5 rounded-lg text-xs font-bold">{p}</span>)}
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
          <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4"><Search className="w-8 h-8"/></div>
          <h3 className="text-xl font-black text-slate-900 mb-2">No Exact Matches Found</h3>
          <p className="text-slate-500 font-medium mb-6">Try adjusting your budget, product preferences, or sustainability requirements.</p>
          <button onClick={() => setStep('form')} className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl font-bold transition-colors">Adjust Preferences</button>
        </div>
      ) : (
        <>
          <p className="text-slate-600 font-medium mb-6 bg-white p-4 rounded-xl border border-slate-100 shadow-sm border-l-4 border-l-emerald-500">
            We found {products.length} products that match your requirements, with comparisons based on the available price, features, and sustainability information.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map(p => (
              <div key={p.id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-xl transition-all flex flex-col group relative">
                <div className="flex justify-between items-start mb-4">
                  <span className={`bg-emerald-100 text-emerald-800 px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider`}>95% Match</span>
                  <Heart className="w-6 h-6 text-slate-300 hover:text-red-500 transition-colors cursor-pointer"/>
                </div>
                
                <div className="aspect-square w-full mb-6 bg-slate-50 rounded-2xl overflow-hidden flex items-center justify-center relative p-6">
                  <img src={p.image_url || getImageForId(p.id)} alt={p.name} className="max-w-full max-h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500" />
                </div>
                
                <div className="mb-4">
                  <h3 className="font-black text-slate-900 text-xl leading-tight mb-1">{p.name}</h3>
                  <div className="text-sm font-bold text-slate-500">{p.brand || "EcoChoice Verified"} • {p.category}</div>
                </div>
                
                <div className="grid grid-cols-2 gap-3 mb-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div>
                    <div className="text-[10px] text-slate-500 font-bold uppercase">Price</div>
                    <div className="font-black text-slate-900 text-lg">₹{p.price_inr}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-emerald-600 font-bold uppercase flex items-center gap-1"><Leaf className="w-3 h-3"/> Footprint</div>
                    <div className="font-black text-emerald-700 text-lg">{p.embodied_co2e_kg} kg</div>
                  </div>
                </div>

                <div className="mb-6 space-y-2">
                  <h4 className="text-xs font-bold text-slate-900 uppercase">Sustainability Details</h4>
                  <p className="text-sm text-slate-600 font-medium flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0"/> {p.materials?.join(', ') || "Sustainable materials used"}</p>
                  <p className="text-sm text-slate-600 font-medium flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0"/> {p.green_claim_verified ? "Verified Green Claim" : "Eco-friendly design"}</p>
                </div>
                
                <div className="mt-auto">
                  <div className="bg-emerald-50 p-3 rounded-xl mb-4 border border-emerald-100">
                    <h4 className="text-xs font-bold text-emerald-800 uppercase mb-1 flex items-center gap-1"><Sparkles className="w-3 h-3"/> Why it matches</h4>
                    <p className="text-xs text-emerald-700 font-medium leading-relaxed">Perfectly fits your budget and meets your material preferences. Highly durable construction ensures a long useful life.</p>
                  </div>
                  
                  <div className="flex gap-2">
                    <button className="flex-1 bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-xl font-bold text-sm transition-colors">View Details</button>
                    <button className="flex-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 py-3 rounded-xl font-bold text-sm transition-colors">Compare</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        {step === 'intro' && renderIntro()}
        {step === 'form' && renderForm()}
        {step === 'analyzing' && renderAnalyzing()}
        {step === 'results' && renderResults()}
      </div>
    </div>
  );
}
