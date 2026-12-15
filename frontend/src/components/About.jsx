import React from 'react';
import { 
  Leaf, Search, Bell, ChevronDown, ShoppingBag, BarChart2, ShieldCheck, Cpu, 
  ArrowRight, Globe, Battery, CheckCircle2, AlertTriangle, Layers
} from 'lucide-react';

export default function About({ onNavigate }) {
  // Common Nav component to keep things DRY
  const Nav = () => (
    <nav className="flex items-center justify-between px-8 py-5 bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
        <Leaf className="w-8 h-8 text-[#14532D]" fill="currentColor" />
        <span className="text-2xl font-extrabold text-slate-900 tracking-tight">EcoChoice <span className="text-emerald-600">AI</span></span>
      </div>
      <div className="hidden lg:flex items-center gap-8 text-sm font-bold text-slate-600">
        <span className="cursor-pointer hover:text-emerald-600" onClick={() => onNavigate('home')}>Home</span>
        <span className="cursor-pointer hover:text-emerald-600" onClick={() => onNavigate('shopSmart')}>Shop Smart</span>
        <span className="cursor-pointer hover:text-emerald-600" onClick={() => onNavigate('analysis')}>Analysis</span>
        <span className="text-emerald-700 border-b-2 border-emerald-600 pb-1">About</span>
      </div>
      <div className="flex items-center gap-5">
        <Search className="w-5 h-5 text-slate-600 cursor-pointer hover:text-emerald-600" onClick={() => onNavigate('shopSmart')} />
        <div className="relative">
          <Bell className="w-5 h-5 text-slate-600 cursor-pointer hover:text-emerald-600" />
          <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></div>
        </div>
        <div className="flex items-center gap-2 cursor-pointer border border-slate-100 p-1.5 pr-3 rounded-full hover:bg-slate-50 transition-colors">
          <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-800 font-bold text-xs">
            AS
          </div>
          <span className="text-sm font-bold text-slate-700">Hello, Alex</span>
          <ChevronDown className="w-4 h-4 text-slate-400" />
        </div>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans flex flex-col">
      <Nav />
      
      {/* 2. HERO SECTION */}
      <section className="max-w-[1200px] mx-auto px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative">
        <div className="space-y-6 animate-fade-in-up z-10 relative">
          <div className="inline-flex items-center gap-2 bg-[#D1FAE5] text-[#065F46] px-3 py-1 rounded-full text-[11px] font-extrabold tracking-wider uppercase shadow-sm">
            About EcoChoice AI
          </div>
          <h1 className="text-[36px] md:text-[44px] lg:text-[56px] font-[800] text-slate-900 tracking-tight leading-[1.05]">
            Make Better<br className="hidden lg:block"/> Choices for a <br className="hidden lg:block"/><span className="text-emerald-600">Greener Tomorrow.</span>
          </h1>
          <p className="text-base md:text-lg text-slate-600 font-medium leading-[1.6] max-w-[560px]">
            EcoChoice AI helps people make more informed shopping decisions by exploring sustainable products, comparing alternatives, understanding environmental impact, and identifying potentially misleading green claims.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button 
              onClick={() => onNavigate('shopSmart')}
              className="bg-[#14532D] hover:bg-[#064E3B] text-white px-7 py-3 rounded-full font-bold shadow-md transition-all flex items-center gap-2 text-sm"
            >
              Explore Sustainable Products <ArrowRight className="w-4 h-4" />
            </button>
            <button 
              onClick={() => {
                document.getElementById('features').scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-white border-2 border-slate-200 text-slate-700 hover:border-emerald-600 hover:text-emerald-700 px-7 py-3 rounded-full font-bold transition-colors text-sm"
            >
              Explore Our Features
            </button>
          </div>
        </div>
        <div className="relative z-0 mt-8 lg:mt-0">
          {/* Aesthetic composition instead of just a raw image */}
          <div className="absolute inset-0 bg-emerald-100 rounded-full blur-3xl opacity-50 transform -translate-x-10 translate-y-10"></div>
          <img 
            src="/images/product_10_backpack_1791532075766.jpg" 
            alt="Sustainable materials" 
            className="relative z-10 w-full h-[400px] lg:h-[480px] object-cover rounded-[32px] shadow-xl border-4 border-white"
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800'; }}
          />
          {/* Floating badge */}
          <div className="absolute -bottom-6 -left-2 md:-left-6 z-20 bg-white p-3 md:p-4 rounded-2xl shadow-lg flex items-center gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-[#D1FAE5] rounded-full flex items-center justify-center">
              <Globe className="w-5 h-5 md:w-6 md:h-6 text-[#059669]" />
            </div>
            <div>
              <p className="font-extrabold text-slate-900 text-xs md:text-sm">100% Eco-Focused</p>
              <p className="text-[10px] md:text-xs text-slate-500 font-medium">Data-driven choices</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PROJECT MISSION */}
      <section className="bg-white py-16 lg:py-20 border-t border-slate-100 relative z-10">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <h2 className="text-[32px] md:text-[38px] font-extrabold text-slate-900 tracking-tight">Why EcoChoice AI Exists</h2>
            <p className="text-slate-600 font-medium leading-[1.6]">
              Shopping decisions often focus on price, popularity, and convenience. Understanding durability, materials, packaging, and environmental impact can be much harder. EcoChoice AI brings these considerations together to help users explore more informed alternatives.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <div className="bg-[#F8FAFC] p-8 rounded-[24px] border border-slate-100 flex flex-col items-start text-left hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-[#D1FAE5] text-[#059669] rounded-full flex items-center justify-center mb-6">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Shop With Awareness</h3>
              <p className="text-slate-600 font-medium text-sm leading-[1.6]">
                Explore products and understand their available sustainability information.
              </p>
            </div>
            <div className="bg-[#F8FAFC] p-8 rounded-[24px] border border-slate-100 flex flex-col items-start text-left hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-[#DBEAFE] text-[#2563EB] rounded-full flex items-center justify-center mb-6">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Compare Before You Buy</h3>
              <p className="text-slate-600 font-medium text-sm leading-[1.6]">
                Compare product prices, materials, durability, and estimated environmental impact using comparable available data.
              </p>
            </div>
            <div className="bg-[#F8FAFC] p-8 rounded-[24px] border border-slate-100 flex flex-col items-start text-left hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-[#FEF3C7] text-[#D97706] rounded-full flex items-center justify-center mb-6">
                <BarChart2 className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Understand Your Impact</h3>
              <p className="text-slate-600 font-medium text-sm leading-[1.6]">
                Explore carbon-footprint estimates and identify opportunities to reduce waste and make thoughtful purchasing decisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CORE FEATURES */}
      <section id="features" className="py-16 lg:py-20 bg-[#F0FDF4]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-[32px] md:text-[38px] font-extrabold text-[#064E3B] tracking-tight mb-2">Core Features</h2>
            <p className="text-[#059669] font-medium">Tools to help you navigate sustainable choices</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-7 lg:p-8 rounded-[24px] shadow-sm border border-emerald-50 flex flex-col">
              <h3 className="text-[21px] font-bold text-slate-900 mb-2">Smart Sustainable Shopping</h3>
              <p className="text-slate-600 font-medium text-[16px] leading-[1.5] mb-5 flex-1">
                Help users discover products using supported categories, search, filters, and product information.
              </p>
              <button onClick={() => onNavigate('shopSmart')} className="text-[#059669] font-bold text-sm flex items-center gap-1 hover:text-[#064E3B] mt-auto">
                Explore Products <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-white p-7 lg:p-8 rounded-[24px] shadow-sm border border-emerald-50 flex flex-col">
              <h3 className="text-[21px] font-bold text-slate-900 mb-2">AI Product Recommendations</h3>
              <p className="text-slate-600 font-medium text-[16px] leading-[1.5] mb-5 flex-1">
                Help users discover products matching their preferences and budget, using the recommendation functionality available in the project.
              </p>
              <button onClick={() => onNavigate('search')} className="text-[#059669] font-bold text-sm flex items-center gap-1 hover:text-[#064E3B] mt-auto">
                Get Recommendations <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-white p-7 lg:p-8 rounded-[24px] shadow-sm border border-emerald-50 flex flex-col">
              <h3 className="text-[21px] font-bold text-slate-900 mb-2">Product Comparison</h3>
              <p className="text-slate-600 font-medium text-[16px] leading-[1.5] mb-5 flex-1">
                Compare selected products side by side using available price, material, durability, packaging, and emissions data.
              </p>
              <button onClick={() => onNavigate('compare')} className="text-[#059669] font-bold text-sm flex items-center gap-1 hover:text-[#064E3B] mt-auto">
                Compare Products <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-white p-7 lg:p-8 rounded-[24px] shadow-sm border border-emerald-50 flex flex-col">
              <h3 className="text-[21px] font-bold text-slate-900 mb-2">Carbon Footprint Calculator</h3>
              <p className="text-slate-600 font-medium text-[16px] leading-[1.5] mb-5 flex-1">
                Estimate environmental impact using documented calculation methods and available lifecycle data.
              </p>
              <button onClick={() => onNavigate('calculator')} className="text-[#059669] font-bold text-sm flex items-center gap-1 hover:text-[#064E3B] mt-auto">
                Calculate Impact <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-white p-7 lg:p-8 rounded-[24px] shadow-sm border border-emerald-50 flex flex-col">
              <h3 className="text-[21px] font-bold text-slate-900 mb-2">What-If Impact Simulator</h3>
              <p className="text-slate-600 font-medium text-[16px] leading-[1.5] mb-5 flex-1">
                Explore how purchasing, repairing, reusing, or selecting more durable alternatives may affect estimated cost and emissions.
              </p>
              <button onClick={() => onNavigate('simulator')} className="text-[#059669] font-bold text-sm flex items-center gap-1 hover:text-[#064E3B] mt-auto">
                Explore Scenarios <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-white p-7 lg:p-8 rounded-[24px] shadow-sm border border-emerald-50 flex flex-col">
              <h3 className="text-[21px] font-bold text-slate-900 mb-2">GreenClaim Checker</h3>
              <p className="text-slate-600 font-medium text-[16px] leading-[1.5] mb-5 flex-1">
                Assess environmental claims, examine available evidence, and identify information requiring further verification.
              </p>
              <button onClick={() => onNavigate('greenclaim')} className="text-[#059669] font-bold text-sm flex items-center gap-1 hover:text-[#064E3B] mt-auto">
                Check a Claim <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <h2 className="text-[32px] md:text-[38px] font-extrabold text-slate-900 tracking-tight text-center mb-12">How It Works</h2>
          <div className="flex flex-col md:flex-row justify-between gap-8 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-6 left-10 right-10 h-0.5 bg-slate-100 z-0"></div>
            
            {[
              { title: "Tell Us What You Need", desc: "Search for a product or enter your preferences and budget." },
              { title: "Explore Your Options", desc: "Discover relevant products and available sustainability information." },
              { title: "Compare the Trade-Offs", desc: "Review price, durability, materials, and environmental estimates." },
              { title: "Make an Informed Choice", desc: "Use the available evidence to choose an option that suits your needs." }
            ].map((step, i) => (
              <div key={i} className="flex-1 relative z-10 bg-white pt-2 md:pt-0">
                <div className="w-12 h-12 bg-emerald-600 text-white font-black text-lg rounded-full flex items-center justify-center mb-6 shadow-md border-4 border-white mx-auto md:mx-0">
                  {i + 1}
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2 text-center md:text-left">{step.title}</h3>
                <p className="text-sm text-slate-500 font-medium leading-relaxed text-center md:text-left">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR SUSTAINABILITY APPROACH */}
      <section className="bg-slate-900 text-slate-50 py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="max-w-2xl mb-16">
            <h2 className="text-4xl font-extrabold tracking-tight mb-6">Transparency Over Greenwashing</h2>
            <p className="text-slate-400 font-medium text-lg leading-relaxed">
              EcoChoice AI aims to make sustainability information easier to understand without presenting uncertain claims as proven facts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-800 p-8 rounded-3xl">
              <ShieldCheck className="w-8 h-8 text-emerald-400 mb-6" />
              <h3 className="text-lg font-bold text-white mb-3">Evidence Matters</h3>
              <p className="text-slate-400 text-sm font-medium leading-relaxed">
                Show the sources and limitations behind environmental claims where available.
              </p>
            </div>
            <div className="bg-slate-800 p-8 rounded-3xl">
              <BarChart2 className="w-8 h-8 text-blue-400 mb-6" />
              <h3 className="text-lg font-bold text-white mb-3">Estimates Need Context</h3>
              <p className="text-slate-400 text-sm font-medium leading-relaxed">
                Clearly distinguish estimates from measured or independently verified information.
              </p>
            </div>
            <div className="bg-slate-800 p-8 rounded-3xl">
              <Layers className="w-8 h-8 text-amber-400 mb-6" />
              <h3 className="text-lg font-bold text-white mb-3">Better Choices Have Trade-Offs</h3>
              <p className="text-slate-400 text-sm font-medium leading-relaxed">
                Consider price, useful life, repairability, materials, and impact rather than relying on one score alone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TECHNOLOGY AND PROJECT OVERVIEW */}
      <section className="py-24 bg-white border-b border-slate-100">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-6">Built With AI and Sustainable Thinking</h2>
            <p className="text-slate-600 font-medium leading-relaxed mb-8">
              The platform combines product discovery, data analysis, recommendation logic, and sustainability information powered by modern web technologies.
            </p>
            <div className="flex flex-wrap gap-3">
              {['React', 'Tailwind CSS', 'Vite', 'FastAPI', 'Python', 'Zustand', 'Recharts', 'Lucide Icons'].map(tech => (
                <div key={tech} className="bg-slate-100 text-slate-700 px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2">
                  <Cpu className="w-4 h-4" /> {tech}
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#F8FAFC] rounded-3xl p-8 border border-slate-100">
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium text-sm">State-of-the-art Single Page Application (SPA) architecture</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium text-sm">Centralized state management for seamless cross-feature interaction</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium text-sm">Asynchronous Python backend processing requests and serving robust data models</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 8. PROJECT GOALS */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="bg-emerald-600 rounded-[3rem] p-10 lg:p-16 text-white grid grid-cols-1 md:grid-cols-2 gap-12 relative overflow-hidden">
            <div className="absolute -right-20 -top-20 w-96 h-96 bg-emerald-500 rounded-full opacity-50 blur-3xl"></div>
            
            <div className="relative z-10">
              <h2 className="text-4xl lg:text-5xl font-black tracking-tight mb-6 leading-tight">Small Choices.<br/>Meaningful Progress.</h2>
              <p className="text-emerald-100 text-lg font-medium">EcoChoice AI focuses on pragmatic steps towards sustainability without greenwashing.</p>
            </div>
            
            <div className="relative z-10 flex flex-col justify-center gap-5">
              {[
                "Help users discover alternatives to unnecessary purchases.",
                "Encourage repair, reuse, and longer product lifetimes where appropriate.",
                "Improve understanding of environmental claims.",
                "Make product comparisons easier.",
                "Help users interpret environmental estimates responsibly."
              ].map((goal, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Leaf className="w-5 h-5 text-emerald-300 shrink-0" fill="currentColor" />
                  <span className="font-bold text-sm lg:text-base">{goal}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. CALL TO ACTION */}
      <section className="py-24 bg-[#14532D] text-center">
        <div className="max-w-2xl mx-auto px-6 space-y-8">
          <h2 className="text-4xl font-extrabold text-white tracking-tight">Ready to Make a More Informed Choice?</h2>
          <p className="text-[#A7F3D0] text-lg font-medium">
            Explore sustainable products, compare your options, and discover the information behind your next purchase.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button 
              onClick={() => onNavigate('shopSmart')}
              className="bg-white hover:bg-slate-50 text-[#14532D] px-8 py-4 rounded-full font-bold shadow-xl transition-all"
            >
              Start Shopping
            </button>
            <button 
              onClick={() => onNavigate('compare')}
              className="bg-transparent border-2 border-[#34D399] text-[#34D399] hover:bg-[#34D399] hover:text-[#064E3B] px-8 py-4 rounded-full font-bold transition-all"
            >
              Compare Products
            </button>
          </div>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="bg-white py-12 border-t border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
              <Leaf className="w-6 h-6 text-[#14532D]" fill="currentColor" />
              <span className="text-xl font-extrabold text-slate-900 tracking-tight">EcoChoice <span className="text-emerald-600">AI</span></span>
            </div>
            <p className="text-sm text-slate-500 font-medium">Helping you make informed, sustainable shopping decisions.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-sm font-bold text-slate-600">
            <span className="cursor-pointer hover:text-emerald-600" onClick={() => onNavigate('home')}>Home</span>
            <span className="cursor-pointer hover:text-emerald-600" onClick={() => onNavigate('shopSmart')}>Shop Smart</span>
            <span className="cursor-pointer hover:text-emerald-600" onClick={() => onNavigate('analysis')}>Analysis</span>
            <span className="cursor-pointer hover:text-emerald-600" onClick={() => onNavigate('about')}>About</span>
            <span className="cursor-pointer hover:text-emerald-600" onClick={() => onNavigate('compare')}>Compare Products</span>
          </div>
        </div>
        <div className="max-w-[1200px] mx-auto px-6 mt-12 text-center border-t border-slate-100 pt-8">
          <p className="text-xs text-slate-400 font-medium">&copy; {new Date().getFullYear()} EcoChoice AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
