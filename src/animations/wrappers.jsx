import { motion } from 'framer-motion';
import { forwardRef } from 'react';

const createMotionWrapper = (variants) => {
  const Wrapper = forwardRef(({ children, delay = 0, duration = 0.6, className = '', ...props }, ref) => (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={{
        hidden: variants.hidden,
        visible: {
          ...variants.visible,
          transition: { delay, duration, ease: [0.16, 1, 0.3, 1] }
        }
      }}
      {...props}
    >
      {children}
    </motion.div>
  ));
  Wrapper.displayName = 'MotionWrapper';
  return Wrapper;
};

export const FadeUp = createMotionWrapper({
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
});

export const FadeDown = createMotionWrapper({
  hidden: { opacity: 0, y: -40 },
  visible: { opacity: 1, y: 0 }
});

export const FadeLeft = createMotionWrapper({
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0 }
});

export const FadeRight = createMotionWrapper({
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0 }
});

export const Scale = createMotionWrapper({
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 }
});

export const Zoom = createMotionWrapper({
  hidden: { opacity: 0, scale: 1.1 },
  visible: { opacity: 1, scale: 1 }
});

export const Reveal = forwardRef(({ children, delay = 0, className = '', ...props }, ref) => (
  <motion.div
    ref={ref}
    className={`relative overflow-hidden ${className}`}
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay }}
    {...props}
  >
    <motion.div
      className="absolute inset-0 z-10 bg-primary"
      initial={{ x: "0%" }}
      whileInView={{ x: "100%" }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    />
    <motion.div
      initial={{ opacity: 0, scale: 1.05 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: delay + 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  </motion.div>
));
Reveal.displayName = 'Reveal';

export const Floating = forwardRef(({ children, className = '', ...props }, ref) => (
  <motion.div
    ref={ref}
    className={className}
    animate={{ y: [-10, 10, -10] }}
    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    {...props}
  >
    {children}
  </motion.div>
));
Floating.displayName = 'Floating';
