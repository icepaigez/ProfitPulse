# Profit Pulse - Deployment Guide

## Environment Variables

Add these to your Vercel project:

```env
# PostHog Analytics
NEXT_PUBLIC_POSTHOG_KEY=phc_your_key_here
NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com

# Resend Email Service
RESEND_API_KEY=re_your_key_here
# FROM_EMAIL is hardcoded in the app, but you can override if needed
# FROM_EMAIL=Profit Pulse <noreply@alerts.aipomage.com>
REPLY_TO_EMAIL=support@aipomage.com
ADMIN_EMAIL=tunde@aipomage.com
```

## GitHub + Vercel Deployment

### 1. Push to GitHub

```bash
cd marketing/distSoft/profit-pulse

# Add all files
git add .

# Commit
git commit -m "feat: profit-pulse standalone deployment"

# Push to your repo
git push origin main
```

### 2. Connect to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub repository
3. Configure settings:
   - **Framework**: Next.js
   - **Root Directory**: (leave blank)
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`
4. Add environment variables (see above)
5. Deploy!

### 3. Auto-Deploy Configuration

The `vercel.json` is configured to auto-deploy:

- **Production**: Pushes to `main` branch
- **Preview**: Pushes to `ai-futuristic-features` branch
- **Preview**: All pull requests

## Shared Library

This project includes the shared library as `shared-lib/` which contains:

- Analytics (PostHog)
- Email service (Resend)
- Reusable types

The shared library is committed to the repo and will be available during build.

## Email Configuration

Emails are sent from `noreply@alerts.aipomage.com` with a reply-to of `support@aipomage.com`.

When users reply to emails, their responses will go to `support@aipomage.com`.

## Domain Setup

After deployment, you can add a custom domain in Vercel:

1. Go to Project Settings → Domains
2. Add `profitpulse.aipomage.com` (or your chosen domain)
3. Update DNS records as instructed by Vercel

## Troubleshooting

### Build Fails

- Check that all environment variables are set
- Verify `shared-lib/` directory exists in repo

### Emails Not Sending

- Verify `RESEND_API_KEY` is correct
- Check that `alerts.aipomage.com` is verified in Resend
- Ensure DNS records are configured for sending domain

### Analytics Not Tracking

- Verify `NEXT_PUBLIC_POSTHOG_KEY` is set
- Check browser console for errors
- Ensure PostHog project is active
