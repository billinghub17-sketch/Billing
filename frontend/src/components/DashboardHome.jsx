import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productsAPI } from '../api/products.js';
import { ordersAPI } from '../api/orders.js';
import Invoice from './Invoice.jsx';
import { 
  FiBox, 
  FiShoppingCart, 
  FiDollarSign, 
  FiTrendingUp 
} from 'react-icons/fi';
import StatsCard from './StatsCard.jsx';
import QuickActionCard from './QuickActionCard.jsx';
import LoadingSpinner from './LoadingSpinner.jsx';

const DashboardHome = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    averageOrder: 0,
    recentOrders: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [products, orders] = await Promise.all([
          productsAPI.getAll(),
          ordersAPI.getAll()
        ]);

        const totalRevenue = orders.reduce((sum, order) => sum + order.totalPrice, 0);
        const averageOrder = orders.length > 0 ? (totalRevenue / orders.length) : 0;
        const recentOrders = orders.slice(0, 5);

        setStats({
          totalProducts: products.length,
          totalOrders: orders.length,
          totalRevenue,
          averageOrder,
          recentOrders
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome to your billing dashboard</p>
      </div>
      <div className="border-t border-gray-200" />
      <Invoice />
     
      {/* Recent Orders */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Recent Orders</h3>
          {stats.recentOrders.length > 0 ? (
            <div className="flow-root">
              <ul className="-my-5 divide-y divide-gray-200">
                {stats.recentOrders.map((order) => (
                  <li key={order._id} className="py-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {order.customerName}
                        </p>
                        <p className="text-sm text-gray-500">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex-shrink-0">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            order.status === 'completed'
                              ? 'bg-green-100 text-green-800'
                              : order.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <div className="flex-shrink-0 text-sm font-medium text-gray-900">
                        ${order.totalPrice.toFixed(2)}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">No orders yet</p>
          )}
          <div className="mt-6">
            <Link
              to="/dashboard/orders"
              className="w-full flex justify-center items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              View all orders
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Actions + Stats (combined) */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6 space-y-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Quick Actions</h3>

          {/* Stats inside Quick Actions */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <StatsCard
              icon={FiBox}
              title="Total Products"
              value={stats.totalProducts}
              color="text-blue-600"
              linkText="View all products"
              linkTo="/dashboard/products"
            />

            <StatsCard
              icon={FiShoppingCart}
              title="Total Orders"
              value={stats.totalOrders}
              color="text-green-600"
              linkText="View all orders"
              linkTo="/dashboard/orders"
            />

            <StatsCard
              icon={FiDollarSign}
              title="Total Revenue"
              value={`$${stats.totalRevenue.toFixed(2)}`}
              color="text-yellow-600"
              subtitle="All time"
            />

            <StatsCard
              icon={FiTrendingUp}
              title="Average Order"
              value={`$${stats.averageOrder.toFixed(2)}`}
              color="text-purple-600"
              subtitle="Per order"
            />
          </div>

          {/* Quick Actions cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <QuickActionCard
              icon={FiBox}
              title="Add Product"
              description="Create a new product to add to your catalog"
              to="/dashboard/products/new"
              bgColor="bg-blue-50"
              textColor="text-blue-700"
            />

            <QuickActionCard
              icon={FiShoppingCart}
              title="Create Order"
              description="Generate a new invoice for a customer"
              to="/dashboard/orders/new"
              bgColor="bg-green-50"
              textColor="text-green-700"
            />

            <QuickActionCard
              icon={FiTrendingUp}
              title="Manage Presets"
              description="Customize your invoice layouts and templates"
              to="/dashboard/presets"
              bgColor="bg-purple-50"
              textColor="text-purple-700"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
