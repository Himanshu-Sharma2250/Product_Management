import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useProductStore } from '../store/useProductStore';

const ProductForm = () => {
  const {addProduct, updateProduct, editingProduct, setEditingProduct} = useProductStore();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      price: '',
      category: '',
      stock: '',
      description: '',
    },
  });

  useEffect(() => {
    if (editingProduct) {
      reset({
        name: editingProduct.name,
        price: editingProduct.price,
        category: editingProduct.category,
        stock: editingProduct.stock,
        description: editingProduct.description || '',
      });
    } else {
      reset({
        name: '',
        price: '',
        category: '',
        stock: '',
        description: '',
      });
    }
  }, [editingProduct, reset]);

  const onSubmit = (data) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, data);
    } else {
      addProduct(data);
    }
  };

  const onCancel = () => {
    setEditingProduct(null);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full max-w-lg space-y-4 border rounded-lg p-4 bg-white"
    >
      <h2 className="text-lg font-semibold">
        {editingProduct ? 'Edit Product' : 'Add Product'}
      </h2>

      <div className="space-y-1">
        <label className="text-sm font-medium">
          Name <span className="text-red-500">*</span>
        </label>
        <input
          {...register('name', { required: 'Name is required' })}
          className="w-full border rounded-md px-3 py-2 text-sm"
        />
        {errors.name && (
          <p className="text-xs text-red-500">{errors.name.message}</p>
        )}
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium">
          Price <span className="text-red-500">*</span>
        </label>
        <input
          type="number"
          step="0.01"
          {...register('price', {
            required: 'Price is required',
            min: { value: 0, message: 'Price must be >= 0' },
          })}
          className="w-full border rounded-md px-3 py-2 text-sm"
        />
        {errors.price && (
          <p className="text-xs text-red-500">{errors.price.message}</p>
        )}
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium">
          Category <span className="text-red-500">*</span>
        </label>
        <input
          {...register('category', { required: 'Category is required' })}
          className="w-full border rounded-md px-3 py-2 text-sm"
        />
        {errors.category && (
          <p className="text-xs text-red-500">{errors.category.message}</p>
        )}
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium">Stock</label>
        <input
          type="number"
          {...register('stock', {
            min: { value: 0, message: 'Stock cannot be negative' },
          })}
          className="w-full border rounded-md px-3 py-2 text-sm"
        />
        {errors.stock && (
          <p className="text-xs text-red-500">{errors.stock.message}</p>
        )}
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium">Description</label>
        <textarea
          rows={3}
          {...register('description')}
          className="w-full border rounded-md px-3 py-2 text-sm"
        />
      </div>

      <div className="flex gap-2 justify-end pt-2">
        {editingProduct && (
          <button
            type="button"
            onClick={onCancel}
            className="px-3 py-2 text-sm border rounded-md cursor-pointer"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="px-3 py-2 text-sm rounded-md bg-teal-600 text-white cursor-pointer"
        >
          {editingProduct ? 'Update' : 'Add'}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
