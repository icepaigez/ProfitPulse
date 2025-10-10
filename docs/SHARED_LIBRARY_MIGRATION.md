# Profit Pulse - Shared Library Migration

This document explains how Profit Pulse has been migrated to use the shared DistSoft library.

## ✅ What Changed

### Analytics (`src/lib/analytics.ts`)

- **Before**: Local PostHog and analytics implementation
- **After**: Re-exports from `../../../shared/lib/analytics.ts`
- **Benefits**:
  - Centralized analytics configuration
  - Consistent event tracking across all distsoft projects
  - Automatic initialization on app load

### PostHog (`src/lib/posthog.ts`)

- **Before**: Local PostHog configuration
- **After**: Re-exports from `../../../shared/lib/posthog.ts`
- **Benefits**:
  - Standardized PostHog setup
  - Feature flags and revenue tracking included
  - Opt-in/opt-out support

### Email Service (`src/app/api/subscribe/route.ts` & `src/app/api/test-email/route.ts`)

- **Before**: Direct Resend API calls with custom templates
- **After**: Uses `EmailService` class from `../../../shared/lib/email.ts`
- **Benefits**:
  - Professional, branded email templates
  - Automatic welcome emails and admin notifications
  - Consistent email styling across all distsoft projects
  - Error handling built-in

## 📦 No Additional Dependencies Required

The shared library uses the same dependencies that Profit Pulse already has:

- `posthog-js` (already installed)
- `resend` (already installed)

## 🚀 How It Works

### Analytics Initialization

The analytics are automatically initialized in `src/lib/analytics.ts`:

```typescript
if (typeof window !== "undefined") {
  initAnalytics({
    projectName: "profit_pulse",
    customEndpoint: process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT,
    debug: process.env.NODE_ENV === "development",
  });
}
```

### Email Service Usage

Both API routes now use the shared EmailService:

```typescript
const emailService = new EmailService({
  projectName: "Profit Pulse",
  defaultFrom:
    process.env.FROM_EMAIL || "Profit Pulse <noreply@alerts.aipomage.com>",
  adminEmail: process.env.ADMIN_EMAIL || "tunde@aipomage.com",
});
```

## 🔧 Environment Variables

The same environment variables are used:

```bash
# PostHog Analytics
NEXT_PUBLIC_POSTHOG_KEY=phc_your_key_here
NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com

# Resend Email Service
RESEND_API_KEY=re_your_key_here
FROM_EMAIL=Profit Pulse <noreply@alerts.aipomage.com>
ADMIN_EMAIL=tunde@aipomage.com
```

## 📊 Event Tracking

Profit Pulse-specific events are defined alongside common events:

```typescript
export const ANALYTICS_EVENTS = {
  ...COMMON_EVENTS, // From shared library

  // Profit Pulse specific
  CALCULATION_DONE: "calculation_done",
  SCORE_VIEWED: "score_viewed",
  INSIGHTS_VIEWED: "insights_viewed",
} as const;
```

## 🎨 Email Templates

The shared email service provides:

1. **Welcome Emails** - Branded, professional templates
2. **Admin Notifications** - Consistent formatting for all submissions
3. **Generic Notifications** - For test emails and custom messages

All templates include:

- Profit Pulse branding
- Aipomage CTA
- Responsive design
- Professional styling

## 🚢 Deployment Checklist

When deploying Profit Pulse, ensure:

1. ✅ All environment variables are set correctly
2. ✅ `alerts.aipomage.com` is verified in Resend
3. ✅ DNS records for the sending domain are configured
4. ✅ The shared library files are deployed alongside the project
5. ✅ No build errors (test with `npm run build`)
6. ✅ Test email sending after deployment

## 🔄 File Structure

```
marketing/distSoft/
├── shared/                          # Shared library (reused by all projects)
│   ├── lib/
│   │   ├── analytics.ts            # Analytics tracking functions
│   │   ├── posthog.ts              # PostHog integration
│   │   └── email.ts                # Email service with templates
│   ├── types/
│   │   └── index.ts                # Shared TypeScript types
│   └── README.md
│
└── profit-pulse/                    # Profit Pulse project
    ├── src/
    │   ├── lib/
    │   │   ├── analytics.ts        # Re-exports + project-specific events
    │   │   └── posthog.ts          # Re-exports shared PostHog
    │   └── app/
    │       └── api/
    │           ├── subscribe/
    │           │   └── route.ts    # Uses EmailService
    │           └── test-email/
    │               └── route.ts    # Uses EmailService
    └── ...
```

## ✨ Benefits of Migration

1. **Code Reusability**: Analytics and email logic can be reused across all distsoft projects
2. **Consistency**: All projects have the same analytics events and email templates
3. **Maintainability**: Bug fixes and improvements in one place benefit all projects
4. **Professional Templates**: High-quality, branded email templates out of the box
5. **Type Safety**: Shared TypeScript types ensure consistency
6. **Error Handling**: Built-in error handling for email sending

## 🧪 Testing After Migration

1. **Test Analytics**:
   - Open browser console
   - Navigate through the app
   - Verify events are logged

2. **Test Email Sending**:
   - Use the test email API route
   - Submit a form to trigger welcome email
   - Check both user and admin emails are received

3. **Test Email Content**:
   - Verify branding is correct
   - Check CTAs work
   - Confirm from email is `noreply@alerts.aipomage.com`

## 📝 Future Projects

New distsoft projects can simply:

1. Import from `../../../shared/lib/*`
2. Define project-specific events
3. Initialize with project name
4. Start tracking and sending emails!

No need to rewrite analytics or email logic.

## 🤝 Support

If you encounter issues:

- Check the shared library README
- Verify environment variables
- Test with the test-email endpoint
- Review console for errors

Questions? Contact: tunde@aipomage.com
