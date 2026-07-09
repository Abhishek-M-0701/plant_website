import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, Leaf, Shield, Truck, Phone, TrendingUp, Star, 
  ArrowUpRight, Sparkles, CheckCircle2, MessageCircle, Play 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionWrapper, Container, Grid, Flex, Stack } from '../components/layout';
import Button from '../components/ui/Button';
import PlantCard from '../components/plant/PlantCard';
import { usePlants } from '../hooks/usePlants';

const BRAND_FEATURES = [
  { label: 'Sourced fresh from local greenhouses', value: 'Nursery Fresh', title: 'Fresh Plants' },
  { label: 'Custom protective plant frames', value: 'Safe Transit', title: 'Secure Box' },
  { label: 'Curated healthy indoor & outdoor species', value: 'Curated Varieties', title: 'Wide Selection' },
  { label: 'Chat directly for expert diagnosis & guides', value: 'Nursery Care', title: 'Care Desk' },
  { label: 'Order directly to your home via chat checkout', value: 'Fast Access', title: 'WhatsApp Order' }
];



const REVIEWS = [
  {
    name: 'Sarah Mukherji',
    rating: 5,
    date: 'June 20, 2026',
    review: 'The plants arrived in absolute pristine condition! The specialized structural boxing kept my Monstera completely leaf-stress free. Sourced directly from local greenhouses, you can feel the quality difference.',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120',
    verified: true,
    plant: 'Monstera Deliciosa'
  },
  {
    name: 'Karthik Iyer',
    rating: 5,
    date: 'May 14, 2026',
    review: 'Incredibly quick delivery! I ordered a Snake Plant and a ZZ Plant. As a beginner, the interactive care guides on their site made everything so simple. They are both thriving in my Indiranagar office.',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120',
    verified: true,
    plant: 'Ficus Bonsai'
  },
  {
    name: 'Meera Deshmukh',
    rating: 5,
    date: 'April 02, 2026',
    review: 'A truly luxury experience. The Tulsi arrived in a lovely traditional matka pot. It is growing new shoots every week! Sourcing organic botanical pieces has never been this premium.',
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=120',
    verified: true,
    plant: 'Tulsi'
  }
];

const FAQ_ITEMS = [
  { q: 'How often should I water my indoor plants?', a: 'Water only when the top 2 inches of soil feel completely dry. Insert your finger or a wooden chopstick into the soil to check; if it comes out clean, it is time to water. Overwatering is the #1 killer of houseplants.' },
  { q: 'Do plants really purify indoor air?', a: 'Yes! Plants like Areca Palms, Peace Lilies, and Snake Plants absorb volatile organic compounds (VOCs) like benzene and formaldehyde, while releasing fresh oxygen and natural moisture into dry air.' },
  { q: 'How long does delivery take?', a: 'We handpack and dispatch plants within 24 hours. Delivery takes 2-4 business days depending on your location, using specialized transit packaging to prevent leaf stress.' },
  { q: 'Do you offer replacements if a plant arrives damaged?', a: 'Absolutely. We offer a 100% Transit Guarantee. If your plant arrives damaged, simply share a photo with our WhatsApp support within 24 hours for a free replacement.' }
];

