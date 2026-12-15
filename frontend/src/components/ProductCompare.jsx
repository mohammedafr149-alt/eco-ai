import React, { useState } from 'react';
import { Leaf, ArrowLeft, Heart, Check, AlertCircle } from 'lucide-react';
import useStore from '../store/useStore';

// ── Helpers ──────────────────────────────────────────────────────────────────
function co2Badge(val, min, max) {
  if (val === min) return { bg: 'bg-[#DCFCE7]', text: 'text-[#166534]', label: val + ' kg CO₂e' };
  if (val === max) return { bg: 'bg-[#FEE2E2]', text: 'text-red-600',   label: val + ' kg CO₂e' };
  return            { bg: 'bg-[#FEF9C3]', text: 'text-amber-700', label: val + ' kg CO₂e' };
}

function wasteBadge(level) {
  const map = {
    'Very Low': { bg: 'bg-[#DCFCE7]', text: 'text-[#166534]' },
    'Low':      { bg: 'bg-[#DCFCE7]', text: 'text-[#166534]' },
    'Medium':   { bg: 'bg-[#FEF9C3]', text: 'text-amber-700' },
    'High':     { bg: 'bg-[#FEE2E2]', text: 'text-red-600'   },
  };
  return map[level] || { bg: 'bg-slate-50', text: 'text-slate-600' };
}

function ScoreBar({ score }) {
  const pct = (score / 10) * 100;
  const color = score >= 8 ? '#22C55E' : score >= 5 ? '#F59E0B' : '#EF4444';
  return (
    <div className="w-full bg-slate-100 rounded-full h-[6px] mt-1.5">
      <div className="h-[6px] rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: color }} />
    </div>
  );
}

// ── Static product catalogue grouped by category ──────────────────────────────
const CATEGORY_PRODUCTS = {
  bottles: [
    { id:'b1', recommended:true,  title:'Stainless Steel Water Bottle', image:'/images/product_1_bottle_1791531902629.jpg',  price:499,  co2:0.8, durability:'5+ years',  material:'Stainless steel', repairability:'High',   wasteLevel:'Low',    ecoScore:9  },
    { id:'b2', recommended:false, title:'Plastic Water Bottle',         image:'/images/product_1_bottle_1791531902629.jpg',  price:50,   co2:4.8, durability:'< 1 year',  material:'Plastic (PET)',  repairability:'Medium', wasteLevel:'High',   ecoScore:4  },
    { id:'b3', recommended:false, title:'Glass Water Bottle',           image:'/images/product_9_glassbottle_1791532043845.jpg', price:450, co2:3.6, durability:'3+ years', material:'Glass',         repairability:'High',   wasteLevel:'Medium', ecoScore:7  },
  ],
  bags: [
    { id:'bg1', recommended:true,  title:'Jute Tote Bag',         image:'/images/product_2_bag_1791531915866.jpg',        price:399,  co2:1.2, durability:'3+ years', material:'Jute (Natural)',  repairability:'Medium', wasteLevel:'Low',    ecoScore:9  },
    { id:'bg2', recommended:false, title:'Recycled Ocean Backpack',image:'/images/product_10_backpack_1791532075766.jpg', price:1299, co2:2.8, durability:'5+ years', material:'Recycled Nylon',  repairability:'High',   wasteLevel:'Low',    ecoScore:8  },
    { id:'bg3', recommended:false, title:'Synthetic Plastic Bag',  image:'/images/product_2_bag_1791531915866.jpg',        price:99,   co2:5.5, durability:'< 1 year', material:'Polypropylene',  repairability:'Low',    wasteLevel:'High',   ecoScore:3  },
  ],
  clothing: [
    { id:'c1', recommended:true,  title:'Organic Cotton T-Shirt', image:'/images/product_3_shirt_1791531928441.jpg', price:799,  co2:1.0, durability:'3+ years', material:'Organic Cotton', repairability:'Medium', wasteLevel:'Low',      ecoScore:9  },
    { id:'c2', recommended:false, title:'Polyester Blend T-Shirt',image:'/images/product_3_shirt_1791531928441.jpg', price:299,  co2:5.2, durability:'1–2 years', material:'Polyester/Cotton',repairability:'Low',   wasteLevel:'High',    ecoScore:4  },
    { id:'c3', recommended:false, title:'Hemp Fabric Shirt',       image:'/images/product_3_shirt_1791531928441.jpg', price:1199, co2:0.6, durability:'5+ years', material:'Hemp',           repairability:'High',  wasteLevel:'Very Low', ecoScore:10 },
  ],
};

