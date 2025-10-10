import { NextRequest, NextResponse } from "next/server";
import { EmailService } from "../../../../shared-lib/lib/email";

// Initialize email service for Profit Pulse
const emailService = new EmailService({
  projectName: "Profit Pulse",
  defaultFrom: "Profit Pulse <noreply@alerts.aipomage.com>",
});

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // Send a test email using shared email service
    const result = await emailService.sendNotification({
      to: email,
      subject: "🧪 Profit Pulse Email Test",
      title: "✅ Email Test Successful!",
      message:
        "If you're reading this, the Profit Pulse email system is working correctly. You can now use the email capture forms on the site!",
      data: {
        "Email sent to": email,
        Timestamp: new Date().toLocaleString(),
        Source: "Profit Pulse Test",
      },
    });

    if (!result.success) {
      throw new Error("Failed to send test email");
    }

    return NextResponse.json({
      success: true,
      message: "Test email sent successfully",
      emailId: result.emailId,
    });
  } catch (error) {
    console.error("Test email error:", error);
    return NextResponse.json(
      { error: "Failed to send test email" },
      { status: 500 }
    );
  }
}
