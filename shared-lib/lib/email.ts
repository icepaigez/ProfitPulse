/**
 * Shared Email Service for Distribution Software Projects
 *
 * This service provides email functionality using Resend that can be
 * reused across all distsoft projects.
 *
 * Environment Variables Required:
 * - RESEND_API_KEY: Your Resend API key
 * - FROM_EMAIL: Default sender email (e.g., "Project Name <noreply@alerts.aipomage.com>")
 * - REPLY_TO_EMAIL: Reply-to email address (default: support@aipomage.com)
 * - ADMIN_EMAIL: Email address for admin notifications (optional)
 *
 * @example
 * ```typescript
 * import { EmailService } from '@distsoft/shared/lib/email';
 *
 * const emailService = new EmailService({
 *   projectName: 'Profit Pulse',
 *   defaultFrom: 'Profit Pulse <noreply@alerts.aipomage.com>',
 * });
 *
 * await emailService.sendWelcomeEmail({
 *   to: 'user@example.com',
 *   userName: 'John',
 *   source: 'benchmark_report',
 * });
 * ```
 */

import { Resend } from "resend";

export interface EmailConfig {
  /** Project name for branding */
  projectName: string;
  /** Default "from" email address */
  defaultFrom?: string;
  /** Reply-to email address */
  replyTo?: string;
  /** Admin email for notifications */
  adminEmail?: string;
  /** Resend API key (defaults to env variable) */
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

export class EmailService {
  private resend: Resend;
  private config: Required<EmailConfig>;

  constructor(config: EmailConfig) {
    const apiKey = config.apiKey || process.env.RESEND_API_KEY;

    if (!apiKey) {
      throw new Error("RESEND_API_KEY is required for EmailService");
    }

    this.resend = new Resend(apiKey);

    this.config = {
      projectName: config.projectName,
      defaultFrom:
        config.defaultFrom ||
        process.env.FROM_EMAIL ||
        `${config.projectName} <noreply@alerts.aipomage.com>`,
      replyTo:
        config.replyTo || process.env.REPLY_TO_EMAIL || "support@aipomage.com",
      adminEmail:
        config.adminEmail || process.env.ADMIN_EMAIL || "tunde@aipomage.com",
      apiKey,
    };
  }

  /**
   * Send a welcome email to a new subscriber
   */
  async sendWelcomeEmail(
    params: WelcomeEmailParams
  ): Promise<{ success: boolean; emailId?: string; error?: any }> {
    try {
      const html = this.getWelcomeEmailTemplate({
        userName: params.userName,
        source: params.source,
        customContent: params.customContent,
        ctaUrl: params.ctaUrl || "https://aipomage.com",
        ctaText: params.ctaText || "Check out Aipomage",
      });

      const result = await this.resend.emails.send({
        from: this.config.defaultFrom,
        to: params.to,
        replyTo: this.config.replyTo,
        subject: this.getWelcomeSubject(params.source),
        html,
      });

      if (result.error) {
        console.error("Welcome email error:", result.error);
        return { success: false, error: result.error };
      }

      return { success: true, emailId: result.data?.id };
    } catch (error) {
      console.error("Failed to send welcome email:", error);
      return { success: false, error };
    }
  }

  /**
   * Send a notification email to admin about new subscriber
   */
  async sendAdminNotification(
    params: AdminNotificationParams
  ): Promise<{ success: boolean; emailId?: string; error?: any }> {
    try {
      const html = this.getAdminNotificationTemplate({
        subject: params.subject,
        userEmail: params.userEmail,
        source: params.source,
        metadata: params.metadata,
      });

      const result = await this.resend.emails.send({
        from: this.config.defaultFrom,
        to: this.config.adminEmail,
        replyTo: this.config.replyTo,
        subject: `[${this.config.projectName}] ${params.subject}`,
        html,
      });

      if (result.error) {
        console.error("Admin notification error:", result.error);
        return { success: false, error: result.error };
      }

      return { success: true, emailId: result.data?.id };
    } catch (error) {
      console.error("Failed to send admin notification:", error);
      return { success: false, error };
    }
  }

  /**
   * Send a custom notification email
   */
  async sendNotification(
    params: NotificationEmailParams
  ): Promise<{ success: boolean; emailId?: string; error?: any }> {
    try {
      const html = this.getNotificationTemplate({
        title: params.title,
        message: params.message,
        data: params.data,
      });

      const result = await this.resend.emails.send({
        from: this.config.defaultFrom,
        to: params.to,
        replyTo: this.config.replyTo,
        subject: params.subject,
        html,
      });

      if (result.error) {
        console.error("Notification email error:", result.error);
        return { success: false, error: result.error };
      }

      return { success: true, emailId: result.data?.id };
    } catch (error) {
      console.error("Failed to send notification:", error);
      return { success: false, error };
    }
  }

  /**
   * Get welcome email subject based on source
   */
  private getWelcomeSubject(source?: string): string {
    switch (source) {
      case "benchmark_report":
        return `📊 Your ${this.config.projectName} Benchmark Report`;
      case "weekly_tips":
        return `✨ Welcome to ${this.config.projectName} Weekly Tips`;
      case "save_results":
        return `💾 Your ${this.config.projectName} Results`;
      case "newsletter":
        return `📬 Welcome to ${this.config.projectName}`;
      default:
        return `👋 Welcome to ${this.config.projectName}!`;
    }
  }

