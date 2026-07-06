import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { lsGet, lsSet } from '../utils';

// ─── CONSTANTS ────────────────────────────────────────────────────────────────
const LS_KEY = 'gn_wishlist';
const WishlistContext = createContext(undefined);

// ─── REDUCER ─────────────────────────────────────────────────────────────────

const initialState = {
  items: lsGet(LS_KEY, []),
};

function wishlistReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      if (state.items.find((i) => i.id === action.payload.id)) return state;
      return { ...state, items: [...state.items, action.payload] };

    case 'REMOVE':
      return { ...state, items: state.items.filter((i) => i.id !== action.payload) };

    case 'TOGGLE': {
      const exists = state.items.find((i) => i.id === action.payload.id);
      if (exists) {
        return { ...state, items: state.items.filter((i) => i.id !== action.payload.id) };
      }
      return { ...state, items: [...state.items, action.payload] };
    }

    case 'CLEAR':
      return { ...state, items: [] };

    default:
      return state;
  }
}

// ─── PROVIDER ─────────────────────────────────────────────────────────────────

export function WishlistProvider({ children }) {
  const [state, dispatch] = useReducer(wishlistReducer, initialState);

  useEffect(() => {
    lsSet(LS_KEY, state.items);
  }, [state.items]);

  const addToWishlist = useCallback((plant) => {
    dispatch({ type: 'ADD', payload: plant });
  }, []);

  const removeFromWishlist = useCallback((id) => {
    dispatch({ type: 'REMOVE', payload: id });
  }, []);

  const toggleWishlist = useCallback((plant) => {
    dispatch({ type: 'TOGGLE', payload: plant });
  }, []);

  const clearWishlist = useCallback(() => {
    dispatch({ type: 'CLEAR' });
  }, []);

  const isWishlisted = useCallback(
    (id) => state.items.some((i) => i.id === id),
    [state.items]
  );

  const value = {
    items: state.items,
    itemCount: state.items.length,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    clearWishlist,
    isWishlisted,
  };

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

// ─── HOOK ─────────────────────────────────────────────────────────────────────

/** Access the wishlist context. Must be used inside <WishlistProvider>. */
export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used inside <WishlistProvider>');
  return ctx;
}
