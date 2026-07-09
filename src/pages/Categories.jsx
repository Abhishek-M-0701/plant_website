import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Leaf, Compass, ShieldCheck, HelpCircle, Sofa, Bed, Laptop, Bath, Sun } from 'lucide-react';
import { SectionWrapper, Container, Grid } from '../components/layout';
import Button from '../components/ui/Button';
import { useSearch } from '../context/SearchContext';

const MAIN_CATEGORIES = [
  {
    id: 'Indoor',
    name: 'Indoor Plants',
    description: 'Transform your interiors with lush, low-light air purifiers.',
    image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&q=80&w=600',
    count: '35 Varieties',
    color: 'from-emerald-500/20 to-emerald-950/80',
    linkType: 'category'
  },
  {
    id: 'Outdoor',
    name: 'Outdoor Plants',
    description: 'Bring vibrant color and fresh vibes to your garden & balcony.',
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=600',
    count: '35 Varieties',
    color: 'from-lime-500/20 to-lime-950/80',
    linkType: 'category'
  },
  {
    id: 'Succulents',
    name: 'Succulents & Cacti',
    description: 'Low-maintenance structural architectural gems for sunny spots.',
    image: 'https://images.unsplash.com/photo-1520412099521-622d23948b0e?auto=format&fit=crop&q=80&w=600',
    count: '22 Varieties',
    color: 'from-teal-500/20 to-teal-950/80',
    linkType: 'category'
  },
  {
    id: 'Herbal',
    name: 'Herbs & Apothecary',
    description: 'Grow aromatic leaves and traditional home remedies.',
    image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=600',
    count: '20 Varieties',
    color: 'from-green-500/20 to-green-950/80',
    linkType: 'category'
  },
  {
    id: 'Flowering',
    name: 'Flowering Plants',
    description: 'Stunning seasonal blooms that paint your space with colors.',
    image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=600',
    count: '32 Varieties',
    color: 'from-rose-500/20 to-rose-950/80',
    linkType: 'category'
  },
  {
    id: 'Fruit',
    name: 'Fruit Plants',
    description: 'Dwarf citrus and terrace trees yielding juicy fruits.',
    image: 'https://images.unsplash.com/photo-1522069169874-00324b8782d8?auto=format&fit=crop&q=80&w=600',
    count: '15 Varieties',
    color: 'from-amber-500/20 to-amber-950/80',
    linkType: 'category'
  }
];

const ROOMS = [
  { id: 'Living Room', name: 'Living Room', desc: 'Bold Statement Foliage', icon: Sofa },
  { id: 'Bedroom', name: 'Bedroom', desc: 'Oxygen Boosters for Sleep', icon: Bed },
  { id: 'Office', name: 'Office Desk', desc: 'Focus & Stress Relief', icon: Laptop },
  { id: 'Bathroom', name: 'Bathroom', desc: 'Humidity Loving Ferns', icon: Bath },
  { id: 'Balcony', name: 'Balcony & Patio', desc: 'Sun Worshipping Bloomer', icon: Sun }
];

