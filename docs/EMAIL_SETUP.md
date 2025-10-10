# Email Setup Guide for Profit Pulse

## 📧 Overview

Profit Pulse uses [Resend](https://resend.com) to handle email subscriptions and send welcome emails to users. All email submissions are automatically sent to your admin email for tracking.

## 🚀 Quick Setup

### 1. Create a Resend Account

1. Go to [resend.com](https://resend.com)
2. Sign up for a free account (100 emails/day free)
3. Verify your email address

### 2. Get Your API Key

1. In Resend dashboard, go to **API Keys**
2. Click **Create API Key**
3. Name it "Profit Pulse"
4. Copy the API key (starts with `re_`)

### 3. Configure Domain (Optional but Recommended)

1. In Resend, go to **Domains**
2. Add your domain (e.g., `alerts.aipomage.com`)
3. Add the DNS records to your domain provider
4. Wait for verification (usually 5-10 minutes)

### 4. Set Environment Variables

Create a `.env.local` file in your project root:

```bash
# Resend Email Service
RESEND_API_KEY=re_your_actual_api_key_here
ADMIN_EMAIL=tunde@aipomage.com
FROM_EMAIL=Profit Pulse <noreply@alerts.aipomage.com>
```

**Important Notes:**

- `RESEND_API_KEY`: Your Resend API key (required)
- `ADMIN_EMAIL`: Where all subscriber emails will be sent (defaults to `tunde@aipomage.com`)
- `FROM_EMAIL`: The "from" address for emails (must be verified in Resend)

### 5. Verify Setup

Test the email functionality:

```bash
npm run dev
```

Then:

1. Fill out the Profit Pulse form
2. Submit an email in any of the capture forms
3. Check:
   - User receives welcome email
   - Admin receives notification email

## 📬 Email Flow

### User Journey

1. **User submits email** via any capture form
2. **Welcome email sent** to user with personalized content
3. **Admin notification** sent with subscriber details

### Email Sources

- `Benchmark Report` - User requests industry benchmarks
- `Weekly Profit Tips` - User subscribes to weekly newsletter
- `save_results` - User saves their results
- `profit_checklist` - User with low score gets checklist

## 📝 Email Templates

### Welcome Email Features

- ✅ Personalized based on source
- ✅ Includes user's score (if available)
- ✅ Source-specific content
- ✅ CTA to Aipomage
- ✅ Professional branding

### Admin Notification Features

- ✅ Subscriber email address
- ✅ Source of subscription
- ✅ User's score and grade
- ✅ Timestamp
- ✅ Easy to add to mailing list

## 🎨 Customizing Email Templates

Edit `/src/app/api/subscribe/route.ts` to customize:

### Change Welcome Email Content

```typescript
function getWelcomeEmailHTML(
  source: string,
  score?: number,
  grade?: string
): string {
  // Modify HTML template here
}
```

### Change Admin Notification

```typescript
function getAdminNotificationHTML(
  email: string,
  source: string,
  score?: number,
  grade?: string
): string {
  // Modify admin email template here
}
```

### Add New Email Sources

```typescript
function getSourceSpecificContent(source: string): string {
  switch (source) {
    case "your_new_source":
      return `<p>Your custom content here</p>`;
    // ...
  }
}
```

## 📊 Email Capture Points

### 1. Benchmark Report Capture

- **Location**: After calculation
- **Source**: `Benchmark Report`
- **Promise**: Industry benchmark report within 24 hours

### 2. Weekly Tips Capture

- **Location**: Footer section
- **Source**: `Weekly Profit Tips`
- **Promise**: Weekly profit optimization tips

### 3. Save Results Capture

- **Location**: Subtle link next to share button
- **Source**: `save_results`
- **Promise**: Results saved for future reference

### 4. Profit Checklist Capture

- **Location**: For users with low scores (F, D grades)
- **Source**: `profit_checklist`
- **Promise**: 15-point profit optimization checklist

## 🔧 API Endpoint

### POST `/api/subscribe`

**Request Body:**

```json
{
  "email": "user@example.com",
  "source": "Benchmark Report",
  "score": 85,
  "grade": "A"
}
```

**Response (Success):**

```json
{
  "success": true,
  "message": "Successfully subscribed",
  "welcomeEmailId": "abc123",
  "adminEmailId": "def456"
}
```

**Response (Error):**

```json
{
  "error": "Invalid email address"
}
```

## 📈 Tracking & Analytics

All email submissions are tracked via PostHog with:

- Email domain
- Source of capture
- User's score and grade (if available)
- Timestamp

Event name: `email_submitted`

## 🚨 Troubleshooting

### Emails Not Sending

**Check:**

1. ✅ `RESEND_API_KEY` is set correctly
2. ✅ API key has not expired
3. ✅ Domain is verified in Resend (if using custom domain)
4. ✅ Check Resend dashboard for error logs

### User Not Receiving Welcome Email

**Check:**

1. ✅ Email is not in spam folder
2. ✅ `FROM_EMAIL` is verified in Resend
3. ✅ Check Resend logs for delivery status
4. ✅ Email address is valid

### Admin Not Receiving Notifications

**Check:**

1. ✅ `ADMIN_EMAIL` is set correctly in `.env.local`
2. ✅ Check spam folder
3. ✅ Verify admin email in Resend logs

### API Errors

**Common Issues:**

- `401 Unauthorized`: Invalid API key
- `422 Unprocessable Entity`: Invalid email format or missing required fields
- `429 Too Many Requests`: Rate limit exceeded (upgrade Resend plan)

## 💰 Resend Pricing

### Free Tier

- **100 emails/day**
- **3,000 emails/month**
- Perfect for getting started

### Paid Plans

- **$20/month**: 50,000 emails/month
- **$80/month**: 100,000 emails/month
- See [resend.com/pricing](https://resend.com/pricing) for details

## 🔐 Security Best Practices

1. **Never commit `.env.local`** to git
2. **Use environment variables** for all sensitive data
3. **Validate email addresses** before sending
4. **Rate limit API endpoint** in production
5. **Monitor Resend logs** for suspicious activity

## 📚 Additional Resources

- [Resend Documentation](https://resend.com/docs)
- [Resend React Email](https://react.email) - For advanced templates
- [Resend API Reference](https://resend.com/docs/api-reference)

## ✅ Production Checklist

Before launching:

- [ ] Resend account created and verified
- [ ] Custom domain added and verified
- [ ] API key generated and added to environment variables
- [ ] Admin email configured
- [ ] Test emails sent and received successfully
- [ ] Welcome email template reviewed
- [ ] Admin notification template reviewed
- [ ] Rate limiting implemented (if needed)
- [ ] Error handling tested
- [ ] Analytics tracking verified

---

## 🎯 Next Steps

1. **Set up your Resend account**
2. **Add environment variables**
3. **Test email flow**
4. **Customize email templates** (optional)
5. **Monitor email deliverability** in Resend dashboard

For questions or issues, contact the development team or check the Resend documentation.
