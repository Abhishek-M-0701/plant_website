import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, Shield, Truck, Phone, TrendingUp, Users, Play, Heart, Star, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FadeUp, FadeRight, Reveal, Floating } from '../animations/wrappers';
import { SectionWrapper, Container, Grid, Flex, Stack } from '../components/layout';
import Button from '../components/ui/Button';
import GlassCard from '../components/cards/GlassCard';
import PlantCard from '../components/plant/PlantCard';
import { usePlants } from '../hooks/usePlants';

const STATS = [
  { label: 'Happy Plant Lovers', value: '1,900+', title: 'Trusted by' },
  { label: 'Unique Green Beauties', value: '8,000+', title: 'Explore' },
  { label: 'Local Greenhouses', value: '520+', title: 'Backed by' },
  { label: 'by Our Customers', value: '4.9★', title: 'Rated' },
];

export default function Home() {
  const { getFeatured, plants } = usePlants();
  const [activeTab, setActiveTab] = useState('all');
  
  // Filter favorite plants by tab
  const favoritePlants = React.useMemo(() => {
    if (activeTab === 'new') return plants.filter(p => p.isNew).slice(0, 8);
    if (activeTab === 'best') return plants.filter(p => p.isBestSeller).slice(0, 8);
    if (activeTab === 'easy') return plants.filter(p => p.care === 'Easy').slice(0, 8);
    return plants.slice(0, 8);
  }, [activeTab, plants]);

  return (
    <div className="bg-[#F8FAF7] min-h-screen text-[#1F2937] font-body overflow-x-hidden">
      
      {/* ─── 1. HERO SECTION ─── */}
      <section className="relative min-h-[92vh] flex items-center pt-24 pb-12 overflow-hidden bg-gradient-to-br from-[#F8FAF7] via-[#F4F6F2] to-[#E9EDE6]">
        {/* Soft background glow circles */}
        <div className="absolute top-10 left-10 w-96 h-96 bg-[#2E7D32]/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#81C784]/15 rounded-full blur-[120px]" />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left text column */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[11px] font-bold tracking-widest text-[#2E7D32] uppercase bg-[#2E7D32]/10 px-4 py-2 rounded-full inline-block">
                Breathe life into your space
              </span>
              
              <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-[#1F2937] leading-[1.08] tracking-tight">
                Discover beautiful <br/>
                <span className="text-[#2E7D32]">indoor plants</span> for every <br/>
                corner of your home
              </h1>
              
              <p className="text-base md:text-lg text-text-muted max-w-xl leading-relaxed font-medium">
                From indoor greens to outdoor blooms – shop plants, pots, and care tools delivered with love. Sourced directly from local Indian greenhouses.
              </p>

              <div className="flex flex-wrap gap-4 items-center pt-2">
                <Link to="/shop">
                  <Button size="lg" className="rounded-full bg-[#2E7D32] hover:bg-[#1B5E20] text-white px-8 py-4 shadow-elegant font-bold">
                    Shop Now
                  </Button>
                </Link>
                
                <button className="flex items-center gap-2.5 font-bold text-[#1F2937] hover:text-[#2E7D32] transition-colors p-2 text-sm">
                  <span className="w-10 h-10 rounded-full border border-border flex items-center justify-center bg-white shadow-soft">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </span>
                  Watch how GreenNest works
                </button>
              </div>

              <p className="text-xs text-text-muted pt-2 font-medium">
                Join *6,000+* plant lovers growing their dream spaces.
              </p>
            </div>

            {/* Right graphics column */}
            <div className="lg:col-span-6 relative h-[500px] lg:h-[620px] w-full flex items-center justify-center">
              <div className="relative w-full h-full rounded-[40px] overflow-hidden border border-white/40 shadow-elegant">
                <img 
                  src="https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&q=80&w=1000" 
                  alt="Beautiful GreenNest living space" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            </div>

          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-16">
            {STATS.map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-3xl border border-border shadow-soft text-center group hover:-translate-y-1 transition-all">
                <span className="text-xs text-text-muted font-bold block mb-1 uppercase tracking-wider">{stat.title}</span>
                <h4 className="text-3xl font-heading font-extrabold text-[#2E7D32] mb-1">{stat.value}</h4>
                <p className="text-xs text-[#1F2937] font-semibold">{stat.label}</p>
              </div>
            ))}
          </div>

        </Container>
      </section>

      {/* ─── 2. WHY SHOP WITH GREENNEST SECTION ─── */}
      <section className="py-24 bg-white border-y border-border">
        <Container>
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-4xl font-heading font-extrabold text-[#1F2937] mb-4">
              Why Shop with GreenNest?
            </h2>
            <p className="text-sm text-text-muted font-medium">
              From our screen to your space – we're here to make plant shopping smooth and stress-free.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left features */}
            <div className="lg:col-span-4 space-y-12">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-full bg-[#F8FAF7] border border-border flex items-center justify-center text-[#2E7D32]">
                  <Truck className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-heading font-bold text-[#1F2937]">Free and Fast Delivery</h3>
                <p className="text-xs text-text-muted leading-relaxed font-medium">Plants delivered fresh to your door – free on orders over ₹999.</p>
              </div>
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-full bg-[#F8FAF7] border border-border flex items-center justify-center text-[#2E7D32]">
                  <Shield className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-heading font-bold text-[#1F2937]">Hassle-Free Returns</h3>
                <p className="text-xs text-text-muted leading-relaxed font-medium">Changed your mind? Return it within 14 days, no stress.</p>
              </div>
            </div>

            {/* Central plant display */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative p-6 bg-gradient-to-b from-[#F8FAF7] to-white rounded-full border border-border shadow-soft max-w-[280px]">
                <img 
                  src="https://images.unsplash.com/photo-1593696954577-ab3d39317b97?auto=format&fit=crop&q=80&w=600" 
                  alt="Feature plant" 
                  className="w-full h-auto object-contain rounded-full"
                />
              </div>
            </div>

            {/* Right features */}
            <div className="lg:col-span-4 space-y-12">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-full bg-[#F8FAF7] border border-border flex items-center justify-center text-[#2E7D32]">
                  <Phone className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-heading font-bold text-[#1F2937]">24/7 Customer Support</h3>
                <p className="text-xs text-text-muted leading-relaxed font-medium">We're here whenever you need us – day or night.</p>
              </div>
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-full bg-[#F8FAF7] border border-border flex items-center justify-center text-[#2E7D32]">
                  <Leaf className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-heading font-bold text-[#1F2937]">Secure Payments</h3>
                <p className="text-xs text-text-muted leading-relaxed font-medium">Pay safely with 100% encrypted checkout processes.</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ─── 3. CATEGORY BANNERS ─── */}
      <section className="py-20 bg-[#F8FAF7]">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative rounded-[32px] overflow-hidden aspect-[16/10] bg-[#102019] text-white p-8 md:p-12 flex flex-col justify-between group shadow-elegant">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center opacity-30 group-hover:scale-105 transition-transform duration-700" />
              <div className="relative z-10">
                <span className="text-[10px] font-bold tracking-widest text-[#81C784] uppercase bg-white/10 px-3 py-1 rounded-full">Indoor</span>
                <h3 className="text-3xl font-heading font-bold mt-4 mb-2">Low-Maintenance Greens</h3>
                <p className="text-xs text-white/80 max-w-xs leading-relaxed font-medium">Elevate your interiors with easy-care indoor beauties. Perfect for home or office desks.</p>
              </div>
              <div className="relative z-10 pt-4">
                <Link to="/shop?category=Indoor">
                  <Button variant="ghost" className="text-white hover:text-[#81C784] font-bold text-xs p-0 flex items-center gap-2">
                    Explore Now <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative rounded-[32px] overflow-hidden aspect-[16/10] bg-[#2E7D32] text-white p-8 md:p-12 flex flex-col justify-between group shadow-elegant">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center opacity-30 group-hover:scale-105 transition-transform duration-700" />
              <div className="relative z-10">
                <span className="text-[10px] font-bold tracking-widest text-[#81C784] uppercase bg-white/10 px-3 py-1 rounded-full">Outdoor</span>
                <h3 className="text-3xl font-heading font-bold mt-4 mb-2">Garden-Ready Plants</h3>
                <p className="text-xs text-white/80 max-w-xs leading-relaxed font-medium">Bring life to your outdoor spaces with vibrant sun-loving plants built to thrive in warm weather.</p>
              </div>
              <div className="relative z-10 pt-4">
                <Link to="/shop?category=Outdoor">
                  <Button variant="ghost" className="text-white hover:text-[#81C784] font-bold text-xs p-0 flex items-center gap-2">
                    Explore Now <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ─── 4. FAVORITE PLANTS WITH TABS ─── */}
      <section className="py-24 bg-white border-y border-border">
        <Container>
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-4xl font-heading font-extrabold text-[#1F2937] mb-3">Our Favorite Plants</h2>
            <p className="text-sm text-text-muted font-medium">Take home one of our favorites – easy to care for, hard not to love.</p>
            
            {/* Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              {[
                { id: 'all', label: 'All Plants' },
                { id: 'new', label: 'New Arrivals' },
                { id: 'best', label: 'Sales / Best Sellers' },
                { id: 'easy', label: 'Easy Care' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-2 rounded-full text-xs font-bold transition-all border ${
                    activeTab === tab.id 
                      ? 'bg-[#2E7D32] border-[#2E7D32] text-white shadow-soft' 
                      : 'bg-white border-border text-text-muted hover:border-[#2E7D32] hover:text-[#2E7D32]'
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
              <Button variant="outline" className="rounded-full px-8 py-3 border-border hover:border-[#2E7D32] font-bold text-xs">
                Explore More Plants
              </Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* ─── 5. SALE BANNER ─── */}
      <section className="py-20 bg-[#F4F6F2]">
        <Container>
          <div className="bg-[#2E7D32] rounded-[40px] overflow-hidden text-white relative shadow-elegant">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&q=80&w=1000')] bg-cover bg-center opacity-15 mix-blend-overlay" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-12 lg:p-20 relative z-10 items-center">
              
              <div className="lg:col-span-7 space-y-6">
                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 text-white font-bold text-xs uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-[#81C784]" /> Spring into Green
                </span>
                <h3 className="text-4xl lg:text-6xl font-heading font-extrabold leading-tight">
                  25% Off All <br className="hidden md:inline"/>
                  Indoor Plants!
                </h3>
                <p className="text-base text-white/80 max-w-md leading-relaxed font-medium">
                  Bring life to your home with vibrant, easy-care greens. Code applied automatically at checkout.
                </p>
                <Link to="/shop">
                  <Button size="lg" className="rounded-full bg-white hover:bg-[#F8FAF7] text-[#2E7D32] px-8 py-3.5 font-bold text-xs shadow-elegant">
                    Shop the Sale
                  </Button>
                </Link>
              </div>

              <div className="lg:col-span-5 relative h-[300px] w-full flex items-center justify-center">
                <img 
                  src="https://images.unsplash.com/photo-1596547609652-9fc5d8d42850?auto=format&fit=crop&q=80&w=800" 
                  alt="Sales display plant" 
                  className="max-h-[340px] object-contain rounded-[20px] shadow-soft"
                />
              </div>

            </div>
          </div>
        </Container>
      </section>

      {/* ─── 6. TESTIMONIALS SECTION ─── */}
      <section className="py-24 bg-white border-y border-border">
        <Container>
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-4xl font-heading font-extrabold text-[#1F2937] mb-3">Our Happy Customers Say It Best</h2>
            <p className="text-sm text-text-muted font-medium">See why 15,000+ Indian plant parents rate us 4.9★.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                name: 'Sarah M.',
                title: 'Plant Lover',
                review: 'Absolutely love this plant shop! Beautiful, healthy plants and a great selection. The staff was super helpful in recommending the perfect plant for my home. The atmosphere is so calming - I\'ll definitely be back.',
                img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120'
              },
              {
                name: 'Emily R.',
                title: 'Plant Buyer',
                review: 'Absolutely love this plant shop! Beautiful, healthy plants and a great selection. The staff was super helpful in recommending the perfect plant for my home. The atmosphere is so calming - I\'ll definitely be back.',
                img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=120'
              }
            ].map((test, idx) => (
              <div key={idx} className="p-8 bg-[#F8FAF7] border border-border rounded-3xl space-y-6 shadow-soft flex flex-col md:flex-row gap-6 items-start">
                <img src={test.img} alt={test.name} className="w-16 h-16 rounded-full object-cover shrink-0 border border-white shadow-soft" />
                <div className="space-y-3">
                  <p className="text-xs text-text-muted leading-relaxed font-medium italic">"{test.review}"</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-heading font-bold text-sm text-[#1F2937]">{test.name}</h4>
                      <p className="text-[10px] text-text-muted font-bold uppercase">{test.title}</p>
                    </div>
                    <div className="flex text-amber-400 gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ─── 7. NEWSLETTER SECTION ─── */}
      <section className="py-20 bg-[#F8FAF7]">
        <Container>
          <div className="bg-[#102019] rounded-[40px] p-12 lg:p-20 text-center relative overflow-hidden shadow-elegant text-white">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#2E7D32]/25 rounded-full blur-[100px]" />
            
            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <h2 className="text-3xl lg:text-5xl font-heading font-extrabold">Get the Green in Your Inbox</h2>
              <p className="text-white/80 text-sm max-w-md mx-auto leading-relaxed font-medium">
                Subscribe for exclusive plant care guides, discount codes, and fresh seasonal arrivals updates.
              </p>
              
              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-4" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Enter your email..." 
                  className="flex-grow px-6 py-4 rounded-full bg-white/10 border border-white/20 focus:border-[#81C784] focus:ring-2 focus:ring-[#81C784]/20 outline-none transition-all text-white placeholder-white/50 text-sm"
                  required
                />
                <Button type="submit" size="lg" className="rounded-full bg-[#2E7D32] hover:bg-[#1B5E20] text-white font-bold text-xs whitespace-nowrap px-8">
                  Subscribe
                </Button>
              </form>
            </div>
          </div>
        </Container>
      </section>

      {/* ─── 8. BLOG POSTS SECTION ─── */}
      <section className="py-24 bg-white">
        <Container>
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-4xl font-heading font-extrabold text-[#1F2937] mb-3">From the GreenVibe Blog</h2>
            <p className="text-sm text-text-muted font-medium">Grow your plant knowledge with expert tips, care guides, and inspiration.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: '5 Easy Plants For Beginners',
                category: 'Plant Care',
                desc: 'Just starting with plants? These low-maintenance options are perfect.',
                img: 'https://images.unsplash.com/photo-1593696954577-ab3d39317b97?auto=format&fit=crop&q=80&w=400'
              },
              {
                title: 'Top 3 Air-Purifying Plants',
                category: 'Wellness',
                desc: 'Breathe easy with these leafy friends proven to filter indoor air.',
                img: 'https://images.unsplash.com/photo-1599598425947-5202edd56fdb?auto=format&fit=crop&q=80&w=400'
              },
              {
                title: 'Watering Basics For Houseplants',
                category: 'Tutorial',
                desc: 'Confused about how often to water? Follow our simple guidelines.',
                img: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&q=80&w=400'
              },
              {
                title: 'Low-Light Plants That Thrive',
                category: 'Selection',
                desc: 'Got a dim room? These options are happy in shaded corners.',
                img: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=400'
              }
            ].map((blog, idx) => (
              <div key={idx} className="group flex flex-col bg-[#F8FAF7] border border-border rounded-3xl overflow-hidden shadow-soft hover:shadow-elegant transition-shadow">
                <div className="aspect-[4/3] overflow-hidden bg-background">
                  <img src={blog.img} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 flex flex-col flex-grow space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#2E7D32] bg-[#2E7D32]/10 px-2.5 py-1 rounded-full self-start">
                    {blog.category}
                  </span>
                  <h3 className="font-heading font-bold text-[#1F2937] text-base leading-snug line-clamp-1">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-text-muted leading-relaxed font-medium line-clamp-2">
                    {blog.desc}
                  </p>
                  <button className="flex items-center gap-1 text-xs font-bold text-[#2E7D32] hover:text-[#1B5E20] transition-colors pt-2 mt-auto">
                    Read More <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-12">
            <Button variant="outline" className="rounded-full px-8 py-3 border-border hover:border-[#2E7D32] font-bold text-xs">
              Explore Blog
            </Button>
          </div>
        </Container>
      </section>

    </div>
  );
}
