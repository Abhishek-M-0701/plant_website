import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Droplets, Sun, Sprout, Scissors, AlertTriangle, Sparkles, 
  HelpCircle, Calendar, Heart, Shield, RefreshCw, ChevronDown, CheckCircle2 
} from 'lucide-react';
import { SectionWrapper, Container, Grid, Flex, Stack } from '../components/layout';

const FAQ_ITEMS = [
  { q: 'How often should I water my indoor plants?', a: 'Water only when the top 2 inches of soil feel completely dry. Insert your finger or a wooden chopstick into the soil to check; if it comes out clean, it is time to water. Overwatering is the #1 killer of houseplants.' },
  { q: 'How do I know if my plant is getting too much or too little light?', a: 'Too much light usually causes brown, crispy patches (sunburn) on leaves or yellowing. Too little light leads to leggy growth (stretching towards light), small new leaves, or loss of variegation. Move plants gradually to adjust their exposure.' },
  { q: 'What is the best fertilizer schedule for Indian climates?', a: 'Feed your plants with a balanced organic liquid fertilizer once a month during their active growing season (Spring and Monsoon). Avoid fertilizing during extreme summer heatwaves or cold winter drafts when the plant goes semi-dormant.' },
  { q: 'Which plants are best for beginners?', a: 'Snake Plant, ZZ Plant, Money Plant (Pothos), and Jade Plant are extremely resilient. They tolerate low light, handle irregular watering, and are highly resistant to common household pests.' },
  { q: 'Do plants really purify indoor air?', a: 'Yes! Plants like Areca Palms, Peace Lilies, and Snake Plants absorb volatile organic compounds (VOCs) like benzene and formaldehyde, while releasing fresh oxygen and natural moisture into dry air.' },
  { q: 'When should I repot my houseplants?', a: 'Repot every 12–18 months or when you see roots emerging from the bottom drainage holes, water pooling on the topsoil, or stunted plant growth. Always choose a pot that is 2 inches wider than the current one.' }
];

