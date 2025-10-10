# Profit Pulse 💡

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/YOUR_REPO)

> **Free tool for Shopify merchants to discover their true profit margins in under 60 seconds**

👉 **[Try it live](https://profitpulse.aipomage.com)** | Built by [Tunde Oduguwa](https://x.com/shocotee) for [Aipomage](https://aipomage.com)

![Profit Pulse Demo](./public/demo.gif)

## 🎯 Why This Exists

Profit Pulse exposes the real profit picture instantly by:

- Calculating true profit margins (accounting for ad spend timing, refunds, and fees)
- Providing a shareable "Profit Pulse Score" (0-100 with letter grades)
- Generating actionable insights about business health
- Funneling users to Aipomage for automated tracking

## 🚀 Features

- **Instant Calculation**: Get your profit pulse score in seconds
- **Smart Scoring**: Algorithm accounts for ad spend risk, refund rates, and fee structures
- **Actionable Insights**: Contextual advice based on your specific numbers
- **Shareable Results**: Easy sharing with pre-filled social media text
- **Mobile Responsive**: Works perfectly on all devices
- **Aipomage Integration**: Clear CTAs to upgrade to full automation

## 🧮 Calculation Engine

The tool uses a sophisticated scoring algorithm that:

1. **Base Score**: Calculated from profit margin ranges
   - ≥25%: A+ (95-100) - Healthy Cash Machine
   - 15-24%: A (80-94) - Strong Business
   - 5-14%: B (65-79) - Thin Margins
   - 0-4%: C (45-64) - Fragile Profit
   - -10 to -1%: D (25-44) - Losing Money Slowly
   - <-10%: F (0-24) - Cashflow Crisis

2. **Adjustments**:
   - High ad spend (>30% of revenue): -10 points
   - High refund rate (>5%): -5 points
   - High fees (>3%): -3 points
   - Lean operations bonus: +5 points

## 📊 For Shopify Owners

**This tool is completely free and requires no signup.** Your data never leaves your browser.

Profit Pulse helps you:

- ✅ Spot profit leaks from high ad spend, refunds, and fees
- ✅ Get a realistic profit score (not just revenue vanity metrics)
- ✅ Benchmark against healthy e-commerce margins
- ✅ Make data-driven decisions about scaling vs. optimizing

**No fluff. Just your real numbers.**

---

## 💼 Who Should Use This

Perfect for:

- Shopify store owners who want to know if they're _actually_ profitable
- E-commerce founders tired of vanity metrics
- Merchants considering raising prices or cutting costs
- Anyone who suspects their "profitable" store is bleeding cash

Not just another revenue calculator—this accounts for the hidden costs that kill margins.

---

## 🛠 For Developers

### Tech Stack

- **Framework**: Next.js 15 with TypeScript
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form with Zod validation
- **Testing**: Jest with React Testing Library
- **Deployment**: Vercel-ready

### Testing

```bash
npm test              # Run all tests
npm run test:watch    # Run tests in watch mode
npm run test:coverage # Run tests with coverage
```

## 🚀 Development

```bash
npm run dev    # Start development server
npm run build  # Build for production
npm run start  # Start production server
```

### Launch Strategy

Distribution channels:

- X (Twitter) and IndieHackers for founder community
- r/shopify and Shopify Facebook groups
- ProductHunt launch for initial traction
- Analytics tracking via PostHog

## 🔮 Future Enhancements

- Shopify API integration (auto-fetch sales and refunds)
- "Benchmark vs Industry" feature using public ecom stats
- Optional login with Aipomage account for full sync
- Export as PDF or share image of scorecard

## 🎨 Design Philosophy

The app follows a clean, modern design that:

- Makes complex financial data approachable
- Uses color psychology (red for problems, green for health)
- Provides clear visual hierarchy
- Encourages sharing through social proof
- Creates urgency through insights

## 📝 License

Created by [Tunde Oduguwa](https://x.com/shocotee) for [Aipomage](https://aipomage.com) (AI cashflow insight platform)

---

**Tagline**: "Most Shopify founders think they're profitable — until they check their Profit Pulse."
