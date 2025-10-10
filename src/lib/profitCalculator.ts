export interface ProfitInputs {
  monthlyRevenue: number;
  productCost: number; // COGS
  shippingCost: number;
  adSpend: number;
  feesPct: number; // Shopify fees
  refundRatePct: number;
  appCosts: number;
}

export interface ProfitResult {
  grossProfit: number;
  fees: number;
  refunds: number;
  netProfit: number;
  profitMargin: number;
}

export interface ScoreResult {
  score: number;
  grade: string;
  label: string;
}

export function calculateProfit(inputs: ProfitInputs): ProfitResult {
  const {
    monthlyRevenue,
    productCost,
    shippingCost,
    adSpend,
    feesPct,
    refundRatePct,
    appCosts,
  } = inputs;

  const grossProfit = monthlyRevenue - productCost;
  const fees = monthlyRevenue * (feesPct / 100);
  const refunds = monthlyRevenue * (refundRatePct / 100);
  const netProfit =
    grossProfit - shippingCost - adSpend - fees - refunds - appCosts;
  const profitMargin =
    monthlyRevenue > 0 ? (netProfit / monthlyRevenue) * 100 : 0;

  return {
    grossProfit,
    fees,
    refunds,
    netProfit,
    profitMargin,
  };
}

export function calculateScore(inputs: ProfitInputs): ScoreResult {
  const { profitMargin } = calculateProfit(inputs);
  const { monthlyRevenue, adSpend, refundRatePct, feesPct } = inputs;

  // Base score based on profit margin
  let baseScore: number;
  let grade: string;
  let label: string;

  if (profitMargin >= 25) {
    baseScore = 95 + Math.min(5, (profitMargin - 25) / 5);
    grade = "A+";
    label = "Healthy Cash Machine";
  } else if (profitMargin >= 15) {
    baseScore = 80 + ((profitMargin - 15) / 10) * 14;
    grade = "A";
    label = "Strong Business";
  } else if (profitMargin >= 5) {
    baseScore = 65 + ((profitMargin - 5) / 10) * 14;
    grade = "B";
    label = "Thin Margins";
  } else if (profitMargin >= 0) {
    baseScore = 45 + ((profitMargin - 0) / 5) * 20;
    grade = "C";
    label = "Fragile Profit";
  } else if (profitMargin >= -10) {
    baseScore = 25 + ((profitMargin - -10) / 10) * 20;
    grade = "D";
    label = "Losing Money Slowly";
  } else {
    baseScore = Math.max(0, 25 + ((profitMargin + 10) / 10) * 25);
    grade = "F";
    label = "Cashflow Crisis";
  }

  let score = baseScore;

  // Adjustments
  const adSpendRatio = adSpend / monthlyRevenue;
  if (adSpendRatio > 0.3) score -= 10; // Ad risk
  if (refundRatePct > 5) score -= 5; // Refund drag
  if (feesPct > 3) score -= 3; // High fees
  if (adSpendRatio + refundRatePct / 100 < 0.15) score += 5; // Lean ops bonus

  score = Math.max(0, Math.min(100, score));

  return {
    score: Math.round(score),
    grade,
    label,
  };
}

export function generateInsights(inputs: ProfitInputs): string[] {
  const { profitMargin } = calculateProfit(inputs);
  const { monthlyRevenue, adSpend, refundRatePct, feesPct, appCosts } = inputs;

  const insights: string[] = [];
  const adSpendRatio = adSpend / monthlyRevenue;

  // Main insight based on profit margin
  if (profitMargin > 20) {
    insights.push(
      "You're running a healthy, cash-positive store. Keep scaling carefully."
    );
  } else if (profitMargin >= 10) {
    insights.push(
      "You're profitable but margins are thin — a 5% ad cost increase could flip you negative."
    );
  } else if (profitMargin >= 0) {
    insights.push(
      "You're breaking even. Focus on lowering product or ad costs."
    );
  } else {
    insights.push(
      "You're losing money monthly. Cut ad spend or raise prices ASAP."
    );
  }

  // Additional context tips
  if (adSpendRatio > 0.3) {
    insights.push(
      `Ad spend is consuming ${(adSpendRatio * 100).toFixed(1)}% of revenue.`
    );
  }

  if (refundRatePct > 5) {
    insights.push(
      "Refund rate above 5% is eroding profit — tighten returns policy."
    );
  }

  if (feesPct > 3) {
    insights.push(
      "High transaction fees are eating into margins — consider switching payment processors."
    );
  }

  if (appCosts > 500) {
    insights.push("High app costs detected — consider trimming unused tools.");
  }

  if (profitMargin > 0 && profitMargin < 10) {
    insights.push("A 10% increase in refunds would erase your margin.");
  }

  return insights;
}
