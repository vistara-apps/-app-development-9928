export function Card({ children, className = '', variant = 'simple' }) {
  const baseClasses = 'bg-surface rounded-lg shadow-card';
  
  const variants = {
    simple: 'p-4',
    compact: 'p-3'
  };

  return (
    <div className={`${baseClasses} ${variants[variant]} ${className}`}>
      {children}
    </div>
  );
}