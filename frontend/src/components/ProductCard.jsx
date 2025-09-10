import { FiEdit, FiTrash2 } from 'react-icons/fi';

const ProductCard = ({ product, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      {product.image?.url && (
        <div className="aspect-w-16 aspect-h-9 bg-gray-200">
          <img
            src={product.image.url}
            alt={product.name}
            className="w-full h-48 object-cover"
          />
        </div>
      )}
      <div className="p-4">
        <h3 className="text-lg font-medium text-gray-900 truncate">{product.name}</h3>
        <p className="mt-1 text-sm text-gray-500 line-clamp-2">{product.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-bold text-gray-900">${product.price}</span>
          <div className="flex space-x-2">
            <button
              onClick={() => onEdit(product)}
              className="p-2 text-gray-400 hover:text-blue-600"
              title="Edit product"
            >
              <FiEdit className="h-4 w-4" />
            </button>
            <button
              onClick={() => onDelete(product._id)}
              className="p-2 text-gray-400 hover:text-red-600"
              title="Delete product"
            >
              <FiTrash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
