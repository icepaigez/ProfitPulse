import { z } from "zod";

export const profitFormSchema = z.object({
  monthlyRevenue: z
    .number()
    .min(0, "Revenue must be positive")
    .max(10000000, "Revenue seems too high"),
  productCost: z
    .number()
    .min(0, "Product cost must be positive")
    .max(10000000, "Product cost seems too high"),
  shippingCost: z
    .number()
    .min(0, "Shipping cost must be positive")
    .max(10000000, "Shipping cost seems too high"),
  adSpend: z
    .number()
    .min(0, "Ad spend must be positive")
    .max(10000000, "Ad spend seems too high"),
  feesPct: z
    .number()
    .min(0, "Fees must be positive")
    .max(50, "Fees percentage seems too high"),
  refundRatePct: z
    .number()
    .min(0, "Refund rate must be positive")
    .max(100, "Refund rate cannot exceed 100%"),
  appCosts: z
    .number()
    .min(0, "App costs must be positive")
    .max(100000, "App costs seem too high"),
});

export type ProfitFormData = z.infer<typeof profitFormSchema>;
