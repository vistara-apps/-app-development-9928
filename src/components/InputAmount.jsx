import { useState } from 'react';

export function InputAmount({ 
  label, 
  value, 
  onChange, 
  placeholder = "0.00",
  variant = 'withLabel',
  disabled = false
}) {
  const [focused, setFocused] = useState(false);

  return (
    <div className="w-full">
      {variant === 'withLabel' && label && (
        <label className="block text-sm font-medium text-text-secondary mb-2">
          {label}
        </label>
      )}
      <div className={`relative ${focused ? 'ring-2 ring-primary' : ''} rounded-md`}>
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <span className="text-text-secondary sm:text-sm">$</span>
        </div>
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          disabled={disabled}
          placeholder={placeholder}
          className="block w-full pl-7 pr-3 py-2 bg-bg border border-gray-600 rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed text-sm"
        />
      </div>
    </div>
  );
}