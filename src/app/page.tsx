'use client';

import { useState, useEffect } from 'react';
import ProfitForm from '@/components/ProfitForm';
import ScoreCard from '@/components/ScoreCard';
import { BenchmarkCapture } from '@/components/StealthEmailCapture';
import { 
  calculateProfit, 
  calculateScore, 
  generateInsights,
  type ProfitInputs,
  type ProfitResult,
  type ScoreResult 
} from '@/lib/profitCalculator';
import { trackEvent, ANALYTICS_EVENTS, trackUserJourney } from '@/lib/analytics';

export default function HomePage() {
  const [results, setResults] = useState<{
    inputs: ProfitInputs;
    profitResult: ProfitResult;
    scoreResult: ScoreResult;
    insights: string[];
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Track page view
  useEffect(() => {
    trackEvent(ANALYTICS_EVENTS.PAGE_VIEW);
    trackUserJourney('page_loaded');
  }, []);

  const handleFormSubmit = (data: ProfitInputs) => {
    setIsLoading(true);
    trackEvent(ANALYTICS_EVENTS.FORM_STARTED);
    
    // Simulate a small delay for better UX
    setTimeout(() => {
      const profitResult = calculateProfit(data);
      const scoreResult = calculateScore(data);
      const insights = generateInsights(data);
      
      setResults({
        inputs: data,
        profitResult,
        scoreResult,
        insights,
      });
      
      // Track completion and results
      trackEvent(ANALYTICS_EVENTS.FORM_COMPLETED);
      trackEvent(ANALYTICS_EVENTS.CALCULATION_DONE, {
        score: scoreResult.score,
        grade: scoreResult.grade,
        profit_margin: profitResult.profitMargin,
      });
      trackUserJourney('calculation_completed', { 
        score: scoreResult.score, 
        grade: scoreResult.grade 
      });
      
      setIsLoading(false);
    }, 500);
  };

  const handleShare = () => {
    if (!results) return;
    
    const { scoreResult, profitResult } = results;
    const text = `Just calculated my Profit Pulse: ${scoreResult.score}/100 (${scoreResult.grade} Grade) - ${profitResult.profitMargin.toFixed(1)}% profit margin! Check yours at profitpulse.aipomage.com`;
    
    trackEvent(ANALYTICS_EVENTS.SHARE_CLICKED, {
      score: scoreResult.score,
      grade: scoreResult.grade,
    });
    
    if (navigator.share) {
      navigator.share({
        title: 'My Profit Pulse Score',
        text: text,
        url: window.location.href,
      }).then(() => {
        trackEvent(ANALYTICS_EVENTS.SHARE_SUCCESS, { method: 'native_share' });
      }).catch(() => {
        trackEvent(ANALYTICS_EVENTS.SHARE_FAILED, { method: 'native_share' });
      });
    } else {
      // Fallback to copying to clipboard
      navigator.clipboard.writeText(text).then(() => {
        trackEvent(ANALYTICS_EVENTS.SHARE_SUCCESS, { method: 'clipboard' });
        alert('Score copied to clipboard!');
      }).catch(() => {
        trackEvent(ANALYTICS_EVENTS.SHARE_FAILED, { method: 'clipboard' });
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            Profit Pulse
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Most Shopify founders think they&apos;re profitable — until they check their Profit Pulse.
            Get your <strong>estimated</strong> profitability score in 10 seconds.
          </p>
          <p className="text-sm text-gray-500 mt-3 max-w-2xl mx-auto">
            📊 Based on common Shopify cost conventions used by 90% of merchants
          </p>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Form */}
          <div className="order-2 md:order-1">
            <ProfitForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          </div>

          {/* Results */}
          <div className="order-1 md:order-2">
            {results ? (
              <ScoreCard
                inputs={results.inputs}
                profitResult={results.profitResult}
                scoreResult={results.scoreResult}
                insights={results.insights}
                onShare={handleShare}
              />
            ) : (
              <div className="bg-white rounded-lg shadow-lg p-6 max-w-md mx-auto">
                <div className="text-center">
                  <div className="text-6xl mb-4">💡</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Ready to Check Your Profit Pulse?
                  </h3>
                  <p className="text-gray-600 mb-2">
                    Fill in your numbers on the left to get your estimated profitability score.
                  </p>
                  <p className="text-xs text-gray-500">
                    Quick estimate based on common Shopify metrics
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Features */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Instant Results</h3>
            <p className="text-gray-600">Get your profit pulse score in seconds, not hours.</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Actionable Insights</h3>
            <p className="text-gray-600">Understand what&apos;s really affecting your bottom line.</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Share & Compare</h3>
            <p className="text-gray-600">Share your score and see how you stack up.</p>
          </div>
        </div>

        {/* Email Capture - Benchmark */}
        {results && (
          <div className="mt-8">
            <BenchmarkCapture />
          </div>
        )}

        {/* Footer CTA */}
        <div className="mt-16 text-center bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Want to Track This Automatically?
          </h2>
          <p className="text-gray-600 mb-6">
            Stop manually calculating your profit pulse. Let Aipomage track your profitability in real-time.
          </p>
          <a
            href="https://aipomage.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent(ANALYTICS_EVENTS.AIPOMAGE_CTA_CLICKED, { location: 'footer' })}
            className="inline-flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors text-lg font-medium"
          >
            🔁 Automate with Aipomage →
          </a>
        </div>


        {/* Disclaimer Footer */}
        <footer className="text-center mt-16 text-gray-500 text-sm space-y-3">
          <div className="text-xs max-w-2xl mx-auto bg-gray-50 p-4 rounded-lg border border-gray-200">
            <p className="font-medium text-gray-700 mb-1">📋 Disclaimer</p>
            <p className="text-gray-600">
              Profit Pulse provides an <strong>estimated</strong> profitability score based on common Shopify cost conventions used by 90% of merchants. 
              This is a simplified model for quick insights, not a formal accounting statement. For precise financial reporting, consult with a qualified accountant.
            </p>
          </div>
          <p>&copy; {new Date().getFullYear()} Aipomage. All rights reserved.</p>
          <p>Powered by <a href="https://aipomage.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Aipomage</a></p>
        </footer>
      </div>
    </div>
  );
}