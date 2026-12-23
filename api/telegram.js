export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return res
      .status(500)
      .json({ ok: false, error: "Missing Telegram environment variables" });
  }

  const { fullName, name, email, phone, message } = req.body || {};
  const senderName = (fullName || name || "مستخدم").trim();
  const senderEmail = (email || "").trim();
  const senderPhone = (phone || "").trim();
  const cleanMessage = (message || "").trim();

  if (!cleanMessage) {
    return res.status(400).json({ ok: false, error: "Message is required" });
  }

  const text = [
    `📩 رسالة من ${senderName}`,
    "",
    `👤 ${senderName}`,
    `💬 ${cleanMessage}`,
    senderEmail ? `✉️ ${senderEmail}` : null,
    senderPhone ? `📱 ${senderPhone}` : null,
  ]
    .filter((line) => line !== null)
    .join("\n");

  try {
    const telegramRes = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
        }),
      }
    );

    const data = await telegramRes.json();

    if (!telegramRes.ok || !data.ok) {
      return res.status(502).json({
        ok: false,
        error: data.description || "Telegram API error",
      });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ ok: false, error: "Network error" });
  }
}