const CATEGORY_LABELS = { bottles:'Water Bottles', bags:'Bags & Totes', clothing:'Clothing' };

// ── Main Component ────────────────────────────────────────────────────────────
export default function ProductCompare({ onNavigate }) {
  const { compareItems, clearCompare } = useStore();
  const [activeKey, setActiveKey] = useState('bottles');

  // If we have compare items from ShopSmart, show those instead
  const shopItems = compareItems && compareItems.length >= 2 ? compareItems : null;

  const products = shopItems || CATEGORY_PRODUCTS[activeKey];

  const co2Vals = products.map(p => parseFloat(p.co2));
  const minCo2  = Math.min(...co2Vals);
  const maxCo2  = Math.max(...co2Vals);

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans pb-16">

      {/* ── NAVBAR ── */}
      <nav className="flex items-center justify-between px-6 lg:px-10 py-5 bg-white border-b border-slate-100 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <button onClick={() => onNavigate('shopSmart')} className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center hover:bg-slate-200 transition-colors">
            <ArrowLeft className="w-4 h-4 text-slate-600" />
          </button>
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
            <Leaf className="w-7 h-7 text-[#14532D]" fill="currentColor" />
            <span className="text-xl font-extrabold text-slate-900 tracking-tight">EcoChoice <span className="text-emerald-600">AI</span></span>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-600">
          <span className="cursor-pointer hover:text-emerald-600" onClick={() => onNavigate('home')}>Home</span>
          <span className="cursor-pointer hover:text-emerald-600" onClick={() => onNavigate('shopSmart')}>Shop Smart</span>
          <span className="cursor-pointer hover:text-emerald-600" onClick={() => onNavigate('analysis')}>Analysis</span>
          <span className="cursor-pointer hover:text-emerald-600" onClick={() => onNavigate('about')}>About</span>
        </div>
      </nav>

      <div className="max-w-[1100px] mx-auto px-4 md:px-8 mt-10">

        {/* ── PAGE HEADER ── */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
            Compare Products
          </h1>
          <p className="text-slate-500 font-medium">
            Only same-category products are compared — bottles vs bottles, bags vs bags.
          </p>
        </div>

        {/* ── SOURCE NOTICE ── */}
        {shopItems ? (
          <div className="mb-6 flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-2xl px-5 py-3">
            <p className="text-emerald-800 font-bold text-sm">
              Comparing {shopItems.length} products you selected from Shop Smart.
            </p>
            <button onClick={() => { clearCompare(); }} className="text-sm font-bold text-emerald-700 underline hover:text-emerald-900">
              Clear & use examples
            </button>
          </div>
        ) : (
          <div className="flex gap-3 mb-8 flex-wrap">
            {Object.keys(CATEGORY_PRODUCTS).map(key => (
              <button
                key={key}
                onClick={() => setActiveKey(key)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all border ${
                  activeKey === key
                    ? 'bg-[#14532D] text-white border-transparent shadow-md'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-400 hover:text-emerald-700'
                }`}
              >
                {CATEGORY_LABELS[key]}
              </button>
            ))}
          </div>
        )}

        {/* ── COMPARISON CARDS ── */}
        <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${products.length}, 1fr)` }}>
          {products.map((p) => {
            const co2 = parseFloat(p.co2);
            const badge = co2Badge(co2, minCo2, maxCo2);
            const waste = wasteBadge(p.wasteLevel);
            const isRec = p.recommended;

            return (
              <div
                key={p.id}
                className={`bg-white rounded-[24px] flex flex-col border-2 overflow-hidden relative ${
                  isRec ? 'border-emerald-500 shadow-lg shadow-emerald-100' : 'border-slate-100 shadow-sm'
                }`}
              >
                {/* Recommended badge + Heart */}
                <div className="flex items-start justify-between px-4 pt-4">
                  {isRec ? (
                    <span className="flex items-center gap-1.5 bg-emerald-500 text-white px-3 py-1 rounded-full text-[11px] font-extrabold tracking-wide">
                      <Leaf className="w-3 h-3" fill="currentColor" /> Recommended
                    </span>
                  ) : <div />}
                  <button className="w-8 h-8 flex items-center justify-center rounded-full border border-slate-100 bg-white text-slate-300 hover:text-red-500 transition-colors ml-auto">
                    <Heart className="w-4 h-4" />
                  </button>
                </div>

                {/* Product image */}
                <div className="mx-4 mt-2 rounded-2xl bg-slate-50 h-44 flex items-center justify-center overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    onError={(e) => { e.target.style.opacity = '0.2'; }}
                  />
                </div>

                {/* Title + Price */}
                <div className="px-5 pt-4 pb-2 text-center">
                  <h3 className="text-[15px] font-extrabold text-slate-900 leading-snug mb-1">{p.title}</h3>
                  <div className="text-[22px] font-black text-slate-800">₹ {p.price.toLocaleString()}</div>
                </div>

                {/* CO2 badge */}
                <div className={`mx-5 mb-3 px-4 py-2 rounded-xl text-center font-extrabold text-sm ${badge.bg} ${badge.text}`}>
                  {badge.label}
                </div>

                {/* Spec rows — each row is a thin divider-separated line */}
                <div className="px-5 pb-2 flex flex-col text-sm text-slate-700">
                  {[
                    { label: null, value: `₹ ${p.price.toLocaleString()}` },
                    { label: null, value: p.durability },
                    { label: null, value: p.material },
                    { label: null, value: p.repairability },
                  ].map((row, i) => (
                    <div key={i} className="py-2.5 border-t border-slate-50 text-center font-semibold text-slate-700 text-[14px]">
                      {row.value}
                    </div>
                  ))}

                  {/* Waste level — colored */}
                  <div className={`py-2.5 border-t border-slate-50 text-center font-extrabold text-[14px] ${waste.text}`}>
                    {p.wasteLevel}
                  </div>

                  {/* Eco score */}
                  <div className="py-2.5 border-t border-slate-50 text-center font-extrabold text-[14px] text-slate-800">
                    {p.ecoScore} / 10
                    <ScoreBar score={p.ecoScore} />
                  </div>
                </div>

                {/* CTA */}
                <div className="px-5 pb-5 mt-auto pt-2">
                  <button
                    onClick={() => onNavigate('shopSmart')}
                    className={`w-full py-3 rounded-2xl font-extrabold text-sm transition-all flex items-center justify-center gap-2 ${
                      isRec
                        ? 'bg-[#14532D] hover:bg-[#064E3B] text-white shadow-md'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
                    }`}
                  >
                    Choose Product →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── ROW LABELS (sidebar) ── */}
        {/* Hidden on mobile, shown as reference: "Price / Durability / Material / Repairability / Waste / Score" */}
        <div className="mt-8 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <h2 className="font-extrabold text-slate-900 text-base">What each row means</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-0 divide-x divide-y divide-slate-50">
            {[
              ['Price (₹)',          'Upfront cost of the product.'],
              ['Durability',         'Expected usable lifespan before replacement.'],
              ['Material',           'Primary material used in construction.'],
              ['Repairability',      'How easily the product can be repaired.'],
              ['Waste Impact',       'Estimated packaging and end-of-life waste.'],
              ['Eco-Score (/ 10)',   'Overall sustainability score across all dimensions.'],
            ].map(([title, desc]) => (
              <div key={title} className="px-5 py-4">
                <p className="font-extrabold text-slate-800 text-sm mb-0.5">{title}</p>
                <p className="text-slate-500 text-xs font-medium">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── DISCLAIMER ── */}
        <p className="text-xs text-slate-400 font-medium text-center leading-relaxed max-w-2xl mx-auto mt-8">
          <AlertCircle className="inline w-3 h-3 mr-1 mb-0.5" />
          CO₂e figures are lifecycle estimates and may vary by manufacturer. Always review detailed sustainability reports before purchasing.
        </p>

      </div>
    </div>
  );
}
