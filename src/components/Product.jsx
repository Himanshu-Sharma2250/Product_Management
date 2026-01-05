import React from 'react';
import { EllipsisVertical, Pencil, Trash2 } from 'lucide-react';
import { useProductStore } from '../store/useProductStore';

const pageSlice = (items, page, pageSize) => {
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
};

const Product = () => {
  const {
    filteredProducts,
    viewMode,
    page,
    pageSize,
    increasePageNumber,
    decreasePageNumber,
    setEditingProduct,
    deleteProduct,
  } = useProductStore();

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / pageSize)
  );
  const pageItems = pageSlice(filteredProducts, page, pageSize);

  const handleEdit = (product) => {
    setEditingProduct(product);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this product?')) {
      deleteProduct(id);
    }
  };

  if (filteredProducts.length === 0) {
    return (
      <p className="text-sm text-gray-500 mt-4">
        No products. Add a product to get started.
      </p>
    );
  }

  return (
    <div className="w-full space-y-4">
      {/* view */}
      {viewMode === 'grid' ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((p) => (
            <div
              key={p.id}
              className="border rounded-lg p-4 flex flex-col justify-between bg-white"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-sm">{p.name}</h3>
                  <p className="text-xs text-gray-500">
                    {p.category} · ₹{p.price}
                  </p>
                </div>
                
              </div>

              {p.description && (
                <p className="mt-2 text-xs text-gray-600 line-clamp-2">
                  {p.description}
                </p>
              )}

              <div className="mt-3 flex items-center justify-between">
                <span
                  className={`inline-flex items-center px-2 py-1 rounded-full text-[11px] ${
                    p.stock > 0
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-red-50 text-red-700'
                  }`}
                >
                  {p.stock > 0 ? `In stock: ${p.stock}` : 'Out of stock'}
                </span>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(p)}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs border cursor-pointer border-gray-300 hover:bg-gray-50"
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs border cursor-pointer border-red-300 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="w-full overflow-x-auto border rounded-lg bg-white">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-3 py-2">Name</th>
                <th className="text-left px-3 py-2">Category</th>
                <th className="text-left px-3 py-2">Price</th>
                <th className="text-left px-3 py-2">Stock</th>
                <th className="text-left px-3 py-2">Description</th>
                <th className="text-right px-3 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pageItems.map((p) => (
                <tr key={p.id} className="border-t">
                  <td className="px-3 py-2">{p.name}</td>
                  <td className="px-3 py-2">{p.category}</td>
                  <td className="px-3 py-2">₹{p.price}</td>
                  <td className="px-3 py-2">{p.stock}</td>
                  <td className="px-3 py-2 max-w-xs truncate">
                    {p.description || '-'}
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex gap-2 justify-end">
                      <button
                        onClick={() => handleEdit(p)}
                        className="p-1 rounded border border-gray-300 hover:bg-gray-50 cursor-pointer"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="p-1 rounded border border-red-300 text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* pagination */}
      <div className="flex items-center justify-center gap-4 text-xs">
        <button
          onClick={decreasePageNumber}
          disabled={page === 1}
          className="px-3 py-1 border rounded disabled:opacity-40 cursor-pointer"
        >
          Prev
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          onClick={increasePageNumber}
          disabled={page === totalPages}
          className="px-3 py-1 border rounded disabled:opacity-40 cursor-pointer"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Product;
