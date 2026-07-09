import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X, Filter, Leaf } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { useSearch } from '../context/SearchContext';
import { FadeUp, Reveal } from '../animations/wrappers';
import { SectionWrapper, Container, Grid, Flex } from '../components/layout';
import { SearchInput, Select } from '../components/forms';
import PlantCard from '../components/plant/PlantCard';
import QuickViewModal from '../components/plant/QuickViewModal';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import { formatPrice } from '../utils';

// ─── Filter config ────────────────────────────────────────────────────────────
const CATEGORY_OPTIONS = ['Indoor', 'Outdoor', 'Flowering', 'Succulents', 'Herbal', 'Fruit'];
const CARE_OPTIONS = ['Easy', 'Moderate', 'Expert'];
const LIGHT_OPTIONS = ['Low Light', 'Indirect Light', 'Bright Light', 'Full Sun'];
const WATER_OPTIONS = ['Low', 'Medium', 'High'];
const SORT_OPTIONS = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'newest', label: 'New Arrivals' },
  { value: 'price-low', label: 'Price: Low → High' },
  { value: 'price-high', label: 'Price: High → Low' },
  { value: 'a-z', label: 'A → Z' },
  { value: 'z-a', label: 'Z → A' },
  { value: 'rating', label: 'Top Rated' },
];

