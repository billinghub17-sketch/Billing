import React from 'react';
import { FiPlus } from 'react-icons/fi';

const ProductSelector = ({ products, onAddProduct }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Add Products</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {products.map((product) => (
          <div key={product._id} className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h4 className="text-sm font-medium text-gray-900">{product.name}</h4>
                <p className="text-sm text-gray-500">${product.price}</p>
              </div>
              <button
                onClick={() => onAddProduct(product)}
                className="ml-2 p-2 text-blue-600 hover:text-blue-700"
              >
                <FiPlus className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductSelector;