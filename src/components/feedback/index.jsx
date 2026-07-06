import { forwardRef } from 'react';
import { motion } from 'framer-motion';

/**
 * Badge Component
 */
export const Badge = forwardRef(({ children, variant = 'primary', className = '', ...props }, ref) => {
  const variants = {
    primary: 'bg-primary/10 text-primary',
    secondary: 'bg-secondary/10 text-secondary',
    danger: 'bg-red-500/10 text-red-500',
    success: 'bg-green-500/10 text-green-500',
  };
  return (
    <span ref={ref} className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${variants[variant]} ${className}`} {...props}>
      {children}
    </span>
  );
});
Badge.displayName = 'Badge';

/**
 * Spinner Component
 */
export const Spinner = ({ size = 'md', className = '' }) => {
  const sizes = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' };
  return (
    <svg className={`animate-spin text-primary ${sizes[size]} ${className}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
  );
};

/**
 * Skeleton Loader
 */
export const Skeleton = ({ className = '' }) => (
  <div className={`animate-pulse bg-border rounded-lg ${className}`} />
);

/**
 * Empty State
 */
export const EmptyState = ({ title, description, icon: Icon, action, className = '' }) => (
  <div className={`flex flex-col items-center justify-center text-center p-12 bg-surface rounded-3xl shadow-soft ${className}`}>
    {Icon && <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6"><Icon size={32} /></div>}
    <h3 className="text-2xl font-heading mb-2 text-text">{title}</h3>
    <p className="text-text-muted mb-6 max-w-md">{description}</p>
    {action}
  </div>
);

/**
 * Avatar
 */
export const Avatar = ({ src, alt = "Avatar", size = "md", className = '' }) => {
  const sizes = { sm: 'w-8 h-8', md: 'w-12 h-12', lg: 'w-16 h-16' };
  return (
    <div className={`relative rounded-full overflow-hidden bg-border ${sizes[size]} ${className}`}>
      {src ? (
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      ) : (
        <span className="absolute inset-0 flex items-center justify-center text-text-muted text-sm font-medium">{alt.charAt(0)}</span>
      )}
    </div>
  );
};
