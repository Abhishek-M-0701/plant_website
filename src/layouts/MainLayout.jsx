import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { useSearch } from '../context/SearchContext';
import { generateWhatsAppCartMessage } from '../utils';
import { useCart } from '../context/CartContext';

export const MainLayout = () => {
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const { items } = useCart();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Scroll to top on every route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const whatsappUrl = generateWhatsAppCartMessage(items);

  return (
    <div className="flex flex-col min-h-screen bg-background relative">

      {/* ── Scroll Progress Bar (sits above the navbar at z-[100]) ── */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-0.5 bg-primary z-[100] origin-left pointer-events-none"
        style={{ scaleX }}
        aria-hidden="true"
      />

      <Navbar />

      {/* ── Page Transitions ── */}
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -16, filter: 'blur(4px)' }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex-grow flex flex-col w-full relative z-0"
          id="main-content"
          tabIndex={-1}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>

      <Footer />

      {/* ── Floating WhatsApp CTA ── */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 20 }}
        className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 group"
        aria-label="Chat on WhatsApp"
      >
        <span
          className="px-4 py-2 bg-surface shadow-elegant rounded-xl text-sm font-medium text-text border border-border opacity-0 translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none"
          aria-hidden="true"
        >
          {items.length > 0 ? `Order ${items.length} item${items.length > 1 ? 's' : ''} via WhatsApp` : 'Chat with us 🌿'}
        </span>
        <a
          href={whatsappUrl || `https://wa.me/919876543210?text=${encodeURIComponent('Hi GreenNest! I need help finding the right plant.')}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={items.length > 0 ? 'Send cart order on WhatsApp' : 'Chat with GreenNest on WhatsApp'}
          className="w-14 h-14 flex items-center justify-center rounded-full bg-green-500 hover:bg-green-600 text-white shadow-elegant hover:scale-110 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-green-500/30"
        >
          <MessageCircle className="w-7 h-7" />
        </a>
      </motion.div>

    </div>
  );
};
