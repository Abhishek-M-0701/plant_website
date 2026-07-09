import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Search, Clock, Calendar, User, ArrowRight, Play, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionWrapper, Container, Grid, Flex, Stack } from '../components/layout';
import Button from '../components/ui/Button';

const BLOG_ARTICLES = [
  {
    id: 1,
    title: 'The Ultimate Guide to Calathea Care: How to Prevent Crispy Edges',
    excerpt: 'Calatheas are notoriously dramatic. Learn the exact humidity, watering, and soil secrets to keep their leaves vibrant and healthy in Indian climates.',
    content: '',
    category: 'Plant Care',
    author: 'Aarav Mehta',
    authorRole: 'Chief Botanist',
    date: 'June 28, 2026',
    readTime: '6 min read',
    image: '/images/plants/indoor/monstera.webp',
    featured: true,
    tags: ['Calathea', 'Watering', 'Humidity']
  },
  {
    id: 2,
    title: 'Vastu Shastra: Where to Place Your Money Plant for Positive Energy',
    excerpt: 'Unlock financial abundance and emotional harmony by correctly placing your Epipremnum Aureum according to ancient architectural sciences.',
    category: 'Styling & Vastu',
    author: 'Meera Iyer',
    date: 'June 15, 2026',
    readTime: '4 min read',
    image: '/images/plants/indoor/money-plant.webp',
    tags: ['Vastu', 'Money Plant', 'Home Decor']
  },
  {
    id: 3,
    title: 'How to Propagate Snake Plants: A Step-by-Step Tutorial',
    excerpt: 'Propagating Sansevieria is incredibly rewarding. We walk through water rooting, leaf division, and soil cuttings with 100% success rates.',
    category: 'Propagation',
    author: 'Rohan Sharma',
    date: 'May 30, 2026',
    readTime: '5 min read',
    image: '/images/plants/indoor/snake-plant.webp',
    tags: ['Propagating', 'Snake Plant', 'Beginner']
  },
  {
    id: 4,
    title: '10 Air Purifying Plants NASA Recommends for Bedrooms',
    excerpt: 'Struggling with sleep quality? These NASA-tested indoor plants release oxygen at night and filter harmful benzene and formaldehyde.',
    category: 'Health & Wellness',
    author: 'Dr. Anjali Patil',
    date: 'May 14, 2026',
    readTime: '7 min read',
    image: '/images/plants/indoor/areca-palm.webp',
    tags: ['Air Purifying', 'Health', 'NASA']
  },
  {
    id: 5,
    title: 'Balcony Gardening: Thriving Through the Indian Summer Heat',
    excerpt: 'When temperatures cross 40°C, outdoor plants need special protection. Discover shading, watering, and summer mulching techniques.',
    category: 'Outdoor Gardening',
    author: 'Karthik Nair',
    date: 'April 22, 2026',
    readTime: '8 min read',
    image: '/images/plants/outdoor/bougainvillea-purple.webp',
    tags: ['Summer', 'Balcony', 'Outdoor']
  },
  {
    id: 6,
    title: 'The Ancient Healing Properties of Holy Basil (Tulsi)',
    excerpt: 'Explore the physiological adaptogenic benefits of Tulsi. From boosting immune health to organic insect repelling, learn why it is sacred.',
    category: 'Medicinal Herbs',
    author: 'Dr. Vaidya Kumar',
    date: 'April 05, 2026',
    readTime: '5 min read',
    image: '/images/plants/outdoor/tulsi-rama.webp',
    tags: ['Tulsi', 'Medicinal', 'Ayurveda']
  }
];