const SPECIALS = [
  { id: 'air-purifying', name: 'Air Purifying', image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&q=80&w=400', desc: 'Actively removes VOCs & toxins' },
  { id: 'pet-friendly', name: 'Pet Friendly', image: 'https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?auto=format&fit=crop&q=80&w=400', desc: '100% non-toxic for cats & dogs' },
  { id: 'lucky', name: 'Vastu & Lucky', image: 'https://images.unsplash.com/photo-1597055181300-e3633a207518?auto=format&fit=crop&q=80&w=400', desc: 'Invites positive wealth & prosperity' },
  { id: 'bonsai', name: 'Artisan Bonsai', image: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=400', desc: 'Handcrafted ancient dwarf trees' }
];

export default function Categories() {
  const navigate = useNavigate();
  const { setFilter, resetFilters } = useSearch();

  const handleCategoryClick = (id, type) => {
    resetFilters();
    if (type === 'category') {
      setFilter('categories', [id]);
      navigate(`/shop?category=${encodeURIComponent(id)}`);
    } else if (type === 'tag') {
      if (id === 'air-purifying') setFilter('airPurifying', true);
      if (id === 'pet-friendly') setFilter('petFriendly', true);
      if (id === 'lucky') setFilter('beginnerFriendly', true);
      if (id === 'bonsai') setFilter('categories', ['Succulents']);
      navigate(`/shop?tag=${encodeURIComponent(id)}`);
    } else if (type === 'room') {
      navigate(`/shop?query=${encodeURIComponent(id)}`);
    }
  };

  return (
    <>
      <Helmet>
        <title>Browse Categories | GreenNest Nursery — Luxury Plants Online</title>
        <meta name="description" content="Explore our premium curated categories. Shop indoor, outdoor, air purifying, pet friendly, and flowering plants for your home." />
      </Helmet>

      <SectionWrapper className="pt-28 md:pt-36 pb-24 bg-background overflow-hidden relative">
        <div className="absolute top-1/4 left-[-10%] w-[40vw] h-[40vw] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-[-10%] w-[40vw] h-[40vw] bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

        <Container>
          <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
            <span className="text-[10px] font-bold tracking-widest text-primary uppercase bg-primary/10 px-4 py-2 rounded-full inline-block">
              CURATED COLLECTIONS
            </span>
            <h1 className="text-5xl md:text-6xl font-heading font-extrabold text-[#1B4332] leading-tight">
              Designed by Nature, <br />
              <span className="italic font-light">Curated for Your Space</span>
            </h1>
            <p className="text-sm md:text-base text-[#4A5568] max-w-lg mx-auto font-medium">
              Transform your environment with healthy, locally acclimated plants shipped inside structural safety boxes.
            </p>
          </div>

          <div className="space-y-6 mb-24">
            <h2 className="text-3xl font-heading font-extrabold text-[#1B4332] border-b border-border pb-4">
              Featured Categories
            </h2>
            <Grid cols={3} gap={8} className="md:grid-cols-2 sm:grid-cols-1">
              {MAIN_CATEGORIES.map((cat, idx) => (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: true }}
                  className="group relative h-96 rounded-[2.5rem] overflow-hidden shadow-elegant border border-border/20 cursor-pointer"
                  onClick={() => handleCategoryClick(cat.id, 'category')}
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&q=80&w=600';
                    }}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${cat.color} transition-all duration-300`} />
                  
                  <div className="absolute inset-0 p-8 flex flex-col justify-end text-white z-10">
                    <span className="text-[10px] font-bold tracking-widest text-primary bg-white/95 px-3 py-1 rounded-full w-fit mb-3">
                      {cat.count}
                    </span>
                    <h3 className="text-2xl font-heading font-bold mb-2 text-white">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-white/80 leading-relaxed mb-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500 font-medium">
                      {cat.description}
                    </p>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-white group-hover:text-primary group-hover:bg-white w-fit px-4 py-2.5 rounded-full transition-all duration-300 border border-white/30">
                      Explore Shop <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </Grid>
          </div>

          <div className="space-y-6 mb-24">
            <h2 className="text-3xl font-heading font-extrabold text-[#1B4332] border-b border-border pb-4">
              Shop by Room Recommendation
            </h2>
            <Grid cols={5} gap={4} className="lg:grid-cols-3 sm:grid-cols-2">
              {ROOMS.map((room, idx) => (
                <motion.div
                  key={room.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -6 }}
                  className="p-6 bg-surface border border-border rounded-3xl text-center shadow-soft hover:shadow-elegant transition-all duration-300 cursor-pointer"
                  onClick={() => handleCategoryClick(room.id, 'room')}
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary group-hover:scale-110 transition-transform">
                    <room.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-text mb-1">{room.name}</h3>
                  <p className="text-[11px] text-text-muted font-semibold">{room.desc}</p>
                </motion.div>
              ))}
            </Grid>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-heading font-extrabold text-[#1B4332] border-b border-border pb-4">
              Signature Collections
            </h2>
            <Grid cols={4} gap={6} className="md:grid-cols-2 sm:grid-cols-1">
              {SPECIALS.map((sp, idx) => (
                <motion.div
                  key={sp.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  viewport={{ once: true }}
                  className="group relative h-80 rounded-[2rem] overflow-hidden border border-border shadow-soft cursor-pointer"
                  onClick={() => handleCategoryClick(sp.id, 'tag')}
                >
                  <img
                    src={sp.image}
                    alt={sp.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&q=80&w=400';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                    <h3 className="text-xl font-heading font-bold mb-1 text-white">{sp.name}</h3>
                    <p className="text-[10px] text-white/80 font-medium mb-3">{sp.desc}</p>
                    <div className="text-[10px] font-bold tracking-wider uppercase text-white flex items-center gap-1">
                      Shop Now <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </Grid>
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}
