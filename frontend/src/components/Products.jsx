import { useState, useEffect } from 'react';
import { productsAPI } from '../api/products.js';
import { FiPlus } from 'react-icons/fi';
import ProductCard from './ProductCard.jsx';
import ProductModal from './ProductModal.jsx';
import SearchBar from './SearchBar.jsx';
import EmptyState from './EmptyState.jsx';
import LoadingSpinner from './LoadingSpinner.jsx';
import PageHeader from './PageHeader.jsx';
import Toast from './Toast.jsx';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    image: null
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await productsAPI.getAll();
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await productsAPI.update(editingProduct._id, formData);
        setToast({ show: true, message: 'Product updated successfully!', type: 'success' });
      } else {
        await productsAPI.create(formData);
        setToast({ show: true, message: 'Product created successfully!', type: 'success' });
      }
      setShowModal(false);
      setEditingProduct(null);
      setFormData({ name: '', description: '', price: '', image: null });
      setImagePreview(null);
      fetchProducts();
    } catch (error) {
      console.error('Error saving product:', error);
      setToast({ show: true, message: 'Error saving product. Please try again.', type: 'error' });
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      image: null
    });
    setImagePreview(product.image?.url || null);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productsAPI.delete(id);
        setToast({ show: true, message: 'Product deleted successfully!', type: 'success' });
        fetchProducts();
      } catch (error) {
        console.error('Error deleting product:', error);
        setToast({ show: true, message: 'Error deleting product. Please try again.', type: 'error' });
      }
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, image: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Products"
        subtitle="Manage your product catalog"
        actionText="Add Product"
        onAction={() => setShowModal(true)}
      />

      {/* Search */}
      <SearchBar
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search products..."
      />

      {/* Products Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <EmptyState
          title="No products"
          description={searchTerm ? 'No products match your search.' : 'Get started by creating a new product.'}
          actionText="Add Product"
          onAction={!searchTerm ? () => setShowModal(true) : null}
          showAction={!searchTerm}
        />
      )}

             {/* Modal */}
       <ProductModal
         showModal={showModal}
         editingProduct={editingProduct}
         formData={formData}
         imagePreview={imagePreview}
         onClose={() => {
           setShowModal(false);
           setEditingProduct(null);
           setFormData({ name: '', description: '', price: '', image: null });
           setImagePreview(null);
         }}
         onSubmit={handleSubmit}
         onFormChange={setFormData}
         onImageChange={handleImageChange}
       />

       {/* Toast Notification */}
       <Toast
         message={toast.message}
         type={toast.type}
         isVisible={toast.show}
         onClose={() => setToast({ ...toast, show: false })}
       />
     </div>
   );
 };

export default Products;
