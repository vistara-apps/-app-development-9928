import React from 'react';

export function Card({ children, className = '' }) {
  return (
    <div className={`bg-surface rounded-lg shadow-card border border-gray-700 ${className}`}>
      {children}
    </div>
  );
}