import React from 'react';

export function InputAmount({ value, onChange, placeholder, label, className = '' }) {
  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-textSecondary mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-textSecondary">
          $
        </span>
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-8 pr-4 py-3 bg-surface border border-gray-600 rounded-lg text-textPrimary placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
          min="0"
          step="0.01"
        />
      </div>
    </div>
  );
}