import { NextRequest, NextResponse } from "next/server";
import { EmailService } from "../../../../shared-lib/lib/email";

// Initialize email service for Profit Pulse
const emailService = new EmailService({
  projectName: "Profit Pulse",
  defaultFrom: "Profit Pulse <noreply@alerts.aipomage.com>",
  adminEmail: process.env.ADMIN_EMAIL || "tunde@aipomage.com",
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, source, score, grade } = body;

    // Validate email
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    // 1. Send welcome email to the user using shared email service
    const welcomeResult = await emailService.sendWelcomeEmail({
      to: email,
      source: source,
      customContent: getCustomContent(source, score, grade),
      ctaUrl: "https://profitpulse.aipomage.com",
      ctaText: "Try Profit Pulse again",
    });

    if (!welcomeResult.success) {
      console.error("Failed to send welcome email:", welcomeResult.error);
    }

    // 2. Send notification to admin with the new subscriber
    const adminResult = await emailService.sendAdminNotification({
      subject: `New Subscriber: ${source}`,
      userEmail: email,
      source: source || "unknown",
      metadata: {
        score: score || "N/A",
        grade: grade || "N/A",
        timestamp: new Date().toLocaleString(),
      },
    });

    if (!adminResult.success) {
      console.error("Failed to send admin notification:", adminResult.error);
    }

    return NextResponse.json({
      success: true,
      message: "Successfully subscribed",
      welcomeEmailId: welcomeResult.emailId,
      adminEmailId: adminResult.emailId,
    });
  } catch (error) {
    console.error("Email subscription error:", error);
    return NextResponse.json(
      { error: "Failed to process subscription" },
      { status: 500 }
    );
  }
}

// Get custom content for welcome email based on source and score
function getCustomContent(
  source: string,
  score?: number,
  grade?: string
): string {
  const scoreInfo =
    score && grade ? ` You scored ${score}/100 (${grade} Grade).` : "";

  switch (source) {
    case "benchmark_report":
      return `Thank you for requesting your Profit Pulse benchmark report!${scoreInfo} We're excited to help you understand your profitability better.`;
    case "weekly_tips":
      return `Welcome to Profit Pulse weekly tips!${scoreInfo} We'll send you actionable insights to boost your e-commerce profitability every week.`;
    case "save_results":
      return `Your Profit Pulse results have been saved!${scoreInfo} We'll keep you updated with tips to improve your score.`;
    case "profit_checklist":
      return `Here's your free 15-point Profit Optimization Checklist!${scoreInfo} Follow these steps to improve your margins.`;
    default:
      return `Thank you for using Profit Pulse!${scoreInfo} We're here to help you maximize your e-commerce profitability.`;
  }
}
