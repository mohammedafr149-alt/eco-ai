import React, { useState } from 'react';
import { 
  Leaf, Search, Bell, User, ChevronDown, 
  ShoppingBag, Grid, Heart, BarChart2, Settings,
  ArrowRight, ShieldCheck, Check, Lightbulb,
  Smartphone, Home, Smile, PenTool, MoreHorizontal,
  Recycle, Scale
} from 'lucide-react';
import useStore from '../store/useStore';

export default function ShopSmart({ onNavigate }) {
  const { 
    sidebarTab, setSidebarTab, 
    savedItems, toggleSavedItem,
    compareItems, toggleCompareItem, clearCompare,
    setActiveTab
  } = useStore();
  const setActiveCategory = (cat) => {}; // Dummy for now since ShopSmart doesn't use categories

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState(null);


  const products = [
    {
      id: 1, category: 'bottles',
      badge: { text: "Best Pick", color: "bg-green-100 text-green-700" },
      image: "/images/product_1_bottle_1791531902629.jpg",
      title: "Stainless Steel Water Bottle", desc: "Reusable • Durable • BPA Free",
      rating: "4.8 (124)", ecoScore: "92", price: "499", co2: "0.8 kg",
      durability: "5+ years", material: "Stainless Steel", repairability: "High", wasteLevel: "Low", numericEcoScore: 9
    },
    {
      id: 2, category: 'bags',
      badge: { text: "Low Impact", color: "bg-emerald-100 text-emerald-700" },
      image: "/images/product_2_bag_1791531915866.jpg",
      title: "Jute Tote Bag", desc: "Biodegradable • Stylish",
      rating: "4.7 (99)", ecoScore: "88", price: "399", co2: "1.2 kg",
      durability: "3+ years", material: "Jute (Natural)", repairability: "Medium", wasteLevel: "Low", numericEcoScore: 9
    },
    {
      id: 3, category: 'electronics',
      badge: { text: "Recycled", color: "bg-blue-100 text-blue-700" },
      image: "/images/product_4_watch_1791531951195.jpg",
      title: "Refurbished Smartwatch", desc: "Good Condition • Extended Life",
      rating: "4.6 (76)", ecoScore: "85", price: "3,999", co2: "2.1 kg",
      durability: "3+ years", material: "Recycled Metals", repairability: "Medium", wasteLevel: "Low", numericEcoScore: 8
    },
    {
      id: 4, category: 'clothing',
      badge: { text: "Organic", color: "bg-purple-100 text-purple-700" },
      image: "/images/product_3_shirt_1791531928441.jpg",
      title: "Organic Cotton T-Shirt", desc: "Breathable • Sustainable",
      rating: "4.7 (110)", ecoScore: "90", price: "799", co2: "1.0 kg",
      durability: "3+ years", material: "Organic Cotton", repairability: "Medium", wasteLevel: "Low", numericEcoScore: 9
    },
    {
      id: 5, category: 'electronics',
      badge: { text: "Energy Efficient", color: "bg-orange-100 text-orange-700" },
      image: "/images/product_8_powerbank_1791532020821.jpg",
      title: "Solar Power Bank", desc: "Renewable Energy • Long Life",
      rating: "4.5 (62)", ecoScore: "87", price: "1,149", co2: "0.4 kg",
      durability: "4+ years", material: "Recycled Plastic", repairability: "Medium", wasteLevel: "Medium", numericEcoScore: 8
    },
    {
      id: 6, category: 'personalcare',
      badge: { text: "Eco-Friendly", color: "bg-indigo-100 text-indigo-700" },
      image: "/images/product_5_toothbrush_1791531969103.jpg",
      title: "Bamboo Toothbrush", desc: "Plastic Free • Biodegradable",
      rating: "4.6 (77)", ecoScore: "86", price: "149", co2: "0.3 kg",
      durability: "3 months", material: "Bamboo", repairability: "Low", wasteLevel: "Very Low", numericEcoScore: 9
    },
    {
      id: 7, category: 'stationery',
      badge: { text: "Upcycled", color: "bg-cyan-100 text-cyan-700" },
      image: "/images/product_7_notebook_1791532004872.jpg",
      title: "Recycled Notebook", desc: "100% Recycled Paper • Durable",
      rating: "4.7 (105)", ecoScore: "91", price: "299", co2: "0.5 kg",
      durability: "Lifetime", material: "Recycled Paper", repairability: "Low", wasteLevel: "Very Low", numericEcoScore: 9
    },
    {
      id: 8, category: 'homekitchen',
      badge: { text: "Sustainable", color: "bg-rose-100 text-rose-700" },
      image: "/images/product_6_lunchbox_1791531984365.jpg",
      title: "Reusable Lunch Box", desc: "Bamboo • Leak Proof",
      rating: "4.5 (89)", ecoScore: "89", price: "699", co2: "0.9 kg",
      durability: "5+ years", material: "Bamboo Fibre", repairability: "Low", wasteLevel: "Low", numericEcoScore: 9
    },
    {
      id: 9, category: 'bottles',
      badge: { text: "Eco-Glass", color: "bg-teal-100 text-teal-700" },
      image: "/images/product_9_glassbottle_1791532043845.jpg",
      title: "Glass Water Bottle", desc: "Pure Glass • Plastic Free",
      rating: "4.6 (88)", ecoScore: "82", price: "450", co2: "3.6 kg",
      durability: "3+ years", material: "Glass", repairability: "High", wasteLevel: "Medium", numericEcoScore: 7
    },
    {
      id: 10, category: 'bags',
      badge: { text: "Ocean Recycled", color: "bg-blue-100 text-blue-700" },
      image: "/images/product_10_backpack_1791532075766.jpg",
      title: "Recycled Ocean Backpack", desc: "Ocean Plastic • Durable",
      rating: "4.8 (134)", ecoScore: "88", price: "1,299", co2: "2.8 kg",
      durability: "5+ years", material: "Recycled Nylon", repairability: "High", wasteLevel: "Low", numericEcoScore: 8
    },
    {
      id: 11, category: 'clothing',
      badge: { text: "Hemp", color: "bg-lime-100 text-lime-700" },
      image: "/images/product_3_shirt_1791531928441.jpg",
      title: "Hemp Fabric Shirt", desc: "Natural Hemp • Durable",
      rating: "4.5 (71)", ecoScore: "95", price: "1,199", co2: "0.6 kg",
      durability: "5+ years", material: "Hemp", repairability: "High", wasteLevel: "Very Low", numericEcoScore: 10
    },
    {
      id: 12, category: 'bottles',
      badge: { text: "High Impact", color: "bg-red-100 text-red-700" },
      image: "/images/product_1_bottle_1791531902629.jpg",
      title: "Plastic Water Bottle", desc: "Single Use • Recyclable",
      rating: "3.2 (45)", ecoScore: "40", price: "50", co2: "4.8 kg",
      durability: "< 1 year", material: "Plastic (PET)", repairability: "Low", wasteLevel: "High", numericEcoScore: 4
    },
  ];


  let filteredProducts = products.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (activeFilter === 'price') {
    filteredProducts = [...filteredProducts].sort((a, b) => parseInt(a.price.replace(/,/g, '')) - parseInt(b.price.replace(/,/g, '')));
  } else if (activeFilter === 'eco') {
    filteredProducts = [...filteredProducts].sort((a, b) => parseInt(b.ecoScore) - parseInt(a.ecoScore));
  } else if (activeFilter === 'material') {
    filteredProducts = [...filteredProducts].sort((a, b) => a.desc.localeCompare(b.desc));
  } else if (activeFilter === 'brand') {
    filteredProducts = [...filteredProducts].sort((a, b) => a.title.localeCompare(b.title));
  }
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans">
      
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-slate-100 sticky top-0 z-50">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
          <Leaf className="w-8 h-8 text-[#14532D]" fill="currentColor" />
          <span className="text-2xl font-extrabold text-slate-900 tracking-tight">EcoChoice <span className="text-emerald-600">AI</span></span>
        </div>
        <div className="hidden lg:flex items-center gap-8 text-sm font-bold text-slate-600">
          <span className="cursor-pointer hover:text-emerald-600" onClick={() => onNavigate('home')}>Home</span>
          <span className="text-emerald-700 border-b-2 border-emerald-600 pb-1">Shop Smart</span>
          <span className="cursor-pointer hover:text-emerald-600" onClick={() => onNavigate('analysis')}>Analysis</span>
          <span className="cursor-pointer hover:text-emerald-600" onClick={() => onNavigate('about')}>About</span>
        </div>
        <div className="flex items-center gap-5">
          <Search className="w-5 h-5 text-slate-600 cursor-pointer hover:text-emerald-600" />
          <div className="relative cursor-pointer hover:text-emerald-600">
            <Bell className="w-5 h-5 text-slate-600" />
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></div>
          </div>
          <div className="flex items-center gap-2 cursor-pointer border border-slate-100 p-1.5 pr-3 rounded-full hover:bg-slate-50 transition-colors">
            <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center overflow-hidden">
              <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80" alt="Avatar" className="w-full h-full object-cover"/>
            </div>
            <span className="text-sm font-bold text-slate-700">Hello, Alex</span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>
        </div>
      </nav>

      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 py-6 flex flex-col lg:flex-row gap-6">
        
        {/* Left Sidebar */}
        <aside className="w-full lg:w-64 shrink-0 flex flex-col gap-6">
          
          <nav className="flex flex-col gap-2">
            <div 
              onClick={() => setSidebarTab('shop')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold cursor-pointer transition-colors ${sidebarTab === 'shop' ? 'bg-[#D1FAE5] text-[#065F46]' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
            >
              <ShoppingBag className="w-5 h-5" /> Shop Smart
            </div>
            <div 
              onClick={() => setSidebarTab('categories')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold cursor-pointer transition-colors ${sidebarTab === 'categories' ? 'bg-[#D1FAE5] text-[#065F46]' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
            >
              <Grid className="w-5 h-5" /> Categories
            </div>
            <div 
              onClick={() => setSidebarTab('saved')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold cursor-pointer transition-colors ${sidebarTab === 'saved' ? 'bg-[#D1FAE5] text-[#065F46]' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
            >
              <Heart className="w-5 h-5" /> Saved Items
              {savedItems && savedItems.length > 0 && (
                <span className="ml-auto bg-[#065F46] text-white text-[10px] px-2 py-0.5 rounded-full">{savedItems.length}</span>
              )}
            </div>
            <div 
              onClick={() => setSidebarTab('impact')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold cursor-pointer transition-colors ${sidebarTab === 'impact' ? 'bg-[#D1FAE5] text-[#065F46]' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
            >
              <BarChart2 className="w-5 h-5" /> My Impact
            </div>
            <div 
              onClick={() => setSidebarTab('settings')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold cursor-pointer transition-colors ${sidebarTab === 'settings' ? 'bg-[#D1FAE5] text-[#065F46]' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
            >
              <Settings className="w-5 h-5" /> Settings
            </div>
          </nav>

          
          {/* Ad Card */}
          <div className="bg-[#E6F4EA] rounded-2xl p-6 flex flex-col items-center text-center mt-auto">
            <Leaf className="w-10 h-10 text-[#065F46] mb-3" />
            <h3 className="text-xl font-black text-[#065F46] leading-tight mb-2">Small Choices,<br/>Big Impact!</h3>
            <p className="text-sm font-medium text-[#14532D] mb-4">Shop smarter.<br/>Reduce waste.<br/>Save our planet.</p>
            <div className="w-32 h-32 bg-emerald-200 rounded-full flex items-center justify-center overflow-hidden border-4 border-white shadow-inner">
              <img src="/images/eco1.jpg" alt="Sustainability" className="w-full h-full object-cover" />
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        
        <main className="flex-1 flex flex-col gap-8 min-w-0">
          {sidebarTab === 'shop' && (
            <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              
          
          {/* Top Banner */}
          <div className="bg-[#EAF5EC] rounded-[24px] p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between mt-4">
            <div className="relative z-10 max-w-xl">
              <div className="inline-flex items-center gap-1.5 bg-[#D1FAE5] text-[#065F46] px-3 py-1 rounded-full text-xs font-bold mb-4 border border-emerald-200">
                <Leaf className="w-3 h-3" /> Shop Smart
              </div>
              <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-[1.15] mb-4">
                Find Sustainable <br/>Products for a <span className="text-emerald-600">Greener Tomorrow</span>
              </h1>
              <p className="text-slate-700 font-medium mb-8 max-w-md">
                Discover eco-friendly, affordable and high-quality products that reduce your carbon footprint.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="flex items-center bg-white p-1.5 rounded-full shadow-sm border border-slate-200 flex-1 w-full relative z-20">
                  <div className="pl-4">
                    <Search className="w-5 h-5 text-slate-400" />
                  </div>
                  <input 
                    type="text" 
                    placeholder='Search for products (e.g. water bottle, backpack...)' 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 bg-transparent border-none focus:ring-0 px-3 py-2 text-slate-700 placeholder-slate-400 text-sm font-medium w-full"
                  />
                  <button className="bg-[#022C22] hover:bg-[#064E3B] text-white px-6 py-2.5 rounded-full font-bold transition-colors whitespace-nowrap text-sm">
                    Search &rarr;
                  </button>
                </div>
              </div>
            </div>
            
            {/* Banner Graphic */}
            <div className="hidden lg:block relative w-96 h-80 z-10 perspective-1000">
               {/* Main background glow */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-[#A7F3D0] rounded-full opacity-50 mix-blend-multiply blur-2xl animate-pulse"></div>
               
               {/* Center Main Image (Backpack) */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 animate-float-slow">
                 <img src="/images/product_10_backpack_1791532075766.jpg" alt="Sustainable Backpack" className="w-40 h-52 object-cover rounded-2xl shadow-2xl border-4 border-white rotate-[-2deg] hover:scale-105 transition-transform duration-500" />
               </div>

               {/* Top Left Floating Image (Clothing) */}
               <div className="absolute top-0 -left-6 z-30 animate-float">
                 <img src="/images/product_3_shirt_1791531928441.jpg" alt="Sustainable Shirt" className="w-24 h-24 object-cover rounded-full shadow-lg border-4 border-white rotate-[-12deg] hover:scale-110 transition-transform cursor-pointer" />
               </div>

               {/* Bottom Left Floating Image (Bag) */}
               <div className="absolute bottom-4 left-4 z-30 animate-float-delayed">
                 <img src="/images/product_2_bag_1791531915866.jpg" alt="Reusable Bag" className="w-28 h-28 object-cover rounded-xl shadow-xl border-4 border-white rotate-[8deg] hover:scale-110 transition-transform cursor-pointer" />
               </div>

               {/* Right Floating Image (Bottle) */}
               <div className="absolute top-12 right-0 z-30 animate-float-slow" style={{ animationDelay: '1.5s' }}>
                 <img src="/images/product_1_bottle_1791531902629.jpg" alt="Eco Bottle" className="w-24 h-40 object-cover rounded-full shadow-lg border-4 border-white rotate-[15deg] hover:scale-110 transition-transform cursor-pointer" />
               </div>
               
               {/* Bottom Right Small Floating Image (Watch) */}
               <div className="absolute bottom-10 -right-8 z-10 animate-float" style={{ animationDelay: '0.8s' }}>
                 <img src="/images/product_4_watch_1791531951195.jpg" alt="Eco Watch" className="w-20 h-20 object-cover rounded-full shadow-md border-4 border-white rotate-[-15deg] hover:scale-110 transition-transform cursor-pointer opacity-90" />
               </div>


            </div>
          </div>

          {/* Filters & Sort */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span onClick={() => setActiveFilter(activeFilter === 'price' ? null : 'price')} className={`border border-slate-200 px-4 py-2 rounded-full text-sm font-bold cursor-pointer flex items-center gap-2 shadow-sm transition-colors ${activeFilter === 'price' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-700 hover:bg-slate-50'}`}>Price Range <ChevronDown className="w-4 h-4"/></span>
              <span onClick={() => setActiveFilter(activeFilter === 'eco' ? null : 'eco')} className={`border border-slate-200 px-4 py-2 rounded-full text-sm font-bold cursor-pointer flex items-center gap-2 shadow-sm transition-colors ${activeFilter === 'eco' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-700 hover:bg-slate-50'}`}>Eco-Score <ChevronDown className="w-4 h-4"/></span>
              <span onClick={() => setActiveFilter(activeFilter === 'material' ? null : 'material')} className={`border border-slate-200 px-4 py-2 rounded-full text-sm font-bold cursor-pointer flex items-center gap-2 shadow-sm transition-colors ${activeFilter === 'material' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-700 hover:bg-slate-50'}`}>Material <ChevronDown className="w-4 h-4"/></span>
              <span onClick={() => setActiveFilter(activeFilter === 'brand' ? null : 'brand')} className={`border border-slate-200 px-4 py-2 rounded-full text-sm font-bold cursor-pointer flex items-center gap-2 shadow-sm transition-colors ${activeFilter === 'brand' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-700 hover:bg-slate-50'}`}>Brand <ChevronDown className="w-4 h-4"/></span>
            </div>
            <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
              Sort by: 
              <span className="bg-white border border-slate-200 px-4 py-2 rounded-full cursor-pointer hover:bg-slate-50 flex items-center gap-2 shadow-sm">Relevance <ChevronDown className="w-4 h-4"/></span>
            </div>
          </div>

          {/* Categories Row */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-black text-slate-900">Explore Categories</h2>
              <span className="text-emerald-600 font-bold text-sm cursor-pointer hover:underline flex items-center gap-1">View All <ArrowRight className="w-4 h-4"/></span>
            </div>
            <div className="flex justify-between items-center overflow-x-auto pb-4 custom-scrollbar gap-4 lg:gap-0">
              {[
                { img: "/images/product_1_bottle_1791531902629.jpg", n: "Bottles &\nContainers" },
                { img: "/images/product_2_bag_1791531915866.jpg", n: "Bags &\nBackpacks" },
                { img: "/images/product_3_shirt_1791531928441.jpg", n: "Clothing &\nFootwear" },
                { img: "/images/product_4_watch_1791531951195.jpg", n: "Electronics" },
                { img: "/images/product_6_lunchbox_1791531984365.jpg", n: "Home &\nKitchen" },
                { img: "/images/product_5_toothbrush_1791531969103.jpg", n: "Personal Care" },
                { img: "/images/product_7_notebook_1791532004872.jpg", n: "Stationery" },
                { img: "/images/eco1.jpg", n: "Others" }
              ].map((cat, idx) => (
                <div key={idx} className="flex flex-col items-center gap-2 cursor-pointer shrink-0 w-20 text-center hover:-translate-y-1 transition-transform group">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center bg-slate-50 overflow-hidden shadow-sm border-2 border-transparent group-hover:border-emerald-500 transition-all">
                    <img src={cat.img} alt={cat.n} className="w-full h-full object-cover mix-blend-multiply group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <span className="text-xs font-bold text-slate-800 whitespace-pre-line leading-tight group-hover:text-emerald-700 transition-colors">{cat.n}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Products Grid */}
          <div>
            <h2 className="text-xl font-black text-slate-900 mb-6">{searchQuery ? 'Search Results' : 'Recommended for You'}</h2>
            {filteredProducts.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl border border-slate-100">
                <p className="text-slate-500 font-medium">No products found matching "{searchQuery}".</p>
              </div>
            ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((p) => {
                const isInCompare = !!compareItems.find(c => c.id === p.id);
                const compareCategory = compareItems.length > 0 ? compareItems[0].category : null;
                const categorySame = compareCategory === null || compareCategory === p.category;
                const isDisabled = (compareItems.length >= 4 && !isInCompare) || (!categorySame && !isInCompare);
                return (
                <div key={p.id} className={`bg-white rounded-2xl p-4 border-2 shadow-sm hover:shadow-xl transition-all flex flex-col group relative ${isInCompare ? 'border-emerald-500 shadow-emerald-100' : 'border-slate-100'}`}>
                  <div className="flex justify-between items-start mb-3">
                    <span className={`${p.badge.color} px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider`}>{p.badge.text}</span>
                    <button className="text-slate-300 hover:text-red-500 transition-colors"><Heart className="w-5 h-5"/></button>
                  </div>
                  <div className="h-40 w-full mb-4 bg-slate-50 rounded-xl overflow-hidden flex items-center justify-center relative">
                    <img src={p.image} alt={p.title} className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <h3 className="font-black text-slate-900 text-sm mb-1 leading-tight">{p.title}</h3>
                  <p className="text-xs text-slate-500 font-medium mb-3">{p.desc}</p>
                  
                  <div className="flex items-center gap-3 mb-4 text-xs font-bold">
                    <span className="flex items-center text-orange-500">★ {p.rating}</span>
                    <span className="flex items-center text-emerald-600 gap-1"><Leaf className="w-3 h-3"/> Eco-Score {p.ecoScore}</span>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <span className="font-black text-lg text-slate-900">₹ {p.price}</span>
                    <span className="text-emerald-600 font-bold text-xs flex items-center gap-1 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100"><Leaf className="w-3 h-3"/> {p.co2} CO₂e</span>
                  </div>

                  {!categorySame && !isInCompare ? (
                    <div className="w-full mt-auto border-2 border-dashed border-slate-200 py-2.5 rounded-xl font-bold text-xs text-slate-400 flex items-center justify-center gap-2 cursor-not-allowed">
                      <Scale className="w-3.5 h-3.5"/> Different Category
                    </div>
                  ) : (
                    <button 
                      onClick={() => toggleCompareItem(p)}
                      disabled={isDisabled}
                      className={`w-full mt-auto border-2 py-2.5 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2 ${
                        isInCompare 
                          ? 'bg-emerald-600 text-white border-emerald-600' 
                          : 'bg-white border-emerald-600 text-emerald-700 hover:bg-emerald-600 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed'
                      }`}
                    >
                      <ShieldCheck className="w-4 h-4"/> 
                      {isInCompare ? '✓ Added' : 'Add to Compare'}
                    </button>
                  )}
                </div>
                );
              })}
            </div>
            )}

            {/* Floating Compare Bar */}
            {compareItems.length >= 2 && (
              <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#14532D] text-white rounded-2xl shadow-2xl px-6 py-4 flex items-center gap-6 animate-in slide-in-from-bottom-4 duration-300">
                <div className="flex items-center gap-3">
                  {compareItems.map(item => (
                    <div key={item.id} className="flex items-center gap-2 bg-white/10 rounded-xl px-3 py-2">
                      <img src={item.image} alt={item.title} className="w-8 h-8 object-contain rounded-lg bg-white/20"/>
                      <span className="text-sm font-bold max-w-[100px] truncate">{item.title}</span>
                      <button onClick={() => toggleCompareItem(item)} className="text-white/60 hover:text-white ml-1">✕</button>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => onNavigate('compare')}
                  className="bg-white text-[#14532D] font-black text-sm px-5 py-2.5 rounded-xl hover:bg-emerald-50 transition-colors whitespace-nowrap flex items-center gap-2"
                >
                  <Scale className="w-4 h-4"/> Compare Now →
                </button>
                <button onClick={clearCompare} className="text-white/60 hover:text-white font-bold text-xs underline">Clear</button>
              </div>
            )}
          </div>
        
            </div>
          )}


          {sidebarTab === 'categories' && (
            <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-3xl font-black text-slate-900 mb-2">Categories</h2>
              <p className="text-slate-500 font-medium mb-6">Browse sustainable products by category</p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {[
                  { name: 'Bottles', img: '/images/product_1_bottle_1791531902629.jpg' },
                  { name: 'Bags', img: '/images/product_2_bag_1791531915866.jpg' },
                  { name: 'Clothing', img: '/images/product_3_shirt_1791531928441.jpg' },
                  { name: 'Electronics', img: '/images/product_4_watch_1791531951195.jpg' },
                  { name: 'Home & Kitchen', img: '/images/product_6_lunchbox_1791531984365.jpg' },
                  { name: 'Personal Care', img: '/images/product_5_toothbrush_1791531969103.jpg' }
                ].map(cat => (
                  <div 
                    key={cat.name} 
                    onClick={() => { setActiveCategory(cat.name); setSidebarTab('shop'); }}
                    className="bg-white rounded-2xl p-0 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer flex flex-col items-center justify-center text-center group overflow-hidden relative"
                  >
                    <div className="w-full aspect-[4/3] bg-slate-50 overflow-hidden relative border-b border-slate-100">
                      <img src={cat.img} alt={cat.name} className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-5 w-full bg-white flex items-center justify-between">
                      <span className="font-black text-slate-900">{cat.name}</span>
                      <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {sidebarTab === 'saved' && (
            <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-3xl font-black text-slate-900 mb-2">Saved Items</h2>
              <p className="text-slate-500 font-medium mb-6">Your personal wishlist of sustainable alternatives</p>
              
              {savedItems && savedItems.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {savedItems.map((p) => (
                    <div key={p.id} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex flex-col group relative">
                      <div className="flex justify-between items-start mb-3">
                        <span className="bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider">{p.badge}</span>
                        <Heart 
                          className="w-6 h-6 text-red-500 fill-red-500 cursor-pointer"
                          onClick={(e) => { e.stopPropagation(); toggleSavedItem(p); }}
                        />
                      </div>
                      <div className="aspect-[4/3] w-full mb-4 bg-slate-50 rounded-xl overflow-hidden flex items-center justify-center relative">
                        <img src={p.image} alt={p.name} className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <h3 className="font-black text-slate-900 text-sm mb-1 leading-tight">{p.name}</h3>
                      <p className="text-xs text-slate-500 font-medium mb-3">{p.desc}</p>
                      
                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
                        <span className="font-black text-lg text-slate-900">₹ {p.price}</span>
                        <button className="bg-[#022C22] hover:bg-[#064E3B] text-white px-4 py-2 rounded-xl font-bold text-xs transition-colors">
                          View
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-3xl p-12 text-center border border-slate-100 shadow-sm flex flex-col items-center">
                  <Heart className="w-16 h-16 text-slate-300 mb-4" />
                  <h3 className="text-xl font-black text-slate-900 mb-2">No saved items yet</h3>
                  <p className="text-slate-500 font-medium max-w-md">Keep track of your favorite sustainable products by clicking the heart icon on any product card.</p>
                  <button onClick={() => setSidebarTab('shop')} className="mt-6 bg-[#065F46] hover:bg-[#047857] text-white px-6 py-2.5 rounded-full font-bold transition-colors">
                    Start Shopping
                  </button>
                </div>
              )}
            </div>
          )}

          {sidebarTab === 'impact' && (
            <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-3xl font-black text-slate-900 mb-2">My Impact Dashboard</h2>
              <p className="text-slate-500 font-medium mb-6">Track your positive environmental contribution</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col gap-2">
                  <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-2"><Leaf className="w-5 h-5"/></div>
                  <span className="text-sm font-bold text-slate-500">CO₂ Avoided</span>
                  <span className="text-3xl font-black text-slate-900">14.2 <span className="text-lg">kg</span></span>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded w-fit mt-2">↑ 2.4kg this month</span>
                </div>
                <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col gap-2">
                  <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-2"><Recycle className="w-5 h-5"/></div>
                  <span className="text-sm font-bold text-slate-500">Waste Prevented</span>
                  <span className="text-3xl font-black text-slate-900">32 <span className="text-lg">items</span></span>
                  <span className="text-xs font-bold text-slate-500 px-2 py-1 rounded bg-slate-50 border border-slate-100 w-fit mt-2">Mostly plastic bottles</span>
                </div>
                <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col gap-2">
                  <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center mb-2"><Heart className="w-5 h-5"/></div>
                  <span className="text-sm font-bold text-slate-500">Sustainable Choices</span>
                  <span className="text-3xl font-black text-slate-900">12</span>
                  <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded w-fit mt-2">Top 15% of users</span>
                </div>
              </div>
            </div>
          )}

          {sidebarTab === 'settings' && (
            <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-3xl font-black text-slate-900 mb-2">Settings</h2>
              
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-50 flex items-center gap-4">
                   <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80" alt="Avatar" className="w-full h-full object-cover"/>
                    </div>
                    <div>
                      <h3 className="font-black text-slate-900 text-lg">Alex Johnson</h3>
                      <p className="text-slate-500 text-sm font-medium">alex.johnson@example.com</p>
                    </div>
                </div>
                <div className="p-6 flex flex-col gap-4">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                    <div>
                      <h4 className="font-bold text-slate-800">Email Notifications</h4>
                      <p className="text-xs text-slate-500 font-medium">Receive updates on new sustainable products</p>
                    </div>
                    <div className="w-12 h-6 bg-[#065F46] rounded-full relative cursor-pointer">
                      <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                    <div>
                      <h4 className="font-bold text-slate-800">Dark Mode</h4>
                      <p className="text-xs text-slate-500 font-medium">Switch to darker appearance</p>
                    </div>
                    <div className="w-12 h-6 bg-slate-200 rounded-full relative cursor-pointer">
                      <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                    </div>
                  </div>
                </div>
                <div className="p-6 border-t border-slate-50">
                  <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-2.5 rounded-xl font-bold transition-colors">
                    Save Preferences
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>

      </div>
      
      {/* Compare Sticky Bar */}
      {compareItems && compareItems.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] p-4 z-50 animate-in slide-in-from-bottom-full duration-300 flex items-center justify-between px-8">
          <div className="flex items-center gap-4">
            <div className="bg-emerald-100 text-emerald-800 font-black rounded-full w-8 h-8 flex items-center justify-center text-sm">{compareItems.length}</div>
            <span className="font-bold text-slate-800 hidden sm:inline">Products selected for comparison</span>
            {compareItems.length >= 4 && <span className="text-xs text-amber-600 font-bold bg-amber-50 px-2 py-1 rounded-md hidden md:inline">Maximum limit reached (4)</span>}
          </div>
          <div className="flex items-center gap-4">
            <button onClick={clearCompare} className="text-sm font-bold text-slate-500 hover:text-slate-800 transition-colors">Clear</button>
            <button 
              onClick={() => onNavigate('compare')}
              disabled={compareItems.length < 2}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-full font-bold shadow-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Compare Products
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
