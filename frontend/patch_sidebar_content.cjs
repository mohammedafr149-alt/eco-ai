const fs = require('fs');
const path = './src/components/ShopSmart.jsx';
let content = fs.readFileSync(path, 'utf8');

const mainStart = content.indexOf('<main');
const mainEnd = content.indexOf('</main>') + 7;

const beforeMain = content.slice(0, mainStart);
const mainContent = content.slice(mainStart, mainEnd);
const afterMain = content.slice(mainEnd);

// Wrap the current main content inside a condition for 'shop'
const newMainContent = `
        <main className="flex-1 flex flex-col gap-8 min-w-0">
          {sidebarTab === 'shop' && (
            <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              ${mainContent.replace(/<main[^>]*>/, '').replace(/<\/main>/, '')}
            </div>
          )}

          {sidebarTab === 'categories' && (
            <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-3xl font-black text-slate-900 mb-2">Categories</h2>
              <p className="text-slate-500 font-medium mb-6">Browse sustainable products by category</p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['Bottles', 'Bags', 'Clothing', 'Electronics', 'Home & Kitchen', 'Personal Care'].map(cat => (
                  <div 
                    key={cat} 
                    onClick={() => { setActiveCategory(cat); setSidebarTab('shop'); }}
                    className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer flex flex-col items-center justify-center text-center gap-3 group"
                  >
                    <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Grid className="w-6 h-6" />
                    </div>
                    <span className="font-bold text-slate-800">{cat}</span>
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
`;

fs.writeFileSync(path, beforeMain + newMainContent + afterMain);
