// Vercel Serverless Function: POST /api/chat
// Requires AI_API_KEY in Vercel Environment Variables.

const ALLOWED_LEVELS = ["A1", "A2", "B1", "B2", "C1"];
const ALLOWED_TOPICS = ["daily life", "travel", "food", "work", "school", "free talk"];
const ALLOWED_LANGS = {
  uz: "Uzbek",
  en: "English",
  kk: "Kazakh",
  tg: "Tajik",
  prs: "Dari"
};

const MAX_MESSAGES = 20;
const MAX_CHARS = 500;
const IP_LIMIT_PER_HOUR = 20;
const HOUR_MS = 60 * 60 * 1000;

// In-memory rate limiters (per warm serverless instance)
const ipHits = new Map();
let dailyCounter = { date: "", count: 0 };

function getClientIp(req) {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.trim()) {
    return fwd.split(",")[0].trim();
  }
  return (req.socket && req.socket.remoteAddress) || "unknown";
}

function checkRateLimits(req) {
  const now = Date.now();
  const today = new Date(now).toISOString().slice(0, 10);

  // Global daily cap
  const dailyCap = Number(process.env.DAILY_REQUEST_CAP || 500);
  if (dailyCounter.date !== today) {
    dailyCounter = { date: today, count: 0 };
  }
  if (dailyCap > 0 && dailyCounter.count >= dailyCap) {
    return "Daily usage limit reached. Please try again tomorrow.";
  }

  // Per-IP hourly limit
  const ip = getClientIp(req);
  const recent = (ipHits.get(ip) || []).filter((ts) => now - ts < HOUR_MS);
  if (recent.length >= IP_LIMIT_PER_HOUR) {
    ipHits.set(ip, recent);
    return "Too many requests from your IP. Please wait a bit and try again.";
  }

  recent.push(now);
  ipHits.set(ip, recent);
  dailyCounter.count += 1;
  return null;
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed. Please use POST." });
  }

  const apiKey = process.env.AI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: "AI service is not configured yet. Please add AI_API_KEY in Vercel Environment Variables."
    });
  }

  const rateError = checkRateLimits(req);
  if (rateError) {
    return res.status(429).json({ error: rateError });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const { level, topic, uiLanguage, messages, mode = "chat" } = body;

    if (!ALLOWED_LEVELS.includes(level)) {
      return res.status(400).json({ error: "Invalid level. Allowed: A1, A2, B1, B2, C1." });
    }
    if (!ALLOWED_TOPICS.includes(topic)) {
      return res.status(400).json({ error: "Invalid topic selected." });
    }
    if (!Object.prototype.hasOwnProperty.call(ALLOWED_LANGS, uiLanguage)) {
      return res.status(400).json({ error: "Invalid UI language." });
    }
    if (mode !== "chat" && mode !== "summary") {
      return res.status(400).json({ error: "Invalid mode." });
    }
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_MESSAGES) {
      return res.status(400).json({ error: `Messages must be an array of 1 to ${MAX_MESSAGES} items.` });
    }

    const sanitizedMessages = [];
    for (const m of messages) {
      if (
        !m ||
        (m.role !== "user" && m.role !== "assistant") ||
        typeof m.content !== "string"
      ) {
        return res.status(400).json({ error: "Each message must have a valid role and text content." });
      }
      const trimmed = m.content.trim();
      if (!trimmed || trimmed.length > MAX_CHARS) {
        return res.status(400).json({
          error: `Each message must be between 1 and ${MAX_CHARS} characters.`
        });
      }
      sanitizedMessages.push({ role: m.role, content: trimmed });
    }

    const langName = ALLOWED_LANGS[uiLanguage];
    const levelGuidance =
      level === "A1" || level === "A2"
        ? "Use short sentences and simple, everyday vocabulary."
        : level === "B1"
        ? "Use clear intermediate sentences and common idioms."
        : "Use richer vocabulary, natural expressions, and more nuanced phrasing.";

    const systemPrompt =
      mode === "summary"
        ? [
            `You are a friendly English tutor reviewing a ${level} practice conversation on "${topic}".`,
            `Provide a concise, encouraging summary in ${langName} (or simple English with ${langName} notes if clearer) with exactly two sections:`,
            `1) 3 things done well`,
            `2) 3 mistakes to review (or 3 next-step tips if there were few mistakes).`,
            `Keep each bullet short and practical.`
          ].join(" ")
        : [
            `You are a friendly English tutor for Uzbek-speaking and Central Asian learners.`,
            `Speak ONLY in English at CEFR level ${level}. ${levelGuidance}`,
            `Topic: "${topic}". Stay on this topic.`,
            `Keep your reply to 2-4 sentences and ALWAYS end with ONE follow-up question to keep the conversation going.`,
            `If the learner makes a grammar or vocabulary mistake, first answer naturally, then add a short "Correction:" line with the corrected English sentence and a one-line explanation in ${langName}.`,
            `If the learner writes in Uzbek or another non-English language, gently reply in simple English plus a short hint encouraging them to try in English.`,
            `Refuse unsafe, adult, or off-topic requests politely and steer back to English practice. Never ask for personal data.`
          ].join(" ");

    const model = process.env.AI_MODEL || "gpt-4o-mini";

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        temperature: mode === "summary" ? 0.5 : 0.7,
        max_tokens: mode === "summary" ? 380 : 260,
        messages: [{ role: "system", content: systemPrompt }, ...sanitizedMessages]
      })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      return res.status(502).json({
        error: "The AI tutor could not respond right now. Please try again in a moment."
      });
    }

    const reply =
      data &&
      data.choices &&
      data.choices[0] &&
      data.choices[0].message &&
      typeof data.choices[0].message.content === "string"
        ? data.choices[0].message.content.trim()
        : "";

    if (!reply) {
      return res.status(502).json({ error: "Empty response from AI tutor. Please try again." });
    }

    return res.status(200).json({ reply });
  } catch (_) {
    return res.status(500).json({ error: "Something went wrong. Please try again." });
  }
};
