import React, { useState } from 'react';
import { 
  Leaf, Search, Bell, ChevronDown, ArrowDown, ArrowUp, Calendar, ArrowRight, Lightbulb, BarChart2, Recycle, Star
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell 
} from 'recharts';
import useStore from '../store/useStore';

const trendData = [
  { name: 'Jan', current: 6.2, average: 8.0 },
  { name: 'Feb', current: 4.5, average: 6.5 },
  { name: 'Mar', current: 3.6, average: 5.8 },
  { name: 'Apr', current: 2.8, average: 4.6 },
  { name: 'May', current: 2.1, average: 3.2 }
];

const categoryData = [
  { name: 'Bottles & Containers', value: 32, color: '#047857' },
  { name: 'Clothing & Footwear', value: 24, color: '#10B981' },
  { name: 'Electronics', value: 18, color: '#34D399' },
  { name: 'Home & Kitchen', value: 14, color: '#6EE7B7' },
  { name: 'Others', value: 12, color: '#A7F3D0' }
];

export default function AnalysisDashboard({ onNavigate }) {
  const { savedItems } = useStore();
  const [period, setPeriod] = useState('This Month');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Dynamic calculations based on savedItems (for demonstration realism)
  const totalItems = savedItems?.length || 0;
  const calculatedCO2e = (savedItems?.reduce((acc, item) => acc + parseFloat(item.co2), 0) * 1.5 || 0).toFixed(1);
  // Estimate some savings based on total items
  const moneySaved = totalItems * 350; 
  const reusedCount = totalItems > 0 ? Math.max(1, Math.floor(totalItems * 0.7)) : 0;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans pb-16 relative">
      {/* Subtle background glow for premium feel */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-emerald-50/50 to-transparent pointer-events-none"></div>

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
          <Leaf className="w-8 h-8 text-[#14532D]" fill="currentColor" />
          <span className="text-2xl font-extrabold text-slate-900 tracking-tight">EcoChoice <span className="text-emerald-600">AI</span></span>
        </div>
        <div className="hidden lg:flex items-center gap-8 text-sm font-bold text-slate-600">
          <span className="cursor-pointer hover:text-emerald-600" onClick={() => onNavigate('home')}>Home</span>
          <span className="cursor-pointer hover:text-emerald-600" onClick={() => onNavigate('shopSmart')}>Shop Smart</span>
          <span className="text-emerald-700 border-b-2 border-emerald-600 pb-1">Analysis</span>
          <span className="cursor-pointer hover:text-emerald-600" onClick={() => onNavigate('about')}>About</span>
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

      <main className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-10 mt-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#D1FAE5] text-[#065F46] px-3 py-1 rounded-full text-xs font-bold mb-4">
              <span className="opacity-70">❖</span> Your Sustainability Report
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">Analysis</h1>
            <p className="text-slate-500 font-medium max-w-md text-sm">
              See the impact of your choices. Track your progress towards a cleaner, greener tomorrow.
            </p>
          </div>
          
          <div className="relative">
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center justify-between gap-4 bg-white border border-slate-200 px-4 py-2.5 rounded-xl font-bold text-sm text-slate-700 shadow-sm hover:shadow-md transition-shadow min-w-[180px]"
            >
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-slate-400" />
                {period}
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>
            {isDropdownOpen && (
              <div className="absolute top-full right-0 mt-2 bg-white border border-slate-100 rounded-xl shadow-xl z-10 w-full overflow-hidden">
                {['This Month', 'Last Month', 'Last 3 Months', 'This Year'].map(p => (
                  <div 
                    key={p} 
                    className="px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-emerald-600 cursor-pointer"
                    onClick={() => { setPeriod(p); setIsDropdownOpen(false); }}
                  >
                    {p}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Card 1 */}
          <div className="bg-[#ECFDF5] border border-[#D1FAE5] rounded-3xl p-6 flex flex-col relative overflow-hidden group hover:shadow-md transition-all">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-emerald-700 rounded-full flex items-center justify-center shadow-sm">
                <Leaf className="w-5 h-5 text-white" fill="currentColor" />
              </div>
              <span className="font-bold text-[#064E3B] text-sm">Total CO₂e Saved</span>
            </div>
            <div className="flex items-end gap-3 mb-2">
              <span className="text-4xl font-black text-slate-900 tracking-tight">{calculatedCO2e > 0 ? calculatedCO2e : '12.5'} <span className="text-xl">kg</span></span>
              <span className="flex items-center text-sm font-bold text-emerald-600 mb-1"><ArrowDown className="w-4 h-4" /> 18%</span>
            </div>
            <p className="text-xs font-medium text-slate-500">vs. last month</p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#F0F9FF] border border-[#E0F2FE] rounded-3xl p-6 flex flex-col relative overflow-hidden group hover:shadow-md transition-all">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center shadow-sm">
                <span className="text-white font-black text-xl">₹</span>
              </div>
              <span className="font-bold text-blue-900 text-sm">Money Saved</span>
            </div>
            <div className="flex items-end gap-3 mb-2">
              <span className="text-4xl font-black text-slate-900 tracking-tight">₹ {moneySaved > 0 ? moneySaved.toLocaleString() : '2,350'}</span>
              <span className="flex items-center text-sm font-bold text-emerald-600 mb-1"><ArrowUp className="w-4 h-4" /> 22%</span>
            </div>
            <p className="text-xs font-medium text-slate-500">vs. last month</p>
          </div>

          {/* Card 3 */}
          <div className="bg-[#FFF7ED] border border-[#FFEDD5] rounded-3xl p-6 flex flex-col relative overflow-hidden group hover:shadow-md transition-all">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center shadow-sm">
                <Recycle className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-orange-900 text-sm">Products Reused/<br/>Recycled</span>
            </div>
            <div className="flex items-end gap-3 mb-2">
              <span className="text-4xl font-black text-slate-900 tracking-tight">{reusedCount > 0 ? reusedCount : '6'}</span>
              <span className="flex items-center text-sm font-bold text-emerald-600 mb-1"><ArrowUp className="w-4 h-4" /> 16%</span>
            </div>
            <p className="text-xs font-medium text-slate-500">vs. last month</p>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-[55%_44%] gap-6 mb-8 justify-between">
          {/* Line Chart */}
          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 flex flex-col relative h-[400px]">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
              <h3 className="text-lg font-black text-slate-900">Carbon Footprint Trend</h3>
              <div className="flex items-center gap-6 text-xs font-bold">
                <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>Your Impact</div>
                <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>Average</div>
              </div>
            </div>
            <div className="flex-1 w-full relative h-[280px] mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData} margin={{ top: 5, right: 30, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} tickFormatter={(val) => `${val} kg`} />
                  <RechartsTooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line type="monotone" dataKey="average" stroke="#cbd5e1" strokeWidth={3} dot={{ r: 4, fill: '#cbd5e1', strokeWidth: 0 }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="current" stroke="#10b981" strokeWidth={3} dot={{ r: 6, fill: '#10b981', strokeWidth: 0 }} activeDot={{ r: 8, stroke: '#fff', strokeWidth: 2 }} />
                </LineChart>
              </ResponsiveContainer>
              <div className="absolute top-[65%] right-[2%] bg-[#064E3B] text-white text-xs font-bold px-2 py-1 rounded shadow hidden lg:block">
                2.8 kg
              </div>
            </div>
          </div>

          {/* Pie Chart */}
          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 flex flex-col relative h-[400px]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-black text-slate-900">Impact by Category</h3>
              <span className="text-emerald-600 font-bold text-xs cursor-pointer hover:underline flex items-center gap-1">View Details <ArrowRight className="w-3 h-3" /></span>
            </div>
            <div className="flex-1 flex flex-col sm:flex-row items-center gap-8 justify-center mt-4">
              <div className="relative w-[220px] h-[220px] shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={65}
                      outerRadius={105}
                      paddingAngle={2}
                      dataKey="value"
                      stroke="none"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                {/* Center text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <Leaf className="w-4 h-4 text-[#064E3B] mb-0.5" fill="currentColor"/>
                  <span className="font-black text-slate-900 leading-tight text-sm">12.5 kg</span>
                  <span className="text-[9px] text-emerald-600 font-bold uppercase tracking-wide">CO₂e saved</span>
                </div>
              </div>
              
              {/* Legend */}
              <div className="flex flex-col gap-3 flex-1 w-full">
                {categoryData.map((item, i) => (
                  <div key={i} className="flex items-center justify-between text-xs font-bold">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="text-slate-600">{item.name}</span>
                    </div>
                    <span className="text-slate-900">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* AI Insights Row */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-amber-500" fill="currentColor" /> AI Insights
            </h3>
            <span className="text-emerald-600 font-bold text-xs cursor-pointer hover:underline flex items-center gap-1">View All <ArrowRight className="w-3 h-3" /></span>
          </div>
          
          <div className="flex flex-col gap-5">
            <div className="flex items-start gap-4 pb-5 border-b border-slate-100">
              <Leaf className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" fill="currentColor" />
              <p className="text-sm text-slate-600 font-medium">Your overall carbon footprint is <strong className="text-slate-800">18% lower</strong> than last month.</p>
            </div>
            
            <div className="flex items-start gap-4 pb-5 border-b border-slate-100">
              <BarChart2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <p className="text-sm text-slate-600 font-medium"><strong className="text-slate-800">Clothing & Footwear</strong> contributes the most to your impact.</p>
            </div>

            <div className="flex items-start gap-4 pb-5 border-b border-slate-100">
              <Recycle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <p className="text-sm text-slate-600 font-medium">You can save <strong className="text-slate-800">~2.1 kg CO₂e</strong> by choosing second-hand options for electronics.</p>
            </div>

            <div className="flex items-start gap-4">
              <Star className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" fill="currentColor" />
              <p className="text-sm text-slate-600 font-medium">Your eco-score has improved by <strong className="text-slate-800">20%</strong> this month!</p>
            </div>
          </div>
        </div>

        {/* New Section: Top Sustainable Choices */}
        <div className="mt-8">
          <h3 className="text-xl font-extrabold text-slate-900 mb-6">Your Top Sustainable Choices</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Example Card 1 */}
            <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-all">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                <img src="/images/product_10_backpack_1791532075766.jpg" className="w-full h-full object-cover" alt="Recycled Backpack" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Recycled Ocean Backpack</h4>
                <p className="text-xs text-slate-500 mb-2">Saved 4.5 kg CO₂e</p>
                <div className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
                  <Leaf className="w-3 h-3" /> Top Impact
                </div>
              </div>
            </div>

            {/* Example Card 2 */}
            <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-all">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                <img src="/images/product_1_bottle_1791531902629.jpg" className="w-full h-full object-cover" alt="Steel Bottle" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Stainless Steel Bottle</h4>
                <p className="text-xs text-slate-500 mb-2">Saved 2.1 kg CO₂e</p>
                <div className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
                  <Recycle className="w-3 h-3" /> Reusable
                </div>
              </div>
            </div>

            {/* Example Card 3 */}
            <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-all">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                <img src="/images/product_3_shirt_1791531928441.jpg" className="w-full h-full object-cover" alt="Organic Cotton Shirt" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Organic Cotton T-Shirt</h4>
                <p className="text-xs text-slate-500 mb-2">Saved 1.8 kg CO₂e</p>
                <div className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
                  <Star className="w-3 h-3" /> Great Value
                </div>
              </div>
            </div>

          </div>
        </div>

      </main>
    </div>
  );
}