// ─── Sidebar Filters ──────────────────────────────────────────────────────────
function FilterSection({ title, options, selected, onToggle }) {
  return (
    <div className="mb-6">
      <h4 className="text-xs font-bold uppercase tracking-widest text-text-muted mb-3">{title}</h4>
      <div className="flex flex-col gap-2">
        {options.map((opt) => {
          const active = selected.includes(opt);
          return (
            <label key={opt} className="flex items-center gap-2.5 cursor-pointer group">
              <span
                className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                  active ? 'border-primary bg-primary' : 'border-border group-hover:border-primary'
                }`}
              >
                {active && (
                  <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </span>
              <input type="checkbox" className="sr-only" checked={active} onChange={() => onToggle(opt)} />
              <span className={`text-sm transition-colors ${active ? 'text-text font-medium' : 'text-text-muted group-hover:text-text'}`}>
                {opt}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

function FilterSidebar({ onClose, isMobile = false }) {
  const {
    filters, sortKey, setSortKey,
    toggleCategory, toggleCareLevel, toggleLight, toggleWater,
    setFilter, toggleFilter, setMaxPrice, resetFilters, activeFilterCount,
  } = useSearch();

  return (
    <div className={isMobile ? 'p-6' : ''}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-heading text-lg font-bold text-text flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-primary" />
          Filters
          {activeFilterCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-primary text-white text-xs font-bold">
              {activeFilterCount}
            </span>
          )}
        </h3>
        <div className="flex gap-2">
          {activeFilterCount > 0 && (
            <button onClick={resetFilters} className="text-xs text-primary hover:underline font-medium">
              Reset all
            </button>
          )}
          {isMobile && (
            <button onClick={onClose} className="p-1 text-text-muted hover:text-text">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="mb-6 pb-6 border-b border-border">
        <h4 className="text-xs font-bold uppercase tracking-widest text-text-muted mb-3">Max Price</h4>
        <div className="space-y-2">
          <input
            type="range"
            min="100"
            max="3000"
            step="50"
            value={filters.maxPrice || 3000}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full accent-primary bg-border rounded-lg appearance-none h-1 cursor-pointer"
          />
          <div className="flex justify-between text-xs font-bold text-text-muted">
            <span>₹100</span>
            <span className="text-primary font-bold">Up to ₹{filters.maxPrice || 3000}</span>
            <span>₹3000</span>
          </div>
        </div>
      </div>

      <FilterSection title="Category" options={CATEGORY_OPTIONS} selected={filters.categories} onToggle={toggleCategory} />
      <FilterSection title="Care Level" options={CARE_OPTIONS} selected={filters.careLevel} onToggle={toggleCareLevel} />
      <FilterSection title="Sunlight" options={LIGHT_OPTIONS} selected={filters.light} onToggle={toggleLight} />
      <FilterSection title="Water Needs" options={WATER_OPTIONS} selected={filters.water} onToggle={toggleWater} />
      
      {/* Advanced Filters */}
      <FilterSection title="Plant Size" options={['Small', 'Medium', 'Large']} selected={filters.size || []} onToggle={(opt) => toggleFilter('size', opt)} />
      <FilterSection title="Humidity Needs" options={['Low', 'Medium', 'High']} selected={filters.humidity || []} onToggle={(opt) => toggleFilter('humidity', opt)} />
      <FilterSection title="Growth Rate" options={['Slow', 'Medium', 'Fast']} selected={filters.growthRate || []} onToggle={(opt) => toggleFilter('growthRate', opt)} />

      <div className="mb-6">
        <h4 className="text-xs font-bold uppercase tracking-widest text-text-muted mb-3">Special & Sale</h4>
        <div className="flex flex-col gap-2">
          {[
            { key: 'petFriendly', label: '🐾 Pet Friendly' },
            { key: 'airPurifying', label: '🌿 Air Purifying' },
            { key: 'medicinal', label: '🩺 Medicinal Herbs' },
            { key: 'beginnerFriendly', label: '🌱 Beginner Friendly' },
            { key: 'lowMaintenance', label: '🧹 Low Maintenance' },
            { key: 'lucky', label: '🔮 Lucky Plants' },
            { key: 'flowering', label: '🌸 Flowering Plants' },
            { key: 'hasDiscount', label: '🏷️ On Sale / Discounted' },
            { key: 'inStock', label: '✅ In Stock Only' },
          ].map(({ key, label }) => (
            <label key={key} className="flex items-center gap-2.5 cursor-pointer group">
              <span className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                filters[key] ? 'border-primary bg-primary' : 'border-border group-hover:border-primary'
              }`}>
                {filters[key] && (
                  <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </span>
              <input type="checkbox" className="sr-only" checked={!!filters[key]} onChange={() => setFilter(key, filters[key] ? null : true)} />
              <span className={`text-sm transition-colors ${filters[key] ? 'text-text font-medium' : 'text-text-muted group-hover:text-text'}`}>
                {label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* CTA card */}
      <div className="p-4 bg-primary/5 border border-primary/10 rounded-2xl text-center flex flex-col items-center">
        <Leaf className="w-6 h-6 text-primary mb-2" />
        <p className="text-sm font-semibold text-text mb-1">Not sure which plant?</p>
        <p className="text-xs text-text-muted mb-3">Take our quick quiz to find your perfect plant match.</p>
        <Button fullWidth size="sm">Take Plant Quiz</Button>
      </div>
    </div>
  );
}

// ─── Main Shop Page ───────────────────────────────────────────────────────────
export default function Shop() {
  const { 
    query, setQuery, results, sortKey, setSortKey, activeFilterCount, resetFilters,
    filters, toggleCategory, toggleCareLevel, toggleLight, toggleWater, toggleFilter, setFilter, setMaxPrice
  } = useSearch();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quickViewPlant, setQuickViewPlant] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const category = params.get('category');
    const tag = params.get('tag');
    const q = params.get('query');

    if (category || tag || q) {
      resetFilters();
      if (category) {
        setFilter('categories', [category]);
      }
      if (tag) {
        if (tag === 'air-purifying') setFilter('airPurifying', true);
        if (tag === 'pet-friendly') setFilter('petFriendly', true);
        if (tag === 'lucky') setFilter('beginnerFriendly', true);
        if (tag === 'bonsai') setFilter('categories', ['Succulents']);
      }
      if (q) {
        setQuery(q);
      }
    }
  }, [location.search]);

  return (
    <>
      <Helmet>
        <title>Shop Plants | GreenNest Nursery — Premium Indian Plants Online</title>
        <meta name="description" content="Browse 40+ indoor, outdoor, herbal, and flowering plants. Filter by care level, light, water needs. Free delivery above ₹999." />
      </Helmet>

      <SectionWrapper className="pt-28 md:pt-32 pb-24 min-h-screen">
        <Container>

          {/* Page header */}
          <div className="mb-8 md:mb-12">
            <Reveal><h1 className="text-4xl md:text-5xl font-heading font-bold text-text mb-3">Plant Collection</h1></Reveal>
            <FadeUp delay={0.1}>
              <p className="text-text-muted max-w-xl">
                Discover {results.length}+ handpicked Indian plants for every space, skill level, and budget.
              </p>
            </FadeUp>
          </div>

          {/* Controls bar */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8 pb-8 border-b border-border">
            <SearchInput
              placeholder='Try "Snake Plant", "Tulsi", or "Air Purifying"…'
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1"
              aria-label="Search plants"
            />
            <div className="flex gap-3 shrink-0">
              <Select
                options={SORT_OPTIONS}
                value={sortKey}
                onChange={(e) => setSortKey(e.target.value)}
                aria-label="Sort plants"
                className="min-w-[180px]"
              />
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden flex items-center gap-2 px-4 py-3 rounded-xl border border-border bg-surface text-text text-sm font-medium hover:border-primary transition-colors relative"
                aria-label="Open filters"
              >
                <Filter className="w-4 h-4" /> Filters
                {activeFilterCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Main layout: sidebar + grid */}
          <div className="flex gap-8 items-start">

            {/* Desktop Sidebar */}
            <aside className="hidden lg:block w-64 shrink-0 sticky top-28">
              <FilterSidebar />
            </aside>

            {/* Product grid */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-5">
                <p className="text-sm text-text-muted">
                  Showing <span className="font-semibold text-text">{results.length}</span> plants
                </p>
              </div>

              {/* Active Filter Chips */}
              {activeFilterCount > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {filters.categories.map((c) => (
                    <span key={c} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20">
                      {c}
                      <button onClick={() => toggleCategory(c)} className="hover:text-primary-hover"><X className="w-3 h-3" /></button>
                    </span>
                  ))}
                  {filters.careLevel.map((c) => (
                    <span key={c} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20">
                      Care: {c}
                      <button onClick={() => toggleCareLevel(c)} className="hover:text-primary-hover"><X className="w-3 h-3" /></button>
                    </span>
                  ))}
                  {filters.light.map((c) => (
                    <span key={c} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20">
                      Light: {c}
                      <button onClick={() => toggleLight(c)} className="hover:text-primary-hover"><X className="w-3 h-3" /></button>
                    </span>
                  ))}
                  {filters.water.map((c) => (
                    <span key={c} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20">
                      Water: {c}
                      <button onClick={() => toggleWater(c)} className="hover:text-primary-hover"><X className="w-3 h-3" /></button>
                    </span>
                  ))}
                  {filters.size.map((c) => (
                    <span key={c} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20">
                      Size: {c}
                      <button onClick={() => toggleFilter('size', c)} className="hover:text-primary-hover"><X className="w-3 h-3" /></button>
                    </span>
                  ))}
                  {filters.humidity.map((c) => (
                    <span key={c} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20">
                      Humidity: {c}
                      <button onClick={() => toggleFilter('humidity', c)} className="hover:text-primary-hover"><X className="w-3 h-3" /></button>
                    </span>
                  ))}
                  {filters.growthRate.map((c) => (
                    <span key={c} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20">
                      Speed: {c}
                      <button onClick={() => toggleFilter('growthRate', c)} className="hover:text-primary-hover"><X className="w-3 h-3" /></button>
                    </span>
                  ))}
                  {[
                    { key: 'petFriendly', label: '🐾 Pet Friendly' },
                    { key: 'airPurifying', label: '🌿 Air Purifying' },
                    { key: 'medicinal', label: '🩺 Medicinal' },
                    { key: 'beginnerFriendly', label: '🌱 Beginner Friendly' },
                    { key: 'lowMaintenance', label: '🧹 Low Maintenance' },
                    { key: 'lucky', label: '🔮 Lucky' },
                    { key: 'flowering', label: '🌸 Flowering' },
                    { key: 'hasDiscount', label: '🏷️ Sale' },
                    { key: 'inStock', label: '✅ In Stock' },
                  ].map(({ key, label }) => {
                    if (!filters[key]) return null;
                    return (
                      <span key={key} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20">
                        {label}
                        <button onClick={() => setFilter(key, null)} className="hover:text-primary-hover"><X className="w-3 h-3" /></button>
                      </span>
                    );
                  })}
                  {filters.maxPrice && filters.maxPrice < 3000 && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20">
                      Price: ≤ ₹{filters.maxPrice}
                      <button onClick={() => setMaxPrice(null)} className="hover:text-primary-hover"><X className="w-3 h-3" /></button>
                    </span>
                  )}
                  <button onClick={resetFilters} className="text-xs text-text-muted hover:text-primary font-bold underline transition-colors">
                    Clear All
                  </button>
                </div>
              )}

              <AnimatePresence mode="popLayout">
                {results.length === 0 ? (
                  <EmptyState
                    icon="🔍"
                    title="No plants found"
                    description="Try adjusting your filters or search term."
                    actionText="Clear All Filters"
                    onClick={resetFilters}
                  />
                ) : (
                  <motion.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
                  >
                    {results.map((plant) => (
                      <PlantCard
                        key={plant.id}
                        plant={plant}
                        onQuickView={setQuickViewPlant}
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Container>
      </SectionWrapper>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              key="filter-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
              aria-hidden="true"
            />
            <motion.div
              key="filter-drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              className="fixed top-0 left-0 bottom-0 z-[70] w-full max-w-xs bg-surface shadow-2xl overflow-y-auto"
            >
              <FilterSidebar isMobile onClose={() => setMobileFiltersOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Quick View Modal */}
      <QuickViewModal plant={quickViewPlant} onClose={() => setQuickViewPlant(null)} />
    </>
  );
}
