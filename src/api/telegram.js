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

  const { name, email, message } = req.body || {};

  if (!message || !message.trim()) {
    return res.status(400).json({ ok: false, error: "Message is required" });
  }

  const text = [
    "📩 رسالة جديدة من البورتفوليو",
    name ? `الاسم: ${name}` : null,
    email ? `البريد/التواصل: ${email}` : null,
    `الرسالة:\n${message.trim()}`,
  ]
    .filter(Boolean)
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