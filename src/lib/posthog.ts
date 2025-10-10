/**
 * Profit Pulse PostHog Integration
 *
 * Re-exports shared PostHog functionality for Profit Pulse
 */

export {
  initPostHog,
  posthog,
  trackEvent,
  identifyUser,
  setUserProperties,
  trackPageView,
  getFeatureFlag,
  trackRevenue,
  resetPostHog,
  optOut,
  optIn,
  hasOptedOut,
} from "../../shared-lib/lib/posthog";
