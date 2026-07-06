import { forwardRef } from 'react';
import { motion } from 'framer-motion';

/**
 * Enterprise Glass Card Component
 * 
 * @param {Object} props
 * @param {boolean} [props.hoverEffect=false] - Whether card lifts on hover
 * @param {string} [props.className]
 * @param {React.ReactNode} props.children
 */
const GlassCard = forwardRef(({ 
  hoverEffect = false,
  className = '',
  children,
  ...props 
}, ref) => {
  
  const baseClasses = "glass rounded-2xl p-6 relative overflow-hidden transition-all duration-300";
  const hoverClasses = hoverEffect ? "hover:-translate-y-2 hover:shadow-elegant" : "";
  
  return (
    <motion.div
      ref={ref}
      className={`${baseClasses} ${hoverClasses} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      {...props}
    >
      {/* Subtle top glare effect for authentic glass look */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"></div>
      
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
});

GlassCard.displayName = 'GlassCard';

export default GlassCard;
