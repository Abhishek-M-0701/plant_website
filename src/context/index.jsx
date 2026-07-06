/**
 * AppProviders — single wrapper that composes all context providers.
 *
 * Import order matters: providers that depend on others must be nested inside
 * those they depend on. Currently all providers are independent.
 *
 * To add a new provider, add it here — pages/components never need to change.
 */
import { ThemeProvider } from './ThemeContext';
import { CartProvider } from './CartContext';
import { WishlistProvider } from './WishlistContext';
import { SearchProvider } from './SearchContext';

export function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <CartProvider>
        <WishlistProvider>
          <SearchProvider>
            {children}
          </SearchProvider>
        </WishlistProvider>
      </CartProvider>
    </ThemeProvider>
  );
}

// Re-export all hooks from their source for clean imports
export { useTheme } from './ThemeContext';
export { useCart } from './CartContext';
export { useWishlist } from './WishlistContext';
export { useSearch } from './SearchContext';
