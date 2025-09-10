// Invoice.jsx - Updated to use PDFGenerator component

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';
import { productsAPI } from '../api/products.js';
import { ordersAPI } from '../api/orders.js';
import { presetsAPI } from '../api/presets.js';
import { useInvoiceValidation } from '../hooks/useInvoiceValidation';
import InvoiceHeader from './Invoice/InvoiceHeader.jsx';
import CustomerInfoForm from './Invoice/CustomerInfoForm.jsx';
import ProductSelector from './Invoice/ProductSelector.jsx';
import TemplateSelector from './Invoice/TemplateSelector.jsx';
import InvoicePreview from './Invoice/InvoicePreview.jsx';
import ValidationErrors from './Invoice/ValidationErrors.jsx';
import PDFGenerator from './PDFGenerator.jsx';




const Invoice = () => {
  const [products, setProducts] = useState([]);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [presets, setPresets] = useState([]);
  const [selectedPreset, setSelectedPreset] = useState(null);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [validationErrors, setValidationErrors] = useState([]);
  
  const navigate = useNavigate();
  const printRef = useRef();
  const { errors, setErrors, validateField, validateAllFields } = useInvoiceValidation();

  // Company information
  const companyInfo = {
    name: 'Your Company Name',
    address: 'Manjari BK, Pune, Maharashtra, India - 412307',
    email: 'techfusion0702@gmail.com',
    phone: '+91 9876543210'
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsData, presetsData] = await Promise.all([
          productsAPI.getAll(),
          presetsAPI.getAll()
        ]);
        setProducts(productsData);
        setPresets(presetsData);
        
        const defaultPreset = presetsData.find(p => p.isDefault);
        if (defaultPreset) {
          setSelectedPreset(defaultPreset);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleCustomerInfoChange = (field, value) => {
    setCustomerInfo({ ...customerInfo, [field]: value });
    validateField(field, value);
    
    if (validationErrors.length > 0) {
      setValidationErrors([]);
    }
  };

  const addProduct = (product) => {
    const existingProduct = selectedProducts.find(p => p.productId === product._id);
    if (existingProduct) {
      setSelectedProducts(selectedProducts.map(p =>
        p.productId === product._id
          ? { ...p, quantity: p.quantity + 1 }
          : p
      ));
    } else {
      setSelectedProducts([...selectedProducts, {
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity: 1
      }]);
    }
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      setSelectedProducts(selectedProducts.filter(p => p.productId !== productId));
    } else {
      setSelectedProducts(selectedProducts.map(p =>
        p.productId === productId ? { ...p, quantity } : p
      ));
    }
  };

  const removeProduct = (productId) => {
    setSelectedProducts(selectedProducts.filter(p => p.productId !== productId));
  };

  const calculateTotal = () => {
    return selectedProducts.reduce((total, product) => {
      return total + (product.price * product.quantity);
    }, 0);
  };

  const handleSaveOrder = async () => {
    setValidationErrors([]);
    
    const fieldErrors = validateAllFields(customerInfo, selectedProducts);
    
    if (selectedProducts.length === 0) {
      alert('Please add at least one product');
      return;
    }
    
    if (Object.keys(fieldErrors).length > 0) {
      return;
    }

    setSaving(true);
    try {
      const orderData = {
        products: selectedProducts.map(p => ({
          productId: p.productId,
          quantity: p.quantity
        })),
        customerName: customerInfo.name,
        customerEmail: customerInfo.email,
        customerPhone: customerInfo.phone
      };

      await ordersAPI.create(orderData);
      alert('Order saved successfully!');
      navigate('/dashboard/orders');
    } catch (error) {
      console.error('Error saving order:', error);
      
      if (error.response?.data?.errors) {
        setValidationErrors(error.response.data.errors);
      } else {
        alert('Error saving order');
      }
    } finally {
      setSaving(false);
    }
  };

  const handlePrint = useReactToPrint({
    content: () => printRef.current,
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <InvoiceHeader
        onGoBack={() => navigate('/dashboard/orders')}
        onSaveOrder={handleSaveOrder}
        onPrint={handlePrint}
        saving={saving}
        customerInfo={customerInfo}
        selectedProducts={selectedProducts}
        companyInfo={companyInfo}
        showPreview={true}
        showDownload={true}
        buttonSize="md"
      />

      <ValidationErrors errors={validationErrors} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <CustomerInfoForm
            customerInfo={customerInfo}
            errors={errors}
            onCustomerInfoChange={handleCustomerInfoChange}
          />

          <ProductSelector
            products={products}
            onAddProduct={addProduct}
          />

          <TemplateSelector
            presets={presets}
            selectedPreset={selectedPreset}
            onPresetChange={setSelectedPreset}
          />

          {/* PDF Generator Component */}
          {/* <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Generate PDF Invoice</h3>
            <PDFGenerator 
              customerInfo={customerInfo}
              selectedProducts={selectedProducts}
              companyInfo={companyInfo}
              showPreview={true}
              showDownload={true}
              buttonSize="md"
            />
          </div> */}
        </div>

        <InvoicePreview
          ref={printRef}
          customerInfo={customerInfo}
          selectedProducts={selectedProducts}
          total={calculateTotal()}
          onUpdateQuantity={updateQuantity}
          onRemoveProduct={removeProduct}
        />
      </div>
    </div>
  );
};

export default Invoice;