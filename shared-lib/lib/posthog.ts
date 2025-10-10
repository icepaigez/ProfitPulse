/**
 * Shared PostHog Integration for Distribution Software Projects
 *
 * This module provides PostHog analytics integration that can be reused
 * across all distsoft projects.
 *
 * Environment Variables Required:
 * - NEXT_PUBLIC_POSTHOG_KEY: Your PostHog project API key
 * - NEXT_PUBLIC_POSTHOG_HOST: Your PostHog instance host (optional, defaults to EU)
 *
 * @example
 * ```typescript
 * import { initPostHog, trackEvent, identifyUser } from '@distsoft/shared/lib/posthog';
 *
 * // Initialize in your app
 * initPostHog();
 *
 * // Track events
 * trackEvent('button_clicked', { button_name: 'submit' });
 *
 * // Identify users
 * identifyUser('user123', { email: 'user@example.com' });
 * ```
 */

import posthog from "posthog-js";

export interface PostHogConfig {
  /** PostHog API key */
  apiKey?: string;
  /** PostHog host URL */
  apiHost?: string;
  /** Enable autocapture */
  autocapture?: boolean;
  /** Enable session recording */
  sessionRecording?: boolean;
  /** Debug mode */
  debug?: boolean;
}

/**
 * Initialize PostHog with custom configuration
 *
 * @param config - Optional configuration overrides
 */
export const initPostHog = (config?: PostHogConfig) => {
  if (typeof window === "undefined") {
    return; // Don't initialize on server-side
  }

  const apiKey = config?.apiKey || process.env.NEXT_PUBLIC_POSTHOG_KEY;

  if (!apiKey) {
    console.warn("PostHog API key not found. Analytics will not be tracked.");
    return;
  }

  const apiHost =
    config?.apiHost ||
    process.env.NEXT_PUBLIC_POSTHOG_HOST ||
    "https://us.i.posthog.com";

  posthog.init(apiKey, {
    api_host: apiHost,
    person_profiles: "identified_only",
    capture_pageview: false, // Manual pageview tracking
    capture_pageleave: true,
    autocapture: config?.autocapture ?? false,
    session_recording: {
      recordCrossOriginIframes: true,
    },
    loaded: (posthog) => {
      if (config?.debug || process.env.NODE_ENV === "development") {
        // PostHog loaded successfully
      }
    },
  });
};

/**
 * Export PostHog instance for direct access
 */
export { posthog };

/**
 * Track a custom event
 *
 * @param event - Event name
 * @param properties - Event properties
 */
export const trackEvent = (event: string, properties?: Record<string, any>) => {
  if (typeof window === "undefined" || !posthog) {
    return;
  }

  posthog.capture(event, {
    ...properties,
    timestamp: new Date().toISOString(),
    url: window.location.href,
    user_agent: navigator.userAgent,
  });
};

/**
 * Identify a user with their unique ID and properties
 *
 * @param userId - Unique user identifier
 * @param properties - User properties
 */
export const identifyUser = (
  userId: string,
  properties?: Record<string, any>
) => {
  if (typeof window === "undefined" || !posthog) {
    return;
  }

  posthog.identify(userId, properties);
};

/**
 * Set user properties without identifying
 *
 * @param properties - Properties to set
 */
export const setUserProperties = (properties: Record<string, any>) => {
  if (typeof window === "undefined" || !posthog) {
    return;
  }

  posthog.people.set(properties);
};

/**
 * Track a page view
 *
 * @param pageName - Optional page name (defaults to document.title)
 */
export const trackPageView = (pageName?: string) => {
  if (typeof window === "undefined" || !posthog) {
    return;
  }

  posthog.capture("$pageview", {
    page_name: pageName || document.title,
    url: window.location.href,
  });
};

/**
 * Check if a feature flag is enabled
 *
 * @param flagKey - Feature flag key
 * @returns Whether the flag is enabled
 */
export const getFeatureFlag = (flagKey: string): boolean => {
  if (typeof window === "undefined" || !posthog) {
    return false;
  }

  return posthog.isFeatureEnabled(flagKey) || false;
};

/**
 * Track revenue/purchase events
 *
 * @param amount - Revenue amount
 * @param currency - Currency code (default: USD)
 * @param properties - Additional properties
 */
export const trackRevenue = (
  amount: number,
  currency: string = "USD",
  properties?: Record<string, any>
) => {
  if (typeof window === "undefined" || !posthog) {
    return;
  }

  posthog.capture("$revenue", {
    $amount: amount,
    $currency: currency,
    ...properties,
  });
};

/**
 * Reset the PostHog instance (e.g., on logout)
 */
export const resetPostHog = () => {
  if (typeof window === "undefined" || !posthog) {
    return;
  }

  posthog.reset();
};

/**
 * Opt user out of tracking
 */
export const optOut = () => {
  if (typeof window === "undefined" || !posthog) {
    return;
  }

  posthog.opt_out_capturing();
};

/**
 * Opt user into tracking
 */
export const optIn = () => {
  if (typeof window === "undefined" || !posthog) {
    return;
  }

  posthog.opt_in_capturing();
};

/**
 * Check if user has opted out
 */
export const hasOptedOut = (): boolean => {
  if (typeof window === "undefined" || !posthog) {
    return false;
  }

  return posthog.has_opted_out_capturing();
};
