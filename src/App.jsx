import React from 'react';
import './App.css';
import { useProductStore } from './store/useProductStore';
import SearchBar from './components/SearchBar';
import Product from './components/Product';
import ProductForm from './components/ProductForm';

function App() {
  const viewMode = useProductStore((s) => s.viewMode);
  const setViewMode = useProductStore((s) => s.setViewMode);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="w-full border-b bg-white">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap gap-3 items-center justify-between">
          <h1 className="text-lg font-semibold">Product Manager</h1>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1 text-xs rounded border cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-800'
              }`}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1 text-xs rounded border cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-800'
              }`}
            >
              List
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-4 space-y-4">
        <SearchBar />
        <div className="grid gap-4 md:grid-cols-[2fr_1fr]">
          <Product />
          <ProductForm />
        </div>
      </main>
    </div>
  );
}

export default App;
