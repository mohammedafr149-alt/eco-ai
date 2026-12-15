import React, { useState, useEffect } from 'react';
import { Leaf, Search, Bell, User, ShoppingBag, Footprints, Recycle, BarChart3, ShieldCheck, Heart, Sparkles, ChevronDown, Scale } from 'lucide-react';
import useStore from '../store/useStore';

const MOCK_PRODUCTS = [
  { id: 1, name: "Stainless Steel Water Bottle", category: "Bottles", brand: "EcoFlask", price: 499, ecoScore: 92, co2: "0.8 kg", desc: "Reusable • Durable • BPA Free", image: "/images/product_1_bottle_1791531902629.jpg", badge: "Best Pick" },
  { id: 2, name: "Jute Tote Bag", category: "Bags", brand: "EarthCarry", price: 399, ecoScore: 88, co2: "1.2 kg", desc: "Biodegradable • Stylish", image: "/images/product_2_bag_1791531915866.jpg", badge: "Low Impact" },
  { id: 3, name: "Organic Cotton T-Shirt", category: "Clothing", brand: "WearGreen", price: 799, ecoScore: 90, co2: "1.0 kg", desc: "Breathable • Sustainable", image: "/images/product_3_shirt_1791531928441.jpg", badge: "Organic" },
  { id: 4, name: "Refurbished Smartwatch", category: "Electronics", brand: "TechCycle", price: 3999, ecoScore: 85, co2: "2.1 kg", desc: "Good Condition • Extended Life", image: "/images/product_4_watch_1791531951195.jpg", badge: "Recycled" },
  { id: 5, name: "Bamboo Toothbrush", category: "Personal Care", brand: "SmileEco", price: 149, ecoScore: 86, co2: "0.3 kg", desc: "Plastic Free • Biodegradable", image: "/images/product_5_toothbrush_1791531969103.jpg", badge: "Eco-Friendly" },
  { id: 6, name: "Reusable Lunch Box", category: "Home & Kitchen", brand: "GreenDine", price: 699, ecoScore: 89, co2: "0.9 kg", desc: "Bamboo • Leak Proof", image: "/images/product_6_lunchbox_1791531984365.jpg", badge: "Sustainable" },
  { id: 7, name: "Recycled Paper Notebook", category: "Stationery", brand: "EcoNotes", price: 250, ecoScore: 95, co2: "0.2 kg", desc: "100% Recycled • Acid Free", image: "/images/product_7_notebook_1791532004872.jpg", badge: "Zero Waste" },
  { id: 8, name: "Solar Power Bank", category: "Electronics", brand: "SunCharge", price: 1499, ecoScore: 82, co2: "1.5 kg", desc: "Solar Charging • 10000mAh", image: "/images/product_8_powerbank_1791532020821.jpg", badge: "Energy Efficient" },
  { id: 9, name: "Glass Water Bottle", category: "Bottles", brand: "PureSip", price: 680, ecoScore: 85, co2: "1.6 kg", desc: "Glass • Protective Sleeve", image: "/images/product_9_glassbottle_1791532043845.jpg", badge: "Reusable" },
  { id: 10, name: "Hemp Backpack", category: "Bags", brand: "EarthCarry", price: 1899, ecoScore: 91, co2: "1.4 kg", desc: "Durable Hemp • Vegan", image: "/images/product_10_backpack_1791532075766.jpg", badge: "Natural" },
  
  // Extra Bottles
  { id: 11, name: "Bamboo Thermos Flask", category: "Bottles", brand: "EcoFlask", price: 899, ecoScore: 94, co2: "0.5 kg", desc: "Bamboo Exterior • Vacuum Insulated", image: "/images/product_1_bottle_1791531902629.jpg", badge: "Premium" },
  { id: 12, name: "Copper Wellness Bottle", category: "Bottles", brand: "AyurEco", price: 1200, ecoScore: 88, co2: "1.1 kg", desc: "100% Pure Copper • Health Benefits", image: "/images/product_9_glassbottle_1791532043845.jpg", badge: "Artisan" },
  { id: 13, name: "Collapsible Travel Water Bottle", category: "Bottles", brand: "FlexiSip", price: 450, ecoScore: 87, co2: "0.9 kg", desc: "Food-grade Silicone • Space Saving", image: "/images/product_1_bottle_1791531902629.jpg", badge: "Travel" },
  
  // Extra Bags
  { id: 14, name: "Recycled Canvas Grocery Bag", category: "Bags", brand: "EarthCarry", price: 299, ecoScore: 95, co2: "0.4 kg", desc: "Heavy Duty • Washable", image: "/images/product_2_bag_1791531915866.jpg", badge: "Zero Waste" },
  { id: 15, name: "Cork Crossbody Sling", category: "Bags", brand: "NatureWeave", price: 1499, ecoScore: 92, co2: "1.0 kg", desc: "Sustainable Cork • Waterproof", image: "/images/product_10_backpack_1791532075766.jpg", badge: "Vegan Leather" },
  { id: 16, name: "Organic Mesh Produce Bags (Set of 5)", category: "Bags", brand: "GreenMarket", price: 499, ecoScore: 96, co2: "0.2 kg", desc: "Replace Plastic Bags • Breathable", image: "/images/product_2_bag_1791531915866.jpg", badge: "Essential" },
  
  // Extra Clothing
  { id: 17, name: "Hemp Blend Hoodie", category: "Clothing", brand: "WearGreen", price: 1999, ecoScore: 89, co2: "1.8 kg", desc: "Warm • Durable Hemp Blend", image: "/images/product_3_shirt_1791531928441.jpg", badge: "Cozy" },
  { id: 18, name: "Upcycled Denim Jacket", category: "Clothing", brand: "ReThread", price: 2499, ecoScore: 94, co2: "0.5 kg", desc: "100% Upcycled • Vintage Wash", image: "/images/product_3_shirt_1791531928441.jpg", badge: "Upcycled" },
  { id: 19, name: "Bamboo Fiber Socks (Pack of 3)", category: "Clothing", brand: "SoftStep", price: 599, ecoScore: 91, co2: "0.6 kg", desc: "Odor Resistant • Super Soft", image: "/images/product_3_shirt_1791531928441.jpg", badge: "Comfort" },
  { id: 20, name: "Recycled Polyester Activewear", category: "Clothing", brand: "EcoFit", price: 1299, ecoScore: 87, co2: "1.2 kg", desc: "Made from Plastic Bottles", image: "/images/product_3_shirt_1791531928441.jpg", badge: "Performance" },
  
  // Extra Electronics
  { id: 21, name: "Eco-friendly Wireless Earbuds", category: "Electronics", brand: "SoundCycle", price: 2999, ecoScore: 84, co2: "1.8 kg", desc: "Recycled Plastic Body • Crisp Audio", image: "/images/product_4_watch_1791531951195.jpg", badge: "Recycled" },
  { id: 22, name: "Biodegradable Phone Case", category: "Electronics", brand: "EarthGuard", price: 899, ecoScore: 96, co2: "0.1 kg", desc: "Compostable Wheat Straw", image: "/images/product_8_powerbank_1791532020821.jpg", badge: "Compostable" },
  { id: 23, name: "Refurbished E-Reader", category: "Electronics", brand: "TechCycle", price: 6999, ecoScore: 88, co2: "3.0 kg", desc: "Like New • Reduces E-Waste", image: "/images/product_4_watch_1791531951195.jpg", badge: "Certified" },
];

