import { create } from 'zustand';

const useStore = create((set) => ({
  // App UI State
  query: 'I need a water bottle under ₹500',
  activeTab: 'compare',
  healthStatus: null,
  
  // Actions
  setQuery: (newQuery) => set({ query: newQuery }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  setHealthStatus: (status) => set({ healthStatus: status }),
  
  // Sidebar Navigation State
  sidebarTab: 'shop',
  setSidebarTab: (tab) => set({ sidebarTab: tab }),

  // Saved Items State (with localStorage persistence)
  savedItems: JSON.parse(localStorage.getItem('ecoChoiceSavedItems') || '[]'),
  toggleSavedItem: (product) => set((state) => {
    const exists = state.savedItems.find(p => p.id === product.id);
    const newSaved = exists 
      ? state.savedItems.filter(p => p.id !== product.id)
      : [...state.savedItems, product];
    
    localStorage.setItem('ecoChoiceSavedItems', JSON.stringify(newSaved));
    return { savedItems: newSaved };
  }),

  // Cart State (with localStorage persistence)
  cartItems: JSON.parse(localStorage.getItem('ecoChoiceCart') || '[]'),
  addToCart: (product) => set((state) => {
    const newCart = [...state.cartItems, product];
    localStorage.setItem('ecoChoiceCart', JSON.stringify(newCart));
    return { cartItems: newCart };
  }),

  // Compare State
  compareItems: JSON.parse(localStorage.getItem('ecoChoiceCompare') || '[]'),
  toggleCompareItem: (product) => set((state) => {
    const exists = state.compareItems.find(p => p.id === product.id);
    let newCompare = [];
    if (exists) {
      newCompare = state.compareItems.filter(p => p.id !== product.id);
    } else {
      if (state.compareItems.length >= 4) {
        return state; // Limit reached
      }
      newCompare = [...state.compareItems, product];
    }
    localStorage.setItem('ecoChoiceCompare', JSON.stringify(newCompare));
    return { compareItems: newCompare };
  }),
  clearCompare: () => set(() => {
    localStorage.setItem('ecoChoiceCompare', '[]');
    return { compareItems: [] };
  }),
  
  // EcoChoice Data State (For Future Integration)
  products: [],
  setProducts: (products) => set({ products }),
  
  circularOptions: [],
  setCircularOptions: (options) => set({ circularOptions: options }),
  
  simulationResult: null,
  setSimulationResult: (result) => set({ simulationResult: result }),
  
  claimAudit: null,
  setClaimAudit: (audit) => set({ claimAudit: audit }),
}));

export default useStore;
