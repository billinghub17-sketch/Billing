import { useState, useEffect } from 'react';
import { presetsAPI } from '../api/presets.js';
import { FiPlus, FiEdit, FiTrash2, FiStar } from 'react-icons/fi';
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

const Presets = () => {
  const [presets, setPresets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingPreset, setEditingPreset] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    layoutConfig: '',
    isDefault: false
  });
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  useEffect(() => {
    fetchPresets();
  }, []);

  const fetchPresets = async () => {
    try {
      const data = await presetsAPI.getAll();
      setPresets(data);
    } catch (error) {
      console.error('Error fetching presets:', error);
      setToast({ show: true, message: 'Error fetching presets. Please try again.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let layoutConfig;
      try {
        layoutConfig = JSON.parse(formData.layoutConfig);
      } catch (error) {
        setToast({ show: true, message: 'Please enter valid JSON for layout configuration', type: 'error' });
        return;
      }

      if (editingPreset) {
        await presetsAPI.update(editingPreset._id, {
          name: formData.name,
          layoutConfig,
          isDefault: formData.isDefault
        });
        setToast({ show: true, message: 'Preset updated successfully!', type: 'success' });
      } else {
        await presetsAPI.create({
          name: formData.name,
          layoutConfig,
          isDefault: formData.isDefault
        });
        setToast({ show: true, message: 'Preset created successfully!', type: 'success' });
      }
      setShowModal(false);
      setEditingPreset(null);
      setFormData({ name: '', layoutConfig: '', isDefault: false });
      fetchPresets();
    } catch (error) {
      console.error('Error saving preset:', error);
      setToast({ show: true, message: 'Error saving preset. Please try again.', type: 'error' });
    }
  };

  const handleEdit = (preset) => {
    setEditingPreset(preset);
    setFormData({
      name: preset.name,
      layoutConfig: JSON.stringify(preset.layoutConfig, null, 2),
      isDefault: preset.isDefault
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this preset?')) {
      try {
        await presetsAPI.delete(id);
        setToast({ show: true, message: 'Preset deleted successfully!', type: 'success' });
        fetchPresets();
      } catch (error) {
        console.error('Error deleting preset:', error);
        setToast({ show: true, message: 'Error deleting preset. Please try again.', type: 'error' });
      }
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Invoice Templates"
        subtitle="Manage your invoice layout presets"
        actionText="Add Template"
        onAction={() => setShowModal(true)}
      />

      {/* Presets Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {presets.map((preset) => (
          <div key={preset._id} className="bg-white rounded-lg shadow overflow-hidden">
            <div className="p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-gray-900 flex items-center">
                  {preset.name}
                  {preset.isDefault && (
                    <FiStar className="ml-2 h-4 w-4 text-yellow-500" />
                  )}
                </h3>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(preset)}
                    className="p-2 text-gray-400 hover:text-blue-600"
                  >
                    <FiEdit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(preset._id)}
                    className="p-2 text-gray-400 hover:text-red-600"
                  >
                    <FiTrash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="mt-2 text-sm text-gray-500">
                Created: {new Date(preset.createdAt).toLocaleDateString()}
              </p>
              {preset.isDefault && (
                <span className="mt-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                  Default Template
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {presets.length === 0 && (
        <EmptyState
          icon={FiStar}
          title="No templates"
          description="Get started by creating your first invoice template."
          actionText="Add Template"
          onAction={() => setShowModal(true)}
        />
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                {editingPreset ? 'Edit Template' : 'Add Template'}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Layout Configuration (JSON)</label>
                  <textarea
                    required
                    value={formData.layoutConfig}
                    onChange={(e) => setFormData({ ...formData, layoutConfig: e.target.value })}
                    rows={8}
                    placeholder='{"header": {"showLogo": true}, "items": {"showImages": false}}'
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500 font-mono text-sm"
                  />
                </div>
                <div className="flex items-center">
                  <input
                    id="isDefault"
                    type="checkbox"
                    checked={formData.isDefault}
                    onChange={(e) => setFormData({ ...formData, isDefault: e.target.checked })}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="isDefault" className="ml-2 block text-sm text-gray-900">
                    Set as default template
                  </label>
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowModal(false);
                      setEditingPreset(null);
                      setFormData({ name: '', layoutConfig: '', isDefault: false });
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                  >
                    {editingPreset ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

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

export default Presets;