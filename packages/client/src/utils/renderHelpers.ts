/**
 * Utility functions for safely rendering complex data types in React components
 * These helpers prevent the "Objects are not valid as a React child" error
 */

/**
 * Safely renders a location object or string
 */
export const renderLocation = (location: unknown): string => {
  if (!location) return '';
  if (typeof location === 'string') return location;
  if (typeof location === 'object' && location !== null) {
    if ('name' in location) {
      return (location as { name: string }).name;
    }
    if ('address' in location) {
      return (location as { address: string }).address;
    }
  }
  return '';
};

/**
 * Safely renders a category object or string
 */
export const renderCategory = (category: unknown): string => {
  if (!category) return '';
  if (typeof category === 'string') return category;
  if (typeof category === 'object' && category !== null && 'name' in category) {
    return (category as { name: string }).name;
  }
  return '';
};

/**
 * Safely renders a venue object or string
 */
export const renderVenue = (venue: unknown): string => {
  if (!venue) return '';
  if (typeof venue === 'string') return venue;
  if (typeof venue === 'object' && venue !== null && 'name' in venue) {
    return (venue as { name: string }).name;
  }
  return '';
};

/**
 * Safely renders any object that might have a name property
 */
export const renderNamedObject = (obj: unknown, fallback = ''): string => {
  if (!obj) return fallback;
  if (typeof obj === 'string') return obj;
  if (typeof obj === 'object' && obj !== null && 'name' in obj) {
    return (obj as { name: string }).name;
  }
  return fallback;
};

/**
 * Formats price with currency
 */
export const formatPrice = (price?: number | null, currency = 'EUR'): string => {
  if (price === null || price === undefined || price === 0) return 'Free';
  return `${price} ${currency}`;
};

/**
 * Safely renders a description with length limit
 */
export const renderDescription = (description: unknown, maxLength = 100): string => {
  if (!description || typeof description !== 'string') return '';
  if (description.length <= maxLength) return description;
  return `${description.substring(0, maxLength)}...`;
};

/**
 * Safely extracts and renders tags
 */
export const renderTags = (tags: unknown): string[] => {
  if (!Array.isArray(tags)) return [];
  return tags.map(tag => {
    if (typeof tag === 'string') return tag;
    if (typeof tag === 'object' && tag !== null) {
      if ('name' in tag) return (tag as { name: string }).name;
      if ('tag' in tag && typeof (tag as { tag: unknown }).tag === 'object' && (tag as { tag: unknown }).tag !== null && 'name' in (tag as { tag: { name: string } }).tag) {
        return (tag as { tag: { name: string } }).tag.name;
      }
    }
    return '';
  }).filter(Boolean);
};
