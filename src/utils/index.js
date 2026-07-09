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

const WHATSAPP_NUMBER = '919035205357';

/**
 * Generate a formatted WhatsApp order URL for a single plant.
 * @param {{ name: string, price: number, quantity?: number }} plant
 * @returns {string}  wa.me deep-link URL
 */
export function generateWhatsAppMessageSingle(plant, quantity = 1) {
  const total = formatPrice(plant.price * quantity);
  const message = [
    `🌿 *New Inquiry from GreenNest*`,
    ``,
    `Hello GreenNest! I would like to inquire about:`,
    `*Plant:* ${plant.name}`,
    `*Price:* ${formatPrice(plant.price)}`,
    ``,
    `Please let me know its availability.`,
    `Thank you! 🌱`,
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Generate a formatted WhatsApp order URL from the entire cart.
 * @param {Array<{ name: string, price: number, quantity: number }>} cartItems
 * @param {{ name?: string, location?: string, deliveryDate?: string }} [customerDetails]
 * @returns {string}  wa.me deep-link URL
 */
export function generateWhatsAppCartMessage(cartItems, customerDetails = {}) {
  if (!cartItems.length) return '';

  const { name = '', location = '', deliveryDate = '' } = customerDetails;

  const itemLines = cartItems
    .map((item) =>
      `• *${item.name}*\n  Quantity: ${item.quantity}\n  Price: ${formatPrice(item.price * item.quantity)}`
    )
    .join('\n\n');

  const grandTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const message = [
    `🌿 Hello GreenNest!`,
    ``,
    `I would like to order the following plants.`,
    ``,
    `Customer Name: ${name || '[Not Provided]'}`,
    ``,
    `Location: ${location || '[Not Provided]'}`,
    ``,
    `Preferred Delivery Date: ${deliveryDate || '[Not Provided]'}`,
    ``,
    `🪴 Cart Items`,
    ``,
    itemLines,
    ``,
    `Subtotal: ${formatPrice(grandTotal)}`,
    ``,
    `Total Items: ${totalItems}`,
    ``,
    `Please let me know:`,
    `• Availability`,
    `• Final Price`,
    `• Delivery Charges`,
    `• Plant Care Instructions`,
    ``,
    `Thank you 🌱`,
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
      p.idealRoom?.toLowerCase().includes(q) ||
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

  const { 
    categories, careLevel, water, light, petFriendly, airPurifying, 
    maxPrice, inStock, medicinal, beginnerFriendly, lowMaintenance,
    size, humidity, growthRate, lucky, flowering, minRating, hasDiscount
  } = filters;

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
  if (medicinal === true) {
    result = result.filter((p) => p.tags?.includes('medicinal') === true);
  }
  if (beginnerFriendly === true) {
    result = result.filter((p) => p.care === 'Easy' || p.tags?.includes('beginner') === true);
  }
  if (lowMaintenance === true) {
    result = result.filter((p) => p.care === 'Easy' || p.tags?.includes('low-maintenance') === true);
  }
  if (size?.length) {
    result = result.filter((p) => size.includes(p.size) || (p.tags?.includes('mini') && size.includes('Small')) || (p.tags?.includes('large') && size.includes('Large')));
  }
  if (humidity?.length) {
    result = result.filter((p) => humidity.includes(p.humidity));
  }
  if (growthRate?.length) {
    result = result.filter((p) => growthRate.includes(p.growthRate));
  }
  if (lucky === true) {
    result = result.filter((p) => p.tags?.includes('lucky') === true);
  }
  if (flowering === true) {
    result = result.filter((p) => p.subcategory === 'Flowering' || p.tags?.includes('flowering') === true);
  }
  if (minRating) {
    result = result.filter((p) => p.rating >= minRating);
  }
  if (hasDiscount === true) {
    result = result.filter((p) => p.originalPrice > p.price);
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
      return sorted.sort((a, b) => (b.reviewCount ?? 0) - (a.reviewCount ?? 0));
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

/**
 * Generates unique visual variations (transforms and filters) for each plant based on its ID
 * to ensure that even plants using the same base template image look visually distinct.
 * @param {string} id
 * @returns {object}
 */
export function getPlantVisualStyles(id) {
  if (!id) return {};
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = id.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  const absHash = Math.abs(hash);
  
  // 1. Flip horizontally 50% of the time
  const flip = absHash % 2 === 0;
  
  // 2. Rotate slightly between -3deg and +3deg
  const rotation = (absHash % 7) - 3; 
  
  // 3. Shift leaf greenness slightly (hue-rotate -10deg to +10deg)
  const hueShift = (absHash % 21) - 10;
  
  // 4. Vary brightness slightly (0.95 to 1.05)
  const brightness = 0.95 + ((absHash % 11) / 100);
  
  // 5. Vary scale slightly (0.96 to 1.04)
  const scale = 0.96 + ((absHash % 9) / 100);

  return {
    transform: `${flip ? 'scaleX(-1)' : 'scaleX(1)'} rotate(${rotation}deg) scale(${scale})`,
    filter: `hue-rotate(${hueShift}deg) brightness(${brightness})`
  };
}
