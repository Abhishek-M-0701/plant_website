import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Clock, TrendingUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSearch } from '../../context/SearchContext';
import { useScrollLock } from '../../hooks/useScrollLock';

/**
 * SearchOverlay — global Ctrl+K search panel with live results,
 * recent searches, and popular plant shortcuts.
 */
export default function SearchOverlay() {
  const {
    query, setQuery, isSearchOpen, setIsSearchOpen,
    results, recentSearches, popularSearches,
    commitSearch, clearRecentSearches,
  } = useSearch();

  const inputRef = useRef(null);
  useScrollLock(isSearchOpen);

  // Focus input when overlay opens
  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isSearchOpen, setQuery]);

  const handleClose = () => setIsSearchOpen(false);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') handleClose();
  };

  const handleSelectResult = (plant) => {
    commitSearch(plant.name);
    handleClose();
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      commitSearch(query.trim());
      handleClose();
    }
  };

  const liveResults = results.slice(0, 6);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="overlay-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            key="overlay-panel"
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-6 inset-x-4 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-2xl z-[100] bg-surface rounded-2xl shadow-2xl border border-border overflow-hidden"
            role="dialog"
            aria-label="Search plants"
            aria-modal="true"
          >
            {/* Search input row */}
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-3 px-5 py-4 border-b border-border">
              <Search className="w-5 h-5 text-text-muted shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search plants by name, category, or benefit…"
                aria-label="Search plants"
                className="flex-1 bg-transparent text-text placeholder-text-muted text-base outline-none"
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="text-text-muted hover:text-text">
                  <X className="w-4 h-4" />
                </button>
              )}
              <kbd className="hidden sm:inline-flex items-center px-2 py-1 text-xs text-text-muted bg-black/5 dark:bg-white/5 rounded border border-border">
                ESC
              </kbd>
            </form>

            {/* Results area */}
            <div className="max-h-[70vh] overflow-y-auto overscroll-contain">
              {/* Live search results */}
              {query.trim() && (
                <div className="p-3">
                  {liveResults.length === 0 ? (
                    <div className="py-10 text-center text-text-muted">
                      <p className="text-lg">🌿 No plants found for "{query}"</p>
                      <p className="text-sm mt-1">Try "Snake Plant", "Tulsi", or "Indoor"</p>
                    </div>
                  ) : (
                    <>
                      <p className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-2 px-2">
                        Results — {results.length} plants
                      </p>
                      <ul role="listbox">
                        {liveResults.map((plant) => (
                          <li key={plant.id} role="option">
                            <Link
                              to={`/plant/${plant.id}`}
                              onClick={() => handleSelectResult(plant)}
                              className="flex items-center gap-4 px-3 py-3 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors group"
                            >
                              <img
                                src={plant.image}
                                alt={plant.name}
                                className="w-12 h-12 rounded-lg object-cover shrink-0 bg-border"
                                loading="lazy"
                              />
                              <div className="flex-1 min-w-0">
                                <p className="font-semibold text-text text-sm truncate">{plant.name}</p>
                                <p className="text-xs text-text-muted italic truncate">{plant.sciName}</p>
                              </div>
                              <div className="shrink-0 text-right">
                                <p className="text-sm font-bold text-primary">
                                  ₹{plant.price}
                                </p>
                                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                                  plant.care === 'Easy' ? 'bg-green-500/10 text-green-600' :
                                  plant.care === 'Moderate' ? 'bg-amber-500/10 text-amber-600' :
                                  'bg-red-500/10 text-red-600'
                                }`}>
                                  {plant.care}
                                </span>
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      {results.length > 6 && (
                        <Link
                          to={`/shop?q=${encodeURIComponent(query)}`}
                          onClick={handleClose}
                          className="flex items-center justify-center gap-2 mt-2 py-3 text-primary text-sm font-semibold hover:underline"
                        >
                          View all {results.length} results <ArrowRight className="w-4 h-4" />
                        </Link>
                      )}
                    </>
                  )}
                </div>
              )}

              {/* Empty state — show recents + popular */}
              {!query.trim() && (
                <div className="p-5 space-y-6">
                  {/* Recent searches */}
                  {recentSearches.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <p className="text-xs font-semibold uppercase tracking-widest text-text-muted flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" /> Recent
                        </p>
                        <button
                          onClick={clearRecentSearches}
                          className="text-xs text-text-muted hover:text-primary transition-colors"
                        >
                          Clear all
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {recentSearches.map((s) => (
                          <button
                            key={s}
                            onClick={() => setQuery(s)}
                            className="px-3 py-1.5 rounded-full bg-black/5 dark:bg-white/5 text-text text-sm hover:bg-primary/10 hover:text-primary transition-colors"
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Popular plants */}
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-text-muted flex items-center gap-1.5 mb-3">
                      <TrendingUp className="w-3.5 h-3.5" /> Popular Searches
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {popularSearches.map((s) => (
                        <button
                          key={s}
                          onClick={() => setQuery(s)}
                          className="px-3 py-1.5 rounded-full border border-border text-text text-sm hover:border-primary hover:text-primary transition-colors"
                        >
                          🌿 {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
