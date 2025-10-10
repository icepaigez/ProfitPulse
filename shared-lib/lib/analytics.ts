/**
 * Shared Analytics Library for Distribution Software Projects
 *
 * This library provides a unified analytics tracking interface that works
 * with PostHog and can be extended to support other analytics providers.
 *
 * Usage:
 * 1. Import the analytics functions
 * 2. Define your project-specific events
 * 3. Track events throughout your application
 *
 * @example
 * ```typescript
 * import { trackEvent, trackUserJourney } from '@distsoft/shared/lib/analytics';
 *
 * // Track a custom event
 * trackEvent('button_clicked', { button_name: 'submit' });
 *
 * // Track user journey
 * trackUserJourney('completed_form', { form_id: 'contact' });
 * ```
 */

import { trackEvent as posthogTrack } from "./posthog";

export interface AnalyticsEvent {
  event: string;
  properties?: Record<string, any>;
  timestamp?: number;
}

export interface AnalyticsConfig {
  /** Project identifier (e.g., 'profit_pulse', 'invoice_analyzer') */
  projectName: string;
  /** Optional custom analytics endpoint */
  customEndpoint?: string;
  /** Enable debug logging in development */
  debug?: boolean;
}

let analyticsConfig: AnalyticsConfig = {
  projectName: "distsoft",
  debug: process.env.NODE_ENV === "development",
};

/**
 * Initialize analytics with project-specific configuration
 */
export function initAnalytics(config: Partial<AnalyticsConfig>) {
  analyticsConfig = {
    ...analyticsConfig,
    ...config,
  };

  if (analyticsConfig.debug) {
    // Analytics initialized
  }
}

/**
 * Track an analytics event
 *
 * @param event - Event name (e.g., 'page_view', 'form_submitted')
 * @param properties - Additional event properties
 */
export function trackEvent(event: string, properties?: Record<string, any>) {
  const enrichedProperties = {
    ...properties,
    project: analyticsConfig.projectName,
    timestamp: Date.now(),
  };

  // Analytics event tracked

  // Track with PostHog
  try {
    posthogTrack(event, enrichedProperties);
  } catch (error) {
    console.error("PostHog tracking error:", error);
  }

  // Send to custom endpoint if configured
  if (analyticsConfig.customEndpoint) {
    fetch(analyticsConfig.customEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event,
        properties: enrichedProperties,
        source: analyticsConfig.projectName,
      }),
    }).catch(console.error);
  }
}

/**
 * Track user journey through the application
 *
 * @param step - Current step in the user journey
 * @param metadata - Additional context about the step
 */
export function trackUserJourney(step: string, metadata?: Record<string, any>) {
  trackEvent("user_journey", {
    step,
    ...metadata,
    url: typeof window !== "undefined" ? window.location.href : undefined,
    userAgent:
      typeof navigator !== "undefined" ? navigator.userAgent : undefined,
  });
}

/**
 * Track conversion events
 *
 * @param conversionType - Type of conversion (e.g., 'email_captured', 'cta_clicked')
 * @param value - Optional monetary value
 * @param metadata - Additional conversion context
 */
export function trackConversion(
  conversionType: string,
  value?: number,
  metadata?: Record<string, any>
) {
  trackEvent("conversion", {
    conversion_type: conversionType,
    value,
    ...metadata,
  });
}

/**
 * Track form interactions
 *
 * @param formId - Unique form identifier
 * @param action - Form action (e.g., 'started', 'completed', 'abandoned')
 * @param metadata - Additional form context
 */
export function trackFormInteraction(
  formId: string,
  action: "started" | "completed" | "abandoned" | "field_error",
  metadata?: Record<string, any>
) {
  trackEvent("form_interaction", {
    form_id: formId,
    action,
    ...metadata,
  });
}

/**
 * Track email capture events
 *
 * @param source - Where the email was captured (e.g., 'benchmark_report', 'newsletter')
 * @param metadata - Additional context
 */
export function trackEmailCapture(
  source: string,
  metadata?: Record<string, any>
) {
  trackConversion("email_captured", undefined, {
    source,
    ...metadata,
  });
}

/**
 * Track CTA clicks with destination tracking
 *
 * @param ctaId - CTA identifier
 * @param destination - Where the CTA leads
 * @param metadata - Additional context
 */
export function trackCTAClick(
  ctaId: string,
  destination: string,
  metadata?: Record<string, any>
) {
  trackEvent("cta_clicked", {
    cta_id: ctaId,
    destination,
    ...metadata,
  });
}

/**
 * Track share events
 *
 * @param shareMethod - Method used to share (e.g., 'native_share', 'clipboard', 'twitter')
 * @param success - Whether the share was successful
 * @param metadata - Additional context
 */
export function trackShare(
  shareMethod: string,
  success: boolean,
  metadata?: Record<string, any>
) {
  trackEvent(success ? "share_success" : "share_failed", {
    method: shareMethod,
    ...metadata,
  });
}

/**
 * Common analytics events that all distsoft projects can use
 */
export const COMMON_EVENTS = {
  // Page events
  PAGE_VIEW: "page_view",
  PAGE_EXIT: "page_exit",

  // User engagement
  FORM_STARTED: "form_started",
  FORM_COMPLETED: "form_completed",
  FORM_ABANDONED: "form_abandoned",

  // Sharing & virality
  SHARE_CLICKED: "share_clicked",
  SHARE_SUCCESS: "share_success",
  SHARE_FAILED: "share_failed",

  // Conversion funnel
  EMAIL_CAPTURE_SHOWN: "email_capture_shown",
  EMAIL_SUBMITTED: "email_submitted",
  EMAIL_CAPTURE_DISMISSED: "email_capture_dismissed",

  // CTA tracking
  CTA_VIEWED: "cta_viewed",
  CTA_CLICKED: "cta_clicked",

  // Aipomage funnel
  AIPOMAGE_CTA_CLICKED: "aipomage_cta_clicked",
  AIPOMAGE_CTA_VIEWED: "aipomage_cta_viewed",
} as const;

/**
 * Helper to get score ranges for analytics
 * Useful for tools that provide scoring
 */
export function getScoreRange(score: number): string {
  if (score >= 90) return "90-100";
  if (score >= 80) return "80-89";
  if (score >= 70) return "70-79";
  if (score >= 60) return "60-69";
  if (score >= 50) return "50-59";
  return "0-49";
}

/**
 * Helper to get percentage ranges for analytics
 */
export function getPercentageRange(percentage: number): string {
  if (percentage >= 25) return "25%+";
  if (percentage >= 15) return "15-24%";
  if (percentage >= 5) return "5-14%";
  if (percentage >= 0) return "0-4%";
  return "negative";
}
