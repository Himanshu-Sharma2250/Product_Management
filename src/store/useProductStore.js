import { create } from 'zustand';

// simple debounce helper
const debounce = (fn, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

export const useProductStore = create((set, get) => ({
  // state
  products: JSON.parse(localStorage.getItem('products') || '[]'),
  viewMode: 'grid',          // 'grid' | 'list'
  page: 1,
  pageSize: 6,
  searchTerm: '',
  editingProduct: null,      // full product object or null

  // derived
  filteredProducts: JSON.parse(localStorage.getItem('products') || '[]'),

  // helpers
  syncToStorage: (products) => {
    localStorage.setItem('products', JSON.stringify(products));
  },

  // actions
  addProduct: (data) => {
    const newProduct = {
      id: crypto.randomUUID(),
      name: data.name,
      price: Number(data.price),
      category: data.category,
      stock: data.stock ? Number(data.stock) : 0,
      description: data.description || '',
    };

    set((state) => {
      const updated = [...state.products, newProduct];
      get().syncToStorage(updated);
      return {
        products: updated,
        filteredProducts: get().filterWithSearch(updated, state.searchTerm),
      };
    });
  },

  updateProduct: (id, data) => {
    set((state) => {
      const updated = state.products.map((p) =>
        p.id === id
          ? {
              ...p,
              ...data,
              price: Number(data.price),
              stock: data.stock ? Number(data.stock) : 0,
            }
          : p
      );
      get().syncToStorage(updated);
      return {
        products: updated,
        filteredProducts: get().filterWithSearch(updated, state.searchTerm),
        editingProduct: null,
      };
    });
  },

  deleteProduct: (id) => {
    set((state) => {
      const updated = state.products.filter((p) => p.id !== id);
      get().syncToStorage(updated);
      // reset to page 1 to avoid empty page
      return {
        products: updated,
        filteredProducts: get().filterWithSearch(updated, state.searchTerm),
        page: 1,
      };
    });
  },

  setViewMode: (mode) => set({ viewMode: mode }),

  // search + debounce
  filterWithSearch: (products, term) => {
    if (!term) return products;
    const q = term.toLowerCase();
    return products.filter((p) => p.name.toLowerCase().includes(q));
  },

  _setSearchTermRaw: (value) => {
    const { products, filterWithSearch } = get();
    const filtered = filterWithSearch(products, value);
    set({
      searchTerm: value,
      filteredProducts: filtered,
      page: 1,
    });
  },

  setSearchTerm: debounce((value) => {
    get()._setSearchTermRaw(value);
  }, 500),

  // pagination
  setPage: (page) => set({ page }),

  increasePageNumber: () => {
    const { page, filteredProducts, pageSize } = get();
    const maxPage = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
    if (page < maxPage) set({ page: page + 1 });
  },

  decreasePageNumber: () => {
    const { page } = get();
    if (page > 1) set({ page: page - 1 });
  },

  setEditingProduct: (product) => set({ editingProduct: product }),
}));
