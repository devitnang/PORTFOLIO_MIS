import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullname, email, message } = body;

    // Server-side validation
    const rawMsg = (message || "").toString();
    const trimmedMsg = rawMsg.trim();

    if (!fullname?.trim() || fullname.trim().length < 2) {
      return NextResponse.json({ success: false, error: "Please enter your full name." }, { status: 400 });
    }

    if (!email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ success: false, error: "Please enter a valid email address." }, { status: 400 });
    }

    // Message validation requirements
    if (!trimmedMsg) {
      return NextResponse.json({ success: false, error: "Please enter your message." }, { status: 400 });
    }

    if (trimmedMsg.length < 10) {
      return NextResponse.json({ success: false, error: "Message must be at least 10 characters." }, { status: 400 });
    }

    if (rawMsg.length > 1000 || trimmedMsg.length > 1000) {
      return NextResponse.json({ success: false, error: "Message cannot exceed 1,000 characters." }, { status: 400 });
    }

    // Security & XSS content checks
    const hasControlChars = /[\x00-\x08\x0B\x0C\x0E-\x1F]/.test(rawMsg);
    const hasScriptTags = /<\s*script/i.test(rawMsg) || /javascript:/i.test(rawMsg);
    if (hasControlChars || hasScriptTags) {
      return NextResponse.json({ success: false, error: "Please enter a valid message." }, { status: 400 });
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    // Format timestamp
    const now = new Date();
    const formattedDate = now.toLocaleString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

    // Helper to safely escape HTML reserved characters for Telegram HTML mode
    const escapeHtml = (str: string) =>
      str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    const text =
      `📫 <b>New Portfolio Message</b>\n\n` +
      `👤 <b>Name:</b> ${escapeHtml(fullname.trim())}\n` +
      `📧 <b>Email:</b> ${escapeHtml(email.trim())}\n\n` +
      `💬 <b>Message:</b>\n\n` +
      `<blockquote>${escapeHtml(trimmedMsg)}</blockquote>\n\n` +
      `🕒 <b>Received:</b> ${formattedDate}\n` +
      `🌐 <b>Source:</b> Portfolio Contact Form\n` +
      `📌 <b>Status:</b> New Message`;

    if (!token || !chatId) {
      // Dev mode fallback
      console.log("📩 Contact Form Submission:\n" + text);
      return NextResponse.json({ success: true });
    }

    const telegramUrl = `https://api.telegram.org/bot${token}/sendMessage`;
    const tgRes = await fetch(telegramUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
      }),
    });

    if (!tgRes.ok) {
      const err = await tgRes.text();
      console.error("Telegram API error:", err);
      return NextResponse.json({ success: false, error: "Failed to send message." }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json({ success: false, error: "Internal server error." }, { status: 500 });
  }
}
