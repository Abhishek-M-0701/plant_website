import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, Trash2, Heart, ArrowRight, MessageCircle, 
  Shield, Truck, Check, HelpCircle, Leaf, Sparkles, MapPin, 
  ChevronRight, Minus, Plus, Calendar
} from 'lucide-react';

import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { usePlants } from '../hooks/usePlants';
import { formatPrice, discountPercent, generateWhatsAppCartMessage } from '../utils';
import { SectionWrapper, Container, Grid, Flex, Stack, Divider } from '../components/layout';
import Button from '../components/ui/Button';
import PlantCard from '../components/plant/PlantCard';

export default function Cart() {
  const { 
    items, itemCount, subtotal, removeFromCart, 
    incrementQty, decrementQty, clearCart 
  } = useCart();
  const { toggleWishlist, isWishlisted, addToWishlist } = useWishlist();
  const { plants } = usePlants();

  // Shipping location state for checkout details
  const [locationInput, setLocationInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [dateInput, setDateInput] = useState('');

  // Calculate order discounts / savings
  const savings = useMemo(() => {
    return items.reduce((sum, item) => {
      // Find full plant to get original price
      const fullPlant = plants.find(p => p.id === item.id);
      if (fullPlant && fullPlant.originalPrice > fullPlant.price) {
        return sum + (fullPlant.originalPrice - fullPlant.price) * item.quantity;
      }
      return sum;
    }, 0);
  }, [items, plants]);

  // Delivery fee (Free above ₹999)
  const deliveryFee = useMemo(() => {
    if (itemCount === 0) return 0;
    return subtotal > 999 ? 0 : 99;
  }, [subtotal, itemCount]);

  const grandTotal = subtotal + deliveryFee;

  // Move item to wishlist from cart
  const handleMoveToWishlist = (item) => {
    const fullPlant = plants.find(p => p.id === item.id);
    if (fullPlant) {
      addToWishlist(fullPlant);
      removeFromCart(item.id);
    }
  };

  // WhatsApp Message Generator
  const handleWhatsAppCheckout = () => {
    if (items.length === 0) return;
    
    if (!nameInput.trim() || !locationInput.trim() || !dateInput) {
      alert('Please fill out your Name, Location, and Preferred Delivery Date before checking out.');
      return;
    }
    
    const waUrl = generateWhatsAppCartMessage(items, {
      name: nameInput.trim(),
      location: locationInput.trim(),
      deliveryDate: dateInput,
    });
    
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  // Recommendations: Best Sellers & Air Purifiers
  const recommendations = useMemo(() => {
    return plants.filter(p => !items.some(item => item.id === p.id)).slice(0, 4);
  }, [plants, items]);

  return (
    <>
      <Helmet>
        <title>Shopping Cart | GreenNest Nursery — Premium Indian Plants</title>
        <meta name="description" content="Review your organic plants in your cart. Free delivery on orders above ₹999." />
      </Helmet>

      <SectionWrapper className="pt-28 md:pt-32 pb-24 min-h-screen">
        <Container>
          
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs md:text-sm text-text-muted mb-8 font-medium">
            <Link to="/" className="hover:text-primary">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/shop" className="hover:text-primary">Shop</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-text font-semibold">Your Cart</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-text mb-10 tracking-tight flex items-center gap-3">
            <ShoppingBag className="w-10 h-10 text-primary" /> Shopping Cart
          </h1>

          {items.length === 0 ? (
            /* EMPTY STATE */
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="text-center py-16 max-w-lg mx-auto"
            >
              <span className="text-9xl block mb-6 filter drop-shadow-lg">🛒</span>
              <h2 className="text-3xl font-heading font-bold mb-4">Your Cart is Empty</h2>
              <p className="text-text-muted mb-8 text-lg">
                Add some lush, air-purifying companions to your space. Sourced fresh from local nurseries.
              </p>
              <Link to="/shop">
                <Button size="lg" className="rounded-full shadow-elegant">
                  Browse Catalog <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>
          ) : (
            /* CART CONTENT */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              
              {/* LEFT: Items List */}
              <div className="lg:col-span-8 space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-border">
                  <p className="text-sm font-semibold text-text-muted">
                    {itemCount} item{itemCount > 1 ? 's' : ''} in cart
                  </p>
                  <button 
                    onClick={clearCart} 
                    className="text-xs font-semibold text-rose-500 hover:underline"
                  >
                    Clear Cart
                  </button>
                </div>

                <div className="space-y-4">
                  <AnimatePresence mode="popLayout">
                    {items.map((item) => {
                      const fullPlant = plants.find(p => p.id === item.id);
                      const discount = fullPlant ? discountPercent(fullPlant.originalPrice, fullPlant.price) : 0;

                      return (
                        <motion.div
                          key={item.id}
                          layout
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.3 }}
                          className="flex flex-col sm:flex-row gap-4 p-4 bg-surface border border-border rounded-3xl items-start sm:items-center relative group"
                        >
                          {/* Image */}
                          <div className="w-24 h-24 rounded-2xl overflow-hidden border border-border bg-background shrink-0">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          </div>

                          {/* Name & details */}
                          <div className="flex-1 space-y-1 min-w-0">
                            <h3 className="font-heading font-bold text-text text-base leading-snug line-clamp-1">
                              <Link to={`/shop/${item.id}`} className="hover:text-primary transition-colors">
                                {item.name}
                              </Link>
                            </h3>
                            {fullPlant && (
                              <p className="text-xs italic text-text-muted line-clamp-1">{fullPlant.sciName}</p>
                            )}
                            <div className="flex items-center gap-2 pt-1">
                              {discount > 0 && (
                                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-rose-100 text-rose-600 border border-rose-200">
                                  {discount}% OFF
                                </span>
                              )}
                              {fullPlant?.airPurifying && (
                                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-teal-100 text-teal-600 border border-teal-200">
                                  AIR PURIFYING
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Quantity Selector */}
                          <div className="flex items-center justify-between p-1.5 bg-background border border-border rounded-full min-w-[110px] sm:mx-4">
                            <button
                              onClick={() => decrementQty(item.id)}
                              className="w-6 h-6 rounded-full hover:bg-border flex items-center justify-center text-text"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-bold text-sm text-text">{item.quantity}</span>
                            <button
                              onClick={() => incrementQty(item.id)}
                              className="w-6 h-6 rounded-full hover:bg-border flex items-center justify-center text-text"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          {/* Subtotal & prices */}
                          <div className="text-right sm:min-w-[100px]">
                            <p className="font-bold text-text text-base">{formatPrice(item.price * item.quantity)}</p>
                            <p className="text-xs text-text-muted font-medium">{formatPrice(item.price)} each</p>
                          </div>

                          {/* Action Overlays (Wishlist, Remove) */}
                          <div className="flex gap-2 sm:ml-4 shrink-0">
                            <button
                              onClick={() => handleMoveToWishlist(item)}
                              className={`w-9 h-9 rounded-full border border-border bg-background flex items-center justify-center transition-colors text-text-muted hover:text-rose-500`}
                              title="Move to Wishlist"
                              aria-label="Move to Wishlist"
                            >
                              <Heart className={`w-4 h-4 ${isWishlisted(item.id) ? 'fill-rose-500 text-rose-500' : ''}`} />
                            </button>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="w-9 h-9 rounded-full border border-border bg-background flex items-center justify-center text-text-muted hover:text-rose-500 transition-colors"
                              title="Remove item"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              </div>

              {/* RIGHT: Order Summary (Sticky) */}
              <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
                <div className="p-6 bg-surface border border-border rounded-3xl space-y-6 shadow-soft">
                  <h3 className="font-heading font-bold text-text text-lg">Order Summary</h3>

                  <div className="space-y-3.5 text-sm text-text-muted">
                    <div className="flex justify-between">
                      <span>Items Count</span>
                      <span className="font-semibold text-text">{itemCount} items</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-semibold text-text">{formatPrice(subtotal)}</span>
                    </div>
                    {savings > 0 && (
                      <div className="flex justify-between text-rose-500">
                        <span>Variegated Savings</span>
                        <span className="font-bold">- {formatPrice(savings)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Delivery Fee</span>
                      <span className="font-semibold text-text">
                        {deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}
                      </span>
                    </div>
                    {deliveryFee > 0 && (
                      <p className="text-[11px] text-primary bg-primary/5 p-2 rounded-xl text-center">
                        💡 Add just *{formatPrice(1000 - subtotal)}* more to unlock *FREE DELIVERY*!
                      </p>
                    )}
                  </div>

                  <Divider />

                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-text text-base">Grand Total</span>
                    <span className="font-extrabold text-primary text-2xl">{formatPrice(grandTotal)}</span>
                  </div>

                  {/* Shipping Info Prompt */}
                  <div className="space-y-3.5">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">
                        Customer Name <span className="text-red-500">*</span>
                      </label>
                      <input 
                        type="text" 
                        placeholder="Your full name"
                        value={nameInput}
                        onChange={(e) => setNameInput(e.target.value)}
                        className="w-full px-4 py-2.5 bg-background border border-border focus:border-primary rounded-xl outline-none text-sm transition-all text-text"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">
                        Delivery Location / City <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                        <input 
                          type="text" 
                          placeholder="e.g. Indiranagar, Bengaluru"
                          value={locationInput}
                          onChange={(e) => setLocationInput(e.target.value)}
                          className="w-full pl-9 pr-4 py-2.5 bg-background border border-border focus:border-primary rounded-xl outline-none text-sm transition-all text-text"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">
                        Preferred Delivery Date <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                        <input 
                          type="date" 
                          value={dateInput}
                          onChange={(e) => setDateInput(e.target.value)}
                          className="w-full pl-9 pr-4 py-2.5 bg-background border border-border focus:border-primary rounded-xl outline-none text-sm transition-all text-text"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Checkout CTA */}
                  <button
                    onClick={handleWhatsAppCheckout}
                    className="w-full flex items-center justify-center gap-2 py-4 rounded-full bg-green-500 hover:bg-green-600 active:scale-98 text-white font-bold transition-all shadow-md"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Place Order via WhatsApp
                  </button>

                  <div className="flex items-center gap-2.5 justify-center text-xs text-text-muted pt-2">
                    <Shield className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Secure Nursery Handcrafted Dispatches</span>
                  </div>
                </div>

                {/* Additional Trust Card */}
                <div className="p-5 bg-surface/50 border border-border rounded-3xl flex gap-3.5">
                  <Truck className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-heading font-bold text-sm mb-1">Guaranteed Safe Logistics</h4>
                    <p className="text-xs text-text-muted leading-relaxed">
                      Every plant is padded inside our custom structure to prevent leaf stress or root displacement.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* RECOMMENDATIONS / YOU MAY ALSO LIKE */}
          {recommendations.length > 0 && (
            <div className="border-t border-border mt-20 pt-16">
              <h2 className="text-3xl font-heading font-extrabold text-text mb-8 flex items-center gap-3">
                <span className="w-1.5 h-8 bg-primary rounded-full block" />
                You May Also Like
              </h2>
              <Grid cols={4} gap={6}>
                {recommendations.map((p) => (
                  <PlantCard key={p.id} plant={p} />
                ))}
              </Grid>
            </div>
          )}

        </Container>
      </SectionWrapper>

      {/* ─── STICKY BOTTOM CHECKOUT BAR FOR MOBILE ─── */}
      {items.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-surface/90 backdrop-blur-md border-t border-border py-3 px-4 flex sm:hidden justify-between items-center shadow-lg">
          <div>
            <span className="text-[10px] uppercase font-bold text-text-muted block">Grand Total</span>
            <span className="text-lg font-bold text-primary">{formatPrice(grandTotal)}</span>
          </div>
          <button
            onClick={handleWhatsAppCheckout}
            className="px-6 py-2.5 rounded-full bg-green-500 hover:bg-green-600 text-white font-bold text-xs flex items-center gap-1.5 shadow"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Order on WhatsApp
          </button>
        </div>
      )}
    </>
  );
}
