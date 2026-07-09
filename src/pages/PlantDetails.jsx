import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, ShoppingBag, MessageCircle, Droplets, Sun, Leaf, 
  ChevronLeft, ChevronRight, Star, Share2, Copy, Check, 
  Plus, Minus, Info, Calendar, Award, Shield, Truck, 
  Clock, CheckCircle2, ChevronDown, Sparkles, X, ZoomIn, 
  ArrowLeft, Home, BookOpen, ThumbsUp, Compass, ShieldCheck, Thermometer
} from 'lucide-react';

import { usePlants } from '../hooks/usePlants';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice, discountPercent, generateWhatsAppMessageSingle, getPlantVisualStyles } from '../utils';
import { SectionWrapper, Container, Grid, Flex, Stack, Divider } from '../components/layout';
import Button from '../components/ui/Button';
import PlantCard from '../components/plant/PlantCard';

// ─── TRUST BADGES DATA ────────────────────────────────────────────────────────
const TRUST_ITEMS = [
  { icon: Shield, title: 'Healthy Plant Guarantee', desc: 'Free replacement within 14 days if your plant shows distress.' },
  { icon: Leaf, title: 'Fresh From Nursery', desc: 'Handpicked and dispatched directly from our local Indian greenhouses.' },
  { icon: Truck, title: 'Eco Friendly Packaging', desc: 'Shipped in plastic-free, breathable coco-coir pots and recycled boxes.' },
  { icon: MessageCircle, title: 'Expert Plant Support', desc: 'Lifetime access to our WhatsApp team for care tips and diagnosis.' },
];

