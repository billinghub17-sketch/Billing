import React from 'react';
import { FiSave } from 'react-icons/fi';
import PDFGenerator from '../PDFGenerator.jsx';

const InvoiceHeader = ({ onGoBack, onSaveOrder, saving, customerInfo, selectedProducts, companyInfo }) => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create Invoice</h1>
          <p className="text-gray-600">Generate a new invoice for your customer</p>
        </div>
      </div>

      <div className="flex space-x-3">
        {/* Save Order button */}
        <button
          onClick={onSaveOrder}
          disabled={saving}
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 disabled:opacity-50"
        >
          <FiSave className="mr-2 h-4 w-4" />
          {saving ? 'Saving...' : 'Save Order'}
        </button>

        {/* PDF Generator buttons (Preview + Download) */}
        <PDFGenerator 
          customerInfo={customerInfo}
          selectedProducts={selectedProducts}
          companyInfo={companyInfo}
          showPreview={true}
          showDownload={true}
          buttonSize="md"
        />
      </div>
    </div>
  );
};

export default InvoiceHeader;
