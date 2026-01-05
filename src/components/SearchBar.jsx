import React from 'react';
import { useProductStore } from '../store/useProductStore';

const SearchBar = () => {
  const searchTerm = useProductStore((s) => s.searchTerm);
  const setSearchTerm = useProductStore((s) => s.setSearchTerm);
  const _setSearchTermRaw = useProductStore((s) => s._setSearchTermRaw);

  const handleChange = (e) => {
    const val = e.target.value;
    // update input immediately for UX
    _setSearchTermRaw(val);
    // debounce filtering logic
    setSearchTerm(val);
  };

  return (
    <div className="w-full max-w-md">
      <input
        value={searchTerm}
        onChange={handleChange}
        placeholder="Search products by name..."
        className="w-full border rounded-md px-3 py-2 text-sm"
      />
      {searchTerm && (
        <p className="mt-1 text-xs text-gray-500">
          Searching with 500ms debounce…
        </p>
      )}
    </div>
  );
};

export default SearchBar;
