// Reads the Slack bot token, so this import makes the build fail if a client component uses it.
import "server-only";

// The token is a secret: set SLACK_BOT_TOKEN in .env.local and in Amplify, never in code.
const SLACK_CHANNEL_ID = "C0CQJP32JG2";

// Stops form input from being read as Slack markup (e.g. <!channel>).
const escape = (value) =>
  String(value || "-").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Posts a new-lead alert to Slack. Never throws: a Slack problem must not fail the form. */
export async function notifyLead(lead) {
  const token = process.env.SLACK_BOT_TOKEN;
  if (!token) {
    console.warn("[slack] SLACK_BOT_TOKEN is not set");
    return;
  }

  try {
    const text = [
      "*New website lead*",
      `Email: ${escape(lead?.email)}`,
      `Website: ${escape(lead?.website_url)}`,
      `Budget: ${escape(lead?.marketing_spend)}`,
      `Phone: ${escape(lead?.phone)}`,
      `Notes: ${escape(lead?.inbound_metadata?.additional_notes)}`,
    ].join("\n");

    const res = await fetch("https://slack.com/api/chat.postMessage", {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ channel: SLACK_CHANNEL_ID, text, unfurl_links: false }),
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    // Slack reports most failures as HTTP 200 with ok: false.
    const result = await res.json();
    if (!result.ok) console.error("[slack] postMessage failed:", result.error);
  } catch (err) {
    console.error("[slack] postMessage failed:", err.name);
  }
}
