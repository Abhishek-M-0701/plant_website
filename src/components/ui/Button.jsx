import { forwardRef } from 'react';
import { motion } from 'framer-motion';

/**
 * Enterprise Button Component
 * 
 * @param {Object} props
 * @param {'primary' | 'secondary' | 'ghost' | 'outline' | 'icon' | 'floating'} [props.variant='primary']
 * @param {'sm' | 'md' | 'lg' | 'icon'} [props.size='md']
 * @param {boolean} [props.isLoading=false]
 * @param {boolean} [props.fullWidth=false]
 * @param {React.ReactNode} props.children
 * @param {string} [props.className]
 */
const Button = forwardRef(({ 
  variant = 'primary', 
  size = 'md', 
  isLoading = false, 
  fullWidth = false,
  className = '',
  children,
  disabled,
  ...props 
}, ref) => {
  
  const baseStyles = 'relative inline-flex items-center justify-center font-medium transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden';
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary-hover shadow-soft hover:shadow-elegant hover:-translate-y-0.5 rounded-full',
    secondary: 'bg-secondary text-white hover:bg-secondary-hover shadow-soft hover:shadow-elegant hover:-translate-y-0.5 rounded-full',
    ghost: 'bg-transparent text-text hover:bg-black/5 dark:hover:bg-white/5 rounded-full',
    outline: 'bg-transparent text-text border-2 border-primary hover:bg-primary hover:text-white rounded-full',
    icon: 'bg-transparent text-text hover:bg-black/5 dark:hover:bg-white/5 rounded-full aspect-square',
    floating: 'bg-primary text-white shadow-elegant hover:shadow-lg hover:scale-105 rounded-full aspect-square',
  };

  const sizes = {
    sm: 'text-sm px-4 py-2',
    md: 'text-base px-6 py-3',
    lg: 'text-lg px-8 py-4',
    icon: 'p-2',
  };

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`;

  // Framer Motion Ripple Effect
  const rippleEffect = {
    whileTap: { scale: 0.95 }
  };

  return (
    <motion.button
      ref={ref}
      className={classes}
      disabled={disabled || isLoading}
      {...rippleEffect}
      {...props}
    >
      {isLoading ? (
        <span className="absolute inset-0 flex items-center justify-center">
          <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </span>
      ) : null}
      
      <span className={`flex items-center gap-2 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        {children}
      </span>
    </motion.button>
  );
});

Button.displayName = 'Button';

export default Button;
