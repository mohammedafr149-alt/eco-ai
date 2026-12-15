import React, { useState } from 'react';
import { Leaf, ArrowRight, ArrowLeft, Loader2, Footprints, AlertCircle, RefreshCw, BarChart2, Info, ChevronRight, CheckCircle2 } from 'lucide-react';
import useStore from '../store/useStore';

// Simple calculation engine with generic factors
const calculateFootprint = (data) => {
  // Activity Data * Emission Factor = Emissions
  let emissions = {
    materials: 0,
    manufacturing: 0,
    transport: 0,
    use: 0,
    eol: 0
  };

  const weightKg = data.unit === 'g' ? (data.weight || 0) / 1000 : (data.weight || 0);

  // 1. Materials & Manufacturing
  if (data.material === 'plastic') {
    emissions.materials = weightKg * 2.5; // ~2.5 kg CO2e per kg plastic
    emissions.manufacturing = weightKg * 1.5;
  } else if (data.material === 'metal') {
    emissions.materials = weightKg * 4.0;
    emissions.manufacturing = weightKg * 2.0;
  } else if (data.material === 'wood' || data.material === 'bamboo') {
    emissions.materials = weightKg * 0.5;
    emissions.manufacturing = weightKg * 0.5;
  } else if (data.material === 'textile') {
    emissions.materials = weightKg * 5.0;
    emissions.manufacturing = weightKg * 3.0;
  } else if (data.material === 'electronics') {
    emissions.materials = weightKg * 15.0;
    emissions.manufacturing = weightKg * 10.0;
  } else {
    // Generic
    emissions.materials = weightKg * 3.0;
    emissions.manufacturing = weightKg * 2.0;
  }

  // 2. Transport
  if (data.shipping === 'international') emissions.transport = weightKg * 1.2;
  else if (data.shipping === 'domestic') emissions.transport = weightKg * 0.2;
  else if (data.shipping === 'local') emissions.transport = weightKg * 0.05;

  // 3. Usage
  if (data.energyUse === 'high') emissions.use = (data.lifespan || 1) * 20.0;
  else if (data.energyUse === 'medium') emissions.use = (data.lifespan || 1) * 5.0;
  else emissions.use = 0;

  // 4. End of Life
  if (data.eol === 'landfill') emissions.eol = weightKg * 0.5;
  else if (data.eol === 'recycle') emissions.eol = weightKg * 0.1;
  else if (data.eol === 'compost') emissions.eol = weightKg * 0.05;
  else emissions.eol = weightKg * 0.3; // unknown

  const total = emissions.materials + emissions.manufacturing + emissions.transport + emissions.use + emissions.eol;

  return { emissions, total: Number(total.toFixed(2)) };
};

