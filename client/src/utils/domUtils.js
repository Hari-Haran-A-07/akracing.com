/**
 * Client DOM & Viewport Utility Helpers
 */

// Smoothly scrolls to target element by query selector with offset
export const scrollToElement = (selector, offsetPx = 80) => {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const element = document.querySelector(selector);
  if (!element) return;
  const top = element.getBoundingClientRect().top + window.scrollY - offsetPx;
  window.scrollTo({ top, behavior: 'smooth' });
};

// Returns percentage of document scrolled
export const getScrollPercentage = () => {
  if (typeof document === 'undefined') return 0;
  const h = document.documentElement;
  const b = document.body || { scrollTop: 0, scrollHeight: 0 };
  const maxScroll = (h.scrollHeight || b.scrollHeight) - h.clientHeight;
  if (maxScroll <= 0) return 0;
  const current = h.scrollTop || b.scrollTop || 0;
  return parseFloat(Math.min(100, Math.max(0, (current / maxScroll) * 100)).toFixed(2));
};

export default { scrollToElement, getScrollPercentage };
