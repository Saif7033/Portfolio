import type { ProjectFeedback } from "./db";

/**
 * Dispatch an alert when an interviewer or peer submits public feedback.
 * Supports Discord / Slack / Telegram webhooks, or falls back to server log.
 */
export async function sendFeedbackNotification(feedback: ProjectFeedback) {
  const webhookUrl = process.env.FEEDBACK_WEBHOOK_URL;

  const payloadText = `🚀 New Interviewer Feedback on [${feedback.project_slug}]:\n` +
    `👤 From: ${feedback.author_name} (${feedback.author_role})\n` +
    `🏷️ Category: ${feedback.feedback_type || "General Feedback"}\n` +
    `💬 Content:\n"${feedback.content}"\n` +
    `⏱️ Time: ${new Date().toISOString()}`;

  // Log in server console for observability
  console.log("[Notification Dispatcher]", payloadText);

  if (!webhookUrl) {
    return;
  }

  try {
    const isDiscordOrSlack = webhookUrl.includes("discord.com") || webhookUrl.includes("slack.com");

    const body = isDiscordOrSlack
      ? JSON.stringify({
          content: payloadText,
          text: payloadText, // Slack expects 'text'
        })
      : JSON.stringify({
          event: "project_feedback_submitted",
          feedback,
          timestamp: new Date().toISOString(),
        });

    await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    });
  } catch (err) {
    console.error("Failed to dispatch feedback notification webhook:", err);
  }
}
