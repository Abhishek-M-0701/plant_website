import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, ShoppingBag, Trash2, ArrowRight, ChevronRight, 
  MapPin, Check, Sparkles, Leaf 
} from 'lucide-react';

import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { usePlants } from '../hooks/usePlants';
import { formatPrice } from '../utils';
import { SectionWrapper, Container, Grid, Flex, Stack, Divider } from '../components/layout';
import Button from '../components/ui/Button';

export default function Wishlist() {
  const { items, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { plants } = usePlants();

  // Move item to cart from wishlist
  const handleMoveToCart = (plant) => {
    addToCart({
      id: plant.id,
      name: plant.name,
      price: plant.price,
      image: plant.image,
      quantity: 1
    });
    removeFromWishlist(plant.id);
  };

  // Recommendations: fallback if wishlist is empty
  const recommendations = useMemo(() => {
    return plants.slice(0, 4);
  }, [plants]);

  return (
    <>
      <Helmet>
        <title>My Wishlist | GreenNest Nursery — Premium Indian Plants</title>
        <meta name="description" content="Your collection of saved premium Indian plants. Move them to your cart when ready." />
      </Helmet>

      <SectionWrapper className="pt-28 md:pt-32 pb-24 min-h-screen">
        <Container>
          
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs md:text-sm text-text-muted mb-8 font-medium">
            <Link to="/" className="hover:text-primary">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/shop" className="hover:text-primary">Shop</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-text font-semibold">Your Wishlist</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-text mb-10 tracking-tight flex items-center gap-3">
            <Heart className="w-10 h-10 text-rose-500 fill-rose-500" /> Saved Botanicals
          </h1>

          {items.length === 0 ? (
            /* EMPTY WISHLIST STATE */
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="text-center py-16 max-w-lg mx-auto"
            >
              <span className="text-9xl block mb-6 filter drop-shadow-lg">💚</span>
              <h2 className="text-3xl font-heading font-bold mb-4">Your Wishlist is Empty</h2>
              <p className="text-text-muted mb-8 text-lg">
                Save the plants you love and build your dream indoor sanctuary.
              </p>
              <Link to="/shop">
                <Button size="lg" className="rounded-full shadow-elegant">
                  Find Your Perfect Match <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>
          ) : (
            /* WISHLIST GRID */
            <div className="space-y-8">
              <div className="flex justify-between items-center pb-4 border-b border-border">
                <p className="text-sm font-semibold text-text-muted">
                  {items.length} plant{items.length > 1 ? 's' : ''} saved
                </p>
                <button 
                  onClick={clearWishlist} 
                  className="text-xs font-semibold text-rose-500 hover:underline"
                >
                  Clear All
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <AnimatePresence mode="popLayout">
                  {items.map((plant) => (
                    <motion.div
                      key={plant.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                      className="group relative flex flex-col bg-surface rounded-3xl overflow-hidden border border-border shadow-soft hover:shadow-elegant transition-shadow duration-300"
                    >
                      {/* Image section */}
                      <div className="relative aspect-[4/5] overflow-hidden bg-background">
                        <img 
                          src={plant.image} 
                          alt={plant.name}
                          className="w-full h-full object-cover transition-transform duration-75 group-hover:scale-105"
                        />
                        <button
                          onClick={() => removeFromWishlist(plant.id)}
                          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-surface/80 backdrop-blur-sm border border-border flex items-center justify-center text-rose-500 hover:scale-105 transition-all shadow"
                          title="Remove from Wishlist"
                          aria-label="Remove from Wishlist"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Info & CTA Section */}
                      <div className="p-5 flex flex-col flex-grow">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">
                          {plant.category}
                        </span>
                        
                        <h3 className="font-heading font-bold text-text text-base leading-snug mb-1 line-clamp-1">
                          <Link to={`/shop/${plant.id}`} className="hover:text-primary transition-colors">
                            {plant.name}
                          </Link>
                        </h3>
                        <p className="text-xs italic text-text-muted mb-4 line-clamp-1">{plant.sciName}</p>

                        <div className="flex justify-between items-baseline mt-auto mb-4">
                          <span className="text-lg font-bold text-primary">{formatPrice(plant.price)}</span>
                          {plant.originalPrice > plant.price && (
                            <span className="text-xs text-text-muted line-through font-medium">
                              {formatPrice(plant.originalPrice)}
                            </span>
                          )}
                        </div>

                        <button
                          onClick={() => handleMoveToCart(plant)}
                          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full bg-primary hover:bg-primary-hover active:scale-95 text-white text-xs font-bold transition-all shadow"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          Move to Cart
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          )}

          {/* RECOMMENDATIONS */}
          {items.length === 0 && (
            <div className="border-t border-border mt-20 pt-16">
              <h2 className="text-3xl font-heading font-extrabold text-text mb-8 flex items-center gap-3">
                <span className="w-1.5 h-8 bg-primary rounded-full block" />
                Featured Arrivals
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {recommendations.map((p) => (
                  <div key={p.id} className="group relative flex flex-col bg-surface rounded-3xl overflow-hidden border border-border shadow-soft">
                    <div className="relative aspect-[4/5] overflow-hidden bg-background">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-5 flex flex-col flex-grow">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">{p.category}</span>
                      <h3 className="font-heading font-bold text-text text-base leading-snug line-clamp-1 mb-1">
                        <Link to={`/shop/${p.id}`} className="hover:text-primary transition-colors">{p.name}</Link>
                      </h3>
                      <p className="text-xs italic text-text-muted mb-4">{p.sciName}</p>
                      <div className="flex justify-between items-baseline mt-auto">
                        <span className="text-lg font-bold text-primary">{formatPrice(p.price)}</span>
                        <Link to={`/shop/${p.id}`}>
                          <Button size="sm" variant="ghost">View Details</Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </Container>
      </SectionWrapper>
    </>
  );
}
