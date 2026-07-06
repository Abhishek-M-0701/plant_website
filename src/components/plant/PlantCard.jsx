import { memo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, Eye, MessageCircle, Droplets, Sun, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatPrice, discountPercent, generateWhatsAppMessageSingle } from '../../utils';

/**
 * PlantCard — premium product card for the GreenNest plant catalogue.
 *
 * @param {Object} props - Full plant data object from src/data/plants.js
 * @param {Function} [props.onQuickView] - callback to open QuickView modal
 */
const PlantCard = memo(function PlantCard({ plant, onQuickView }) {
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [addedFeedback, setAddedFeedback] = useState(false);

  const {
    id, name, sciName, price, originalPrice, image, category,
    care, water, light, isNew, isBestSeller, airPurifying,
    petFriendly, inStock = true,
  } = plant;

  const discount = discountPercent(originalPrice, price);
  const wishlisted = isWishlisted(id);
  const inCartAlready = isInCart(id);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart({ id, name, price, image, quantity: 1 });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist(plant);
  };

  const handleWhatsApp = (e) => {
    e.stopPropagation();
    window.open(generateWhatsAppMessageSingle(plant), '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col bg-surface rounded-2xl overflow-hidden border border-border shadow-soft hover:shadow-elegant transition-shadow duration-300"
    >
      {/* ── Image Container ────────────────────────────────────── */}
      <div className="relative aspect-[4/5] overflow-hidden bg-background">
        <Link to={`/shop/${id}`} className="block w-full h-full">
          <img
            src={image}
            alt={`${name} — available at GreenNest Nursery`}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            loading="lazy"
            decoding="async"
          />

          {/* Gradient overlay — reveals actions on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </Link>

        {/* ── Badges ─────────────────────────────────────────────── */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {isNew && (
            <span className="px-2.5 py-1 text-[11px] font-bold rounded-full bg-primary text-white shadow">
              NEW
            </span>
          )}
          {isBestSeller && (
            <span className="px-2.5 py-1 text-[11px] font-bold rounded-full bg-amber-400 text-amber-900 shadow">
              BEST SELLER
            </span>
          )}
          {discount > 0 && (
            <span className="px-2.5 py-1 text-[11px] font-bold rounded-full bg-rose-500 text-white shadow">
              {discount}% OFF
            </span>
          )}
          {!inStock && (
            <span className="px-2.5 py-1 text-[11px] font-bold rounded-full bg-gray-600 text-white shadow">
              OUT OF STOCK
            </span>
          )}
        </div>

        {/* ── Wishlist Button ────────────────────────────────────── */}
        <button
          onClick={handleWishlist}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={wishlisted}
          className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center rounded-full bg-surface/80 backdrop-blur-sm border border-border text-text hover:text-rose-500 transition-all shadow focus:outline-none focus:ring-2 focus:ring-primary/50"
        >
          <Heart
            className={`w-4.5 h-4.5 transition-colors ${wishlisted ? 'fill-rose-500 text-rose-500' : ''}`}
          />
        </button>

        {/* ── Quick View + WhatsApp (appear on hover) ─────────── */}
        <div className="absolute bottom-3 left-3 right-3 flex gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          {onQuickView && (
            <button
              onClick={(e) => { e.stopPropagation(); onQuickView(plant); }}
              aria-label="Quick view plant details"
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full bg-white/90 backdrop-blur text-text text-xs font-semibold hover:bg-white transition-colors shadow"
            >
              <Eye className="w-3.5 h-3.5" /> Quick View
            </button>
          )}
          <button
            onClick={handleWhatsApp}
            aria-label="Order on WhatsApp"
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full bg-green-500/90 backdrop-blur text-white text-xs font-semibold hover:bg-green-500 transition-colors shadow"
          >
            <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
          </button>
        </div>
      </div>

      {/* ── Card Body ─────────────────────────────────────────── */}
      <div className="flex flex-col flex-1 p-4">
        {/* Category tag */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-primary">{category}</span>
          {airPurifying && (
            <span title="Air purifying plant" className="flex items-center gap-0.5 text-[11px] text-teal-500 font-medium">
              <Leaf className="w-3 h-3" /> Air Purifying
            </span>
          )}
        </div>

        {/* Name & Scientific Name */}
        <h3 className="font-heading font-bold text-text text-base leading-snug mb-0.5 line-clamp-1 hover:text-primary transition-colors">
          <Link to={`/shop/${id}`}>{name}</Link>
        </h3>
        <p className="text-xs italic text-text-muted mb-3 line-clamp-1">{sciName}</p>

        {/* Care icons */}
        <div className="flex items-center gap-3 mb-3 text-text-muted">
          <span title={`Water: ${water}`} className="flex items-center gap-1 text-xs">
            <Droplets className="w-3.5 h-3.5 text-blue-400" /> {water}
          </span>
          <span title={`Light: ${light}`} className="flex items-center gap-1 text-xs">
            <Sun className="w-3.5 h-3.5 text-amber-400" /> {light}
          </span>
          <span
            className={`ml-auto text-xs font-semibold px-2 py-0.5 rounded-full ${
              care === 'Easy' ? 'bg-green-500/10 text-green-600' :
              care === 'Moderate' ? 'bg-amber-500/10 text-amber-600' :
              'bg-red-500/10 text-red-600'
            }`}
          >
            {care}
          </span>
        </div>

        {/* Price row */}
        <div className="flex items-baseline gap-2 mt-auto mb-4">
          <span className="text-xl font-bold text-primary">{formatPrice(price)}</span>
          {originalPrice > price && (
            <span className="text-sm text-text-muted line-through">{formatPrice(originalPrice)}</span>
          )}
        </div>

        {/* Add to Cart */}
        <button
          onClick={handleAddToCart}
          disabled={!inStock}
          aria-label={inCartAlready ? 'Already in cart' : `Add ${name} to cart`}
          className={`relative w-full flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50 ${
            !inStock
              ? 'bg-border text-text-muted cursor-not-allowed'
              : inCartAlready || addedFeedback
              ? 'bg-green-500 text-white'
              : 'bg-primary text-white hover:bg-primary-hover active:scale-95'
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            {addedFeedback ? (
              <motion.span
                key="added"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="flex items-center gap-2"
              >
                ✓ Added to Cart
              </motion.span>
            ) : (
              <motion.span
                key="add"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="flex items-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                {inCartAlready ? 'In Cart' : inStock ? 'Add to Cart' : 'Out of Stock'}
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.article>
  );
});

export default PlantCard;
