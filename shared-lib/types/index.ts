/**
 * Shared Type Definitions for Distribution Software Projects
 */

// Analytics Types
export interface AnalyticsEvent {
  event: string;
  properties?: Record<string, any>;
  timestamp?: number;
}

export interface AnalyticsConfig {
  projectName: string;
  customEndpoint?: string;
  debug?: boolean;
}

// Email Types
export interface EmailConfig {
  projectName: string;
  defaultFrom?: string;
  adminEmail?: string;
  apiKey?: string;
}

export interface WelcomeEmailParams {
  to: string;
  userName?: string;
  source?: string;
  customContent?: string;
  ctaUrl?: string;
  ctaText?: string;
}

export interface NotificationEmailParams {
  to: string;
  subject: string;
  title: string;
  message: string;
  data?: Record<string, any>;
}

export interface AdminNotificationParams {
  subject: string;
  userEmail: string;
  source: string;
  metadata?: Record<string, any>;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface EmailResponse {
  success: boolean;
  emailId?: string;
  error?: any;
}

// User Types
export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: Date;
  source?: string;
  metadata?: Record<string, any>;
}

// Form Types
export interface FormSubmission {
  formId: string;
  data: Record<string, any>;
  timestamp: Date;
  source?: string;
}
