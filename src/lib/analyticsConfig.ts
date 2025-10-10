// Analytics Configuration for Profit Pulse
// This file contains all the tracking setup and configuration

export interface AnalyticsConfig {
  // Core metrics to track
  pageViews: boolean;
  formInteractions: boolean;
  conversionFunnel: boolean;
  emailCaptures: boolean;
  sharingMetrics: boolean;

  // Score distribution tracking
  scoreDistribution: boolean;
  profitMarginRanges: boolean;
  gradeDistribution: boolean;

  // User behavior
  timeOnPage: boolean;
  scrollDepth: boolean;
  clickTracking: boolean;
}

export const DEFAULT_ANALYTICS_CONFIG: AnalyticsConfig = {
  pageViews: true,
  formInteractions: true,
  conversionFunnel: true,
  emailCaptures: true,
  sharingMetrics: true,
  scoreDistribution: true,
  profitMarginRanges: true,
  gradeDistribution: true,
  timeOnPage: true,
  scrollDepth: true,
  clickTracking: true,
};

// Key Performance Indicators (KPIs) to track
export const KPI_METRICS = {
  // Traffic & Engagement
  TOTAL_VISITORS: "total_visitors",
  PAGE_VIEWS: "page_views",
  AVERAGE_TIME_ON_PAGE: "avg_time_on_page",
  BOUNCE_RATE: "bounce_rate",

  // Conversion Funnel
  FORM_START_RATE: "form_start_rate", // % of visitors who start form
  FORM_COMPLETION_RATE: "form_completion_rate", // % who complete calculation
  CALCULATION_SUCCESS_RATE: "calculation_success_rate", // % who get valid results

  // Sharing & Virality
  SHARE_CLICK_RATE: "share_click_rate", // % of users who click share
  SHARE_SUCCESS_RATE: "share_success_rate", // % of shares that succeed
  VIRAL_COEFFICIENT: "viral_coefficient", // Shares per visitor

  // Email Capture
  EMAIL_CAPTURE_RATE: "email_capture_rate", // % who provide email
  EMAIL_CAPTURE_BY_SOURCE: "email_capture_by_source", // Which capture method works best

  // Score Distribution
  AVERAGE_SCORE: "avg_score",
  SCORE_DISTRIBUTION: "score_distribution",
  GRADE_DISTRIBUTION: "grade_distribution",
  PROFIT_MARGIN_DISTRIBUTION: "profit_margin_distribution",

  // Aipomage Conversion
  AIPOMAGE_CTA_CLICK_RATE: "aipomage_cta_click_rate",
  AIPOMAGE_CONVERSION_RATE: "aipomage_conversion_rate",
} as const;

// Funnel stages for conversion tracking
export const FUNNEL_STAGES = {
  VISITOR: "visitor",
  FORM_STARTED: "form_started",
  FORM_COMPLETED: "form_completed",
  SCORE_VIEWED: "score_viewed",
  SHARE_CLICKED: "share_clicked",
  EMAIL_CAPTURED: "email_captured",
  AIPOMAGE_CTA_CLICKED: "aipomage_cta_clicked",
} as const;

// Email capture sources for attribution
export const EMAIL_CAPTURE_SOURCES = {
  BENCHMARK_REPORT: "benchmark_report",
  WEEKLY_TIPS: "weekly_tips",
  PROFIT_CHECKLIST: "profit_checklist",
  SAVE_RESULTS: "save_results",
  FOOTER_SUBSCRIBE: "footer_subscribe",
} as const;

// Score ranges for distribution analysis
export const SCORE_RANGES = {
  EXCELLENT: { min: 90, max: 100, label: "90-100" },
  GOOD: { min: 80, max: 89, label: "80-89" },
  FAIR: { min: 70, max: 79, label: "70-79" },
  POOR: { min: 60, max: 69, label: "60-69" },
  CRITICAL: { min: 0, max: 59, label: "0-59" },
} as const;

// Profit margin ranges for analysis
export const PROFIT_MARGIN_RANGES = {
  VERY_HEALTHY: { min: 25, max: 100, label: "25%+" },
  HEALTHY: { min: 15, max: 24, label: "15-24%" },
  THIN: { min: 5, max: 14, label: "5-14%" },
  FRAGILE: { min: 0, max: 4, label: "0-4%" },
  LOSING: { min: -100, max: -1, label: "Negative" },
} as const;

// Analytics provider configuration
export interface ProviderConfig {
  googleAnalytics?: {
    measurementId: string;
    enabled: boolean;
  };
  posthog?: {
    apiKey: string;
    enabled: boolean;
  };
  mixpanel?: {
    token: string;
    enabled: boolean;
  };
  custom?: {
    endpoint: string;
    enabled: boolean;
  };
}

// Default provider config (set via environment variables)
export const getProviderConfig = (): ProviderConfig => ({
  googleAnalytics: {
    measurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
    enabled: !!process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
  },
  posthog: {
    apiKey: process.env.NEXT_PUBLIC_POSTHOG_KEY || "",
    enabled: !!process.env.NEXT_PUBLIC_POSTHOG_KEY,
  },
  mixpanel: {
    token: process.env.NEXT_PUBLIC_MIXPANEL_TOKEN || "",
    enabled: !!process.env.NEXT_PUBLIC_MIXPANEL_TOKEN,
  },
  custom: {
    endpoint: process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT || "/api/analytics",
    enabled: true, // Always enabled as fallback
  },
});

// Helper functions for analytics
export const getScoreRange = (score: number): string => {
  for (const [, range] of Object.entries(SCORE_RANGES)) {
    if (score >= range.min && score <= range.max) {
      return range.label;
    }
  }
  return "unknown";
};

export const getProfitMarginRange = (margin: number): string => {
  for (const [, range] of Object.entries(PROFIT_MARGIN_RANGES)) {
    if (margin >= range.min && margin <= range.max) {
      return range.label;
    }
  }
  return "unknown";
};

export const getGradeFromScore = (score: number): string => {
  if (score >= 90) return "A+";
  if (score >= 80) return "A";
  if (score >= 70) return "B";
  if (score >= 60) return "C";
  if (score >= 50) return "D";
  return "F";
};
