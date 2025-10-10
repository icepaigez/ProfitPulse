'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { profitFormSchema, type ProfitFormData } from '@/lib/formSchema';
import { type ProfitInputs } from '@/lib/profitCalculator';

interface ProfitFormProps {
  onSubmit: (data: ProfitInputs) => void;
  isLoading?: boolean;
}

export default function ProfitForm({ onSubmit, isLoading = false }: ProfitFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProfitFormData>({
    resolver: zodResolver(profitFormSchema),
    defaultValues: {
      monthlyRevenue: 0,
      productCost: 0,
      adSpend: 0,
      feesPct: 2.5,
      refundRatePct: 3,
    },
  });

  const handleFormSubmit = (data: ProfitFormData) => {
    // Form submitted
    onSubmit(data);
  };

  const handleReset = () => {
    reset();
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
        Calculate Your Profit Pulse
      </h2>
      <p className="text-xs text-gray-500 text-center mb-6">
        Estimated profit based on typical Shopify store costs
      </p>
      
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        <div>
          <label htmlFor="monthlyRevenue" className="block text-sm font-medium text-gray-700 mb-1">
            Monthly Revenue ($)
          </label>
          <input
            {...register('monthlyRevenue', { valueAsNumber: true })}
            type="number"
            id="monthlyRevenue"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
            placeholder="e.g., 100000"
            step="0.01"
          />
          {errors.monthlyRevenue && (
            <p className="mt-1 text-sm text-red-600">{errors.monthlyRevenue.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="productCost" className="block text-sm font-medium text-gray-700 mb-1">
            Cost of Goods Sold - COGS ($)
          </label>
          <input
            {...register('productCost', { valueAsNumber: true })}
            type="number"
            id="productCost"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
            placeholder="e.g., 40000"
            step="0.01"
          />
          {errors.productCost && (
            <p className="mt-1 text-sm text-red-600">{errors.productCost.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="shippingCost" className="block text-sm font-medium text-gray-700 mb-1">
            Shipping Cost ($)
          </label>
          <input
            {...register('shippingCost', { valueAsNumber: true })}
            type="number"
            id="shippingCost"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
            placeholder="e.g., 8000"
            step="0.01"
            style={{ color: '#111827', backgroundColor: '#ffffff' }}
          />
          {errors.shippingCost && (
            <p className="mt-1 text-sm text-red-600">{errors.shippingCost.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="adSpend" className="block text-sm font-medium text-gray-700 mb-1">
            Ad Spend ($)
          </label>
          <input
            {...register('adSpend', { valueAsNumber: true })}
            type="number"
            id="adSpend"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
            placeholder="e.g., 25000"
            step="0.01"
            style={{ color: '#111827', backgroundColor: '#ffffff' }}
          />
          {errors.adSpend && (
            <p className="mt-1 text-sm text-red-600">{errors.adSpend.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="feesPct" className="block text-sm font-medium text-gray-700 mb-1">
            Shopify & Payment Fees (%)
          </label>
          <input
            {...register('feesPct', { valueAsNumber: true })}
            type="number"
            id="feesPct"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
            placeholder="e.g., 2.5"
            step="0.1"
            style={{ color: '#111827', backgroundColor: '#ffffff' }}
          />
          {errors.feesPct && (
            <p className="mt-1 text-sm text-red-600">{errors.feesPct.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="refundRatePct" className="block text-sm font-medium text-gray-700 mb-1">
            Refund Rate (%)
          </label>
          <input
            {...register('refundRatePct', { valueAsNumber: true })}
            type="number"
            id="refundRatePct"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
            placeholder="e.g., 3"
            step="0.1"
            style={{ color: '#111827', backgroundColor: '#ffffff' }}
          />
          {errors.refundRatePct && (
            <p className="mt-1 text-sm text-red-600">{errors.refundRatePct.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="appCosts" className="block text-sm font-medium text-gray-700 mb-1">
            App Costs ($)
          </label>
          <input
            {...register('appCosts', { valueAsNumber: true })}
            type="number"
            id="appCosts"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
            placeholder="e.g., 300"
            step="0.01"
            style={{ color: '#111827', backgroundColor: '#ffffff' }}
          />
          {errors.appCosts && (
            <p className="mt-1 text-sm text-red-600">{errors.appCosts.message}</p>
          )}
        </div>

        <div className="flex space-x-3 pt-4">
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? 'Calculating...' : 'Calculate Profit Pulse'}
          </button>
          
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
