import { useMemo, useCallback } from 'react';
import { PLANTS, CATEGORIES } from '../data/plants';

/**
 * usePlants — access the full plant catalogue and helpers.
 *
 * No parameters needed; data is derived from the static data store.
 * Swap the data source to an API call here to connect a backend later
 * without touching any component.
 *
 * @returns {{
 *   plants: Array,
 *   categories: Array,
 *   getFeatured: (n?: number) => Array,
 *   getBestSellers: (n?: number) => Array,
 *   getNewArrivals: (n?: number) => Array,
 *   getByCategory: (cat: string) => Array,
 *   getBySlug: (slug: string) => Object|undefined,
 *   getRelated: (plant: Object, n?: number) => Array,
 * }}
 */
export function usePlants() {
  // Memoised selectors — recomputed only once (static data never changes)

  const getFeatured = useCallback(
    (n = 8) => PLANTS.filter((p) => p.isBestSeller || p.isNew).slice(0, n),
    []
  );

  const getBestSellers = useCallback(
    (n = 8) => PLANTS.filter((p) => p.isBestSeller).slice(0, n),
    []
  );

  const getNewArrivals = useCallback(
    (n = 8) => PLANTS.filter((p) => p.isNew).slice(0, n),
    []
  );

  const getByCategory = useCallback(
    (cat) => PLANTS.filter((p) => p.category === cat),
    []
  );

  const getBySlug = useCallback(
    (slug) => PLANTS.find((p) => p.id === slug),
    []
  );

  const getRelated = useCallback((plant, n = 4) => {
    return PLANTS.filter(
      (p) => p.id !== plant.id && p.category === plant.category
    ).slice(0, n);
  }, []);

  return {
    plants: PLANTS,
    categories: CATEGORIES,
    getFeatured,
    getBestSellers,
    getNewArrivals,
    getByCategory,
    getBySlug,
    getRelated,
  };
}