export default function CarbonCalculator({ onNavigate }) {
  const [step, setStep] = useState(1);
  const [isCalculating, setIsCalculating] = useState(false);
  const [result, setResult] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    material: '',
    weight: '',
    unit: 'kg',
    quantity: 1,
    shipping: 'unknown',
    lifespan: '',
    energyUse: 'none',
    eol: 'unknown'
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const validateStep = () => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.name) newErrors.name = 'Product name is required';
      if (!formData.category) newErrors.category = 'Category is required';
      if (!formData.weight || formData.weight <= 0) newErrors.weight = 'Valid weight is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) setStep(s => s + 1);
  };

  const handleBack = () => {
    setStep(s => s - 1);
  };

  const handleCalculate = () => {
    if (!validateStep()) return;
    
    setIsCalculating(true);
    setStep(5); // Loading screen

    setTimeout(() => {
      const calcResult = calculateFootprint(formData);
      setResult(calcResult);
      setIsCalculating(false);
      setStep(6); // Results
    }, 2500);
  };

  const renderHeader = () => (
    <div className="mb-8">
      <div className="flex items-center gap-2 text-sm font-bold text-slate-500 mb-4 cursor-pointer">
        <span className="hover:text-emerald-600" onClick={() => onNavigate('home')}>Home</span>
        <ChevronRight className="w-4 h-4"/>
        <span className="text-slate-800">Carbon Footprint Calculator</span>
      </div>
      <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-3 tracking-tight flex items-center gap-3">
        Carbon Footprint Calculator
      </h1>
      <p className="text-slate-600 font-medium max-w-2xl mb-4">
        Estimate the environmental impact of a product across its lifecycle and discover opportunities to make a lower-impact choice.
      </p>
      <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-lg flex gap-3 text-xs text-emerald-800 font-medium max-w-2xl">
        <Info className="w-5 h-5 shrink-0"/>
        <p>Results depend on the information available and the assumptions used. Estimated values are not the same as independently verified product footprints.</p>
      </div>
    </div>
  );

  const renderProgress = () => (
    <div className="flex items-center gap-2 mb-8">
      {[1, 2, 3, 4].map(s => (
        <div key={s} className={`h-2 flex-1 rounded-full ${step >= s ? 'bg-emerald-500' : 'bg-slate-200'}`}></div>
      ))}
    </div>
  );

  if (step === 5) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 font-sans p-6 md:p-10 flex flex-col items-center justify-center text-center animate-in fade-in duration-500">
        <div className="relative w-32 h-32 mb-8">
          <div className="absolute inset-0 border-4 border-emerald-100 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-emerald-600 rounded-full border-t-transparent animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center text-emerald-600">
            <Footprints className="w-10 h-10 animate-pulse" fill="currentColor"/>
          </div>
        </div>
        <h2 className="text-2xl font-black text-slate-900 mb-2">Analyzing Your Product’s Impact</h2>
        <p className="text-slate-500 font-medium max-w-sm">Evaluating available materials, manufacturing, transportation, use, and end-of-life information.</p>
      </div>
    );
  }

  if (step === 6) {
    const shareMaterials = ((result.emissions.materials / result.total) * 100).toFixed(0);
    const shareMfg = ((result.emissions.manufacturing / result.total) * 100).toFixed(0);
    const shareTransport = ((result.emissions.transport / result.total) * 100).toFixed(0);
    const shareUse = ((result.emissions.use / result.total) * 100).toFixed(0);
    const shareEol = ((result.emissions.eol / result.total) * 100).toFixed(0);

    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 font-sans p-6 md:p-10">
        <div className="max-w-4xl mx-auto animate-in slide-in-from-bottom-8 duration-500">
          
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-black text-slate-900">Estimated Carbon Footprint</h1>
            <button onClick={() => {setStep(1); setResult(null);}} className="text-sm font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1"><RefreshCw className="w-4 h-4"/> Start Over</button>
          </div>

          {/* Impact Summary Card */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 mb-8 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <div className="text-xs font-bold text-emerald-600 tracking-wider uppercase mb-1">Total Estimated Impact</div>
              <div className="text-5xl font-black text-slate-900 mb-2">{result.total} <span className="text-xl text-slate-500 font-bold">kg CO₂e</span></div>
              <div className="text-slate-500 font-medium text-sm">For {formData.quantity}x {formData.name} ({formData.weight}{formData.unit})</div>
            </div>
            <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl max-w-xs">
              <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm mb-1"><CheckCircle2 className="w-4 h-4"/> Calculation Basis</div>
              <div className="text-emerald-700 text-xs font-medium">Based on generic category emission factors. Data quality is estimated.</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Breakdown */}
            <div className="md:col-span-2 bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
              <h2 className="text-xl font-black text-slate-900 mb-6">Lifecycle Breakdown</h2>
              <div className="space-y-4">
                {[
                  { name: 'Raw Materials', val: result.emissions.materials, pct: shareMaterials, color: 'bg-emerald-500' },
                  { name: 'Manufacturing', val: result.emissions.manufacturing, pct: shareMfg, color: 'bg-teal-500' },
                  { name: 'Transportation', val: result.emissions.transport, pct: shareTransport, color: 'bg-blue-500' },
                  { name: 'Usage', val: result.emissions.use, pct: shareUse, color: 'bg-orange-500' },
                  { name: 'End of Life', val: result.emissions.eol, pct: shareEol, color: 'bg-rose-500' },
                ].map(item => (
                  <div key={item.name}>
                    <div className="flex justify-between text-sm font-bold text-slate-700 mb-1">
                      <span>{item.name} <span className="text-slate-400 font-normal">({item.pct}%)</span></span>
                      <span>{item.val.toFixed(2)} kg</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full ${item.color}`} style={{ width: `${Math.max(item.pct, 2)}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Insights & Actions */}
            <div className="space-y-6">
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
                <h3 className="font-black text-slate-900 mb-3">What This Means</h3>
                <p className="text-sm text-slate-600 font-medium">
                  {result.emissions.materials > result.emissions.use ? 
                    "The majority of this product's impact comes from raw material extraction. Choosing recycled materials would significantly lower this score." : 
                    "This product has high usage emissions. Choosing an energy-efficient alternative will have the biggest impact."}
                </p>
              </div>

              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
                <h3 className="font-black text-slate-900 mb-3">How to Reduce This Impact</h3>
                <ul className="text-sm text-slate-600 font-medium space-y-2 list-disc pl-4">
                  <li>Consider buying second-hand.</li>
                  <li>Repair instead of replacing when possible.</li>
                  {formData.eol === 'landfill' && <li>Ensure proper recycling at end-of-life to reduce landfill emissions.</li>}
                </ul>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button className="flex-1 bg-[#14532D] hover:bg-[#064E3B] text-white py-4 rounded-xl font-bold shadow-lg transition-colors">Save Result</button>
            <button onClick={() => setStep(1)} className="flex-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 py-4 rounded-xl font-bold shadow-sm transition-colors">Edit Details</button>
          </div>
          
          <div className="mt-8 border-t border-slate-200 pt-6">
            <details className="group cursor-pointer">
              <summary className="text-sm font-bold text-slate-500 hover:text-slate-800 list-none flex items-center gap-2">
                <ChevronRight className="w-4 h-4 group-open:rotate-90 transition-transform"/> Methodology & Data Sources
              </summary>
              <div className="mt-4 p-4 bg-slate-100 rounded-xl text-xs text-slate-600 font-medium space-y-2">
                <p><strong>Calculation method:</strong> Simplified Lifecycle Assessment (LCA) based on generic material and activity emission factors.</p>
                <p><strong>Data status:</strong> <span className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded">Estimated</span> - Calculated from assumptions and generic factors rather than direct product measurement.</p>
                <p><strong>Missing Information:</strong> Precise manufacturing energy, exact transport routes, and verifiable lifespan.</p>
              </div>
            </details>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans p-6 md:p-10">
      <div className="max-w-3xl mx-auto animate-in fade-in duration-500">
        {renderHeader()}
        
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
          {renderProgress()}

          {step === 1 && (
            <div className="space-y-6 animate-in slide-in-from-right-8 duration-300">
              <h2 className="text-xl font-black text-slate-900 border-b border-slate-100 pb-2 mb-6">1. Product Information</h2>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Product Name *</label>
                <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"/>
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Category *</label>
                <select name="category" value={formData.category} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500">
                  <option value="">Select Category</option>
                  <option value="clothing">Clothing & Apparel</option>
                  <option value="electronics">Electronics</option>
                  <option value="household">Household Goods</option>
                  <option value="reusable">Reusable Products</option>
                </select>
                {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Material</label>
                  <select name="material" value={formData.material} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500">
                    <option value="">Unknown</option>
                    <option value="plastic">Plastic</option>
                    <option value="metal">Metal</option>
                    <option value="wood">Wood / Bamboo</option>
                    <option value="textile">Textile</option>
                    <option value="electronics">Mixed Electronics</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Weight *</label>
                  <div className="flex gap-2">
                    <input type="number" name="weight" value={formData.weight} onChange={handleInputChange} min="0" step="any" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"/>
                    <select name="unit" value={formData.unit} onChange={handleInputChange} className="w-24 bg-slate-50 border border-slate-200 rounded-xl px-2 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500">
                      <option value="kg">kg</option>
                      <option value="g">g</option>
                    </select>
                  </div>
                  {errors.weight && <p className="text-red-500 text-xs mt-1">{errors.weight}</p>}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-in slide-in-from-right-8 duration-300">
              <h2 className="text-xl font-black text-slate-900 border-b border-slate-100 pb-2 mb-6">2. Manufacturing & Transport</h2>
              <div className="bg-blue-50 p-3 rounded-lg flex items-start gap-3 text-xs text-blue-800 font-medium mb-4">
                <Info className="w-4 h-4 shrink-0 mt-0.5"/>
                <p>These fields are optional. Leave them as 'Unknown' if you aren't sure.</p>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Shipping Distance / Mode</label>
                <select name="shipping" value={formData.shipping} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500">
                  <option value="unknown">Unknown</option>
                  <option value="local">Local (within state)</option>
                  <option value="domestic">Domestic (cross-country)</option>
                  <option value="international">International (overseas)</option>
                </select>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-in slide-in-from-right-8 duration-300">
              <h2 className="text-xl font-black text-slate-900 border-b border-slate-100 pb-2 mb-6">3. Usage & Lifespan</h2>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Expected Useful Life (Years)</label>
                <input type="number" name="lifespan" value={formData.lifespan} onChange={handleInputChange} min="0" step="any" placeholder="e.g. 5" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"/>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Energy Consumption During Use</label>
                <select name="energyUse" value={formData.energyUse} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500">
                  <option value="none">None (Passive item)</option>
                  <option value="medium">Medium (e.g. Smartphone, small appliance)</option>
                  <option value="high">High (e.g. Laptop, large appliance)</option>
                </select>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6 animate-in slide-in-from-right-8 duration-300">
              <h2 className="text-xl font-black text-slate-900 border-b border-slate-100 pb-2 mb-6">4. End of Life</h2>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Expected Disposal Method</label>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  {['recycle', 'landfill', 'compost', 'unknown'].map(opt => (
                    <div 
                      key={opt}
                      onClick={() => setFormData(prev => ({...prev, eol: opt}))}
                      className={`cursor-pointer p-4 rounded-xl border text-sm font-bold capitalize text-center transition-colors ${formData.eol === opt ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'}`}
                    >
                      {opt}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-4 mt-10">
            {step > 1 && (
              <button onClick={handleBack} className="px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold transition-colors flex items-center gap-2">
                <ArrowLeft className="w-4 h-4"/> Back
              </button>
            )}
            <div className="flex-1"></div>
            {step < 4 ? (
              <button onClick={handleNext} className="px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold shadow-lg transition-colors flex items-center gap-2">
                Continue <ArrowRight className="w-4 h-4"/>
              </button>
            ) : (
              <button onClick={handleCalculate} className="px-8 py-3.5 bg-[#14532D] hover:bg-[#064E3B] text-white rounded-xl font-bold shadow-lg transition-colors flex items-center gap-2">
                Calculate Impact
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
