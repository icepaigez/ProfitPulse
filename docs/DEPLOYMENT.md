# Profit Pulse Deployment Guide

## 🚀 Deploying with Shared Library

Profit Pulse uses the shared distsoft library located at `../shared`. This guide explains how to deploy properly.

## ✅ Recommended Deployment Method

### **Option 1: Deploy Parent Directory (Easiest for Vercel/Netlify)**

The shared library uses relative imports, so the easiest approach is to deploy with access to the parent directory structure.

**Directory Structure:**

```
marketing/distSoft/
├── shared/           # ← Shared library (must be accessible)
└── profit-pulse/     # ← Your app
```

**Vercel Deployment:**

1. **Connect your repository** to Vercel
2. **Set Root Directory**: `marketing/distSoft/profit-pulse`
3. **Framework**: Next.js
4. **Build Command**: `npm run build`
5. **Install Command**: `npm install`
6. **Output Directory**: `.next`

**Environment Variables** (add in Vercel dashboard):

```
NEXT_PUBLIC_POSTHOG_KEY=phc_your_key_here
NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com
RESEND_API_KEY=re_your_key_here
FROM_EMAIL=Profit Pulse <noreply@alerts.aipomage.com>
ADMIN_EMAIL=tunde@aipomage.com
```

Vercel will have access to the parent directories during build, so the relative imports (`../../../shared/lib/*`) will work correctly.

---

### **Option 2: Copy Shared Library (Alternative)**

If Option 1 doesn't work or you need more control, use the pre-build copy script.

**Step 1: Install Dependencies**

```bash
cd profit-pulse
npm install --save-dev fs-extra
```

**Step 2: Update package.json**

The `scripts/copy-shared.js` script is already created. Just ensure your `package.json` has:

```json
{
  "scripts": {
    "prebuild": "node scripts/copy-shared.js",
    "dev": "next dev --turbopack",
    "build": "next build --turbopack",
    "start": "next start"
  }
}
```

**Step 3: Test Locally**

```bash
npm run build
```

This will:

1. Run `prebuild` → Copy shared library to `src/shared`
2. Run `build` → Build Next.js with copied library
3. The copied library will be in `.gitignore`

**Step 4: Deploy**

The `prebuild` script runs automatically before every build, so just deploy normally:

```bash
# Vercel
vercel --prod

# Or via Git push (auto-deploy)
git push origin main
```

---

## 📋 Pre-Deployment Checklist

Before deploying, verify:

- [ ] **Environment variables set** in deployment platform
- [ ] **Resend API key is valid** (`RESEND_API_KEY`)
- [ ] **Sending domain verified** (`alerts.aipomage.com` in Resend)
- [ ] **DNS records configured** for sending domain
- [ ] **PostHog project created** and API key obtained
- [ ] **Local build succeeds**: `npm run build`
- [ ] **No TypeScript errors**: Check build output
- [ ] **Shared library accessible**: Imports resolve correctly

## 🧪 Test Deployment

After deploying:

### 1. Test Analytics

```bash
# Open browser console on deployed site
# Navigate through app
# Verify events logged with "profit_pulse" project name
```

### 2. Test Email Sending

```bash
curl -X POST https://your-domain.com/api/test-email \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}'
```

### 3. Test Full Flow

1. Fill out Profit Pulse form
2. Submit email via benchmark capture
3. Check user receives welcome email
4. Check admin receives notification email
5. Verify emails show correct branding and from address

## 🔧 Troubleshooting

### Build fails with "Cannot find module '../../../shared/lib/'"

**Solution**: Use Option 2 (copy script) or ensure parent directories are accessible during build.

### Emails not sending (403 errors)

**Cause**: Sending domain not verified in Resend
**Solution**:

1. Log into Resend dashboard
2. Verify `alerts.aipomage.com` domain
3. Add DNS records to domain provider
4. Wait 5-10 minutes for verification

### Analytics not tracking

**Cause**: PostHog key not set or incorrect
**Solution**:

1. Verify `NEXT_PUBLIC_POSTHOG_KEY` in deployment platform
2. Check PostHog project is active
3. Check browser console for errors

### Module resolution errors

**Cause**: Import paths incorrect
**Solution**:

```typescript
// Should be:
import { EmailService } from "../../../../../shared/lib/email";

// Not:
import { EmailService } from "@/shared/lib/email"; // (unless using copy script)
```

## 🎯 Recommended Setup

**For most deployments, use Option 1** (deploy with parent directory access):

1. Connect repo to Vercel
2. Set root directory to `marketing/distSoft/profit-pulse`
3. Add environment variables
4. Deploy!

This is the simplest approach and requires no additional setup.

## 📦 What Gets Deployed

### Files Included:

- ✅ All `src/` files
- ✅ `public/` assets
- ✅ `package.json` and dependencies
- ✅ `.env` variables (from platform)
- ✅ Shared library (via relative imports)

### Files Excluded:

- ❌ `node_modules/` (reinstalled during build)
- ❌ `.next/` (rebuilt during deployment)
- ❌ `.env.local` (use platform env vars instead)
- ❌ Development files (`.md` docs, test files)

## 🔐 Security Notes

1. **Never commit `.env` files** with real API keys
2. **Use platform environment variables** for secrets
3. **Verify Resend domain** to prevent spoofing
4. **Enable rate limiting** on API routes if needed
5. **Monitor email usage** in Resend dashboard

## 📊 Monitoring After Deployment

### PostHog Dashboard

- Check event tracking
- Verify project name is "profit_pulse"
- Monitor user journey funnel

### Resend Dashboard

- Check email delivery rates
- Monitor bounce rates
- Verify sending domain reputation

### Vercel/Netlify Dashboard

- Check build logs
- Monitor function execution
- Check for runtime errors

## 🆘 Emergency Rollback

If deployment fails:

1. **Revert to previous deployment** in Vercel/Netlify dashboard
2. **Check build logs** for specific errors
3. **Verify environment variables** are set correctly
4. **Test locally first**: `npm run build && npm start`
5. **Contact support** if issue persists

## 📞 Support

Questions about deployment?

- Check build logs first
- Review this guide thoroughly
- Test locally before deploying
- Contact: tunde@aipomage.com

## ✨ Success Indicators

Your deployment is successful when:

- ✅ Build completes without errors
- ✅ Site loads correctly
- ✅ Analytics events fire (check console)
- ✅ Test email sends successfully
- ✅ Welcome emails received
- ✅ Admin notifications received
- ✅ No console errors
- ✅ Forms submit correctly
- ✅ CTAs work properly

---

**Note**: For future distsoft projects, follow the same deployment pattern for consistency.
