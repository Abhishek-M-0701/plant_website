import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, MessageCircle, ShoppingBag, Droplets, Sun, Wind, Thermometer, Leaf, Star } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useScrollLock } from '../../hooks/useScrollLock';
import { formatPrice, generateWhatsAppMessageSingle, getPlantVisualStyles } from '../../utils';
import Button from '../ui/Button';

/**
 * QuickView Modal — displays full plant details in an animated overlay.
 * @param {{ plant: Object|null, onClose: Function }} props
 */
export default function QuickViewModal({ plant, onClose }) {
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [quantity, setQuantity] = useState(1);
  const [selectedImg, setSelectedImg] = useState(0);
  const isOpen = !!plant;

  useScrollLock(isOpen);

  const handleAddToCart = () => {
    if (!plant) return;
    for (let i = 0; i < quantity; i++) {
      addToCart({ id: plant.id, name: plant.name, price: plant.price, image: plant.image });
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && plant && (
        <>
          {/* Backdrop */}
          <motion.div
            key="qv-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Modal */}
          <motion.div
            key="qv-modal"
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 30 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-4 md:inset-8 lg:inset-x-auto lg:left-1/2 lg:-translate-x-1/2 lg:w-full lg:max-w-4xl lg:top-8 lg:bottom-8 z-[90] bg-surface rounded-3xl shadow-2xl overflow-hidden flex flex-col"
            role="dialog"
            aria-label={`Quick view: ${plant.name}`}
            aria-modal="true"
          >
            {/* Close */}
            <button
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-black/10 dark:bg-white/10 text-text hover:bg-black/20 dark:hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col md:flex-row flex-1 overflow-y-auto">
              {/* ── Image panel ──────────────────────────────── */}
              <div className="md:w-2/5 shrink-0 bg-background">
                <div className="aspect-square overflow-hidden">
                  <div style={getPlantVisualStyles(plant.id)} className="w-full h-full">
                    <img
                      src={plant.gallery?.[selectedImg] ?? plant.image}
                      alt={plant.name}
                      className="w-full h-full object-cover"
                      loading="eager"
                    />
                  </div>
                </div>
                {plant.gallery?.length > 1 && (
                  <div className="flex gap-2 p-3 overflow-x-auto">
                    {plant.gallery.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedImg(i)}
                        className={`w-14 h-14 rounded-lg overflow-hidden shrink-0 border-2 transition-colors ${
                          selectedImg === i ? 'border-primary' : 'border-transparent'
                        }`}
                      >
                        <img src={img} alt={`${plant.name} view ${i + 1}`} className="w-full h-full object-cover" loading="lazy" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* ── Info panel ───────────────────────────────── */}
              <div className="flex-1 p-6 md:p-8 overflow-y-auto">
                <span className="text-xs font-bold uppercase tracking-widest text-primary mb-2 block">{plant.category}</span>
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-text mb-1">{plant.name}</h2>
                <p className="text-sm italic text-text-muted mb-4">{plant.sciName}</p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-5">
                  <div className="flex text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < Math.round(plant.rating) ? 'fill-current' : 'fill-border text-border'}`} />
                    ))}
                  </div>
                  <span className="text-sm text-text-muted">{plant.rating} ({plant.reviewCount} reviews)</span>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-3xl font-bold text-primary">{formatPrice(plant.price)}</span>
                  {plant.originalPrice > plant.price && (
                    <span className="text-lg text-text-muted line-through">{formatPrice(plant.originalPrice)}</span>
                  )}
                </div>

                {/* Description */}
                <p className="text-text-muted text-sm leading-relaxed mb-6">{plant.description}</p>

                {/* Care grid */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {[
                    { icon: Droplets, label: 'Water', value: plant.water, color: 'text-blue-400' },
                    { icon: Sun, label: 'Light', value: plant.light, color: 'text-amber-400' },
                    { icon: Wind, label: 'Humidity', value: plant.humidity, color: 'text-teal-400' },
                    { icon: Leaf, label: 'Care Level', value: plant.care, color: 'text-green-400' },
                  ].map(({ icon: Icon, label, value, color }) => (
                    <div key={label} className="flex items-center gap-2.5 p-3 bg-background rounded-xl">
                      <Icon className={`w-4 h-4 shrink-0 ${color}`} />
                      <div>
                        <p className="text-[10px] uppercase tracking-widest text-text-muted">{label}</p>
                        <p className="text-sm font-semibold text-text">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Benefits */}
                {plant.benefits?.length > 0 && (
                  <div className="mb-6">
                    <p className="text-xs font-bold uppercase tracking-widest text-text-muted mb-2">Benefits</p>
                    <ul className="flex flex-col gap-1.5">
                      {plant.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-sm text-text-muted">
                          <span className="text-primary mt-0.5">✓</span> {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Quantity + Add to Cart */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center rounded-full border border-border overflow-hidden">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2.5 text-text hover:bg-black/5 dark:hover:bg-white/5 transition-colors font-bold"
                      aria-label="Decrease quantity"
                    >−</button>
                    <span className="px-4 py-2.5 text-text font-semibold min-w-[40px] text-center" aria-live="polite">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-2.5 text-text hover:bg-black/5 dark:hover:bg-white/5 transition-colors font-bold"
                      aria-label="Increase quantity"
                    >+</button>
                  </div>
                  <Button onClick={handleAddToCart} fullWidth className="flex-1">
                    <ShoppingBag className="w-4 h-4" />
                    {isInCart(plant.id) ? 'Add More' : 'Add to Cart'}
                  </Button>
                </div>

                <a
                  href={generateWhatsAppMessageSingle(plant, quantity)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-green-500 text-white font-semibold hover:bg-green-600 transition-colors"
                >
                  <MessageCircle className="w-5 h-5" /> Order on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