export default function Home({ onGetStarted, onNavigate }) {
  const { setQuery, setActiveTab, savedItems, toggleSavedItem, cartItems, addToCart, compareItems, toggleCompareItem, clearCompare } = useStore();
  const [localQuery, setLocalQuery] = useState('');
  const [currentHeroImage, setCurrentHeroImage] = useState(0);

  const [activeCategory, setActiveCategory] = useState('All');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [addedToCart, setAddedToCart] = useState(false);

  const heroImages = [
    "/images/eco1.jpg",
    "/images/eco2.jpg", 
    "/images/eco3.jpg"  
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroImage((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const performSearch = (query, cat) => {
    setIsSearching(true);
    setTimeout(() => {
      let filtered = MOCK_PRODUCTS;

      if (cat && cat !== 'All') {
        filtered = filtered.filter(p => p.category === cat);
      }

      if (query) {
        // Normalize whitespace and handle punctuation
        let lowerQuery = query.toLowerCase().replace(/[^\w\s₹]/g, ' ').replace(/\s+/g, ' ').trim();
        
        const budgetMatch = lowerQuery.match(/(under|below)\s*₹?\s*(\d+)/);
        let maxPrice = Infinity;
        if (budgetMatch) {
          maxPrice = parseInt(budgetMatch[2], 10);
          // Remove the budget phrase from the query so we can match the rest against product details
          lowerQuery = lowerQuery.replace(budgetMatch[0], '').trim();
        }

        filtered = filtered.filter(p => {
          let matchesText = true;
          if (lowerQuery.length > 0) {
            const keywords = lowerQuery.split(' ');
            // Check if every keyword matches at least one field
            matchesText = keywords.every(kw => 
              p.name.toLowerCase().includes(kw) || 
              p.desc.toLowerCase().includes(kw) || 
              p.category.toLowerCase().includes(kw) ||
              p.brand.toLowerCase().includes(kw)
            );
          }
          return matchesText && p.price <= maxPrice;
        });
      }

      setSearchResults(filtered);
      setHasSearched(true);
      setIsSearching(false);
    }, 400);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (localQuery.trim() === '' && activeCategory === 'All') return;
    performSearch(localQuery, activeCategory);
  };

  const handleCategoryClick = (cat) => {
    const newCat = activeCategory === cat ? 'All' : cat;
    setActiveCategory(newCat);
    performSearch(localQuery, newCat);
  };

  const handleAction = (tab) => {
    onNavigate(tab);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-slate-800 font-sans pb-10">
      
      {/* 1. Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 max-w-7xl mx-auto bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <Leaf className="w-8 h-8 text-[#14532D]" fill="currentColor" />
          <span className="text-2xl font-extrabold text-slate-900 tracking-tight">EcoChoice <span className="text-emerald-600">AI</span></span>
        </div>
        <div className="hidden lg:flex items-center gap-8 text-sm font-bold text-slate-600">
          <span className="text-emerald-700 border-b-2 border-emerald-600 pb-1 cursor-pointer" onClick={() => onNavigate('home')}>Home</span>
          <span className="cursor-pointer hover:text-emerald-600" onClick={() => onNavigate('shopSmart')}>Shop Smart</span>
          <span className="cursor-pointer hover:text-emerald-600" onClick={() => onNavigate('analysis')}>Analysis</span>
          <span className="cursor-pointer hover:text-emerald-600" onClick={() => onNavigate('about')}>About</span>
        </div>
        <div className="flex items-center gap-5">
          <Search className="w-5 h-5 text-slate-600 cursor-pointer hover:text-emerald-600" onClick={() => onNavigate('shopSmart')} />
          <div className="relative">
            <Bell className="w-5 h-5 text-slate-600 cursor-pointer hover:text-emerald-600" />
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></div>
          </div>
          <div className="flex items-center gap-1 cursor-pointer">
            <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-slate-500" />
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>
        </div>
      </nav>

      <main className="max-w-[1350px] mx-auto px-6 md:px-12">
        
        {/* 2. Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-[55%_45%] items-center py-10 lg:py-16 gap-10 lg:gap-8">
          {/* Left Hero */}
          <div className="flex flex-col justify-center w-full">
            <div className="inline-flex items-center gap-2 bg-[#D1FAE5] text-[#065F46] px-4 py-1.5 rounded-full text-xs font-bold mb-5 self-start">
              <Leaf className="w-3 h-3" /> Smarter Choices. Greener Tomorrow.
            </div>
            <h1 className="text-5xl lg:text-[4.5rem] font-extrabold tracking-tight text-slate-900 leading-[1.05] mb-5">
              Shop Smarter.<br />
              Choose <span className="text-emerald-600">Greener.</span><Leaf className="inline w-10 h-10 text-emerald-400 ml-2" />
            </h1>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed font-medium max-w-lg">
              EcoChoice AI helps you find the best products, compare carbon footprints, and make sustainable choices — all in one place.
            </p>
            
            {/* Search Box */}
            <form onSubmit={handleSearch} className="flex items-center bg-white p-2 rounded-full shadow-lg border border-slate-100 mb-6 relative z-20 w-full max-w-3xl">
              <div className="pl-5 pr-2">
                <Search className="w-5 h-5 text-slate-400" />
              </div>
              <input 
                type="text" 
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
                placeholder='Try "water bottle under ₹500"' 
                className="flex-1 bg-transparent border-none focus:ring-0 px-2 text-slate-700 placeholder-slate-400 text-lg w-full min-w-0"
              />
              <button type="submit" className="bg-[#022C22] hover:bg-[#064E3B] text-white px-8 py-3.5 rounded-full font-bold transition-colors flex-shrink-0">
                Search
              </button>
            </form>

            {/* Categories */}
            <div className="flex flex-row flex-nowrap overflow-x-auto lg:overflow-visible items-center gap-2 relative w-full pb-2 hide-scrollbar">
              {['Bottles', 'Bags', 'Clothing', 'Electronics'].map(cat => (
                <span 
                  key={cat} 
                  onClick={() => handleCategoryClick(cat)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border cursor-pointer transition-colors whitespace-nowrap shrink-0 ${activeCategory === cat ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 shadow-sm'}`}
                >
                  <ShoppingBag className="w-4 h-4"/> {cat}
                </span>
              ))}
              
              {/* More Dropdown */}
              <div className="relative shrink-0">
                <span 
                  onClick={() => setShowMoreMenu(!showMoreMenu)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border cursor-pointer transition-colors whitespace-nowrap ${!['All','Bottles','Bags','Clothing','Electronics'].includes(activeCategory) ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 shadow-sm'}`}
                >
                  {['All','Bottles','Bags','Clothing','Electronics'].includes(activeCategory) ? '... More' : activeCategory}
                </span>
                
                {showMoreMenu && (
                  <div className="absolute top-full left-0 mt-2 bg-white rounded-xl shadow-xl border border-slate-100 p-2 z-50 min-w-[200px]">
                    {['Personal Care', 'Home & Kitchen', 'Stationery', 'Accessories', 'Food & Beverages'].map(cat => (
                      <div 
                        key={cat}
                        onClick={() => { handleCategoryClick(cat); setShowMoreMenu(false); }}
                        className="px-4 py-2 hover:bg-emerald-50 rounded-lg cursor-pointer text-sm font-bold text-slate-700 hover:text-emerald-700 transition-colors"
                      >
                        {cat}
                      </div>
                    ))}
                    <div className="border-t border-slate-100 my-1"></div>
                    <div 
                      onClick={() => { handleCategoryClick('All'); setShowMoreMenu(false); }}
                      className="px-4 py-2 hover:bg-slate-50 rounded-lg cursor-pointer text-sm font-bold text-slate-500 transition-colors"
                    >
                      All Products
                    </div>
                  </div>
                )}
              </div>
              {activeCategory !== 'All' && (
                <span onClick={() => { setLocalQuery(''); handleCategoryClick('All'); }} className="text-xs font-bold text-slate-400 hover:text-slate-600 cursor-pointer underline ml-2">Reset All</span>
              )}
            </div>
          </div>

          {/* Right Hero (Graphic Simulation) */}
          <div className="w-full flex justify-center lg:justify-center items-center relative mt-10 lg:mt-0">
            <div className="absolute inset-0 bg-[#E6F4EA] rounded-full scale-[0.75] opacity-50 blur-[100px]"></div>
            
            {/* Perfectly Circular Responsive Image Container */}
            <div className="relative w-full max-w-[400px] lg:max-w-[480px] aspect-square bg-slate-100 rounded-full border-[10px] border-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] flex items-center justify-center overflow-visible z-10 shrink-0 lg:mr-4">
              
              {/* Clipped Rotating Images */}
              <div className="absolute inset-0 rounded-full overflow-hidden bg-[#EAF5EC]">
                {heroImages.map((src, index) => (
                  <img 
                    key={index}
                    src={src} 
                    alt={`Eco Highlight ${index + 1}`}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
                      index === currentHeroImage 
                        ? 'opacity-100 scale-105 z-10' 
                        : 'opacity-0 scale-100 z-0'
                    }`}
                  />
                ))}
                {/* Subtle overlay so text pills stand out */}
                <div className="absolute inset-0 bg-slate-900/10 z-20"></div>
              </div>

              {/* Floating feature pills */}
              <div className="absolute -right-2 sm:-right-6 lg:-right-8 top-[12%] flex items-center gap-3 bg-white/95 backdrop-blur-md p-2.5 sm:p-3 pr-4 sm:pr-5 rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-slate-50 z-30 animate-[bounce_4s_ease-in-out_infinite]">
                <div className="bg-[#E6F4EA] p-2 rounded-full text-emerald-700"><Footprints className="w-4 h-4 sm:w-5 sm:h-5" /></div>
                <div className="text-xs sm:text-sm font-black text-slate-800 leading-tight">Lower<br/>Carbon Footprint</div>
              </div>
              <div className="absolute -right-0 sm:-right-2 lg:-right-4 top-[48%] -translate-y-1/2 flex items-center gap-3 bg-white/95 backdrop-blur-md p-2.5 sm:p-3 pr-4 sm:pr-5 rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-slate-50 z-30 animate-[bounce_5s_ease-in-out_infinite]">
                <div className="bg-[#E6F4EA] p-2 rounded-full text-emerald-700"><Recycle className="w-4 h-4 sm:w-5 sm:h-5" /></div>
                <div className="text-xs sm:text-sm font-black text-slate-800 leading-tight">Reduce<br/>Waste</div>
              </div>
              <div className="absolute -right-4 sm:-right-8 lg:-right-10 bottom-[15%] flex items-center gap-3 bg-white/95 backdrop-blur-md p-2.5 sm:p-3 pr-4 sm:pr-5 rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-slate-50 z-30 animate-[bounce_6s_ease-in-out_infinite]">
                <div className="bg-[#E6F4EA] p-2 rounded-full text-emerald-700"><Leaf className="w-4 h-4 sm:w-5 sm:h-5" /></div>
                <div className="text-xs sm:text-sm font-black text-slate-800 leading-tight">Choose<br/>Sustainable</div>
              </div>
            </div>
          </div>
        </section>

        {/* Dynamic Search Results Section OR Default Featured Products */}
        <section className="py-8 mt-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {hasSearched ? (
            <>
              <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl md:text-3xl font-black text-slate-900">
                {activeCategory !== 'All' ? `${activeCategory} Results` : 'Search Results'}
                {localQuery && <span className="text-emerald-600"> for "{localQuery}"</span>}
              </h2>
              <span className="text-slate-500 font-bold text-sm bg-slate-100 px-3 py-1 rounded-full">{searchResults.length} items found</span>
            </div>
            
            {isSearching ? (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="w-12 h-12 border-4 border-emerald-100 border-t-emerald-600 rounded-full animate-spin mb-4"></div>
                <p className="text-slate-500 font-bold">Finding best eco-friendly options...</p>
              </div>
            ) : searchResults.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-100 shadow-sm flex flex-col items-center">
                <Leaf className="w-16 h-16 text-slate-300 mb-4" />
                <h3 className="text-xl font-black text-slate-900 mb-2">No matching products found</h3>
                <p className="text-slate-500 font-medium max-w-md">Try searching for generic terms like "water bottle" or removing budget constraints to see more options.</p>
                <button onClick={() => { setLocalQuery(''); handleCategoryClick('All'); }} className="mt-6 bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-2.5 rounded-full font-bold transition-colors">Clear Filters & Search</button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {searchResults.map((p) => (
                  <div key={p.id} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-xl transition-shadow flex flex-col group relative">
                    <div className="flex justify-between items-start mb-3">
                      <span className="bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider">{p.badge}</span>
                      <Heart onClick={() => toggleSavedItem(p)} className={`w-5 h-5 cursor-pointer transition-colors ${savedItems?.some(item => item.id === p.id) ? 'text-red-500' : 'text-slate-300 hover:text-red-500'}`} fill={savedItems?.some(item => item.id === p.id) ? 'currentColor' : 'none'}/>
                    </div>
                    <div className="aspect-[4/3] w-full mb-4 bg-slate-50 rounded-xl overflow-hidden flex items-center justify-center relative">
                      <img 
                        src={p.image} 
                        alt={p.name} 
                        className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500" 
                        onError={(e) => { e.currentTarget.src = "/images/eco1.jpg"; e.currentTarget.onerror = null; }}
                      />
                    </div>
                    <h3 className="font-black text-slate-900 text-sm mb-1 leading-tight">{p.name}</h3>
                    <p className="text-xs text-slate-500 font-medium mb-3">{p.desc}</p>
                    
                    <div className="flex items-center justify-between mb-4 mt-auto">
                      <span className="font-black text-lg text-slate-900">₹ {p.price}</span>
                      <span className="text-emerald-600 font-bold text-xs flex items-center gap-1 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100"><Leaf className="w-3 h-3"/> {p.co2} CO₂e</span>
                    </div>

                    <div className="flex gap-2">
                      <button onClick={() => setSelectedProduct(p)} className="flex-1 bg-[#022C22] hover:bg-[#064E3B] text-white py-2 rounded-xl font-bold text-xs transition-colors flex items-center justify-center">
                        View Details
                      </button>
                      <button 
                        onClick={() => toggleCompareItem(p)}
                        className={`flex-1 py-2 rounded-xl font-bold text-xs transition-colors flex items-center justify-center border ${
                          compareItems?.some(item => item.id === p.id) 
                            ? 'bg-emerald-50 border-emerald-600 text-emerald-700' 
                            : 'bg-white border-emerald-600 hover:bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        {compareItems?.some(item => item.id === p.id) ? 'Added' : 'Compare'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            </>
          ) : (
            <>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl md:text-3xl font-black text-slate-900">
                  Discover Sustainable Products
                </h2>
                <span className="text-emerald-600 font-bold text-sm cursor-pointer hover:underline flex items-center gap-1">View All Products &rarr;</span>
              </div>
              <p className="text-slate-500 font-medium mb-8 max-w-2xl">
                Start making a difference today. Here are some verified, high-impact sustainable products loved by our community.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {MOCK_PRODUCTS.slice(0, 4).map((p) => (
                  <div key={p.id} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-xl transition-shadow flex flex-col group relative">
                    <div className="flex justify-between items-start mb-3">
                      <span className="bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider">{p.badge}</span>
                      <Heart onClick={() => toggleSavedItem(p)} className={`w-5 h-5 cursor-pointer transition-colors ${savedItems?.some(item => item.id === p.id) ? 'text-red-500' : 'text-slate-300 hover:text-red-500'}`} fill={savedItems?.some(item => item.id === p.id) ? 'currentColor' : 'none'}/>
                    </div>
                    <div className="aspect-[4/3] w-full mb-4 bg-slate-50 rounded-xl overflow-hidden flex items-center justify-center relative">
                      <img 
                        src={p.image} 
                        alt={p.name} 
                        className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500" 
                        onError={(e) => { e.currentTarget.src = "/images/eco1.jpg"; e.currentTarget.onerror = null; }}
                      />
                    </div>
                    <h3 className="font-black text-slate-900 text-sm mb-1 leading-tight">{p.name}</h3>
                    <p className="text-xs text-slate-500 font-medium mb-3">{p.desc}</p>
                    
                    <div className="flex items-center justify-between mb-4 mt-auto">
                      <span className="font-black text-lg text-slate-900">₹ {p.price}</span>
                      <span className="text-emerald-600 font-bold text-xs flex items-center gap-1 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100"><Leaf className="w-3 h-3"/> {p.co2} CO₂e</span>
                    </div>

                    <div className="flex gap-2">
                      <button onClick={() => setSelectedProduct(p)} className="flex-1 bg-[#022C22] hover:bg-[#064E3B] text-white py-2 rounded-xl font-bold text-xs transition-colors flex items-center justify-center">
                        View Details
                      </button>
                      <button 
                        onClick={() => toggleCompareItem(p)}
                        className={`flex-1 py-2 rounded-xl font-bold text-xs transition-colors flex items-center justify-center border ${
                          compareItems?.some(item => item.id === p.id) 
                            ? 'bg-emerald-50 border-emerald-600 text-emerald-700' 
                            : 'bg-white border-emerald-600 hover:bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        {compareItems?.some(item => item.id === p.id) ? 'Added' : 'Compare'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Small Environmental Stats Row */}
              <div className="mt-8 flex flex-wrap gap-4 items-center justify-center">
                <div className="bg-[#E6F4EA] rounded-full px-4 py-2 flex items-center gap-2 text-sm font-bold text-[#065F46]">
                  <Leaf className="w-4 h-4"/> Over 12,000 kg CO₂e Saved
                </div>
                <div className="bg-[#EFF6FF] rounded-full px-4 py-2 flex items-center gap-2 text-sm font-bold text-blue-700">
                  <Recycle className="w-4 h-4"/> 5,000+ Products Recycled
                </div>
              </div>
            </>
          )}
        </section>

        {/* 3. Features Row */}
        <section className="py-12 border-y border-slate-200 my-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-slate-100">
            <div className="flex flex-col items-center p-6 cursor-pointer hover:-translate-y-1.5 transition-all bg-white border border-slate-200 rounded-3xl shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500 group" onClick={() => handleAction('search')} tabIndex={0}>
              <div className="text-[10px] font-black text-slate-400 tracking-wider mb-4">AI RECOMMENDATION</div>
              <div className="w-20 h-20 rounded-full flex items-center justify-center mb-5 overflow-hidden border border-slate-100 group-hover:shadow-md transition-all">
                <img src="/images/icon_recommendations.jpg" alt="AI Recommendations" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-3">AI Product Recommendations</h3>
              <p className="text-sm text-slate-500 font-medium mb-5">Find the best eco-friendly options for your needs.</p>
              <div className="text-emerald-600 font-bold text-sm uppercase tracking-wider flex items-center gap-1 group-hover:text-emerald-700">Find Options &rarr;</div>
            </div>
            <div className="flex flex-col items-center p-6 cursor-pointer hover:-translate-y-1.5 transition-all bg-white border border-slate-200 rounded-3xl shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500 group" onClick={() => handleAction('calculator')} tabIndex={0}>
              <div className="text-[10px] font-black text-slate-400 tracking-wider mb-4">PRODUCT IMPACT ANALYSIS</div>
              <div className="w-20 h-20 rounded-full flex items-center justify-center mb-5 overflow-hidden border border-slate-100 group-hover:shadow-md transition-all">
                <img src="/images/icon_calculator.jpg" alt="Impact Analysis" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-3">Carbon Footprint Calculator</h3>
              <p className="text-sm text-slate-500 font-medium mb-5">Understand a product’s estimated carbon impact before you buy.</p>
              <div className="text-emerald-600 font-bold text-sm uppercase tracking-wider flex items-center gap-1 group-hover:text-emerald-700">Calculate Impact &rarr;</div>
            </div>
            <div className="flex flex-col items-center p-6 cursor-pointer hover:-translate-y-1.5 transition-all bg-white border border-slate-200 rounded-3xl shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-purple-500 group" onClick={() => handleAction('simulator')} tabIndex={0}>
              <div className="text-[10px] font-black text-slate-400 tracking-wider mb-4">INTERACTIVE SIMULATION</div>
              <div className="w-20 h-20 rounded-full flex items-center justify-center mb-5 overflow-hidden border border-slate-100 group-hover:shadow-md transition-all">
                <img src="/images/icon_simulator.jpg" alt="Interactive Simulation" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-3">What-If Impact Simulator</h3>
              <p className="text-sm text-slate-500 font-medium mb-5">Explore how different buying choices affect cost, durability, and estimated emissions.</p>
              <div className="text-purple-600 font-bold text-sm uppercase tracking-wider flex items-center gap-1 group-hover:text-purple-700">Explore Scenarios &rarr;</div>
            </div>
            <div className="flex flex-col items-center p-6 cursor-pointer hover:-translate-y-1.5 transition-all bg-white border border-slate-200 rounded-3xl shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-rose-500 group" onClick={() => handleAction('greenclaim')} tabIndex={0}>
              <div className="text-[10px] font-black text-slate-400 tracking-wider mb-4">CLAIM VERIFICATION</div>
              <div className="w-20 h-20 rounded-full flex items-center justify-center mb-5 overflow-hidden border border-slate-100 group-hover:shadow-md transition-all">
                <img src="/images/eco1.jpg" alt="Claim Verification" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-3">GreenClaim Checker</h3>
              <p className="text-sm text-slate-500 font-medium mb-5">Find genuine eco-friendly brands and avoid greenwashing.</p>
              <div className="text-rose-600 font-bold text-sm uppercase tracking-wider flex items-center gap-1 group-hover:text-rose-700">Check a Claim &rarr;</div>
            </div>
          </div>
        </section>

        {/* 4. Bottom Section: Products & Dashboard */}
        <section className="py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Featured Picks */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-black text-slate-900">Featured Sustainable Picks</h2>
              <span className="text-emerald-600 font-bold text-sm cursor-pointer hover:underline" onClick={() => onNavigate('shopSmart')}>View All &rarr;</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {MOCK_PRODUCTS.slice(0, 3).map((p) => (
                <div key={p.id} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col hover:shadow-lg transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <span className="bg-[#E6F4EA] text-[#065F46] px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">{p.badge}</span>
                    <Heart 
                      className={`w-5 h-5 cursor-pointer transition-colors ${savedItems?.some(s => s.id === p.id) ? 'text-red-500 fill-red-500' : 'text-slate-400 hover:text-red-500'}`} 
                      onClick={() => toggleSavedItem(p)}
                    />
                  </div>
                  <div className="flex-1 flex justify-center items-center py-4 cursor-pointer relative overflow-hidden group" onClick={() => setSelectedProduct(p)}>
                    <img src={p.image} alt={p.name} className="max-h-32 object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h4 className="font-black text-slate-900 line-clamp-1">{p.name}</h4>
                  <p className="text-xs text-slate-500 font-medium mb-3 line-clamp-1">{p.desc}</p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-black text-lg">₹ {p.price}</span>
                    <span className="text-emerald-600 font-bold text-xs flex items-center gap-1"><Leaf className="w-3 h-3"/> {p.co2} CO₂e</span>
                  </div>
                  <button onClick={() => setSelectedProduct(p)} className="w-full bg-[#064E3B] hover:bg-[#022C22] text-white py-2.5 rounded-xl font-bold text-sm transition-colors">View Details &rarr;</button>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1 bg-[#EAF5EC] rounded-3xl p-8 flex flex-col relative overflow-hidden">
            <h3 className="text-xl font-black text-[#064E3B] mb-1">Your Carbon Impact</h3>
            <p className="text-sm text-[#14532D] mb-8 font-medium">Track your choices. Make a difference.</p>
            
            <div className="flex items-center gap-6 mb-8 relative z-10">
              <div className="w-32 h-32 rounded-full border-[10px] border-[#064E3B] border-r-[#A7F3D0] flex flex-col items-center justify-center bg-white shadow-lg shrink-0">
                <Leaf className="w-6 h-6 text-[#064E3B] mb-1" fill="currentColor"/>
                <span className="text-xl font-black text-slate-900 leading-tight">
                  {savedItems && savedItems.length > 0 ? (savedItems.reduce((acc, item) => acc + parseFloat(item.co2), 0) * 1.5).toFixed(1) : "0.0"} kg
                </span>
                <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider">CO₂e saved</span>
              </div>
              <div className="flex flex-col gap-6">
                <div>
                  <div className="flex items-center gap-2 text-slate-600 text-xs font-bold mb-1"><ShoppingBag className="w-4 h-4"/> Saved Items</div>
                  <div className="text-lg font-black text-slate-900">{savedItems?.length || 0}</div>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-slate-600 text-xs font-bold mb-1"><Leaf className="w-4 h-4"/> Emissions Saved</div>
                  <div className="text-lg font-black text-emerald-600">{savedItems && savedItems.length > 0 ? (savedItems.reduce((acc, item) => acc + parseFloat(item.co2), 0) * 1.5).toFixed(1) : "0.0"} kg</div>
                </div>
              </div>
            </div>

            <button onClick={() => onNavigate('dashboard')} className="w-full bg-[#022C22] hover:bg-[#064E3B] text-white py-4 rounded-xl font-bold transition-colors mt-auto relative z-10 shadow-sm flex justify-center items-center gap-2">
              View Full Report &rarr;
            </button>
            <Leaf className="absolute -bottom-10 -right-10 w-48 h-48 text-[#D1FAE5] opacity-50 z-0" fill="currentColor" />
          </div>

        </section>

        {/* 5. Footer Banner */}
        <div className="mt-8 bg-[#022C22] rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <Leaf className="absolute -left-10 -top-10 w-32 h-32 text-emerald-800 opacity-50 transform rotate-45" fill="currentColor"/>
          <div className="flex items-center gap-6 relative z-10">
            <div className="bg-[#E6F4EA] p-4 rounded-full text-emerald-800 hidden sm:block"><Leaf className="w-8 h-8" fill="currentColor"/></div>
            <div>
              <h3 className="text-2xl font-black text-white mb-2">Small choices. Big impact.</h3>
              <p className="text-emerald-100 font-medium">Let's build a cleaner, greener tomorrow together.</p>
            </div>
          </div>
          <button onClick={() => onNavigate('shopSmart')} className="bg-[#E6F4EA] hover:bg-white text-[#022C22] px-8 py-4 rounded-xl font-bold whitespace-nowrap transition-colors relative z-10 shadow-sm flex items-center justify-center gap-2">
            Start Shopping &rarr;
          </button>
        </div>

      </main>

      {/* Product Details Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={() => setSelectedProduct(null)}></div>
          <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative z-10 flex flex-col md:flex-row shadow-2xl animate-in fade-in zoom-in duration-300">
            {/* Left side: Image */}
            <div className="md:w-2/5 bg-slate-50 p-8 flex items-center justify-center relative min-h-[300px]">
              <span className="absolute top-6 left-6 bg-white shadow-sm text-emerald-700 px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider z-10 border border-slate-100">{selectedProduct.badge}</span>
              <img src={selectedProduct.image} alt={selectedProduct.name} className="max-w-full max-h-[400px] object-contain mix-blend-multiply hover:scale-110 transition-transform duration-500" />
            </div>
            
            {/* Right side: Details */}
            <div className="md:w-3/5 p-8 md:p-10 flex flex-col">
              <button onClick={() => setSelectedProduct(null)} className="absolute top-6 right-6 w-10 h-10 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-full flex items-center justify-center transition-colors font-bold text-xl">&times;</button>
              
              <div className="mb-2 text-sm font-bold text-emerald-600 flex items-center gap-2">
                <span className="px-2 py-0.5 bg-emerald-50 rounded text-[10px] uppercase border border-emerald-100">{selectedProduct.category}</span>
                <span className="text-slate-400">•</span>
                <span>{selectedProduct.brand}</span>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-tight mb-4">{selectedProduct.name}</h2>
              
              <div className="flex items-center gap-6 mb-6">
                <div className="flex items-center gap-2 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100">
                  <Leaf className="w-5 h-5 text-emerald-600" />
                  <div>
                    <div className="text-[10px] text-emerald-600 font-bold uppercase">Eco-Score</div>
                    <div className="font-black text-slate-900 text-lg leading-none">{selectedProduct.ecoScore}<span className="text-sm text-slate-500 font-medium">/100</span></div>
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-black text-slate-900">₹{selectedProduct.price}</div>
                  <div className="text-xs font-bold text-slate-500">Free Shipping</div>
                </div>
              </div>

              <p className="text-slate-600 font-medium mb-8 leading-relaxed">
                {selectedProduct.desc}. This product is carefully vetted to ensure maximum sustainability. By choosing this over conventional alternatives, you are actively reducing your carbon footprint and supporting ethical manufacturing practices that protect our environment.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-slate-50 p-4 rounded-2xl flex items-start gap-3 border border-slate-100">
                  <div className="bg-white p-2 rounded-lg shadow-sm text-emerald-600"><Recycle className="w-5 h-5"/></div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Carbon Savings</h4>
                    <p className="text-xs text-slate-500 font-medium">Saves {selectedProduct.co2} compared to normal items.</p>
                  </div>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl flex items-start gap-3 border border-slate-100">
                  <div className="bg-white p-2 rounded-lg shadow-sm text-emerald-600"><ShieldCheck className="w-5 h-5"/></div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Verified Green</h4>
                    <p className="text-xs text-slate-500 font-medium">100% authentically sustainable.</p>
                  </div>
                </div>
              </div>

              <div className="mt-auto flex gap-4">
                <button 
                  onClick={() => {
                    addToCart(selectedProduct);
                    setAddedToCart(true);
                    setTimeout(() => setAddedToCart(false), 2000);
                  }}
                  className={`flex-1 py-4 rounded-2xl font-bold text-sm transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2 ${addedToCart ? 'bg-emerald-600 text-white' : 'bg-[#022C22] hover:bg-[#064E3B] text-white'}`}>
                  <ShoppingBag className="w-5 h-5"/> {addedToCart ? 'Added to Cart!' : `Add to Cart - ₹${selectedProduct.price}`}
                </button>
                <button 
                  onClick={() => toggleSavedItem(selectedProduct)}
                  className={`w-14 h-14 border border-slate-200 rounded-2xl flex items-center justify-center transition-all ${savedItems?.some(item => item.id === selectedProduct.id) ? 'bg-red-50 text-red-500 border-red-100' : 'bg-slate-100 hover:bg-red-50 text-slate-400 hover:text-red-500'}`}>
                  <Heart className="w-6 h-6" fill={savedItems?.some(item => item.id === selectedProduct.id) ? 'currentColor' : 'none'}/>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Compare Sticky Bar */}
      {compareItems && compareItems.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] p-4 z-50 animate-in slide-in-from-bottom-full duration-300 flex items-center justify-between px-8">
          <div className="flex items-center gap-4">
            <div className="bg-emerald-100 text-emerald-800 font-black rounded-full w-8 h-8 flex items-center justify-center text-sm">{compareItems.length}</div>
            <span className="font-bold text-slate-800 hidden sm:inline">Products selected for comparison</span>
          </div>
          <div className="flex gap-4">
            <button onClick={clearCompare} className="text-slate-500 font-bold text-sm hover:text-slate-800 transition-colors">Clear</button>
            <button 
              onClick={() => {
                setActiveTab('compare');
                onNavigate('compare');
              }} 
              className="bg-[#022C22] hover:bg-[#064E3B] text-white px-6 py-2 rounded-xl font-bold text-sm transition-colors flex items-center gap-2"
            >
              <Scale className="w-4 h-4"/> Compare Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
