// components/invoice/TemplateSelector.jsx
import React from 'react';

const TemplateSelector = ({ presets, selectedPreset, onPresetChange }) => {
  if (presets.length === 0) return null;

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Invoice Template</h3>
      <select
        value={selectedPreset?._id || ''}
        onChange={(e) => {
          const preset = presets.find(p => p._id === e.target.value);
          onPresetChange(preset);
        }}
        className="block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
      >
        <option value="">Select a template</option>
        {presets.map((preset) => (
          <option key={preset._id} value={preset._id}>
            {preset.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default TemplateSelector;