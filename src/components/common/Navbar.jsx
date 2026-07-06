import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Heart, Menu, X, Leaf, Sun, Moon, Trees } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useSearch } from '../../context/SearchContext';
import { useTheme } from '../../context/ThemeContext';
import { useKeyPress } from '../../hooks/useKeyPress';
import { useScrollLock } from '../../hooks/useScrollLock';
import SearchOverlay from './SearchOverlay';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Categories', to: '/categories' },
  { label: 'Plant Care', to: '/care' },
  { label: 'Blog', to: '/blog' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const { itemCount } = useCart();
  const { itemCount: wishlistCount } = useWishlist();
  const { setIsSearchOpen, isSearchOpen } = useSearch();
  const { theme, toggleTheme } = useTheme();

  // ── Scroll listener ──
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ── Close mobile menu on navigation ──
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // ── Keyboard: Ctrl+K opens search, Esc closes mobile ──
  useKeyPress('k', () => setIsSearchOpen(true), true);
  useKeyPress('Escape', () => { setMobileOpen(false); setIsSearchOpen(false); });

  // ── Scroll lock while mobile drawer is open ──
  useScrollLock(mobileOpen);

  const cycleTheme = useCallback(() => {
    const next = { light: 'dark', dark: 'forest', forest: 'light' };
    toggleTheme(next[theme] ?? 'light');
  }, [theme, toggleTheme]);

  const ThemeIcon = theme === 'dark' ? Moon : theme === 'forest' ? Trees : Sun;

  return (
    <>
      {/* ── Main Navbar ──────────────────────────────────────── */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-surface/80 backdrop-blur-xl shadow-soft border-b border-border'
            : 'py-5 bg-transparent'
        }`}
        role="banner"
      >
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl flex items-center justify-between" aria-label="Main navigation">

          {/* Logo */}
          <Link to="/" aria-label="GreenNest Nursery Home" className="flex items-center gap-2 group shrink-0">
            <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.5, ease: 'anticipate' }}>
              <Leaf className="w-6 h-6 text-primary" />
            </motion.div>
            <span className="font-heading text-xl font-bold tracking-tight text-text group-hover:text-primary transition-colors">
              GreenNest
            </span>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-7" role="list">
            {NAV_LINKS.map((link) => {
              const active = location.pathname === link.to;
              return (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className={`relative text-sm font-medium transition-colors hover:text-primary ${
                      active ? 'text-primary' : 'text-text'
                    }`}
                    aria-current={active ? 'page' : undefined}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-1 inset-x-0 h-0.5 bg-primary rounded-full"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-1">
            {/* Search */}
            <button
              onClick={() => setIsSearchOpen(true)}
              aria-label="Open search (Ctrl+K)"
              className="p-2 rounded-full text-text hover:text-primary hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Theme Cycle */}
            <button
              onClick={cycleTheme}
              aria-label={`Current theme: ${theme}. Click to switch.`}
              className="p-2 rounded-full text-text hover:text-primary hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <ThemeIcon className="w-5 h-5" />
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              aria-label={`Wishlist — ${wishlistCount} items`}
              className="relative p-2 rounded-full text-text hover:text-rose-500 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 flex items-center justify-center text-[10px] font-bold text-white bg-rose-500 rounded-full"
                >
                  {wishlistCount}
                </motion.span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              aria-label={`Cart — ${itemCount} items`}
              className="relative p-2 rounded-full text-text hover:text-primary hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <motion.span
                  key={itemCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 flex items-center justify-center text-[10px] font-bold text-white bg-primary rounded-full"
                >
                  {itemCount}
                </motion.span>
              )}
            </Link>

            {/* CTA */}
            <Link
              to="/shop"
              className="ml-2 px-5 py-2.5 rounded-full bg-primary text-white text-sm font-semibold hover:bg-primary-hover transition-colors shadow-soft active:scale-95"
            >
              Order Now
            </Link>
          </div>

          {/* Mobile: compact icons + burger */}
          <div className="flex lg:hidden items-center gap-1">
            <button onClick={() => setIsSearchOpen(true)} aria-label="Search" className="p-2 text-text">
              <Search className="w-5 h-5" />
            </button>
            <Link to="/cart" aria-label={`Cart — ${itemCount} items`} className="relative p-2 text-text">
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute top-0.5 right-0.5 w-4 h-4 flex items-center justify-center text-[10px] font-bold text-white bg-primary rounded-full">
                  {itemCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="p-2 text-text"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* ── Mobile Drawer ────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
              aria-hidden="true"
            />

            {/* Drawer panel */}
            <motion.div
              key="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              className="fixed top-0 right-0 bottom-0 z-[70] w-full max-w-xs bg-surface shadow-2xl flex flex-col overflow-y-auto"
              role="dialog"
              aria-label="Mobile navigation"
              aria-modal="true"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-border">
                <span className="font-heading text-lg font-bold text-text">Menu</span>
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="p-2 rounded-full bg-black/5 dark:bg-white/5 text-text hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Nav links */}
              <nav className="flex flex-col px-6 py-6 gap-1 flex-1" aria-label="Mobile navigation links">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      to={link.to}
                      className={`block px-4 py-3 rounded-xl text-lg font-medium transition-colors ${
                        location.pathname === link.to
                          ? 'bg-primary/10 text-primary'
                          : 'text-text hover:bg-black/5 dark:hover:bg-white/5'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Bottom row */}
              <div className="px-6 py-5 border-t border-border flex items-center gap-3">
                <button
                  onClick={cycleTheme}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-black/5 dark:bg-white/5 text-text text-sm font-medium hover:bg-black/10 transition-colors"
                >
                  <ThemeIcon className="w-4 h-4" /> {theme.charAt(0).toUpperCase() + theme.slice(1)}
                </button>
                <Link
                  to="/wishlist"
                  className="relative p-2.5 rounded-xl bg-black/5 dark:bg-white/5 text-text"
                >
                  <Heart className="w-5 h-5" />
                  {wishlistCount > 0 && (
                    <span className="absolute top-1 right-1 w-3.5 h-3.5 text-[9px] font-bold text-white bg-rose-500 rounded-full flex items-center justify-center">
                      {wishlistCount}
                    </span>
                  )}
                </Link>
                <Link
                  to="/shop"
                  className="flex-1 flex items-center justify-center py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-hover transition-colors"
                >
                  Order Now
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Search Overlay ───────────────────────────────────── */}
      <SearchOverlay />
    </>
  );
}
