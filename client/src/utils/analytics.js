/**
 * Lightweight Client-Side Analytics Tracker
 * Dispatches anonymous interaction events to Google Analytics 4 / custom telemetry endpoint.
 */

export const trackEvent = (eventName, params = {}) => {
  const payload = {
    event: eventName,
    ...params,
    timestamp: new Date().toISOString(),
    userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'unknown',
  };

  if (typeof window !== 'undefined' && Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload);
  }

  if (typeof process !== 'undefined' && process.env?.NODE_ENV !== 'production') {
    console.log(`[AKR Analytics] ${eventName}`, params);
  }

  return payload;
};

export const trackPageView = (pagePath) => {
  return trackEvent('page_view', { page_path: pagePath });
};

export default { trackEvent, trackPageView };
