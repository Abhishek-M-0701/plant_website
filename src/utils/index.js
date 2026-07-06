/**
 * GreenNest Nursery – Complete Utility Functions
 * Pure functions — no side effects, fully testable.
 */

// ─── CURRENCY & PRICE ────────────────────────────────────────────────────────

/**
 * Format a number as Indian Rupee currency string.
 * @param {number} amount
 * @returns {string}  e.g. "₹1,249"
 */
export function formatPrice(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Calculate discount percentage between original and sale price.
 * @param {number} original
 * @param {number} sale
 * @returns {number}  e.g. 30 (for 30% off)
 */
export function discountPercent(original, sale) {
  if (!original || original <= sale) return 0;
  return Math.round(((original - sale) / original) * 100);
}

// ─── WHATSAPP ─────────────────────────────────────────────────────────────────

const WHATSAPP_NUMBER = '919876543210'; // Replace with real number (country code + number)

/**
 * Generate a formatted WhatsApp order URL for a single plant.
 * @param {{ name: string, price: number, quantity?: number }} plant
 * @returns {string}  wa.me deep-link URL
 */
export function generateWhatsAppMessageSingle(plant, quantity = 1) {
  const total = formatPrice(plant.price * quantity);
  const message = [
    `🌿 *New Order from GreenNest Website*`,
    ``,
    `*Plant:* ${plant.name}`,
    `*Qty:* ${quantity}`,
    `*Price:* ${formatPrice(plant.price)} × ${quantity} = ${total}`,
    ``,
    `Please confirm availability and delivery details.`,
    ``,
    `Thank you! 🙏`,
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Generate a formatted WhatsApp order URL from the entire cart.
 * @param {Array<{ name: string, price: number, quantity: number }>} cartItems
 * @returns {string}  wa.me deep-link URL
 */
export function generateWhatsAppCartMessage(cartItems) {
  if (!cartItems.length) return '';

  const itemLines = cartItems
    .map((item, i) =>
      `${i + 1}. *${item.name}* × ${item.quantity} = ${formatPrice(item.price * item.quantity)}`
    )
    .join('\n');

  const grandTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const message = [
    `🌿 *New Order from GreenNest Website*`,
    ``,
    `*Order Summary:*`,
    itemLines,
    ``,
    `*Grand Total: ${formatPrice(grandTotal)}*`,
    ``,
    `Please confirm availability and delivery details.`,
    `Thank you! 🙏`,
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// ─── STRING UTILITIES ─────────────────────────────────────────────────────────

/**
 * Convert a string to a URL-safe slug.
 * @param {string} str
 * @returns {string}
 */
export function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// ─── DEBOUNCE ─────────────────────────────────────────────────────────────────

/**
 * Debounce a function call.
 * @param {Function} fn
 * @param {number} delay
 * @returns {Function}
 */
export function debounce(fn, delay = 400) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

// ─── SEARCH ──────────────────────────────────────────────────────────────────

/**
 * Search plants by query against multiple fields.
 * @param {Array} plants
 * @param {string} query
 * @returns {Array}
 */
export function searchPlants(plants, query) {
  if (!query || query.trim() === '') return plants;
  const q = query.toLowerCase().trim();
  return plants.filter((p) => {
    return (
      p.name.toLowerCase().includes(q) ||
      p.sciName?.toLowerCase().includes(q) ||
      p.localName?.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tags?.some((t) => t.toLowerCase().includes(q)) ||
      p.benefits?.some((b) => b.toLowerCase().includes(q)) ||
      p.description?.toLowerCase().includes(q)
    );
  });
}

// ─── FILTER ───────────────────────────────────────────────────────────────────

/**
 * Filter plants by a structured filter object.
 * @param {Array} plants
 * @param {Object} filters
 * @returns {Array}
 */
export function filterPlants(plants, filters = {}) {
  let result = [...plants];

  const { categories, careLevel, water, light, petFriendly, airPurifying, maxPrice, inStock } = filters;

  if (categories?.length) {
    result = result.filter((p) => categories.includes(p.category));
  }
  if (careLevel?.length) {
    result = result.filter((p) => careLevel.includes(p.care));
  }
  if (water?.length) {
    result = result.filter((p) => water.includes(p.water));
  }
  if (light?.length) {
    result = result.filter((p) => light.includes(p.light));
  }
  if (petFriendly === true) {
    result = result.filter((p) => p.petFriendly === true);
  }
  if (airPurifying === true) {
    result = result.filter((p) => p.airPurifying === true);
  }
  if (maxPrice) {
    result = result.filter((p) => p.price <= maxPrice);
  }
  if (inStock === true) {
    result = result.filter((p) => p.inStock !== false);
  }

  return result;
}

// ─── SORT ─────────────────────────────────────────────────────────────────────

/**
 * Sort plants by a sort key.
 * @param {Array} plants
 * @param {'popular'|'newest'|'price-low'|'price-high'|'a-z'|'z-a'|'rating'} sortKey
 * @returns {Array}
 */
export function sortPlants(plants, sortKey = 'popular') {
  const sorted = [...plants];
  switch (sortKey) {
    case 'popular':
      return sorted.sort((a, b) => (b.reviews ?? 0) - (a.reviews ?? 0));
    case 'newest':
      return sorted.filter((p) => p.isNew).concat(sorted.filter((p) => !p.isNew));
    case 'price-low':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-high':
      return sorted.sort((a, b) => b.price - a.price);
    case 'a-z':
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case 'z-a':
      return sorted.sort((a, b) => b.name.localeCompare(a.name));
    case 'rating':
      return sorted.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    default:
      return sorted;
  }
}

// ─── LOCAL STORAGE ────────────────────────────────────────────────────────────

/**
 * Safely read a JSON value from localStorage.
 * @param {string} key
 * @param {any} fallback
 * @returns {any}
 */
export function lsGet(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Safely write a JSON value to localStorage.
 * @param {string} key
 * @param {any} value
 */
export function lsSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full or unavailable — fail silently
  }
}
