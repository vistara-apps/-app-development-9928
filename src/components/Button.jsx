import React from 'react';

export function Button({ 
  children, 
  variant = 'primary', 
  onClick, 
  disabled = false, 
  className = '',
  ...props 
}) {
  const baseClasses = 'py-3 px-6 rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg';
  
  const variants = {
    primary: `bg-primary hover:bg-blue-600 text-white focus:ring-primary ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`,
    secondary: `bg-surface hover:bg-gray-700 text-textPrimary border border-gray-600 focus:ring-primary ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}