# PostHog Setup Guide for Profit Pulse

## 🚀 Quick Setup

### 1. Create PostHog Account

1. Go to [PostHog.com](https://posthog.com)
2. Sign up for a free account
3. Create a new project called "Profit Pulse"

### 2. Get Your Project Key

1. In your PostHog project, go to Project Settings
2. Copy your Project API Key (starts with `phc_`)
3. Add it to your environment variables

### 3. Environment Variables

Create a `.env.local` file in your project root:

```bash
# Required: PostHog Analytics
NEXT_PUBLIC_POSTHOG_KEY=phc_your_actual_project_key_here
NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com

# Optional: Custom Analytics Endpoint
NEXT_PUBLIC_ANALYTICS_ENDPOINT=/api/analytics
```

### 4. Deploy and Test

1. Deploy your app with the environment variables
2. Visit your Profit Pulse tool
3. Check PostHog dashboard for incoming events

## 📊 Key Metrics to Track

### Conversion Funnel

- **Page Views** → **Form Started** → **Form Completed** → **Score Viewed** → **Aipomage CTA Clicked**

### Email Capture Performance

- **Email Capture Rate** by source (benchmark, weekly tips, etc.)
- **Conversion Rate** from calculation to email capture

### Score Distribution

- **Average Score** across all users
- **Grade Distribution** (A+, A, B, C, D, F)
- **Score Ranges** (90-100, 80-89, etc.)

### Sharing & Virality

- **Share Click Rate** by score/grade
- **Share Success Rate** (native vs clipboard)
- **Viral Coefficient** (shares per visitor)

## 🎯 PostHog Dashboard Setup

### 1. Create Main Dashboard

1. Go to PostHog → Dashboards → New Dashboard
2. Name it "Profit Pulse Analytics"
3. Add the following insights:

### 2. Key Insights to Add

#### Conversion Funnel

```sql
funnel(
  event='page_view',
  event='form_started',
  event='form_completed',
  event='calculation_done',
  event='score_viewed',
  event='aipomage_cta_clicked'
)
```

#### Email Capture Performance

```sql
trend(
  event='email_submitted',
  breakdown=properties.source,
  interval=day
)
```

#### Score Distribution

```sql
trend(
  event='calculation_done',
  breakdown=properties.grade,
  interval=day
)
```

#### Share Button Performance

```sql
trend(
  event='share_clicked',
  breakdown=properties.score,
  interval=day
)
```

### 3. User Journey Paths

```sql
paths(
  start_point='page_view',
  end_point='email_submitted'
)
```

## 🔧 Advanced Configuration

### Feature Flags for A/B Testing

#### Email Capture Variants

```javascript
// Test different email capture approaches
const emailVariant = posthog.getFeatureFlag("email_capture_variant");
if (emailVariant === "benchmark") {
  // Show benchmark report capture
} else if (emailVariant === "checklist") {
  // Show profit checklist capture
}
```

#### CTA Button Text Testing

```javascript
const ctaText = posthog.getFeatureFlag("cta_button_text");
const buttonText =
  ctaText === "automate" ? "Automate with Aipomage" : "Track with Aipomage";
```

### User Properties

Set user properties for better segmentation:

```javascript
// After calculation
posthog.people.set({
  score_range: "80-89",
  grade: "A",
  profit_margin_range: "15-24%",
  email_captured: true,
  aipomage_interest: "high",
});
```

## 📈 Key Performance Indicators (KPIs)

### Primary KPIs

- **Form Start Rate**: Target 70-80%
- **Form Completion Rate**: Target 80-90%
- **Email Capture Rate**: Target 15-20%
- **Aipomage CTA Click Rate**: Target 15-20%

### Secondary KPIs

- **Average Score**: Track over time
- **Share Rate**: Target 10-15%
- **Time on Page**: Target >2 minutes
- **Bounce Rate**: Target <30%

## 🎨 A/B Testing Opportunities

### Email Capture Tests

1. **Headline variations**: "Free Report" vs "Industry Benchmark"
2. **Button text**: "Get Report" vs "Download Now" vs "Send Me"
3. **Social proof**: "2,000+ founders" vs "500+ stores" vs no proof
4. **Timing**: Immediate vs 30s delay vs scroll-based

### CTA Tests

1. **Aipomage CTA copy**: "Automate" vs "Track" vs "Monitor"
2. **CTA placement**: Scorecard vs Footer vs Both
3. **CTA design**: Button vs Link vs Banner

### Score Display Tests

1. **Score meter style**: Circular vs Linear vs Number only
2. **Color scheme**: Green/Red vs Blue/Orange
3. **Grade emphasis**: Grade vs Score vs Both

## 📊 Reporting & Insights

### Weekly Reports

- Email capture rate by source
- Score distribution trends
- Aipomage conversion rates
- Top performing capture methods

### Monthly Analysis

- User behavior patterns
- Conversion funnel optimization
- A/B test results
- ROI analysis

### Quarterly Reviews

- Strategy adjustments
- New capture opportunities
- Market trend analysis
- Competitive benchmarking

## 🔍 Debugging & Troubleshooting

### Common Issues

#### Events Not Showing Up

1. Check PostHog project key is correct
2. Verify environment variables are set
3. Check browser console for errors
4. Ensure PostHog is initialized before tracking

#### Low Event Volume

1. Check if events are being tracked in development
2. Verify PostHog is not blocked by ad blockers
3. Check network requests in browser dev tools

#### Incorrect Data

1. Verify event names match PostHog queries
2. Check property names and values
3. Ensure consistent event tracking across components

### Testing in Development

```javascript
// Enable PostHog debug mode
if (process.env.NODE_ENV === "development") {
  posthog.debug();
}
```

## 🚀 Launch Checklist

- [ ] PostHog account created
- [ ] Project key added to environment variables
- [ ] PostHog provider integrated in layout
- [ ] All events tracking properly
- [ ] Dashboard created with key insights
- [ ] A/B tests configured
- [ ] User properties being set
- [ ] Feature flags working
- [ ] Analytics tested in production
- [ ] Team has access to PostHog dashboard

## 📚 Additional Resources

- [PostHog Documentation](https://posthog.com/docs)
- [PostHog JavaScript SDK](https://posthog.com/docs/libraries/js)
- [PostHog Funnels](https://posthog.com/docs/insights/funnels)
- [PostHog Feature Flags](https://posthog.com/docs/feature-flags)
- [PostHog A/B Testing](https://posthog.com/docs/experiments)

---

## 🎯 Success Metrics

After setup, you should see:

- **Real-time event tracking** in PostHog dashboard
- **Conversion funnel** showing user journey
- **Email capture rates** by source
- **Score distribution** trends
- **A/B test results** for optimization

The goal is to optimize the conversion funnel from visitor → email capture → Aipomage signup while maintaining a great user experience.
