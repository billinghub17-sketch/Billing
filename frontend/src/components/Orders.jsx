import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ordersAPI } from '../api/orders.js';
import { FiPlus, FiEye, FiPrinter, FiCalendar, FiUser, FiDollarSign } from 'react-icons/fi';
import LoadingSpinner from './LoadingSpinner.jsx';
import PageHeader from './PageHeader.jsx';
import Toast from './Toast.jsx';

// EmptyState component
const EmptyState = ({ icon: Icon, title, description, actionText, onAction }) => (
  <div className="text-center py-12">
    <Icon className="mx-auto h-12 w-12 text-gray-400" />
    <h3 className="mt-2 text-sm font-medium text-gray-900">{title}</h3>
    <p className="mt-1 text-sm text-gray-500">{description}</p>
    <div className="mt-6">
      <button
        onClick={onAction}
        className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
      >
        <FiPlus className="-ml-1 mr-2 h-4 w-4" />
        {actionText}
      </button>
    </div>
  </div>
);

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const data = await ordersAPI.getAll();
      setOrders(data);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setToast({ show: true, message: 'Error fetching orders. Please try again.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  // const getStatusColor = (status) => {
  //   switch (status) {
  //     case 'completed':
  //       return 'bg-green-100 text-green-800';
  //     case 'pending':
  //       return 'bg-yellow-100 text-yellow-800';
  //     case 'cancelled':
  //       return 'bg-red-100 text-red-800';
  //     default:
  //       return 'bg-gray-100 text-gray-800';
  //   }
  // };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Orders"
        subtitle="View and manage your orders"
        actionText="Create Order"
        onAction={() => window.location.href = '/dashboard/orders/new'}
      />

      {/* Orders List */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        {orders.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {orders.map((order) => (
              <li key={order._id}>
                <div className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center">
                          <FiUser className="h-5 w-5 text-white" />
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="flex items-center">
                          <p className="text-sm font-medium text-gray-900">
                            {order.customerName}
                          </p>
                          {/* <span className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                            {order.status}
                          </span> */}
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <FiCalendar className="mr-1 h-4 w-4" />
                          {formatDate(order.createdAt)}
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <FiDollarSign className="mr-1 h-4 w-4" />
                          ${order.totalPrice.toFixed(2)}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Link
                        to={`/dashboard/orders/${order._id}`}
                        className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                      >
                        <FiEye className="mr-1 h-4 w-4" />
                        View
                      </Link>
                      <button
                        onClick={() => window.print()}
                        className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                      >
                        <FiPrinter className="mr-1 h-4 w-4" />
                        Print
                      </button>
                    </div>
                  </div>
                  
                  {/* Order Items Preview */}
                  <div className="mt-4">
                    <div className="text-sm text-gray-500">
                      {order.products.length} item{order.products.length !== 1 ? 's' : ''}:
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {order.products.slice(0, 3).map((item, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                        >
                          {item.productId?.name || 'Product'} (x{item.quantity})
                        </span>
                      ))}
                      {order.products.length > 3 && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          +{order.products.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            icon={FiCalendar}
            title="No orders"
            description="Get started by creating your first order."
            actionText="Create Order"
            onAction={() => window.location.href = '/dashboard/orders/new'}
          />
        )}
      </div>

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

export default Orders;