export default function Care() {
  const [activeFaq, setActiveFaq] = useState(null);
  const [activeTab, setActiveTab] = useState('indoor');

  const toggleFaq = (idx) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  return (
    <>
      <Helmet>
        <title>Plant Care & Gardening Doctor | GreenNest Nursery</title>
        <meta name="description" content="Expert plant care guides for watering, sunlight, pruning, and soil. Sourced from botanical specialists." />
      </Helmet>

      {/* ─── HERO SECTION ─── */}
      <section className="relative min-h-[60vh] flex items-center pt-32 pb-20 bg-gradient-to-br from-[#08130C] via-[#102019] to-[#040d06] text-white overflow-hidden">
        {/* Glowing visual ambient blobs */}
        <div className="absolute top-10 left-10 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-[140px]" />

        {/* Floating leaf overlays */}
        <motion.div 
          animate={{ y: [0, -15, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-24 right-[10%] text-emerald-400/20 text-6xl pointer-events-none select-none hidden md:block"
        >
          🌿
        </motion.div>
        <motion.div 
          animate={{ y: [0, 15, 0], rotate: [0, -12, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-16 left-[8%] text-[#81C784]/20 text-7xl pointer-events-none select-none hidden md:block"
        >
          🍃
        </motion.div>

        <Container className="relative z-10 text-center max-w-3xl mx-auto space-y-6">
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 text-[#81C784] font-bold text-xs uppercase tracking-wider"
          >
            <Sparkles className="w-3.5 h-3.5" /> Professional Botanical Guides
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-heading font-extrabold tracking-tight leading-[1.1]"
          >
            Nurture Your Greens Like a Pro
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/80 max-w-xl mx-auto leading-relaxed"
          >
            Every plant has its own story, preferences, and needs. Explore our comprehensive care guides designed to help your botanical garden thrive.
          </motion.p>
        </Container>
      </section>

      {/* ─── TABS: INDOOR vs OUTDOOR CARE ─── */}
      <section className="py-20 bg-background">
        <Container>
          <div className="flex justify-center gap-4 mb-16">
            <button
              onClick={() => setActiveTab('indoor')}
              className={`px-8 py-3 rounded-full text-sm font-bold border transition-all duration-300 ${
                activeTab === 'indoor'
                  ? 'bg-primary border-primary text-white shadow-elegant'
                  : 'bg-surface border-border text-text-muted hover:text-primary hover:border-primary'
              }`}
            >
              🌿 Indoor Plant Care
            </button>
            <button
              onClick={() => setActiveTab('outdoor')}
              className={`px-8 py-3 rounded-full text-sm font-bold border transition-all duration-300 ${
                activeTab === 'outdoor'
                  ? 'bg-primary border-primary text-white shadow-elegant'
                  : 'bg-surface border-border text-text-muted hover:text-primary hover:border-primary'
              }`}
            >
              ☀️ Outdoor Garden Care
            </button>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'indoor' ? (
              <motion.div
                key="indoor"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                <Grid cols={3} gap={8}>
                  {/* Card 1: Watering */}
                  <div className="bg-surface p-8 rounded-[2rem] border border-border shadow-soft hover:shadow-elegant transition-all duration-300">
                    <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center text-blue-500 mb-6">
                      <Droplets className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-text mb-3">Watering Guide</h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      Indoor plants prefer deep, thorough watering rather than frequent splashes. Let the top 2 inches of soil dry out completely between waterings. Always discard water collected in saucers to prevent root rot.
                    </p>
                  </div>
                  {/* Card 2: Light */}
                  <div className="bg-surface p-8 rounded-[2rem] border border-border shadow-soft hover:shadow-elegant transition-all duration-300">
                    <div className="w-12 h-12 bg-amber-500/10 rounded-full flex items-center justify-center text-amber-500 mb-6">
                      <Sun className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-text mb-3">Sunlight Guide</h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      Avoid direct harsh sun rays which burn foliage. Place plants near east or north-facing windows for gentle morning light, or use sheer curtains in west/south windows to filter the hot afternoon sun.
                    </p>
                  </div>
                  {/* Card 3: Fertilizer */}
                  <div className="bg-surface p-8 rounded-[2rem] border border-border shadow-soft hover:shadow-elegant transition-all duration-300">
                    <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-500 mb-6">
                      <Sprout className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-text mb-3">Fertilizer Guide</h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      Feed indoor greens with NPK-rich organic liquid manure once a month during spring and monsoons. Do not fertilize dry soil; water the plant slightly beforehand to avoid chemical root burns.
                    </p>
                  </div>
                </Grid>
              </motion.div>
            ) : (
              <motion.div
                key="outdoor"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                <Grid cols={3} gap={8}>
                  {/* Card 1: Repotting */}
                  <div className="bg-surface p-8 rounded-[2rem] border border-border shadow-soft hover:shadow-elegant transition-all duration-300">
                    <div className="w-12 h-12 bg-amber-600/10 rounded-full flex items-center justify-center text-amber-600 mb-6">
                      <RefreshCw className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-text mb-3">Repotting Guide</h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      Upgrade to a pot 2 inches wider when roots start circling the container bottom. Repotting is best done in late evening during spring or monsoons so that plants do not suffer from immediate shock.
                    </p>
                  </div>
                  {/* Card 2: Pruning */}
                  <div className="bg-surface p-8 rounded-[2rem] border border-border shadow-soft hover:shadow-elegant transition-all duration-300">
                    <div className="w-12 h-12 bg-red-500/10 rounded-full flex items-center justify-center text-red-500 mb-6">
                      <Scissors className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-text mb-3">Pruning Guide</h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      Trim yellowing, brown, or dried leaves at the stem base using sanitized shears. Pruning helps direct the plant's energy towards producing fresh green stems, thicker branches, and flowers.
                    </p>
                  </div>
                  {/* Card 3: Pest Control */}
                  <div className="bg-surface p-8 rounded-[2rem] border border-border shadow-soft hover:shadow-elegant transition-all duration-300">
                    <div className="w-12 h-12 bg-rose-500/10 rounded-full flex items-center justify-center text-rose-500 mb-6">
                      <AlertTriangle className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-text mb-3">Pest Control</h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      Mealybugs and spider mites thrive on dry foliage. Spray neem oil solution (5ml neem oil + 2 drops liquid soap in 1L warm water) once every 15 days as an organic, child-safe pest repellent.
                    </p>
                  </div>
                </Grid>
              </motion.div>
            )}
          </AnimatePresence>
        </Container>
      </section>

      {/* ─── PLANT DOCTOR SECTION ─── */}
      <section className="py-24 bg-[#F8FAF7] border-y border-border">
        <Container>
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-[11px] font-bold tracking-widest text-primary uppercase bg-primary/10 px-4 py-2 rounded-full inline-block mb-3">
              Botanical Diagnosis
            </span>
            <h2 className="text-4xl font-heading font-extrabold text-text">
              The Plant Doctor
            </h2>
            <p className="text-sm text-text-muted mt-2">
              Is your green companion showing signs of distress? Match symptoms to discover the remedy.
            </p>
          </div>

          <Grid cols={3} gap={8}>
            <div className="bg-surface p-8 rounded-[2.2rem] border border-border flex flex-col space-y-4">
              <span className="text-3xl">🍂</span>
              <h4 className="text-lg font-bold text-text">Symptoms: Yellowing Leaves</h4>
              <p className="text-xs text-text-muted leading-relaxed">
                If lower leaves turn soft yellow and fall off, it is usually <strong>Overwatering</strong>. If new leaves are pale yellow, it could be a nutritional nitrogen deficiency.
              </p>
              <div className="text-[11px] font-bold text-primary flex items-center gap-1 mt-auto pt-4">
                <CheckCircle2 className="w-3.5 h-3.5" /> Remedy: Reduce watering, ensure drainage.
              </div>
            </div>

            <div className="bg-surface p-8 rounded-[2.2rem] border border-border flex flex-col space-y-4">
              <span className="text-3xl">🥀</span>
              <h4 className="text-lg font-bold text-text">Symptoms: Drooping / Wilting</h4>
              <p className="text-xs text-text-muted leading-relaxed">
                If the soil is dry, the plant is dehydrated and needs <strong>Immediate Watering</strong>. If the soil is muddy and leaves droop, the roots are choking from lack of oxygen.
              </p>
              <div className="text-[11px] font-bold text-primary flex items-center gap-1 mt-auto pt-4">
                <CheckCircle2 className="w-3.5 h-3.5" /> Remedy: check root moisture; drain excess.
              </div>
            </div>

            <div className="bg-surface p-8 rounded-[2.2rem] border border-border flex flex-col space-y-4">
              <span className="text-3xl">🕸️</span>
              <h4 className="text-lg font-bold text-text">Symptoms: White Sticky Webs</h4>
              <p className="text-xs text-text-muted leading-relaxed">
                Fine webbing or sticky white spots indicate a <strong>Spider Mite / Mealybug infestation</strong>, which spreads rapidly to adjacent plants.
              </p>
              <div className="text-[11px] font-bold text-primary flex items-center gap-1 mt-auto pt-4">
                <CheckCircle2 className="w-3.5 h-3.5" /> Remedy: Spray thoroughly with neem oil.
              </div>
            </div>
          </Grid>
        </Container>
      </section>

      {/* ─── ACCORDION: FAQs ─── */}
      <section className="py-24 bg-white">
        <Container className="max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-extrabold text-text mb-4">
              Frequently Asked Questions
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
                  className="bg-background rounded-3xl border border-border/80 overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                  >
                    <span className="font-heading font-bold text-[#1F2937] text-base">{faq.q}</span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      className="text-primary shrink-0 ml-4"
                    >
                      <ChevronDown className="w-5 h-5" />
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
    </>
  );
}
