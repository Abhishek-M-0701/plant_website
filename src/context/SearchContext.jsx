import { createContext, useContext, useState, useMemo, useCallback, useEffect } from 'react';
import { PLANTS, POPULAR_SEARCHES } from '../data/plants';
import { searchPlants, filterPlants, sortPlants, lsGet, lsSet } from '../utils';
import { useDebounce } from '../hooks/useDebounce';

// ─── CONTEXT ──────────────────────────────────────────────────────────────────
const SearchContext = createContext(undefined);
const LS_RECENT = 'gn_recent_searches';

// ─── DEFAULTS ─────────────────────────────────────────────────────────────────
const DEFAULT_FILTERS = {
  categories: [],
  careLevel: [],
  water: [],
  light: [],
  petFriendly: null,
  airPurifying: null,
  medicinal: null,
  beginnerFriendly: null,
  lowMaintenance: null,
  maxPrice: null,
  inStock: false,
  size: [],
  humidity: [],
  growthRate: [],
  lucky: null,
  flowering: null,
  minRating: null,
  hasDiscount: null,
};

// ─── PROVIDER ─────────────────────────────────────────────────────────────────
export function SearchProvider({ children }) {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [sortKey, setSortKey] = useState('popular');
  const [recentSearches, setRecentSearches] = useState(() => lsGet(LS_RECENT, []));
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const debouncedQuery = useDebounce(query, 350);

  // ── Save recent searches to LS ──
  useEffect(() => {
    lsSet(LS_RECENT, recentSearches);
  }, [recentSearches]);

  // ── Push a confirmed search term into recents ──
  const commitSearch = useCallback((term) => {
    if (!term.trim()) return;
    setRecentSearches((prev) => {
      const deduped = [term, ...prev.filter((s) => s !== term)].slice(0, 8);
      return deduped;
    });
  }, []);

  const clearRecentSearches = useCallback(() => setRecentSearches([]), []);

  // ── Filter toggle helpers ──
  const toggleCategory = useCallback((cat) => {
    setFilters((prev) => ({
      ...prev,
      categories: prev.categories.includes(cat)
        ? prev.categories.filter((c) => c !== cat)
        : [...prev.categories, cat],
    }));
  }, []);

  const toggleCareLevel = useCallback((level) => {
    setFilters((prev) => ({
      ...prev,
      careLevel: prev.careLevel.includes(level)
        ? prev.careLevel.filter((c) => c !== level)
        : [...prev.careLevel, level],
    }));
  }, []);

  const toggleLight = useCallback((l) => {
    setFilters((prev) => ({
      ...prev,
      light: prev.light.includes(l) ? prev.light.filter((x) => x !== l) : [...prev.light, l],
    }));
  }, []);

  const toggleWater = useCallback((w) => {
    setFilters((prev) => ({
      ...prev,
      water: prev.water.includes(w) ? prev.water.filter((x) => x !== w) : [...prev.water, w],
    }));
  }, []);

  const setMaxPrice = useCallback((price) => {
    setFilters((prev) => ({ ...prev, maxPrice: price }));
  }, []);

  const setFilter = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const toggleFilter = useCallback((key, opt) => {
    setFilters((prev) => {
      const current = prev[key] || [];
      return {
        ...prev,
        [key]: current.includes(opt)
          ? current.filter((x) => x !== opt)
          : [...current, opt],
      };
    });
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
    setQuery('');
    setSortKey('popular');
  }, []);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.categories.length) count += filters.categories.length;
    if (filters.careLevel.length) count += filters.careLevel.length;
    if (filters.water.length) count += filters.water.length;
    if (filters.light.length) count += filters.light.length;
    if (filters.size.length) count += filters.size.length;
    if (filters.humidity.length) count += filters.humidity.length;
    if (filters.growthRate.length) count += filters.growthRate.length;
    if (filters.petFriendly) count++;
    if (filters.airPurifying) count++;
    if (filters.medicinal) count++;
    if (filters.beginnerFriendly) count++;
    if (filters.lowMaintenance) count++;
    if (filters.lucky) count++;
    if (filters.flowering) count++;
    if (filters.minRating) count++;
    if (filters.hasDiscount) count++;
    if (filters.maxPrice) count++;
    if (filters.inStock) count++;
    return count;
  }, [filters]);

  // ── The memoised pipeline: search → filter → sort ──
  const results = useMemo(() => {
    const searched = searchPlants(PLANTS, debouncedQuery);
    const filtered = filterPlants(searched, filters);
    return sortPlants(filtered, sortKey);
  }, [debouncedQuery, filters, sortKey]);

  const value = {
    query,
    setQuery,
    debouncedQuery,
    filters,
    sortKey,
    setSortKey,
    results,
    recentSearches,
    popularSearches: POPULAR_SEARCHES,
    commitSearch,
    clearRecentSearches,
    toggleCategory,
    toggleCareLevel,
    toggleLight,
    toggleWater,
    setMaxPrice,
    setFilter,
    toggleFilter,
    resetFilters,
    activeFilterCount,
    isSearchOpen,
    setIsSearchOpen,
  };

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
}

/** Access the search/filter context. Must be used inside <SearchProvider>. */
export function useSearch() {
  const ctx = useContext(SearchContext);
  if (!ctx) throw new Error('useSearch must be used inside <SearchProvider>');
  return ctx;
}
