import { createContext, useContext, useReducer, useEffect, useCallback, useMemo } from 'react';
import { lsGet, lsSet, generateWhatsAppCartMessage } from '../utils';

// ─── CONSTANTS ────────────────────────────────────────────────────────────────
const LS_KEY = 'gn_cart';
const CartContext = createContext(undefined);

// ─── REDUCER ─────────────────────────────────────────────────────────────────

/**
 * @typedef {{ id: string, name: string, price: number, image: string, quantity: number }} CartItem
 */

const initialState = {
  items: lsGet(LS_KEY, []),
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.items.find((i) => i.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }],
      };
    }

    case 'REMOVE':
      return {
        ...state,
        items: state.items.filter((i) => i.id !== action.payload),
      };

    case 'INCREMENT':
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.payload ? { ...i, quantity: i.quantity + 1 } : i
        ),
      };

    case 'DECREMENT':
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.payload
            ? { ...i, quantity: Math.max(1, i.quantity - 1) }
            : i
        ),
      };

    case 'CLEAR':
      return { ...state, items: [] };

    default:
      return state;
  }
}

// ─── PROVIDER ─────────────────────────────────────────────────────────────────

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Persist every state change to localStorage
  useEffect(() => {
    lsSet(LS_KEY, state.items);
  }, [state.items]);

  // ── Actions ──
  const addToCart = useCallback((plant) => {
    dispatch({ type: 'ADD', payload: plant });
  }, []);

  const removeFromCart = useCallback((id) => {
    dispatch({ type: 'REMOVE', payload: id });
  }, []);

  const incrementQty = useCallback((id) => {
    dispatch({ type: 'INCREMENT', payload: id });
  }, []);

  const decrementQty = useCallback((id) => {
    dispatch({ type: 'DECREMENT', payload: id });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR' });
  }, []);

  // ── Derived values (memoised) ──
  const itemCount = useMemo(
    () => state.items.reduce((sum, i) => sum + i.quantity, 0),
    [state.items]
  );

  const subtotal = useMemo(
    () => state.items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [state.items]
  );

  const whatsappOrderUrl = useMemo(
    () => generateWhatsAppCartMessage(state.items),
    [state.items]
  );

  const isInCart = useCallback(
    (id) => state.items.some((i) => i.id === id),
    [state.items]
  );

  const value = {
    items: state.items,
    itemCount,
    subtotal,
    whatsappOrderUrl,
    addToCart,
    removeFromCart,
    incrementQty,
    decrementQty,
    clearCart,
    isInCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// ─── HOOK ─────────────────────────────────────────────────────────────────────

/** Access the cart context. Must be used inside <CartProvider>. */
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
