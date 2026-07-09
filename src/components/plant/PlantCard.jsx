import { memo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, Eye, MessageCircle, Droplets, Sun, Leaf, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatPrice, discountPercent, generateWhatsAppMessageSingle, getPlantVisualStyles } from '../../utils';

/**
 * PlantCard — premium luxury product card for the GreenNest plant catalogue.
 * Includes Apple/Dyson inspired styling with interactive micro-animations.
 */
const PlantCard = memo(function PlantCard({ plant, onQuickView }) {
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [addedFeedback, setAddedFeedback] = useState(false);

  const {
    id, name, sciName, price, originalPrice, image, category,
    care, water, light, isNew, isBestSeller, airPurifying,
    petFriendly, inStock = true, rating = 4.8, reviewCount = 48
  } = plant;

  const discount = discountPercent(originalPrice, price);
  const wishlisted = isWishlisted(id);
  const inCartAlready = isInCart(id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({ id, name, price, image, quantity: 1 });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(plant);
  };

  const handleWhatsApp = (e) => {
    e.preventDefault();
    e.stopPropagation();
    window.open(generateWhatsAppMessageSingle(plant), '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col bg-surfaceGlass/60 backdrop-blur-glass rounded-[2.2rem] overflow-hidden border border-border/70 hover:border-primary/20 shadow-soft hover:shadow-elegant transition-all duration-300"
    >
      {/* Link around the entire card image area */}
      <Link to={`/shop/${id}`} className="block relative aspect-[4/5] overflow-hidden bg-background">
        <div style={getPlantVisualStyles(id)} className="w-full h-full">
          <img
            src={image}
            alt={`${name} — premium greenness`}
            className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-108"
            loading="lazy"
            decoding="async"
          />
        </div>

        {/* Shadow Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 opacity-90 group-hover:opacity-100 transition-opacity duration-300" />

        {/* ── Badges ─────────────────────────────────────────────── */}
        <div className="absolute top-4 left-4 flex flex-col gap-1.5 pointer-events-none z-10">
          {isNew && (
            <span className="px-3 py-1 text-[9px] font-bold uppercase tracking-wider rounded-full bg-primary text-white shadow-soft">
              NEW
            </span>
          )}
          {isBestSeller && (
            <span className="px-3 py-1 text-[9px] font-bold uppercase tracking-wider rounded-full bg-amber-400 text-amber-950 shadow-soft">
              BEST SELLER
            </span>
          )}
          {discount > 0 && (
            <span className="px-3 py-1 text-[9px] font-bold uppercase tracking-wider rounded-full bg-rose-500 text-white shadow-soft">
              {discount}% OFF
            </span>
          )}
          {!inStock && (
            <span className="px-3 py-1 text-[9px] font-bold uppercase tracking-wider rounded-full bg-gray-600 text-white shadow-soft">
              OUT OF STOCK
            </span>
          )}
        </div>

        {/* ── Wishlist Button ────────────────────────────────────── */}
        <button
          onClick={handleWishlist}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={wishlisted}
          className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-white/70 backdrop-blur-md border border-white/20 text-text hover:text-rose-500 transition-all shadow-md hover:scale-110 active:scale-95 z-20"
        >
          <Heart
            className={`w-4.5 h-4.5 transition-colors ${wishlisted ? 'fill-rose-500 text-rose-500' : ''}`}
          />
        </button>

        {/* Quick View + WhatsApp (sliding panel on hover) */}
        <div className="absolute bottom-4 left-4 right-4 flex gap-2 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-20">
          {onQuickView && (
            <button
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); onQuickView(plant); }}
              className="flex-1 flex items-center justify-center gap-1 py-2 rounded-full bg-white/95 backdrop-blur text-text text-[11px] font-bold hover:bg-white transition-all shadow-md active:scale-95"
            >
              <Eye className="w-3.5 h-3.5" /> Quick View
            </button>
          )}
          <button
            onClick={handleWhatsApp}
            className="flex-1 flex items-center justify-center gap-1 py-2 rounded-full bg-green-500/95 backdrop-blur text-white text-[11px] font-bold hover:bg-green-500 transition-all shadow-md active:scale-95"
          >
            <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
          </button>
        </div>
      </Link>

      {/* ── Card Body ─────────────────────────────────────────── */}
      <div className="flex flex-col flex-grow p-5">
        {/* Category tag */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-primary/80">{category}</span>
          {airPurifying && (
            <span className="flex items-center gap-0.5 text-[10px] text-teal-600 font-bold bg-teal-500/10 px-2 py-0.5 rounded-full">
              <Leaf className="w-3 h-3" /> Purifying
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="font-heading font-extrabold text-text text-base leading-snug mb-1 hover:text-primary transition-colors line-clamp-1">
          <Link to={`/shop/${id}`}>{name}</Link>
        </h3>
        
        {/* Scientific Name */}
        <p className="text-xs italic text-text-muted mb-3 line-clamp-1">{sciName}</p>

        {/* Rating Stars */}
        <div className="flex items-center gap-1.5 mb-4">
          <div className="flex text-amber-400 gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.floor(rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-200'
                }`}
              />
            ))}
          </div>
          <span className="text-xs font-bold text-text">{rating}</span>
          <span className="text-[10px] text-text-muted">({reviewCount})</span>
        </div>

        {/* Care indicators */}
        <div className="flex items-center gap-3.5 py-3 border-t border-b border-border/40 text-text-muted mb-4 text-xs font-medium">
          <span title={`Water: ${water}`} className="flex items-center gap-1">
            <Droplets className="w-3.5 h-3.5 text-blue-400" /> {water}
          </span>
          <span title={`Light: ${light}`} className="flex items-center gap-1">
            <Sun className="w-3.5 h-3.5 text-amber-400" /> {light.split(' ')[0]}
          </span>
          <span
            className={`ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
              care === 'Easy' ? 'bg-green-500/10 text-green-600' :
              care === 'Moderate' ? 'bg-amber-500/10 text-amber-600' :
              'bg-red-500/10 text-red-600'
            }`}
          >
            {care}
          </span>
        </div>

        {/* Price & Add to Cart */}
        <div className="flex items-center justify-between mt-auto pt-2 gap-4">
          <div className="flex flex-col">
            <span className="text-lg font-extrabold text-primary leading-tight">{formatPrice(price)}</span>
            {originalPrice > price && (
              <span className="text-xs text-text-muted line-through">{formatPrice(originalPrice)}</span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!inStock}
            className={`w-11 h-11 flex items-center justify-center rounded-full transition-all duration-200 shadow-md ${
              !inStock
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : inCartAlready || addedFeedback
                ? 'bg-green-500 text-white'
                : 'bg-primary text-white hover:bg-primary-hover hover:scale-105 active:scale-95'
            }`}
            aria-label={inCartAlready ? 'Already in cart' : `Add ${name} to cart`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {addedFeedback ? (
                <motion.span
                  key="added"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="text-xs font-bold"
                >
                  ✓
                </motion.span>
              ) : (
                <motion.div
                  key="add"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  <ShoppingBag className="w-5 h-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </motion.div>
  );
});

export default PlantCard;