const CATEGORIES = ['All', 'Plant Care', 'Styling & Vastu', 'Propagation', 'Health & Wellness', 'Outdoor Gardening', 'Medicinal Herbs'];

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  const filteredArticles = useMemo(() => {
    return BLOG_ARTICLES.filter((article) => {
      const matchesSearch =
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = activeCategory === 'All' || article.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const featuredArticle = useMemo(() => {
    return BLOG_ARTICLES.find(a => a.featured) || BLOG_ARTICLES[0];
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <>
      <Helmet>
        <title>GreenNest Journal | Premium Plant Care & Styling Editorial</title>
        <meta name="description" content="Discover professional tips, plant styling guides, medicinal herb secrets, and detailed plant care articles by our botanical experts." />
      </Helmet>

      <SectionWrapper className="pt-28 md:pt-36 pb-24 bg-background">
        <Container>
          {/* Header */}
          <div className="text-center max-w-xl mx-auto mb-16 space-y-4">
            <span className="text-[10px] font-bold tracking-widest text-primary uppercase bg-primary/10 px-4 py-2 rounded-full inline-block">
              GREENNEST JOURNAL
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-[#1B4332]">
              Botanical Insights & Care Guides
            </h1>
            <p className="text-sm text-[#4A5568] font-medium">
              Expert articles designed to help your plants flourish and bring premium organic styling into your home.
            </p>
          </div>

          {/* Search and Category Filters */}
          <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-16 pb-8 border-b border-border">
            <div className="flex flex-wrap gap-2.5 justify-center md:justify-start">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => { setActiveCategory(cat); setCurrentPage(1); }}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                    activeCategory === cat
                      ? 'bg-primary text-white shadow-soft'
                      : 'bg-surface border border-border text-text-muted hover:border-primary hover:text-primary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-full border border-border bg-surface text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>
          </div>

          {/* Featured Article (only visible when not searching/filtering or when category is All) */}
          {activeCategory === 'All' && !searchQuery && featuredArticle && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-surface border border-border/40 rounded-[3rem] p-8 md:p-12 mb-20 shadow-soft"
            >
              <div className="lg:col-span-7 h-96 rounded-[2rem] overflow-hidden relative group">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&q=80&w=800';
                  }}
                />
                <div className="absolute inset-0 bg-black/10" />
              </div>
              <div className="lg:col-span-5 space-y-6">
                <span className="text-[10px] font-bold tracking-widest text-primary uppercase bg-primary/10 px-3 py-1.5 rounded-full inline-block">
                  Featured Article • {featuredArticle.category}
                </span>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#1B4332] leading-tight">
                  {featuredArticle.title}
                </h2>
                <p className="text-sm text-text-muted leading-relaxed font-medium">
                  {featuredArticle.excerpt}
                </p>
                <div className="flex items-center gap-4 text-xs text-text-muted border-t border-border/40 pt-4 font-bold">
                  <div className="flex items-center gap-1.5">
                    <User className="w-4 h-4" /> {featuredArticle.author}
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" /> {featuredArticle.readTime}
                  </div>
                </div>
                <Button className="rounded-full px-6 font-bold text-xs">
                  Read Article <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                </Button>
              </div>
            </motion.div>
          )}

          {/* Grid of Articles */}
          <div className="space-y-12">
            <h2 className="text-3xl font-heading font-extrabold text-[#1B4332]">
              Latest Articles
            </h2>
            
            {filteredArticles.length === 0 ? (
              <div className="text-center py-16 bg-surface border border-border rounded-[2.5rem]">
                <span className="text-5xl block mb-4">✍️</span>
                <h3 className="text-xl font-heading font-bold text-text mb-2">No articles found</h3>
                <p className="text-sm text-text-muted">Try adjusting your filters or search terms.</p>
              </div>
            ) : (
              <Grid cols={3} gap={8} className="lg:grid-cols-2 sm:grid-cols-1">
                {filteredArticles.map((article, idx) => (
                  <motion.article
                    key={article.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="flex flex-col bg-surface border border-border/40 rounded-[2rem] overflow-hidden shadow-soft hover:shadow-elegant transition-all duration-300"
                  >
                    <div className="h-60 overflow-hidden relative group">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&q=80&w=600';
                        }}
                      />
                      <span className="absolute top-4 left-4 text-[9px] font-bold tracking-widest text-primary bg-white/95 px-3 py-1 rounded-full uppercase">
                        {article.category}
                      </span>
                    </div>
                    <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-4 text-[10px] text-text-muted font-bold uppercase tracking-wider">
                          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {article.date}</span>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {article.readTime}</span>
                        </div>
                        <h3 className="text-xl font-heading font-bold text-[#1B4332] leading-snug line-clamp-2 group-hover:text-primary">
                          {article.title}
                        </h3>
                        <p className="text-xs text-text-muted leading-relaxed line-clamp-3 font-medium">
                          {article.excerpt}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-border/40 text-xs font-bold text-[#1B4332]">
                        <span className="flex items-center gap-1.5 text-text-muted"><User className="w-3.5 h-3.5" /> By {article.author}</span>
                        <span className="group-hover:translate-x-1.5 transition-transform duration-200 flex items-center gap-1 text-primary cursor-pointer">
                          Read <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </Grid>
            )}
          </div>

          {/* Simple Pagination */}
          {filteredArticles.length > 0 && (
            <Flex justify="center" align="center" gap={4} className="mt-16 pt-8 border-t border-border/40">
              <Button variant="outline" size="sm" className="rounded-full p-2.5" disabled>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <span className="text-xs font-bold text-text px-4">Page 1 of 1</span>
              <Button variant="outline" size="sm" className="rounded-full p-2.5" disabled>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </Flex>
          )}

          {/* Video Guides Section */}
          <div className="mt-28 space-y-8">
            <h2 className="text-3xl font-heading font-extrabold text-[#1B4332] border-b border-border pb-4">
              Premium Video Masterclasses
            </h2>
            <Grid cols={3} gap={6} className="md:grid-cols-2 sm:grid-cols-1">
              {[
                { title: 'Re-potting Palms without Transplant Shock', duration: '12 mins', img: '/images/plants/indoor/areca-palm.webp' },
                { title: 'Designing an Air Purifying Indoor Oasis', duration: '8 mins', img: '/images/plants/indoor/snake-plant.webp' },
                { title: 'Watering Secrets: Soil Moisture Testing', duration: '6 mins', img: '/images/plants/indoor/monstera.webp' }
              ].map((video, idx) => (
                <div key={idx} className="group relative h-56 rounded-[2rem] overflow-hidden border border-border shadow-soft cursor-pointer">
                  <img src={video.img} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                  
                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-12 bg-white text-primary rounded-full flex items-center justify-center shadow-elegant z-10"
                    >
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </motion.div>
                  </div>

                  <div className="absolute bottom-4 inset-x-4 p-4 z-10 text-white">
                    <span className="text-[9px] font-bold bg-primary px-2.5 py-1 rounded-full text-white inline-block mb-1">
                      {video.duration}
                    </span>
                    <h3 className="font-heading font-bold text-sm line-clamp-1">{video.title}</h3>
                  </div>
                </div>
              ))}
            </Grid>
          </div>

          {/* Luxury Newsletter */}
          <div className="mt-28 p-12 md:p-16 bg-[#1B4332] text-white rounded-[3rem] text-center shadow-elegant space-y-6 relative overflow-hidden">
            <div className="absolute top-[-30%] right-[-10%] w-96 h-96 bg-primary/20 rounded-full blur-[80px]" />
            <Sparkles className="w-10 h-10 text-amber-400 mx-auto" />
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-white">
              Subscribe to the Journal
            </h2>
            <p className="text-sm text-white/80 max-w-md mx-auto leading-relaxed font-medium">
              Join 5,000+ plant lovers. Get weekly botanical care journals, propagation guides, and priority collection launch codes.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-4 relative z-10">
              <input
                type="email"
                required
                placeholder="Enter your email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-grow px-6 py-3.5 rounded-full bg-white/10 text-white border border-white/20 placeholder-white/50 text-sm focus:outline-none focus:ring-2 focus:ring-white/40 focus:border-white transition-all font-medium"
              />
              <Button type="submit" className="bg-white text-[#1B4332] hover:bg-white/95 rounded-full px-8 py-3.5 font-bold text-xs">
                {subscribed ? 'Subscribed ✓' : 'Subscribe'}
              </Button>
            </form>
          </div>

        </Container>
      </SectionWrapper>
    </>
  );
}
