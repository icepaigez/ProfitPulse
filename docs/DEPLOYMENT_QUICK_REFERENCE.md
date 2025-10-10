# Profit Pulse - Deployment Quick Reference

## 🚀 Fastest Deployment (Vercel - Recommended)

### 1. Connect Repository

```
Vercel Dashboard → New Project → Import Git Repository
```

### 2. Configure Project

```
Root Directory: marketing/distSoft/profit-pulse
Framework: Next.js
Build Command: npm run build
Install Command: npm install
Output Directory: .next
```

### 3. Add Environment Variables

```
NEXT_PUBLIC_POSTHOG_KEY=phc_xxxxx
NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com
RESEND_API_KEY=re_xxxxx
FROM_EMAIL=Profit Pulse <noreply@alerts.aipomage.com>
ADMIN_EMAIL=tunde@aipomage.com
```

### 4. Deploy

```
Click "Deploy" button
```

That's it! Vercel handles the shared library automatically via relative imports.

---

## 📋 Pre-Deployment Checklist

- [ ] `alerts.aipomage.com` verified in Resend
- [ ] DNS records configured
- [ ] Environment variables ready
- [ ] PostHog project created
- [ ] Test build locally: `npm run build`

---

## 🧪 Post-Deployment Testing

### Quick Tests (30 seconds)

```bash
# 1. Test email
curl -X POST https://your-domain.com/api/test-email \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}'

# 2. Check console
# Open browser console → Navigate site → Verify "profit_pulse" events

# 3. Submit form
# Fill Profit Pulse form → Submit → Check welcome email
```

---

## ⚡ Common Issues & Quick Fixes

### Build Fails

```
Error: Cannot find module '../../../shared/lib/'
Fix: Ensure Root Directory is set to marketing/distSoft/profit-pulse
```

### 403 Email Errors

```
Error: 403 Forbidden from Resend
Fix: Verify alerts.aipomage.com domain in Resend dashboard
```

### Analytics Not Working

```
Error: PostHog not tracking
Fix: Check NEXT_PUBLIC_POSTHOG_KEY is set correctly
```

---

## 🎯 Emergency Rollback

1. Go to Vercel Dashboard
2. Click "Deployments" tab
3. Find last working deployment
4. Click "..." → "Promote to Production"

---

## 📞 Need Help?

- Check DEPLOYMENT.md for detailed guide
- Review build logs in Vercel
- Test locally first
- Contact: tunde@aipomage.com

---

## ✅ Deployment Success Checklist

After deployment, verify:

- [ ] Site loads
- [ ] No console errors
- [ ] Test email sends
- [ ] Analytics tracking (check PostHog)
- [ ] Forms submit correctly
- [ ] CTAs work
- [ ] Welcome emails received
- [ ] Admin notifications received

**All checked? You're live! 🎉**
