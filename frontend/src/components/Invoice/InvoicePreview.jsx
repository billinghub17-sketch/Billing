// components/invoice/InvoicePreview.jsx
import React, { forwardRef } from 'react';
import ProductTable from './ProductTable';

const InvoicePreview = forwardRef(({ 
  customerInfo, 
  selectedProducts, 
  total, 
  onUpdateQuantity, 
  onRemoveProduct 
}, ref) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Invoice Preview</h3>
      
      <div ref={ref} className="space-y-4">
        {/* Invoice Header */}
        <div className="border-b border-gray-200 pb-4">
          <h2 className="text-2xl font-bold text-gray-900">INVOICE</h2>
          <p className="text-gray-600">Date: {new Date().toLocaleDateString()}</p>
          <p className="text-gray-600">Invoice #: {Date.now()}</p>
        </div>

        {/* Customer Info */}
        {customerInfo.name && (
          <div className="border-b border-gray-200 pb-4">
            <h4 className="font-medium text-gray-900 mb-2">Bill To:</h4>
            <p className="text-gray-900">{customerInfo.name}</p>
            {customerInfo.email && <p className="text-gray-600">{customerInfo.email}</p>}
            {customerInfo.phone && <p className="text-gray-600">{customerInfo.phone}</p>}
          </div>
        )}

        {/* Products Table */}
        <ProductTable
          selectedProducts={selectedProducts}
          onUpdateQuantity={onUpdateQuantity}
          onRemoveProduct={onRemoveProduct}
        />

        {/* Total */}
        {selectedProducts.length > 0 && (
          <div className="mt-6 text-right">
            <div className="text-lg font-bold text-gray-900">
              Total: ${total.toFixed(2)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
});

InvoicePreview.displayName = 'InvoicePreview';

export default InvoicePreview