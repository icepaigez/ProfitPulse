/**
 * Profit Pulse Analytics
 *
 * This module re-exports shared analytics functions and defines
 * Profit Pulse-specific events.
 */

import {
  trackEvent as sharedTrackEvent,
  trackUserJourney as sharedTrackUserJourney,
  COMMON_EVENTS,
  initAnalytics,
  getScoreRange,
  getPercentageRange,
} from "../../shared-lib/lib/analytics";

// Initialize analytics for Profit Pulse
if (typeof window !== "undefined") {
  initAnalytics({
    projectName: "profit_pulse",
    customEndpoint: process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT,
    debug: process.env.NODE_ENV === "development",
  });
}

// Profit Pulse specific events (extends common events)
export const ANALYTICS_EVENTS = {
  ...COMMON_EVENTS,

  // Profit Pulse specific events
  CALCULATION_DONE: "calculation_done",
  SCORE_VIEWED: "score_viewed",
  INSIGHTS_VIEWED: "insights_viewed",
} as const;

// Re-export shared functions
export {
  sharedTrackEvent as trackEvent,
  sharedTrackUserJourney as trackUserJourney,
};

// Track score distribution for insights
export function trackScoreDistribution(
  score: number,
  grade: string,
  profitMargin: number
) {
  sharedTrackEvent("score_distribution", {
    score_range: getScoreRange(score),
    grade,
    profit_margin_range: getPercentageRange(profitMargin),
  });
}
