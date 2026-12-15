import React, { useEffect } from 'react';
import { fetchHealthStatus } from './services/api';
import useStore from './store/useStore';

// Components
import Header from './components/Header';
import SearchBox from './components/SearchBox';
import ComparisonCards from './components/ComparisonCards';
import CircularOptions from './components/CircularOptions';
import SimulatorPanel from './components/SimulatorPanel';
import GreenClaimAudit from './components/GreenClaimAudit';
import Home from './components/Home';
import ShopSmart from './components/ShopSmart';
import AnalysisDashboard from './components/AnalysisDashboard';
import About from './components/About';
import ProductCompare from './components/ProductCompare';
import AIRecommendations from './components/AIRecommendations';
import CarbonCalculator from './components/CarbonCalculator';
import EcoBuddyChat from './components/EcoBuddyChat';

function AppContent({ navigate }) {
  const { activeTab, setActiveTab, setHealthStatus } = useStore();
  const [currentPage, setCurrentPage] = React.useState(''); // Let hashchange set the initial state

  useEffect(() => {
    async function loadHealth() {
      try {
        const data = await fetchHealthStatus();
        setHealthStatus(data);
      } catch (err) {
        console.error('Failed to connect to backend', err);
      }
    }
    loadHealth();
  }, [setHealthStatus]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') || 'home';
      const pageRoutes = ['home', 'shopSmart', 'analysis', 'about', 'compare'];
      const toolRoutes = ['search', 'calculator', 'reuse', 'simulator', 'greenclaim'];

      if (pageRoutes.includes(hash)) {
        setCurrentPage(hash);
      } else if (toolRoutes.includes(hash)) {
        setCurrentPage('dashboard');
        setActiveTab(hash); // safe — no longer sets hash back
      } else {
        setCurrentPage('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Set initial route on mount
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [setActiveTab]);

  if (!currentPage) return null;

  if (currentPage === 'home') {
    return <Home onGetStarted={() => navigate('dashboard')} onNavigate={navigate} />;
  }

  if (currentPage === 'shopSmart') {
    return <ShopSmart onNavigate={navigate} />;
  }

  if (currentPage === 'analysis') {
    return <AnalysisDashboard onNavigate={navigate} />;
  }

  if (currentPage === 'about') {
    return <About onNavigate={navigate} />;
  }

  if (currentPage === 'compare' || activeTab === 'compare') {
    return <ProductCompare onNavigate={navigate} />;
  }

  if (activeTab === 'search') {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
        <Header />
        <AIRecommendations />
      </div>
    );
  }

  if (activeTab === 'calculator') {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
        <Header />
        <CarbonCalculator onNavigate={navigate} />
      </div>
    );
  }

  if (activeTab === 'simulator') {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
        <Header />
        <SimulatorPanel onNavigate={navigate} />
      </div>
    );
  }

  if (activeTab === 'greenclaim') {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
        <Header />
        <GreenClaimAudit onNavigate={navigate} />
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 max-w-5xl mx-auto space-y-8 bg-slate-950 text-slate-100 font-sans">
      <Header />

      {/* TAB NAVIGATION */}
      <div className="flex border-b border-slate-800 text-sm font-medium overflow-x-auto custom-scrollbar pb-1">
        <button 
          onClick={() => navigate('compare')}
          className={`pb-3 px-6 border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'compare' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Product Comparison
        </button>
        <button 
          onClick={() => navigate('reuse')}
          className={`pb-3 px-6 border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'reuse' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Buy-or-Reuse Intelligence
        </button>
        <button 
          onClick={() => navigate('simulator')}
          className={`pb-3 px-6 border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'simulator' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Impact Simulator
        </button>
        <button 
          onClick={() => navigate('greenclaim')}
          className={`pb-3 px-6 border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'greenclaim' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          GreenClaim Checker
        </button>
      </div>

      {/* DYNAMIC CONTENT PANELS */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
        {activeTab === 'compare' && <ComparisonCards />}
        {activeTab === 'reuse' && <CircularOptions />}
      </div>
    </div>
  );
}

export default function App() {
  const navigate = (path) => {
    window.location.hash = path;
  };

  return (
    <>
      <AppContent navigate={navigate} />
      <EcoBuddyChat onNavigate={navigate} />
    </>
  );
}
