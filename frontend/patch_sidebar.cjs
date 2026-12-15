const fs = require('fs');
const path = './src/components/ShopSmart.jsx';
let content = fs.readFileSync(path, 'utf8');

// 1. Add sidebarTab and setSidebarTab to useStore
content = content.replace(
  `const { query, setQuery } = useStore();`,
  `const { query, setQuery, sidebarTab, setSidebarTab, savedItems, toggleSavedItem } = useStore();`
);

// 2. Replace the sidebar nav with dynamic active states
const newSidebar = `
          <nav className="flex flex-col gap-2">
            <div 
              onClick={() => setSidebarTab('shop')}
              className={\`flex items-center gap-3 px-4 py-3 rounded-xl font-bold cursor-pointer transition-colors \${sidebarTab === 'shop' ? 'bg-[#D1FAE5] text-[#065F46]' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}\`}
            >
              <ShoppingBag className="w-5 h-5" /> Shop Smart
            </div>
            <div 
              onClick={() => setSidebarTab('categories')}
              className={\`flex items-center gap-3 px-4 py-3 rounded-xl font-bold cursor-pointer transition-colors \${sidebarTab === 'categories' ? 'bg-[#D1FAE5] text-[#065F46]' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}\`}
            >
              <Grid className="w-5 h-5" /> Categories
            </div>
            <div 
              onClick={() => setSidebarTab('saved')}
              className={\`flex items-center gap-3 px-4 py-3 rounded-xl font-bold cursor-pointer transition-colors \${sidebarTab === 'saved' ? 'bg-[#D1FAE5] text-[#065F46]' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}\`}
            >
              <Heart className="w-5 h-5" /> Saved Items
              {savedItems && savedItems.length > 0 && (
                <span className="ml-auto bg-[#065F46] text-white text-[10px] px-2 py-0.5 rounded-full">{savedItems.length}</span>
              )}
            </div>
            <div 
              onClick={() => setSidebarTab('impact')}
              className={\`flex items-center gap-3 px-4 py-3 rounded-xl font-bold cursor-pointer transition-colors \${sidebarTab === 'impact' ? 'bg-[#D1FAE5] text-[#065F46]' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}\`}
            >
              <BarChart2 className="w-5 h-5" /> My Impact
            </div>
            <div 
              onClick={() => setSidebarTab('settings')}
              className={\`flex items-center gap-3 px-4 py-3 rounded-xl font-bold cursor-pointer transition-colors \${sidebarTab === 'settings' ? 'bg-[#D1FAE5] text-[#065F46]' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}\`}
            >
              <Settings className="w-5 h-5" /> Settings
            </div>
          </nav>
`;

content = content.replace(
  /<nav className="flex flex-col gap-2">[\s\S]*?<\/nav>/,
  newSidebar
);

fs.writeFileSync(path, content);