export default function Home() {
  const { getFeatured, plants } = usePlants();
  const [activeTab, setActiveTab] = useState('all');
  const [activeFaq, setActiveFaq] = useState(null);
  const [subscriberEmail, setSubscriberEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Featured medicinal plants for homepage Apothecary section
  const featuredMedicinals = useMemo(() => {
    const ids = ['tulsi-rama', 'aloe-vera-barb', 'neem-tree', 'ashwagandha-ginseng'];
    return plants.filter(p => ids.includes(p.id)).slice(0, 4);
  }, [plants]);

  // Filter plants by tab
  const favoritePlants = useMemo(() => {
    if (activeTab === 'new') return plants.filter(p => p.isNew).slice(0, 8);
    if (activeTab === 'best') return plants.filter(p => p.isBestSeller).slice(0, 8);
    if (activeTab === 'easy') return plants.filter(p => p.care === 'Easy').slice(0, 8);
    return plants.slice(0, 8);
  }, [activeTab, plants]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (subscriberEmail.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setSubscriberEmail('');
      }, 3000);
    }
  };

  return (
    <div className="bg-background min-h-screen text-text overflow-x-hidden relative">
      
      {/* Decorative floating leaves */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
        className="absolute top-40 left-[5%] text-4xl text-primary/10 pointer-events-none select-none hidden md:block z-0"
      >
        🌿
      </motion.div>
      <motion.div
        animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut', delay: 1 }}
        className="absolute top-96 right-[4%] text-5xl text-primary/15 pointer-events-none select-none hidden md:block z-0"
      >
        🍃
      </motion.div>

      {/* ─── 1. HERO SECTION ─── */}
      <section className="relative min-h-[92vh] flex items-center pt-28 pb-12 overflow-hidden bg-gradient-to-br from-[#F8FAF7] via-[#F4F6F2] to-[#E9EDE6]">
        {/* Soft background glow circles */}
        <div className="absolute top-10 left-10 w-96 h-96 bg-primary/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-500/15 rounded-full blur-[120px]" />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left text column */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[10px] font-bold tracking-widest text-primary uppercase bg-primary/10 px-4 py-2 rounded-full inline-block">
                Breathe luxury into your space
              </span>
              
              <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-text leading-[1.08] tracking-tight">
                Discover beautiful <br/>
                <span className="text-primary">living art</span> for your <br/>
                luxury interiors
              </h1>
              
              <p className="text-base md:text-lg text-text-muted max-w-xl leading-relaxed font-medium">
                Fresh, premium garden companions sourced directly from elite Indian greenhouses. Delivered to your doorstep in custom-designed plant protective structures.
              </p>

              <div className="flex flex-wrap gap-4 items-center pt-2">
                <Link to="/shop">
                  <Button size="lg" className="rounded-full bg-primary hover:bg-primary-hover text-white px-8 py-4 shadow-elegant font-bold text-xs">
                    Shop Premium Plants
                  </Button>
                </Link>
                
                <Link to="/care">
                  <button className="flex items-center gap-2.5 font-bold text-text hover:text-primary transition-colors p-2 text-xs">
                    <span className="w-10 h-10 rounded-full border border-border flex items-center justify-center bg-white shadow-soft">
                      <Play className="w-3.5 h-3.5 fill-current ml-0.5 text-primary" />
                    </span>
                    Explore Care Doctor
                  </button>
                </Link>
              </div>
            </div>

            {/* Right graphics column */}
            <div className="lg:col-span-6 relative h-[500px] lg:h-[620px] w-full flex items-center justify-center">
              <div className="relative w-full h-full rounded-[40px] overflow-hidden border border-white/40 shadow-elegant">
                <img 
                  src="https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&q=80&w=1000" 
                  alt="Premium GreenNest living space" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              </div>
            </div>

          </div>

          {/* Brand Features List */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 pt-20">
            {BRAND_FEATURES.map((feature, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 rounded-3xl border border-border shadow-soft text-center group hover:-translate-y-1 transition-all flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <span className="text-[10px] text-primary font-bold block uppercase tracking-wider">{feature.title}</span>
                  <h4 className="text-lg font-heading font-extrabold text-text mb-1 leading-snug">{feature.value}</h4>
                  <p className="text-xs text-text-muted leading-relaxed font-medium">{feature.label}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </Container>
      </section>

      {/* ─── 2. MEDICINAL PLANTS SECTION ─── */}
      <section className="py-24 bg-white border-y border-border relative">
        <Container>
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-[10px] font-bold tracking-widest text-primary uppercase bg-primary/10 px-4 py-2 rounded-full inline-block mb-3">
              Botanical Apothecary
            </span>
            <h2 className="text-4xl font-heading font-extrabold text-text">
              Medicinal Gardens
            </h2>
            <p className="text-sm text-text-muted mt-2">
              Explore the therapeutic secrets of nature. Discover organic air purification and medicinal benefits.
            </p>
          </div>

          <div className="flex flex-col gap-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredMedicinals.map((plant) => (
                <PlantCard key={plant.id} plant={plant} />
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ─── 3. FAVORITE PLANTS WITH TABS ─── */}
      <section className="py-24 bg-[#F8FAF7]">
        <Container>
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-4xl font-heading font-extrabold text-text mb-3">Our Curated Plants</h2>
            <p className="text-sm text-text-muted font-medium">Add a lush, air-purifying companion to your interior spaces.</p>
            
            {/* Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              {[
                { id: 'all', label: 'All Plants' },
                { id: 'new', label: 'New Arrivals' },
                { id: 'best', label: 'Best Sellers' },
                { id: 'easy', label: 'Easy Care' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-2 rounded-full text-xs font-bold transition-all border ${
                    activeTab === tab.id 
                      ? 'bg-primary border-primary text-white shadow-soft' 
                      : 'bg-white border-border text-text-muted hover:border-primary hover:text-primary'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Plant Grid */}
          <Grid cols={4} gap={6}>
            {favoritePlants.map((plant) => (
              <PlantCard key={plant.id} plant={plant} />
            ))}
          </Grid>

          <div className="text-center pt-12">
            <Link to="/shop">
              <Button variant="outline" className="rounded-full px-8 py-3.5 border-border hover:border-primary font-bold text-xs">
                Explore Complete Catalog
              </Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* ─── 4. CUSTOMER TESTIMONIALS SECTION ─── */}
      <section className="py-24 bg-white border-y border-border">
        <Container>
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-4xl font-heading font-extrabold text-text mb-3">Customer Love</h2>
            <p className="text-sm text-text-muted font-medium">Bespoke delivery and healthy foliage are highly appreciated by our family.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((test, idx) => (
              <div key={idx} className="p-8 bg-[#F8FAF7] border border-border rounded-[2rem] space-y-6 shadow-soft flex flex-col justify-between">
                <div className="flex text-amber-400 gap-0.5">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4.5 h-4.5 fill-current" />
                  ))}
                </div>
                
                <p className="text-xs text-text-muted leading-relaxed font-medium italic">
                  "{test.review}"
                </p>

                <div className="flex items-center gap-4 pt-4 border-t border-border/40">
                  <img src={test.img} alt={test.name} className="w-11 h-11 rounded-full object-cover shrink-0 border border-white shadow-soft" />
                  <div className="min-w-0">
                    <h4 className="font-heading font-bold text-sm text-text flex items-center gap-1">
                      {test.name} 
                      {test.verified && <span title="Verified Purchase" className="text-[10px] text-primary">✓</span>}
                    </h4>
                    <p className="text-[10px] text-text-muted font-bold uppercase tracking-wider">{test.date} • Purchased {test.plant}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ─── 5. FAQ SECTION ─── */}
      <section className="py-24 bg-[#F8FAF7]">
        <Container className="max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-extrabold text-text mb-4">
              Gardening FAQ
            </h2>
            <p className="text-sm text-text-muted">
              Everything you need to know about setting up and nursing your indoor garden.
            </p>
          </div>

          <div className="space-y-4">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div 
                  key={idx} 
                  className="bg-white rounded-3xl border border-border/80 overflow-hidden transition-all duration-300 shadow-soft"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                  >
                    <span className="font-heading font-bold text-text text-base">{faq.q}</span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      className="text-primary shrink-0 ml-4"
                    >
                      <Star className="w-4 h-4 fill-current text-primary" />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-6 pt-1 border-t border-border/40 text-sm text-text-muted leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

    </div>
  );
}