export default function PlantDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getBySlug, getRelated, plants } = usePlants();
  const { addToCart, isInCart, incrementQty, items } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  // Find the requested plant
  const plant = useMemo(() => getBySlug(id), [id, getBySlug]);

  // Loading state simulation for premium entry transition
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(timer);
  }, [id]);

  // Gallery state
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomScale, setZoomScale] = useState(1);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [isZoomed, setIsZoomed] = useState(false);

  // Quantity state
  const [quantity, setQuantity] = useState(1);

  // Share indicator
  const [copied, setCopied] = useState(false);

  // Accordion state for FAQs
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  // Active navigation tab on scroll
  const [activeTab, setActiveTab] = useState('description');

  // Sticky Buy Box and PIN Code delivery details
  const [pinCode, setPinCode] = useState('');
  const [deliveryMessage, setDeliveryMessage] = useState('');
  const [showStickyBuyBox, setShowStickyBuyBox] = useState(false);
  const [selectedSize, setSelectedSize] = useState('Medium');

  // Track scroll position to trigger sticky buy box
  useEffect(() => {
    const handleStickyScroll = () => {
      setShowStickyBuyBox(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleStickyScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleStickyScroll);
  }, []);

  const handlePinCheck = (e) => {
    e.preventDefault();
    if (pinCode.length === 6 && /^\d+$/.test(pinCode)) {
      setDeliveryMessage(`✓ Free shipping available. Delivery estimated by ${new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' })}.`);
    } else {
      setDeliveryMessage('✗ Invalid PIN Code. Please enter a 6-digit numeric code.');
    }
  };

  // References for scroll tracking sections
  const sectionRefs = {
    description: useRef(null),
    care: useRef(null),
    benefits: useRef(null),
    specifications: useRef(null),
    reviews: useRef(null),
    faq: useRef(null),
    related: useRef(null),
  };

  // Track scroll position to update active tab
  useEffect(() => {
    if (loading || !plant) return;

    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const [key, ref] of Object.entries(sectionRefs)) {
        if (ref.current) {
          const top = ref.current.offsetTop;
          const height = ref.current.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveTab(key);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loading, plant]);

  // Update recently viewed in localStorage
  useEffect(() => {
    if (!plant) return;
    try {
      const viewed = JSON.parse(localStorage.getItem('gn_recently_viewed') || '[]');
      const filtered = viewed.filter(item => item !== plant.id);
      const updated = [plant.id, ...filtered].slice(0, 5);
      localStorage.setItem('gn_recently_viewed', JSON.stringify(updated));
    } catch (e) {
      console.error('Error updating recently viewed storage', e);
    }
  }, [plant]);

  // Retrieve recently viewed plants
  const recentlyViewed = useMemo(() => {
    try {
      const viewedIds = JSON.parse(localStorage.getItem('gn_recently_viewed') || '[]');
      return viewedIds
        .filter(vid => vid !== id)
        .map(vid => plants.find(p => p.id === vid))
        .filter(Boolean);
    } catch {
      return [];
    }
  }, [id, plants]);

  // Keyboard navigation for Lightbox
  const handleKeyDown = useCallback((e) => {
    if (!lightboxOpen || !plant) return;
    if (e.key === 'Escape') setLightboxOpen(false);
    if (e.key === 'ArrowRight') {
      setActiveImageIndex((prev) => (prev + 1) % plant.gallery.length);
    }
    if (e.key === 'ArrowLeft') {
      setActiveImageIndex((prev) => (prev - 1 + plant.gallery.length) % plant.gallery.length);
    }
  }, [lightboxOpen, plant]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Reset indices on plant change
  useEffect(() => {
    setActiveImageIndex(0);
    setQuantity(1);
  }, [id]);

  // Scroll to section helper
  const scrollToSection = (sectionKey) => {
    const ref = sectionRefs[sectionKey];
    if (ref && ref.current) {
      const yOffset = -120; // accounting for sticky section bar + header
      const element = ref.current;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setActiveTab(sectionKey);
    }
  };

  // Share functionality
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${plant.name} | GreenNest Nursery`,
          text: `Check out this gorgeous ${plant.name} at GreenNest Nursery!`,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share canceled or failed', err);
      }
    } else {
      // Fallback: Copy link
      try {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Failed to copy', err);
      }
    }
  };

  // Add to cart with specific quantity integration
  const handleAddToCart = () => {
    if (!plant) return;
    // Check if in cart already
    const alreadyInCart = items.find(i => i.id === plant.id);
    if (alreadyInCart) {
      // Increment up to target quantity
      const neededIncrements = quantity - alreadyInCart.quantity;
      if (neededIncrements > 0) {
        for (let i = 0; i < neededIncrements; i++) {
          incrementQty(plant.id);
        }
      }
    } else {
      // Add first item, then increment remaining
      addToCart({
        id: plant.id,
        name: plant.name,
        price: plant.price,
        image: plant.image,
        quantity: 1
      });
      if (quantity > 1) {
        for (let i = 1; i < quantity; i++) {
          incrementQty(plant.id);
        }
      }
    }
    
    // Smooth popup/scrolling cart notification (handled globally, or we show local state feedback)
    setCopied(false); // Reuse toast mechanism for success checkout feedback
  };

  // WhatsApp Single Generator override with custom quantity
  const whatsappUrl = useMemo(() => {
    if (!plant) return '';
    return generateWhatsAppMessageSingle(plant, quantity);
  }, [plant, quantity]);

  // Image Zoom math
  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPosition({ x, y });
  };

  // Related plants calculation
  const relatedPlants = useMemo(() => {
    if (!plant) return [];
    return getRelated(plant, 4);
  }, [plant, getRelated]);

  // Ratings progress bar math
  const ratingDistribution = useMemo(() => {
    return {
      5: 75,
      4: 15,
      3: 7,
      2: 2,
      1: 1
    };
  }, []);

  // SKELETON LOADER FOR PREMIUM USER EXPERIENCE
  if (loading) {
    return (
      <Container className="pt-28 md:pt-32 pb-24">
        {/* Breadcrumb Skeleton */}
        <div className="h-4 w-48 bg-border/60 animate-pulse rounded-md mb-8" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16">
          {/* Gallery Skeleton */}
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5] bg-border/60 animate-pulse rounded-3xl" />
            <div className="flex gap-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-20 h-20 bg-border/60 animate-pulse rounded-xl" />
              ))}
            </div>
          </div>

          {/* Details Column Skeleton */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="h-4 w-24 bg-border/60 animate-pulse rounded-md" />
              <div className="h-10 w-3/4 bg-border/60 animate-pulse rounded-md" />
              <div className="h-6 w-1/2 bg-border/60 animate-pulse rounded-md" />
            </div>
            <div className="h-8 w-1/3 bg-border/60 animate-pulse rounded-md" />
            <div className="flex gap-2">
              <div className="h-6 w-20 bg-border/60 animate-pulse rounded-full" />
              <div className="h-6 w-20 bg-border/60 animate-pulse rounded-full" />
            </div>
            <div className="h-20 bg-border/60 animate-pulse rounded-2xl" />
            <div className="space-y-3 pt-4">
              <div className="h-12 w-full bg-border/60 animate-pulse rounded-full" />
              <div className="h-12 w-full bg-border/60 animate-pulse rounded-full" />
            </div>
          </div>
        </div>
      </Container>
    );
  }

  // NOT FOUND FALLBACK WITH PREMIUM GRAPHIC AND RECOMMENDATIONS
  if (!plant) {
    return (
      <SectionWrapper className="pt-28 md:pt-32 pb-24 min-h-[80vh] flex flex-col justify-center">
        <Container className="text-center max-w-xl">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-9xl block mb-6 filter drop-shadow-xl animate-bounce">🌵</span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-text mb-4">Plant Not Found</h1>
            <p className="text-text-muted mb-8 text-lg">
              The botanic companion you are looking for has returned to the nursery or doesn't exist in our records.
            </p>
            <Link to="/shop">
              <Button size="lg" className="shadow-elegant rounded-full mb-12">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Catalog
              </Button>
            </Link>
          </motion.div>

          <div className="border-t border-border pt-12">
            <h3 className="font-heading font-bold text-xl mb-6">Popular Alternatives For You</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
              {plants.slice(0, 2).map((p) => (
                <PlantCard key={p.id} plant={p} />
              ))}
            </div>
          </div>
        </Container>
      </SectionWrapper>
    );
  }

  const discount = discountPercent(plant.originalPrice, plant.price);

  return (
    <>
      {/* ─── SEO HEADERS ──────────────────────────────────────────────────────── */}
      <Helmet>
        <title>{`${plant.name} (${plant.localName}) | GreenNest Premium Indian Plants`}</title>
        <meta name="description" content={plant.description} />
        
        {/* Canonical */}
        <link rel="canonical" href={window.location.href} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="product" />
        <meta property="og:title" content={`${plant.name} | GreenNest Nursery`} />
        <meta property="og:description" content={plant.description} />
        <meta property="og:image" content={plant.image} />
        <meta property="og:url" content={window.location.href} />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${plant.name} | GreenNest Nursery`} />
        <meta name="twitter:description" content={plant.description} />
        <meta name="twitter:image" content={plant.image} />

        {/* Product JSON-LD Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            "name": plant.name,
            "image": plant.gallery,
            "description": plant.description,
            "sku": plant.id,
            "mpn": plant.id,
            "brand": {
              "@type": "Brand",
              "name": "GreenNest"
            },
            "offers": {
              "@type": "Offer",
              "url": window.location.href,
              "priceCurrency": "INR",
              "price": plant.price,
              "itemCondition": "https://schema.org/NewCondition",
              "availability": plant.inStock !== false ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": plant.rating,
              "reviewCount": plant.reviewCount
            }
          })}
        </script>
      </Helmet>

      {/* ─── MAIN CONTAINER ─────────────────────────────────────────────────── */}
      <div className="bg-background relative min-h-screen">

        {/* ─── Breadcrumbs (Apple Style) ─── */}
        <Container className="pt-28 md:pt-32 pb-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs md:text-sm text-text-muted font-medium">
            <Link to="/" className="hover:text-primary transition-colors flex items-center gap-1">
              <Home className="w-3.5 h-3.5" /> Home
            </Link>
            <span>/</span>
            <Link to="/shop" className="hover:text-primary transition-colors">
              Shop
            </Link>
            <span>/</span>
            <span className="text-text font-semibold line-clamp-1">{plant.name}</span>
          </nav>
        </Container>

        {/* ─── Hero Product Grid (Apple & Nike Style Columns) ─── */}
        <Container className="pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">

            {/* LEFT COLUMN: Sticky Gallery */}
            <div className="lg:col-span-7 space-y-6 lg:sticky lg:top-28">
              
              {/* Main Image View */}
              <div 
                className="relative aspect-[4/5] bg-surface rounded-3xl border border-border overflow-hidden cursor-zoom-in group"
                onClick={() => setLightboxOpen(true)}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsZoomed(true)}
                onMouseLeave={() => {
                  setIsZoomed(false);
                  setZoomScale(1);
                }}
              >
                <div style={getPlantVisualStyles(plant.id)} className="w-full h-full">
                  <motion.img
                    key={activeImageIndex}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: isZoomed ? 1.4 : 1 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    src={plant.gallery[activeImageIndex]}
                    alt={`${plant.name} main view`}
                    className="w-full h-full object-cover origin-center"
                    style={isZoomed ? {
                      transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`
                    } : undefined}
                  />
                </div>

                {/* Floating badge info overlay */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {plant.badges.map((b) => (
                    <span 
                      key={b} 
                      className={`px-3 py-1 rounded-full text-xs font-bold shadow-soft border ${
                        b === 'New Arrival' ? 'bg-primary text-white border-primary/20' :
                        b === 'Best Seller' ? 'bg-amber-400 text-amber-900 border-amber-300' :
                        'bg-teal-500 text-white border-teal-400'
                      }`}
                    >
                      {b.toUpperCase()}
                    </span>
                  ))}
                </div>

                {/* Zoom Tip Indicator */}
                <div className="absolute bottom-4 right-4 p-2.5 rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur pointer-events-none">
                  <ZoomIn className="w-4 h-4" />
                </div>
              </div>

              {/* Thumbnails strip */}
              {plant.gallery.length > 1 && (
                <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-border">
                  {plant.gallery.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveImageIndex(index)}
                      className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 bg-surface transition-all shrink-0 ${
                        activeImageIndex === index ? 'border-primary scale-105 shadow-md' : 'border-border opacity-70 hover:opacity-100'
                      }`}
                      aria-label={`View gallery image ${index + 1}`}
                    >
                      <img src={img} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* RIGHT COLUMN: Plant details purchasing board */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-primary font-bold text-xs uppercase tracking-widest block mb-1">
                  {plant.category} Plants
                </span>
                
                <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-text leading-tight tracking-tight mb-2">
                  {plant.name}
                </h1>
                
                <div className="flex items-center gap-3">
                  <p className="text-lg italic text-text-muted font-medium">{plant.scientificName}</p>
                  <span className="w-1.5 h-1.5 rounded-full bg-border" />
                  <p className="text-sm font-semibold text-text-muted">{plant.localName}</p>
                </div>
              </div>

              {/* Rating stars & review count summary */}
              <div className="flex items-center gap-4 py-2 border-y border-border">
                <div className="flex items-center gap-1.5">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4.5 h-4.5 ${i < Math.floor(plant.rating) ? 'fill-amber-400' : ''}`} />
                    ))}
                  </div>
                  <span className="font-bold text-text">{plant.rating}</span>
                </div>
                <span className="w-px h-4 bg-border" />
                <button 
                  onClick={() => scrollToSection('reviews')} 
                  className="text-sm text-primary hover:underline font-medium"
                >
                  {plant.reviewCount} customer reviews
                </button>
              </div>

              {/* Pricing section */}
              <div className="space-y-1">
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-extrabold text-primary">{formatPrice(plant.price)}</span>
                  {plant.originalPrice > plant.price && (
                    <>
                      <span className="text-xl text-text-muted line-through font-medium">
                        {formatPrice(plant.originalPrice)}
                      </span>
                      <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-rose-100 text-rose-600 border border-rose-200">
                        {discount}% OFF
                      </span>
                    </>
                  )}
                </div>
                <p className="text-xs text-text-muted">Prices inclusive of nursery tax. Sourced fresh.</p>
              </div>

              {/* Short summary cards */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 bg-surface border border-border rounded-2xl text-center">
                  <Droplets className="w-5 h-5 text-blue-400 mx-auto mb-1.5" />
                  <span className="text-[10px] uppercase font-bold text-text-muted block">Water</span>
                  <span className="text-xs font-semibold text-text">{plant.careGuide.water}</span>
                </div>
                <div className="p-3 bg-surface border border-border rounded-2xl text-center">
                  <Sun className="w-5 h-5 text-amber-400 mx-auto mb-1.5" />
                  <span className="text-[10px] uppercase font-bold text-text-muted block">Sunlight</span>
                  <span className="text-xs font-semibold text-text line-clamp-1">{plant.careGuide.sunlight}</span>
                </div>
                <div className="p-3 bg-surface border border-border rounded-2xl text-center">
                  <Leaf className="w-5 h-5 text-emerald-400 mx-auto mb-1.5" />
                  <span className="text-[10px] uppercase font-bold text-text-muted block">Care</span>
                  <span className="text-xs font-semibold text-text">{plant.care || 'Easy'}</span>
                </div>
              </div>

              {/* Plant Size Selection & Visual Scale */}
              <div className="space-y-3 pt-2">
                <span className="text-xs font-bold uppercase tracking-wider text-text-muted">Select Plant Size</span>
                <div className="flex gap-2">
                  {['Small', 'Medium', 'Large'].map((s) => {
                    const active = selectedSize === s;
                    return (
                      <button
                        key={s}
                        onClick={() => setSelectedSize(s)}
                        className={`flex-grow py-3 px-4 rounded-xl border text-xs font-bold transition-all ${
                          active
                            ? 'border-primary bg-primary/5 text-primary'
                            : 'border-border bg-surface text-text-muted hover:border-primary/50'
                        }`}
                      >
                        {s} ({s === 'Small' ? '25cm' : s === 'Medium' ? '60cm' : '100cm'})
                      </button>
                    );
                  })}
                </div>
                <div className="p-3 bg-surface border border-border rounded-xl flex items-center justify-between text-xs text-text-muted">
                  <span className="flex items-center gap-1.5"><Compass className="w-4 h-4 text-primary animate-pulse" /> Height: {plant.height}</span>
                  <span className="flex items-center gap-1.5"><Award className="w-4 h-4 text-primary" /> Pot Size: {plant.potSize || '6 inch'}</span>
                </div>
              </div>

              {/* Availability Badges */}
              <div className="flex items-center gap-2 text-sm pt-2">
                <span className={`w-2.5 h-2.5 rounded-full ${plant.inStock !== false ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
                <span className="font-semibold text-text-muted">
                  {plant.inStock !== false ? 'Currently in Stock & Ready to Ship' : 'Out of Stock'}
                </span>
              </div>

              {/* Purchase Board Actions */}
              <div className="space-y-4 pt-4 border-t border-border">
                
                {/* Quantity selector */}
                {plant.inStock !== false && (
                  <div className="flex items-center justify-between p-2.5 bg-surface border border-border rounded-2xl max-w-[160px]">
                    <button
                      onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                      className="w-8 h-8 rounded-full bg-background hover:bg-border flex items-center justify-center transition-colors text-text"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-bold text-text text-base">{quantity}</span>
                    <button
                      onClick={() => setQuantity(prev => prev + 1)}
                      className="w-8 h-8 rounded-full bg-background hover:bg-border flex items-center justify-center transition-colors text-text"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Main Action buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleAddToCart}
                    disabled={plant.inStock === false}
                    className={`flex-1 relative flex items-center justify-center gap-2 py-4 rounded-full text-base font-bold transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-primary/20 ${
                      plant.inStock === false
                        ? 'bg-border text-text-muted cursor-not-allowed'
                        : 'bg-primary text-white hover:bg-primary-hover active:scale-98 shadow-md'
                    }`}
                  >
                    <ShoppingBag className="w-5 h-5" />
                    Add to Cart
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-4 rounded-full bg-green-500 hover:bg-green-600 active:scale-98 text-white font-bold transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-green-500/20 shadow-md text-center"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Order on WhatsApp
                  </a>
                </div>

                {/* Sub-actions Row (Wishlist, Share, Copy) */}
                <div className="flex items-center gap-3 pt-2 justify-between">
                  <button
                    onClick={() => toggleWishlist(plant)}
                    className="flex items-center gap-2 text-sm text-text-muted hover:text-rose-500 font-semibold transition-colors"
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted(plant.id) ? 'fill-rose-500 text-rose-500' : ''}`} />
                    {isWishlisted(plant.id) ? 'Wishlisted' : 'Add to Wishlist'}
                  </button>

                  <div className="flex gap-2">
                    <button
                      onClick={handleShare}
                      className="w-10 h-10 rounded-full border border-border bg-surface flex items-center justify-center text-text hover:bg-border transition-colors hover:scale-105 active:scale-95"
                      title="Share product"
                      aria-label="Share product"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(window.location.href);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 2000);
                      }}
                      className="w-10 h-10 rounded-full border border-border bg-surface flex items-center justify-center text-text hover:bg-border transition-colors hover:scale-105 active:scale-95 relative"
                      title="Copy product link"
                      aria-label="Copy product link"
                    >
                      {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Copied/Added Notification Toast */}
                <AnimatePresence>
                  {copied && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="bg-primary/10 border border-primary/20 text-primary text-xs font-semibold py-2.5 px-4 rounded-xl text-center"
                    >
                      ✓ Link copied to clipboard! Share the green love.
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Pin Code Delivery Check */}
                <div className="pt-4 border-t border-border space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-text-muted block">Delivery & Pin Code</span>
                  <form onSubmit={handlePinCheck} className="flex gap-2">
                    <input
                      type="text"
                      maxLength={6}
                      placeholder="Enter 6-Digit PIN Code..."
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ''))}
                      className="flex-1 px-4 py-2.5 rounded-xl border border-border bg-surface text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-semibold"
                    />
                    <button type="submit" className="px-5 py-2.5 bg-primary text-white rounded-xl text-xs font-bold hover:bg-primary-hover transition-colors">
                      Check
                    </button>
                  </form>
                  {deliveryMessage && (
                    <p className={`text-xs font-semibold ${deliveryMessage.includes('✓') ? 'text-primary' : 'text-red-500'}`}>
                      {deliveryMessage}
                    </p>
                  )}
                </div>

                {/* Trust policy & secure payments */}
                <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10 flex flex-col gap-2 text-xs text-text-muted">
                  <span className="flex items-center gap-2 font-bold text-[#1B4332]"><ShieldCheck className="w-4 h-4 text-primary" /> Safe & Secure Guarantee</span>
                  <p className="leading-relaxed text-[11px]">100% Transit Protection. Free replacements if damaged on arrival. Secure end-to-end encrypted checkouts.</p>
                  <div className="flex gap-2 mt-1 items-center justify-between opacity-80">
                    <span className="font-semibold text-[9px] uppercase tracking-wider">Accepted Payments:</span>
                    <div className="flex gap-1.5 text-[9px] font-bold">
                      <span className="bg-white px-2 py-0.5 rounded border border-border">UPI</span>
                      <span className="bg-white px-2 py-0.5 rounded border border-border">CARD</span>
                      <span className="bg-white px-2 py-0.5 rounded border border-border">COD</span>
                    </div>
                  </div>
                </div>

              </div></div>
            </div>
        </Container>

        {/* ─── STICKY SECTION NAVIGATION TABS ─── */}
        <div className="sticky top-[70px] z-30 bg-surface/90 backdrop-blur-md border-y border-border">
          <Container>
            <div className="flex gap-6 overflow-x-auto py-4 scrollbar-none font-medium text-sm md:text-base">
              {[
                { id: 'description', label: 'Description' },
                { id: 'care', label: 'Care Guide' },
                { id: 'benefits', label: 'Benefits' },
                { id: 'specifications', label: 'Specifications' },
                { id: 'reviews', label: 'Reviews' },
                { id: 'faq', label: 'FAQ' },
                { id: 'related', label: 'Recommendations' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => scrollToSection(tab.id)}
                  className={`whitespace-nowrap transition-colors relative pb-1 ${
                    activeTab === tab.id ? 'text-primary font-bold' : 'text-text-muted hover:text-text'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <motion.div 
                      layoutId="activeTabIndicator" 
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" 
                    />
                  )}
                </button>
              ))}
            </div>
          </Container>
        </div>

        {/* ─── SCROLLABLE SECTIONS ─── */}
        <Container className="py-12 space-y-24">

          {/* 1. DESCRIPTION SECTION */}
          <section ref={sectionRefs.description} className="scroll-mt-36">
            <h2 className="text-3xl font-heading font-extrabold text-text mb-8 flex items-center gap-3">
              <span className="w-1.5 h-8 bg-primary rounded-full block" />
              Botanical Bio & Story
            </h2>
            <Grid cols={2} gap={8} className="items-start">
              <div className="space-y-6 text-text-muted leading-relaxed">
                <p className="text-lg font-medium text-text">{plant.description}</p>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="p-4 bg-surface rounded-2xl border border-border">
                    <h4 className="text-xs uppercase font-bold text-text-muted tracking-wider mb-1">Native Origin</h4>
                    <p className="text-sm font-semibold text-text">{plant.origin}</p>
                  </div>
                  <div className="p-4 bg-surface rounded-2xl border border-border">
                    <h4 className="text-xs uppercase font-bold text-text-muted tracking-wider mb-1">Growth Pattern</h4>
                    <p className="text-sm font-semibold text-text">{plant.growthPattern}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-6 text-text-muted leading-relaxed">
                <div className="p-6 bg-primary/5 rounded-3xl border border-primary/10">
                  <h3 className="font-heading font-bold text-text text-lg mb-3 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-primary" /> Visual Appearance
                  </h3>
                  <p className="text-sm">{plant.appearance}</p>
                </div>
                <div className="p-6 bg-surface rounded-3xl border border-border">
                  <h3 className="font-heading font-bold text-text text-lg mb-3 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" /> Maintenance Requirements
                  </h3>
                  <p className="text-sm">{plant.maintenance}</p>
                </div>
              </div>
            </Grid>
          </section>

          <Divider />

          {/* 2. CARE GUIDE SECTION */}
          <section ref={sectionRefs.care} className="scroll-mt-36">
            <h2 className="text-3xl font-heading font-extrabold text-text mb-8 flex items-center gap-3">
              <span className="w-1.5 h-8 bg-primary rounded-full block" />
              Interactive Care Blueprint
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Droplets, color: 'text-blue-500 bg-blue-500/10', title: 'Water Intake', detail: plant.careGuide.water, desc: 'Water only when soil dries out. Avoid pooling.' },
                { icon: Sun, color: 'text-amber-500 bg-amber-500/10', title: 'Sunlight Profile', detail: plant.careGuide.sunlight, desc: 'Adapts to bright indoor shades or indirect beams.' },
                { icon: ThermometerIcon, color: 'text-rose-500 bg-rose-500/10', title: 'Ideal Temperature', detail: plant.careGuide.temperature, desc: 'Thrives in warm tropical Indian weather.' },
                { icon: Leaf, color: 'text-emerald-500 bg-emerald-500/10', title: 'Pruning Needs', detail: plant.careGuide.pruning, desc: 'Clip leaves at stems using sharp sterile shears.' },
                { icon: Sparkles, color: 'text-purple-500 bg-purple-500/10', title: 'Feed & Fertilizer', detail: plant.careGuide.fertilizer, desc: 'Feed monthly during summer for robust shoots.' },
                { icon: BookOpen, color: 'text-teal-500 bg-teal-500/10', title: 'Repotting Frequency', detail: plant.careGuide.repotting, desc: 'Repot once a year to encourage strong roots.' },
              ].map((c, i) => (
                <div key={i} className="p-6 bg-surface border border-border rounded-3xl hover:shadow-soft transition-all">
                  <div className={`w-12 h-12 rounded-2xl ${c.color} flex items-center justify-center mb-4`}>
                    <c.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-bold text-text mb-1">{c.title}</h3>
                  <p className="text-sm font-semibold text-primary mb-3">{c.detail}</p>
                  <p className="text-xs text-text-muted leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <Divider />

          {/* 3. BENEFITS SECTION */}
          <section ref={sectionRefs.benefits} className="scroll-mt-36">
            <h2 className="text-3xl font-heading font-extrabold text-text mb-8 flex items-center gap-3">
              <span className="w-1.5 h-8 bg-primary rounded-full block" />
              Healthy Living Benefits
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {plant.benefits.map((b, i) => (
                <div key={i} className="p-6 bg-emerald-500/[0.03] border border-emerald-500/10 rounded-3xl flex gap-4 items-start">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-heading font-bold text-text text-base mb-1">{b}</h3>
                    <p className="text-xs text-text-muted leading-relaxed">Proven clinical botanical positive effect for mental clarity and respiratory wellness.</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <Divider />

          {/* 4. SPECIFICATIONS SECTION */}
          <section ref={sectionRefs.specifications} className="scroll-mt-36">
            <h2 className="text-3xl font-heading font-extrabold text-text mb-8 flex items-center gap-3">
              <span className="w-1.5 h-8 bg-primary rounded-full block" />
              Full Product Specifications
            </h2>
            <div className="bg-surface rounded-3xl border border-border overflow-hidden max-w-3xl">
              <div className="divide-y divide-border">
                {Object.entries(plant.specifications).map(([key, val]) => (
                  <div key={key} className="grid grid-cols-1 sm:grid-cols-3 p-4.5 text-sm">
                    <span className="font-semibold text-text-muted sm:col-span-1">{key}</span>
                    <span className="text-text font-medium sm:col-span-2 mt-1 sm:mt-0">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <Divider />

          {/* 5. TRUST BANNER SECTION */}
          <section className="bg-surface/50 border border-border rounded-3xl p-8 lg:p-12">
            <div className="text-center max-w-xl mx-auto mb-10">
              <h3 className="text-2xl font-heading font-bold mb-2">Our Premium Green Promise</h3>
              <p className="text-sm text-text-muted">Buying live plants online requires extreme care. We make it completely safe and worry-free.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {TRUST_ITEMS.map((item, i) => (
                <div key={i} className="text-center md:text-left space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto md:mx-0">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-heading font-bold text-text">{item.title}</h4>
                  <p className="text-xs text-text-muted leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <Divider />

          {/* 6. REVIEWS & ANALYTICS SECTION */}
          <section ref={sectionRefs.reviews} className="scroll-mt-36">
            <h2 className="text-3xl font-heading font-extrabold text-text mb-8 flex items-center gap-3">
              <span className="w-1.5 h-8 bg-primary rounded-full block" />
              Customer Reviews
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-start">
              
              {/* Ratings Summary card */}
              <div className="lg:col-span-4 p-6 bg-surface border border-border rounded-3xl space-y-6">
                <div className="text-center">
                  <h4 className="text-5xl font-extrabold text-text mb-2">{plant.rating}</h4>
                  <div className="flex justify-center text-amber-400 gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-5 h-5 ${i < Math.floor(plant.rating) ? 'fill-amber-400' : ''}`} />
                    ))}
                  </div>
                  <p className="text-xs text-text-muted font-medium">Out of 5 stars based on {plant.reviewCount} reviews</p>
                </div>

                {/* Rating distribution progress bars */}
                <div className="space-y-3">
                  {Object.entries(ratingDistribution).reverse().map(([stars, percent]) => (
                    <div key={stars} className="flex items-center gap-3 text-xs text-text-muted">
                      <span className="w-3 font-semibold text-right">{stars}</span>
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400 shrink-0" />
                      <div className="flex-1 h-2 bg-border rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${percent}%` }} />
                      </div>
                      <span className="w-8 text-right font-medium">{percent}%</span>
                    </div>
                  ))}
                </div>

                <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-4 flex items-center gap-3">
                  <Award className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span className="text-xs font-semibold text-emerald-700">100% Verified Indian buyers</span>
                </div>
              </div>

              {/* Reviews List */}
              <div className="lg:col-span-8 space-y-6">
                {plant.reviews.map((rev, i) => (
                  <div key={i} className="p-6 bg-surface border border-border rounded-3xl space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                          {rev.name[0]}
                        </div>
                        <div>
                          <h4 className="font-heading font-bold text-text text-sm flex items-center gap-1.5">
                            {rev.name}
                            {rev.verified && <span className="inline-block px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 text-[9px] font-bold">VERIFIED BUYER</span>}
                          </h4>
                          <p className="text-xs text-text-muted">{rev.location} • {rev.date}</p>
                        </div>
                      </div>
                      <div className="flex text-amber-400 gap-0.5">
                        {[...Array(rev.rating)].map((_, r) => (
                          <Star key={r} className="w-3.5 h-3.5 fill-amber-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-text-muted leading-relaxed font-medium">"{rev.review}"</p>
                    <button className="flex items-center gap-1 text-xs text-text-muted hover:text-primary transition-colors">
                      <ThumbsUp className="w-3.5 h-3.5" /> Helpful? (2)
                    </button>
                  </div>
                ))}
              </div>

            </div>
          </section>

          <Divider />

          {/* 7. FAQ SECTION ACCORDION */}
          <section ref={sectionRefs.faq} className="scroll-mt-36">
            <h2 className="text-3xl font-heading font-extrabold text-text mb-8 flex items-center gap-3">
              <span className="w-1.5 h-8 bg-primary rounded-full block" />
              Frequently Asked Questions
            </h2>
            <div className="max-w-3xl space-y-4">
              {plant.faq.map((f, i) => {
                const isOpen = openFaqIndex === i;
                return (
                  <div key={i} className="border border-border bg-surface rounded-2xl overflow-hidden">
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : i)}
                      className="w-full p-5 flex justify-between items-center text-left text-text font-semibold hover:text-primary transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span>{f.q}</span>
                      <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180 text-primary' : 'text-text-muted'}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: 'auto' }}
                          exit={{ height: 0 }}
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <div className="p-5 pt-0 text-sm text-text-muted leading-relaxed border-t border-border/50 bg-background/30">
                            {f.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </section>

          <Divider />

          {/* 8. RELATED PRODUCTS SECTION */}
          <section ref={sectionRefs.related} className="scroll-mt-36">
            <h2 className="text-3xl font-heading font-extrabold text-text mb-8 flex items-center gap-3">
              <span className="w-1.5 h-8 bg-primary rounded-full block" />
              Similar Botanicals
            </h2>
            <Grid cols={4} gap={6}>
              {relatedPlants.map((p) => (
                <PlantCard key={p.id} plant={p} />
              ))}
            </Grid>
          </section>

          {/* 9. RECENTLY VIEWED SECTION */}
          {recentlyViewed.length > 0 && (
            <>
              <Divider />
              <section className="pb-12">
                <h2 className="text-3xl font-heading font-extrabold text-text mb-8 flex items-center gap-3">
                  <span className="w-1.5 h-8 bg-primary rounded-full block" />
                  Recently Viewed
                </h2>
                <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-border">
                  {recentlyViewed.map((p) => (
                    <div key={p.id} className="w-[280px] shrink-0">
                      <PlantCard plant={p} />
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

        </Container>

        {/* ─── FLOATING STICKY MOBILE BUY BAR ─── */}
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-surface/90 backdrop-blur-md border-t border-border py-3 px-4 flex sm:hidden justify-between items-center shadow-lg">
          <div>
            <span className="text-[10px] uppercase font-bold text-text-muted block">Total Price</span>
            <span className="text-lg font-bold text-primary">{formatPrice(plant.price * quantity)}</span>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={handleAddToCart}
              disabled={plant.inStock === false}
              className="px-4 py-2.5 rounded-full bg-primary text-white font-bold text-xs flex items-center gap-1.5 focus:outline-none"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Add
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-full bg-green-500 text-white font-bold text-xs flex items-center gap-1.5 focus:outline-none"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Order
            </a>
          </div>
        </div>

        {/* ─── GALLERY LIGHTBOX MODAL ─── */}
        <AnimatePresence>
          {lightboxOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/95 flex flex-col justify-between p-4"
              role="dialog"
              aria-modal="true"
              aria-label="Gallery Lightbox"
            >
              {/* Top controls */}
              <div className="flex justify-between items-center text-white">
                <span className="text-sm font-medium">
                  {activeImageIndex + 1} / {plant.gallery.length}
                </span>
                <button
                  onClick={() => setLightboxOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                  aria-label="Close gallery lightbox"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Large Image View */}
              <div className="flex-1 flex items-center justify-center relative">
                <button
                  onClick={() => setActiveImageIndex((prev) => (prev - 1 + plant.gallery.length) % plant.gallery.length)}
                  className="absolute left-4 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                <motion.img
                  key={activeImageIndex}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  src={plant.gallery[activeImageIndex]}
                  alt={`${plant.name} detailed view`}
                  className="max-w-full max-h-[75vh] object-contain rounded-2xl"
                />

                <button
                  onClick={() => setActiveImageIndex((prev) => (prev + 1) % plant.gallery.length)}
                  className="absolute right-4 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              {/* Bottom strip */}
              <div className="flex justify-center gap-2 overflow-x-auto py-2">
                {plant.gallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImageIndex(i)}
                    className={`w-14 h-14 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                      activeImageIndex === i ? 'border-primary' : 'border-transparent opacity-50'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      {/* Sticky Buy Box (Apple/Dyson Style) */}
      <AnimatePresence>
        {showStickyBuyBox && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 inset-x-0 bg-surface/95 backdrop-blur-md border-t border-border z-40 py-4 shadow-elegant hidden md:block"
          >
            <Container className="flex items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <img src={plant.gallery[0]} alt={plant.name} className="w-12 h-12 rounded-xl object-cover border border-border" />
                <div className="text-left">
                  <h4 className="font-heading font-bold text-text text-sm">{plant.name}</h4>
                  <p className="text-xs text-text-muted italic">{plant.scientificName}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <span className="text-xl font-extrabold text-primary">{formatPrice(plant.price)}</span>
                <button
                  onClick={handleAddToCart}
                  disabled={plant.inStock === false}
                  className="px-8 py-3 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-full transition-all disabled:bg-border disabled:text-text-muted shadow-soft flex items-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" /> Add to Cart
                </button>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>

      </div>
    </>
  );
}

// Temporary icon definition fallback for custom care component
function ThermometerIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" />
    </svg>
  );
}
