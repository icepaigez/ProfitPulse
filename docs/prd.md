# Profit Pulse — Product Requirements Document (PRD)

## 🧭 Overview

**Product:** Profit Pulse  
**Goal:** Create a viral, free microtool for Shopify store owners that calculates their _estimated_ profitability score in 10 seconds and funnels traffic to Aipomage.

**Value Proposition:**  
Shopify store owners often think they're profitable — but profit is more complex than Shopify's dashboard shows. Profit Pulse uses a **universal eCommerce profit model** based on common Shopify conventions to estimate true profitability in seconds and encourage automation through Aipomage.

> ⚠️ Note: Profit Pulse provides an **estimated profit score**, not an accounting statement. It’s based on widely accepted Shopify cost conventions and meant for insight, not audit.

---

## 🎯 Objectives

- Provide a quick, intuitive estimate of profitability.
- Clarify cashflow impact visually and simply.
- Encourage social sharing and engagement.
- Funnel users toward Aipomage’s automated financial insights.

---

## 👥 Target Audience

- Shopify store owners (US primarily).
- DTC and eCommerce founders.
- Operators seeking better cash visibility.

---

## ⚙️ Core Features

### 1. Input Form

| Field                     | Type   | Example | Description                                       |
| ------------------------- | ------ | ------- | ------------------------------------------------- |
| Monthly Revenue           | Number | 100000  | Shopify total sales last month (after discounts). |
| Cost of Goods Sold (COGS) | Number | 40000   | Supplier/manufacturing cost.                      |
| Shipping Cost             | Number | 8000    | Average shipping cost × number of orders.         |
| Ad Spend                  | Number | 25000   | Combined Meta/Google/TikTok ads.                  |
| Shopify Fees (%)          | Number | 2.9     | Transaction + payment processing fees.            |
| Refund Rate (%)           | Number | 3       | Percent of total sales refunded.                  |
| App Costs                 | Number | 300     | Monthly recurring app expenses.                   |

---

## 🧠 2️⃣ Core Calculations

```typescript
// Example TypeScript logic

const fees = monthlyRevenue * (shopifyFeesPct / 100);
const refunds = monthlyRevenue * (refundRatePct / 100);

const profit =
  monthlyRevenue - (cogs + shippingCost + adSpend + fees + refunds + appCosts);

const profitMargin = (profit / monthlyRevenue) * 100;
```

This represents a **universal eCommerce profit model** widely used by Shopify merchants — covering the 80/20 of common cost categories.

---

## 📈 3️⃣ Scoring Algorithm

| Profit Margin | Score  | Label                     |
| ------------- | ------ | ------------------------- |
| ≥ 25%         | 95–100 | A+ / Healthy Cash Machine |
| 15–24%        | 80–94  | A / Strong Business       |
| 5–14%         | 65–79  | B / Thin Margins          |
| 0–4%          | 45–64  | C / Fragile Profit        |
| −10–−1%       | 25–44  | D / Losing Money Slowly   |
| < −10%        | 0–24   | F / Cashflow Crisis       |

Adjustments:

```typescript
let score = baseScore;

// Ad risk: heavy ad dependence (>30% of revenue)
if (adSpend / monthlyRevenue > 0.3) score -= 10;

// Refund drag (>5%)
if (refundRatePct > 5) score -= 5;

// High fees (>3%)
if (shopifyFeesPct > 3) score -= 3;

// Lean operations bonus
if (adSpend / monthlyRevenue + refundRatePct / 100 < 0.15) score += 5;

score = Math.max(0, Math.min(100, score));
```

---

## 💬 4️⃣ Insight Generation

Dynamic messages to explain the result:

| Condition              | Message                                                                                   |
| ---------------------- | ----------------------------------------------------------------------------------------- |
| profitMargin > 20      | “You’re running a healthy, cash-positive store. Keep scaling carefully.”                  |
| 10 ≤ profitMargin ≤ 20 | “You’re profitable but margins are thin — a 5% ad cost increase could flip you negative.” |
| 0 ≤ profitMargin < 10  | “You’re breaking even. Focus on lowering product or ad costs.”                            |
| profitMargin < 0       | “You’re losing money monthly. Cut ad spend or raise prices ASAP.”                         |

Additional contextual tips:

```typescript
if (adSpend / monthlyRevenue > 0.3)
  add(
    "Ad spend is consuming " +
      ((adSpend / monthlyRevenue) * 100).toFixed(1) +
      "% of revenue."
  );
if (refundRatePct > 5)
  add("Refund rate above 5% is eroding profit — tighten return policy.");
if (appCosts > 500)
  add("High app costs detected — consider trimming unused tools.");
```

---

## 💡 Example Output

```
💡 Estimated Profit Pulse: 73 / 100 (B Grade)
Monthly Profit Margin (Estimated): 12.7%

You’re profitable but fragile — ad spend eats 41% of your cashflow.
A 10% increase in refunds would erase your margin.

[🔁 Track this automatically → Aipomage]
```

---

## 🎨 UI / UX

### Layout

- Single responsive page (mobile-first).
- Simple input form → visual result → CTA.
- Large color-coded score meter (red → green).
- “Share your score” button (prepopulated tweet).

### Components

- `Form` (React Hook Form)
- `ScoreCard` (result display)
- `InsightsList` (dynamic messages)
- `CTASection` (links to Aipomage)

---

## 🧰 Tech Stack

| Layer     | Tools                       |
| --------- | --------------------------- |
| Framework | Next.js (TypeScript)        |
| Styling   | Tailwind CSS                |
| Hosting   | Vercel                      |
| Analytics | PostHog or Google Analytics |
| State     | React Hooks                 |
| Sharing   | Twitter Intent API          |

---

## 🚀 Launch Plan

1. **Domain:** profitpulse.app or profitpulse.ai
2. **Build MVP:** Static Next.js site (client-side calculations).
3. **Launch Channels:** Twitter/X, ProductHunt, r/shopify, IndieHackers.
4. **Visuals:** Demo GIFs + screenshots of sample scores.
5. **CTA:** “Automate your Profit Pulse with Aipomage → [link]”.
6. **Measure:** Page views, shares, CTA clicks.

---

## 🧩 Future Enhancements

- Shopify API sync for live revenue/refund data.
- Toggle for “Include Owner Salary.”
- Benchmarks by vertical (fashion, home, beauty, etc.).
- Exportable PDF or image share.

---

## 📈 Success Metrics

| Metric                       | Target      |
| ---------------------------- | ----------- |
| Week 1 visitors              | 5,000+      |
| Share rate                   | 10%         |
| CTA click-through → Aipomage | 15%         |
| Avg time on page             | > 2 minutes |

---

## 🪶 Attribution

**Created by:** Tunde Oduguwa  
**For:** Aipomage (AI cashflow insight platform)  
**Date:** October 2025  
**Version:** v1.1 (Updated with universal Shopify profit model)

---

**Tagline:**

> “Most Shopify founders think they’re profitable — until they check their _estimated_ Profit Pulse.”
