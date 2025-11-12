/**
 * Analytics tracking utilities
 * Supports Google Analytics, GTM, and custom event tracking
 */

type AnalyticsEvent = {
  action: string;
  category: string;
  label?: string;
  value?: number;
};

/**
 * Track CTA clicks
 */
export function trackCTA(ctaName: string, location: string): void {
  trackEvent({
    action: 'click',
    category: 'CTA',
    label: `${ctaName} - ${location}`,
  });
}

/**
 * Track form submissions
 */
export function trackFormSubmit(formName: string, success: boolean): void {
  trackEvent({
    action: success ? 'submit_success' : 'submit_error',
    category: 'Form',
    label: formName,
  });
}

/**
 * Track theme toggle
 */
export function trackThemeToggle(theme: 'christmas' | 'default', preference: string): void {
  trackEvent({
    action: 'toggle',
    category: 'Theme',
    label: `${theme} - ${preference}`,
  });
}

/**
 * Track conversions
 */
export function trackConversion(conversionType: string, value?: number): void {
  trackEvent({
    action: 'conversion',
    category: 'Conversion',
    label: conversionType,
    value,
  });
}

/**
 * Generic event tracking
 */
export function trackEvent(event: AnalyticsEvent): void {
  if (typeof window === 'undefined') {
    return;
  }

  // Google Analytics 4
  if (window.gtag) {
    window.gtag('event', event.action, {
      event_category: event.category,
      event_label: event.label,
      value: event.value,
    });
  }

  // Google Tag Manager
  if (window.dataLayer) {
    window.dataLayer.push({
      event: event.action,
      category: event.category,
      label: event.label,
      value: event.value,
    });
  }

  // Console log for development
  if (process.env.NODE_ENV === 'development') {
    console.log('[Analytics]', event);
  }
}

// Extend Window interface for TypeScript
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

