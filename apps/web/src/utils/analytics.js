/**
 * Unified Analytics Helper (Google Tag Manager dataLayer + Google Analytics 4 gtag)
 * Automatically forwards custom conversion events once GTM or GA4 IDs are configured.
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;

  const payload = {
    event: eventName,
    page_path: window.location.pathname,
    ...params,
  };

  // 1. Push to Google Tag Manager dataLayer
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  // 2. Forward to direct GA4 gtag if present
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}
