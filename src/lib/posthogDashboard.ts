// PostHog Dashboard Configuration for Profit Pulse
// This file contains dashboard queries and insights for PostHog

export interface PostHogInsight {
  name: string;
  description: string;
  query: string;
  type: "trend" | "funnel" | "retention" | "paths";
  events: string[];
}

// Pre-configured insights for Profit Pulse
export const PROFIT_PULSE_INSIGHTS: PostHogInsight[] = [
  {
    name: "Profit Pulse Conversion Funnel",
    description: "Track users from page view to Aipomage CTA click",
    type: "funnel",
    events: [
      "page_view",
      "form_started",
      "form_completed",
      "calculation_done",
      "score_viewed",
      "aipomage_cta_clicked",
    ],
    query: `funnel(
      event='page_view',
      event='form_started',
      event='form_completed', 
      event='calculation_done',
      event='score_viewed',
      event='aipomage_cta_clicked'
    )`,
  },
  {
    name: "Email Capture Performance",
    description: "Track email capture rates by source",
    type: "trend",
    events: ["email_submitted"],
    query: `trend(
      event='email_submitted',
      breakdown=properties.source,
      interval=day
    )`,
  },
  {
    name: "Score Distribution",
    description: "Distribution of profit pulse scores",
    type: "trend",
    events: ["calculation_done"],
    query: `trend(
      event='calculation_done',
      breakdown=properties.grade,
      interval=day
    )`,
  },
  {
    name: "Share Button Performance",
    description: "Track sharing behavior and success rates",
    type: "trend",
    events: ["share_clicked", "share_success", "share_failed"],
    query: `trend(
      event='share_clicked',
      breakdown=properties.score,
      interval=day
    )`,
  },
  {
    name: "User Journey Paths",
    description: "Most common user paths through the tool",
    type: "paths",
    events: [
      "page_view",
      "form_started",
      "form_completed",
      "calculation_done",
      "share_clicked",
      "email_submitted",
    ],
    query: `paths(
      start_point='page_view',
      end_point='email_submitted'
    )`,
  },
];

// Key metrics to track
export const KEY_METRICS = {
  // Conversion rates
  FORM_START_RATE: {
    name: "Form Start Rate",
    query: `funnel(
      event='page_view',
      event='form_started'
    )`,
    description: "Percentage of visitors who start the form",
  },
  FORM_COMPLETION_RATE: {
    name: "Form Completion Rate",
    query: `funnel(
      event='form_started',
      event='form_completed'
    )`,
    description: "Percentage of users who complete the form",
  },
  EMAIL_CAPTURE_RATE: {
    name: "Email Capture Rate",
    query: `funnel(
      event='calculation_done',
      event='email_submitted'
    )`,
    description: "Percentage of users who provide email",
  },
  AIPOMAGE_CONVERSION_RATE: {
    name: "Aipomage Conversion Rate",
    query: `funnel(
      event='score_viewed',
      event='aipomage_cta_clicked'
    )`,
    description: "Percentage of users who click Aipomage CTA",
  },

  // Engagement metrics
  AVERAGE_SCORE: {
    name: "Average Profit Pulse Score",
    query: `trend(
      event='calculation_done',
      aggregation=avg,
      property=score
    )`,
    description: "Average score across all calculations",
  },
  SHARE_RATE: {
    name: "Share Rate",
    query: `funnel(
      event='calculation_done',
      event='share_clicked'
    )`,
    description: "Percentage of users who click share",
  },

  // Score distribution
  GRADE_DISTRIBUTION: {
    name: "Grade Distribution",
    query: `trend(
      event='calculation_done',
      breakdown=properties.grade,
      interval=day
    )`,
    description: "Distribution of grades (A+, A, B, C, D, F)",
  },
};

// PostHog feature flags for A/B testing
export const FEATURE_FLAGS = {
  EMAIL_CAPTURE_VARIANT: "email_capture_variant",
  CTA_BUTTON_TEXT: "cta_button_text",
  SCORE_DISPLAY_STYLE: "score_display_style",
  INSIGHTS_VARIANT: "insights_variant",
};

// User properties to set
export const USER_PROPERTIES = {
  SCORE_RANGE: "score_range",
  GRADE: "grade",
  PROFIT_MARGIN_RANGE: "profit_margin_range",
  EMAIL_CAPTURED: "email_captured",
  AIPOMAGE_INTEREST: "aipomage_interest",
};

// Event properties for better analysis
export const EVENT_PROPERTIES = {
  // Form events
  FORM_STARTED: ["timestamp", "user_agent", "referrer"],
  FORM_COMPLETED: ["timestamp", "form_duration", "validation_errors"],

  // Calculation events
  CALCULATION_DONE: [
    "score",
    "grade",
    "profit_margin",
    "monthly_revenue",
    "product_cost",
    "ad_spend",
    "fees_pct",
    "refund_rate_pct",
  ],

  // Sharing events
  SHARE_CLICKED: ["score", "grade", "share_method", "platform"],
  SHARE_SUCCESS: ["share_method", "platform", "score", "grade"],

  // Email capture events
  EMAIL_SUBMITTED: ["source", "score", "grade", "email_domain"],
  EMAIL_CAPTURE_SHOWN: ["source", "score", "grade", "position"],

  // CTA events
  AIPOMAGE_CTA_CLICKED: ["location", "score", "grade", "profit_margin"],
};

// PostHog dashboard URLs (you'll need to replace with your actual PostHog instance)
export const DASHBOARD_URLS = {
  MAIN_DASHBOARD: "https://app.posthog.com/project/93270/dashboard/269847",
  CONVERSION_FUNNEL:
    "https://app.posthog.com/project/93270/insights/your-insight-id",
  EMAIL_CAPTURE_ANALYSIS:
    "https://app.posthog.com/project/93270/insights/your-insight-id",
  SCORE_DISTRIBUTION:
    "https://app.posthog.com/project/93270/insights/your-insight-id",
};

// Helper function to create PostHog insight URLs
export const createInsightUrl = (insightId: string, projectId: string) => {
  return `https://app.posthog.com/project/${projectId}/insights/${insightId}`;
};

// Helper function to create PostHog dashboard URLs
export const createDashboardUrl = (dashboardId: string, projectId: string) => {
  return `https://app.posthog.com/project/${projectId}/dashboard/${dashboardId}`;
};