  /**
   * Generate welcome email HTML template
   */
  private getWelcomeEmailTemplate(params: {
    userName?: string;
    source?: string;
    customContent?: string;
    ctaUrl: string;
    ctaText: string;
  }): string {
    const greeting = params.userName ? `Hi ${params.userName}` : "Hi there";

    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Welcome to ${this.config.projectName}</title>
        </head>
        <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f3f4f6;">
          <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 40px 20px;">
            <div style="text-align: center; margin-bottom: 30px;">
              <h1 style="color: #1f2937; margin: 0; font-size: 28px;">
                ${this.config.projectName}
              </h1>
            </div>

            <div style="padding: 20px; background-color: #f9fafb; border-left: 4px solid #3b82f6; margin-bottom: 30px;">
              <h2 style="color: #1f2937; margin-top: 0; font-size: 24px;">
                ${greeting}! 👋
              </h2>
              <p style="color: #4b5563; line-height: 1.6; margin: 15px 0;">
                ${
                  params.customContent ||
                  `Thank you for using ${this.config.projectName}! We're excited to have you on board.`
                }
              </p>
            </div>

            <div style="background: #dbeafe; border-left: 4px solid #2563eb; padding: 15px; margin: 20px 0;">
              <p style="margin: 0; color: #1e40af;">
                <strong>💡 Pro Tip:</strong> Want to track your actual profit automatically? 
                <a href="https://aipomage.com" style="color: #2563eb; text-decoration: none;">Check out Aipomage →</a>
                <br><br>
                <a href="${
                  params.ctaUrl
                }" style="color: #2563eb; text-decoration: none;">${
                  params.ctaText
                } →</a>
              </p>
            </div>

            <p style="color: #6b7280; font-size: 14px; margin-top: 30px;">
              Questions? Just reply to this email—we'd love to hear from you!
            </p>

            <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; text-align: center;">
              <p style="color: #9ca3af; font-size: 12px; margin: 5px 0;">
                © ${new Date().getFullYear()} ${
                  this.config.projectName
                }. Powered by <a href="https://aipomage.com" style="color: #3b82f6;">Aipomage</a>
              </p>
              <p style="color: #9ca3af; font-size: 12px; margin: 5px 0;">
                You're receiving this because you signed up for ${
                  this.config.projectName
                }.
              </p>
            </div>
          </div>
        </body>
      </html>
    `;
  }

  /**
   * Generate admin notification email HTML template
   */
  private getAdminNotificationTemplate(params: {
    subject: string;
    userEmail: string;
    source: string;
    metadata?: Record<string, any>;
  }): string {
    const metadataRows = params.metadata
      ? Object.entries(params.metadata)
          .map(
            ([key, value]) => `
            <tr>
              <td style="padding: 8px; border: 1px solid #e5e7eb; font-weight: bold;">${key}</td>
              <td style="padding: 8px; border: 1px solid #e5e7eb;">${value}</td>
            </tr>
          `
          )
          .join("")
      : "";

    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>${params.subject}</title>
        </head>
        <body style="margin: 0; padding: 20px; font-family: Arial, sans-serif; background-color: #f3f4f6;">
          <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 30px; border-radius: 8px;">
            <h2 style="color: #1f2937; margin-top: 0;">📧 New Submission</h2>
            
            <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
              <tr>
                <td style="padding: 8px; border: 1px solid #e5e7eb; font-weight: bold;">Email</td>
                <td style="padding: 8px; border: 1px solid #e5e7eb;">${
                  params.userEmail
                }</td>
              </tr>
              <tr>
                <td style="padding: 8px; border: 1px solid #e5e7eb; font-weight: bold;">Source</td>
                <td style="padding: 8px; border: 1px solid #e5e7eb;">${
                  params.source
                }</td>
              </tr>
              <tr>
                <td style="padding: 8px; border: 1px solid #e5e7eb; font-weight: bold;">Timestamp</td>
                <td style="padding: 8px; border: 1px solid #e5e7eb;">${new Date().toLocaleString()}</td>
              </tr>
              ${metadataRows}
            </table>

            <p style="color: #6b7280; font-size: 14px;">
              This notification was sent from ${this.config.projectName}.
            </p>
          </div>
        </body>
      </html>
    `;
  }

  /**
   * Generate generic notification email template
   */
  private getNotificationTemplate(params: {
    title: string;
    message: string;
    data?: Record<string, any>;
  }): string {
    const dataRows = params.data
      ? Object.entries(params.data)
          .map(
            ([key, value]) => `
            <tr>
              <td style="padding: 8px; border: 1px solid #e5e7eb; font-weight: bold;">${key}</td>
              <td style="padding: 8px; border: 1px solid #e5e7eb;">${value}</td>
            </tr>
          `
          )
          .join("")
      : "";

    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>${params.title}</title>
        </head>
        <body style="margin: 0; padding: 20px; font-family: Arial, sans-serif; background-color: #f3f4f6;">
          <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 30px; border-radius: 8px;">
            <h2 style="color: #1f2937; margin-top: 0;">${params.title}</h2>
            
            <p style="color: #4b5563; line-height: 1.6;">${params.message}</p>

            ${
              dataRows
                ? `
              <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
                ${dataRows}
              </table>
            `
                : ""
            }

            <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; text-align: center;">
              <p style="color: #9ca3af; font-size: 12px;">
                © ${new Date().getFullYear()} ${this.config.projectName}
              </p>
            </div>
          </div>
        </body>
      </html>
    `;
  }
}

/**
 * Helper function to create an email service instance
 */
export function createEmailService(config: EmailConfig): EmailService {
  return new EmailService(config);
}
