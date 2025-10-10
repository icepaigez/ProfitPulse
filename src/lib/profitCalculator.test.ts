import {
  calculateProfit,
  calculateScore,
  generateInsights,
  type ProfitInputs,
} from "./profitCalculator";

describe("ProfitCalculator", () => {
  describe("calculateProfit", () => {
    it("should calculate profit correctly for healthy business", () => {
      const inputs: ProfitInputs = {
        monthlyRevenue: 100000,
        productCost: 40000,
        shippingCost: 5000,
        adSpend: 25000,
        feesPct: 2.5,
        refundRatePct: 3,
        appCosts: 300,
      };

      const result = calculateProfit(inputs);

      expect(result.grossProfit).toBe(60000);
      expect(result.fees).toBe(2500);
      expect(result.refunds).toBe(3000);
      expect(result.netProfit).toBe(24200); // 60000 - 5000 - 25000 - 2500 - 3000 - 300
      expect(result.profitMargin).toBe(24.2);
    });

    it("should calculate profit correctly for struggling business", () => {
      const inputs: ProfitInputs = {
        monthlyRevenue: 50000,
        productCost: 30000,
        shippingCost: 3000,
        adSpend: 25000,
        feesPct: 3,
        refundRatePct: 5,
        appCosts: 500,
      };

      const result = calculateProfit(inputs);

      expect(result.grossProfit).toBe(20000);
      expect(result.fees).toBe(1500);
      expect(result.refunds).toBe(2500);
      expect(result.netProfit).toBe(-12500); // 20000 - 3000 - 25000 - 1500 - 2500 - 500
      expect(result.profitMargin).toBe(-25);
    });

    it("should handle edge case with zero revenue", () => {
      const inputs: ProfitInputs = {
        monthlyRevenue: 0,
        productCost: 0,
        shippingCost: 0,
        adSpend: 0,
        feesPct: 0,
        refundRatePct: 0,
        appCosts: 0,
      };

      const result = calculateProfit(inputs);

      expect(result.grossProfit).toBe(0);
      expect(result.fees).toBe(0);
      expect(result.refunds).toBe(0);
      expect(result.netProfit).toBe(0);
      expect(result.profitMargin).toBe(0);
    });
  });

  describe("calculateScore", () => {
    it("should return high score for healthy profit margins", () => {
      const inputs: ProfitInputs = {
        monthlyRevenue: 100000,
        productCost: 40000,
        shippingCost: 5000,
        adSpend: 20000,
        feesPct: 2,
        refundRatePct: 2,
        appCosts: 300,
      };

      const result = calculateScore(inputs);

      expect(result.score).toBeGreaterThan(85);
      expect(result.grade).toBe("A+");
      expect(result.label).toBe("Healthy Cash Machine");
    });

    it("should penalize high ad spend", () => {
      const inputs: ProfitInputs = {
        monthlyRevenue: 100000,
        productCost: 40000,
        shippingCost: 5000,
        adSpend: 40000, // 40% of revenue
        feesPct: 2,
        refundRatePct: 2,
        appCosts: 300,
      };

      const result = calculateScore(inputs);

      expect(result.score).toBeLessThan(80); // Should be penalized
    });

    it("should penalize high refund rates", () => {
      const inputs: ProfitInputs = {
        monthlyRevenue: 100000,
        productCost: 40000,
        shippingCost: 5000,
        adSpend: 20000,
        feesPct: 2,
        refundRatePct: 8, // High refund rate
        appCosts: 300,
      };

      const result = calculateScore(inputs);

      expect(result.score).toBeLessThan(95); // Should be penalized
    });

    it("should give bonus for lean operations", () => {
      const inputs: ProfitInputs = {
        monthlyRevenue: 100000,
        productCost: 40000,
        shippingCost: 5000,
        adSpend: 10000, // Low ad spend
        feesPct: 1, // Low fees
        refundRatePct: 1, // Low refunds
        appCosts: 300,
      };

      const result = calculateScore(inputs);

      expect(result.score).toBeGreaterThan(90); // Should get bonus
    });

    it("should return F grade for negative margins", () => {
      const inputs: ProfitInputs = {
        monthlyRevenue: 50000,
        productCost: 30000,
        shippingCost: 3000,
        adSpend: 25000,
        feesPct: 3,
        refundRatePct: 5,
        appCosts: 500,
      };

      const result = calculateScore(inputs);

      expect(result.score).toBeLessThan(25);
      expect(result.grade).toBe("F");
      expect(result.label).toBe("Cashflow Crisis");
    });
  });

  describe("generateInsights", () => {
    it("should generate positive insights for healthy business", () => {
      const inputs: ProfitInputs = {
        monthlyRevenue: 100000,
        productCost: 40000,
        shippingCost: 5000,
        adSpend: 20000,
        feesPct: 2,
        refundRatePct: 2,
        appCosts: 300,
      };

      const insights = generateInsights(inputs);

      expect(insights[0]).toContain("healthy");
      expect(insights[0]).toContain("cash-positive");
    });

    it("should warn about high ad spend", () => {
      const inputs: ProfitInputs = {
        monthlyRevenue: 100000,
        productCost: 40000,
        shippingCost: 5000,
        adSpend: 35000, // 35% of revenue
        feesPct: 2,
        refundRatePct: 2,
        appCosts: 300,
      };

      const insights = generateInsights(inputs);

      expect(insights[1]).toContain("35.0%");
    });

    it("should warn about high refund rates", () => {
      const inputs: ProfitInputs = {
        monthlyRevenue: 100000,
        productCost: 40000,
        shippingCost: 5000,
        adSpend: 20000,
        feesPct: 2,
        refundRatePct: 7, // High refund rate
        appCosts: 300,
      };

      const insights = generateInsights(inputs);

      expect(insights[1]).toContain("above 5%");
    });

    it("should warn about losing money", () => {
      const inputs: ProfitInputs = {
        monthlyRevenue: 50000,
        productCost: 30000,
        shippingCost: 3000,
        adSpend: 25000,
        feesPct: 3,
        refundRatePct: 5,
        appCosts: 500,
      };

      const insights = generateInsights(inputs);

      expect(insights[0]).toContain("losing money");
    });
  });
});
