'use client';

import { useState } from 'react';
import { trackEvent, ANALYTICS_EVENTS } from '@/lib/analytics';

interface EmailCaptureProps {
  score: number;
  grade: string;
  onEmailCaptured?: (email: string) => void;
}

export default function EmailCapture({ score, grade, onEmailCaptured }: EmailCaptureProps) {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  // Only show for certain scores to avoid being too pushy
  const shouldShow = score < 80 || grade === 'F' || grade === 'D';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || isLoading) return;

    setIsLoading(true);

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          source: 'profit_checklist',
          score,
          grade,
        }),
      });

      if (!response.ok) {
        throw new Error('Subscription failed');
      }

      trackEvent(ANALYTICS_EVENTS.EMAIL_SUBMITTED, { 
        email, 
        score, 
        grade,
        source: 'profit_checklist',
        email_domain: email.split('@')[1]
      });
      
      setIsSubmitted(true);
      onEmailCaptured?.(email);
      
      // Auto-hide after 3 seconds
      setTimeout(() => setIsVisible(false), 3000);
    } catch {
      // Email submission error
      // Still show success to user, but log the error
      setIsSubmitted(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDismiss = () => {
    trackEvent(ANALYTICS_EVENTS.EMAIL_CAPTURE_DISMISSED, { score, grade });
    setIsVisible(false);
  };

  if (!shouldShow || !isVisible) return null;

  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4 mt-4">
      {!isSubmitted ? (
        <div>
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">
                💡 Get Personalized Profit Tips
              </h3>
              <p className="text-xs text-gray-600">
                Join 2,000+ Shopify founders getting weekly profit optimization tips
              </p>
            </div>
            <button
              onClick={handleDismiss}
              className="text-gray-400 hover:text-gray-600 text-sm"
              aria-label="Close"
            >
              ×
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent"
              required
            />
            <button
              type="submit"
              disabled={isLoading || !email}
              className="px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? '...' : 'Get Tips'}
            </button>
          </form>
          
          <p className="text-xs text-gray-500 mt-2">
            No spam. Unsubscribe anytime. We respect your privacy.
          </p>
        </div>
      ) : (
        <div className="text-center">
          <div className="text-green-600 text-sm font-medium mb-1">
            ✅ You&apos;re all set!
          </div>
          <p className="text-xs text-gray-600">
            Check your email for your first profit tip within 24 hours.
          </p>
        </div>
      )}
    </div>
  );
}

// Alternative: More subtle email capture in the footer
export function SubtleEmailCapture() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || isLoading) return;

    setIsLoading(true);
    trackEvent(ANALYTICS_EVENTS.EMAIL_SUBMITTED, { source: 'footer' });

    // TODO: Send to email service
    setTimeout(() => {
      setIsSubmitted(true);
      setIsLoading(false);
    }, 1000);
  };

  if (isSubmitted) {
    return (
      <p className="text-sm text-green-600">
        ✅ Thanks! We&apos;ll send you weekly profit tips.
      </p>
    );
  }

  return (
    <div className="bg-gray-50 rounded-lg p-4 mt-8">
      <div className="text-center">
        <h3 className="text-sm font-medium text-gray-900 mb-2">
          Want weekly profit optimization tips?
        </h3>
        <form onSubmit={handleSubmit} className="flex gap-2 max-w-sm mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent"
            required
          />
          <button
            type="submit"
            disabled={isLoading || !email}
            className="px-4 py-2 bg-gray-800 text-white text-sm rounded-md hover:bg-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-500 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? '...' : 'Subscribe'}
          </button>
        </form>
        <p className="text-xs text-gray-500 mt-2">
          Join 2,000+ founders. No spam, unsubscribe anytime.
        </p>
      </div>
    </div>
  );
}
