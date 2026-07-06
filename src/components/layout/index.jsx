import { forwardRef } from 'react';
import { motion } from 'framer-motion';

/**
 * Container Component
 * @param {Object} props
 */
export const Container = forwardRef(({ children, className = '', ...props }, ref) => (
  <div ref={ref} className={`container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl ${className}`} {...props}>
    {children}
  </div>
));
Container.displayName = 'Container';

/**
 * Section Wrapper Component
 * @param {Object} props
 */
export const SectionWrapper = forwardRef(({ children, className = '', id, ...props }, ref) => (
  <section id={id} ref={ref} className={`py-12 md:py-20 lg:py-24 ${className}`} {...props}>
    {children}
  </section>
));
SectionWrapper.displayName = 'SectionWrapper';

/**
 * Grid Component
 * @param {Object} props
 */
export const Grid = forwardRef(({ children, cols = 1, gap = 6, className = '', ...props }, ref) => {
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  };
  return (
    <div ref={ref} className={`grid ${gridCols[cols]} gap-${gap} ${className}`} {...props}>
      {children}
    </div>
  );
});
Grid.displayName = 'Grid';

/**
 * Flex Component
 */
export const Flex = forwardRef(({ children, direction = 'row', align = 'center', justify = 'start', gap = 4, wrap = false, className = '', ...props }, ref) => {
  const directions = { row: 'flex-row', col: 'flex-col' };
  const aligns = { start: 'items-start', center: 'items-center', end: 'items-end', stretch: 'items-stretch' };
  const justifies = { start: 'justify-start', center: 'justify-center', end: 'justify-end', between: 'justify-between' };
  
  return (
    <div ref={ref} className={`flex ${directions[direction]} ${aligns[align]} ${justifies[justify]} gap-${gap} ${wrap ? 'flex-wrap' : ''} ${className}`} {...props}>
      {children}
    </div>
  );
});
Flex.displayName = 'Flex';

/**
 * Stack Component (Vertical flex)
 */
export const Stack = forwardRef(({ children, gap = 4, className = '', ...props }, ref) => (
  <div ref={ref} className={`flex flex-col gap-${gap} ${className}`} {...props}>
    {children}
  </div>
));
Stack.displayName = 'Stack';

/**
 * Spacer Component
 */
export const Spacer = ({ size = 4 }) => (
  <div className={`w-full h-${size} min-h-${size}`} aria-hidden="true" />
);

/**
 * Divider Component
 */
export const Divider = ({ className = '' }) => (
  <hr className={`border-t border-border w-full my-4 ${className}`} />
);
