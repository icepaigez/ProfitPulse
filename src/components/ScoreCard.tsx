'use client';

import { useEffect } from 'react';
import { type ProfitResult, type ScoreResult, type ProfitInputs } from '@/lib/profitCalculator';
import { trackEvent, ANALYTICS_EVENTS } from '@/lib/analytics';

interface ScoreCardProps {
  profitResult: ProfitResult;
  scoreResult: ScoreResult;
  insights: string[];
  inputs: ProfitInputs;
  onShare: () => void;
}

export default function ScoreCard({ profitResult, scoreResult, insights, inputs, onShare }: ScoreCardProps) {
  // Track score view
  useEffect(() => {
    trackEvent(ANALYTICS_EVENTS.SCORE_VIEWED, {
      score: scoreResult.score,
      grade: scoreResult.grade,
      profit_margin: profitResult.profitMargin,
    });
  }, [scoreResult.score, scoreResult.grade, profitResult.profitMargin]);

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    if (score >= 40) return 'text-orange-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-yellow-500';
    if (score >= 40) return 'bg-orange-500';
    return 'bg-red-500';
  };

  // const getGradeColor = (grade: string) => {
  //   if (grade === 'A+' || grade === 'A') return 'text-green-600';
  //   if (grade === 'B') return 'text-yellow-600';
  //   if (grade === 'C') return 'text-orange-600';
  //   if (grade === 'D') return 'text-red-500';
  //   return 'text-red-700';
  // };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-md mx-auto">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-1">💡 Profit Pulse</h2>
        <p className="text-xs text-gray-500 mb-3">Estimated Score</p>
        
        {/* Score Display */}
        <div className="relative mb-4">
          <div className="text-4xl font-bold mb-2">
            <span className={getScoreColor(scoreResult.score)}>
              {scoreResult.score}
            </span>
            <span className="text-gray-600 text-lg">/ 100</span>
          </div>
          
          <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getScoreColor(scoreResult.score)} bg-gray-100`}>
            {scoreResult.grade} Grade
          </div>
          
          <div className="text-sm text-gray-600 mt-1">
            {scoreResult.label}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
          <div
            className={`h-3 rounded-full transition-all duration-500 ${getScoreBgColor(scoreResult.score)}`}
            style={{ width: `${scoreResult.score}%` }}
          />
        </div>
      </div>

      {/* Profit Details */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <h3 className="font-semibold text-gray-900 mb-1">Monthly Profit Breakdown</h3>
        <p className="text-xs text-gray-500 mb-3">Based on common Shopify cost model</p>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Gross Profit:</span>
            <span className="font-bold text-gray-900">${profitResult.grossProfit.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Shipping Cost:</span>
            <span className="font-medium text-red-600">-${inputs.shippingCost.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Ad Spend:</span>
            <span className="font-medium text-red-600">-${inputs.adSpend.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Fees:</span>
            <span className="font-medium text-red-600">-${profitResult.fees.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Refunds:</span>
            <span className="font-medium text-red-600">-${profitResult.refunds.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">App Costs:</span>
            <span className="font-medium text-red-600">-${inputs.appCosts.toLocaleString()}</span>
          </div>
          <hr className="my-2" />
          <div className="flex justify-between">
            <span className="text-gray-600 font-medium">Net Profit:</span>
            <span className={`font-bold ${profitResult.netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              ${profitResult.netProfit.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 font-medium">Profit Margin:</span>
            <span className={`font-bold ${profitResult.profitMargin >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {profitResult.profitMargin.toFixed(1)}%
            </span>
          </div>
        </div>
      </div>

      {/* Insights */}
      <div className="mb-6">
        <h3 className="font-semibold text-gray-900 mb-3">💭 Insights</h3>
        <div className="space-y-2">
          {insights.map((insight, index) => (
            <div key={index} className="text-sm text-gray-700 bg-blue-50 p-3 rounded-lg">
              {insight}
            </div>
          ))}
        </div>
      </div>

      {/* Share Button */}
      <button
        onClick={onShare}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors mb-4"
      >
        📱 Share Your Score
      </button>

      {/* CTA to Aipomage */}
      <div className="text-center">
        <p className="text-sm text-gray-600 mb-2">
          Want to track your actual profit automatically?
        </p>
        <a
          href="https://aipomage.com"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent(ANALYTICS_EVENTS.AIPOMAGE_CTA_CLICKED, { 
            location: 'scorecard',
            score: scoreResult.score,
            grade: scoreResult.grade 
          })}
          className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
        >
          🔁 Track with Aipomage →
        </a>
      </div>
    </div>
  );
}
