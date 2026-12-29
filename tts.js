// Vercel Serverless Function: POST /api/tts
// Requires TTS_API_KEY in Vercel Environment Variables.

const ALLOWED_VOICES = ["alloy", "echo", "fable", "onyx", "nova", "shimmer"];
const MAX_TEXT_LENGTH = 400;
const IP_LIMIT_PER_HOUR = 30;
const HOUR_MS = 60 * 60 * 1000;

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

  const dailyCap = Number(process.env.TTS_DAILY_CAP || 300);
  if (dailyCounter.date !== today) {
    dailyCounter = { date: today, count: 0 };
  }
  if (dailyCap > 0 && dailyCounter.count >= dailyCap) {
    return "Daily TTS limit reached. Falling back to browser voice.";
  }

  const ip = getClientIp(req);
  const recent = (ipHits.get(ip) || []).filter((ts) => now - ts < HOUR_MS);
  if (recent.length >= IP_LIMIT_PER_HOUR) {
    ipHits.set(ip, recent);
    return "Too many TTS requests from your IP. Please try again later.";
  }

  recent.push(now);
  ipHits.set(ip, recent);
  dailyCounter.count += 1;
  return null;
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed. Use POST." });
  }

  const apiKey = process.env.TTS_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: "Cloud TTS is not configured yet. Set TTS_API_KEY in Vercel Environment Variables."
    });
  }

  const rateError = checkRateLimits(req);
  if (rateError) {
    return res.status(429).json({ error: rateError });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const text = typeof body.text === "string" ? body.text.trim() : "";
    const voice = typeof body.voice === "string" && ALLOWED_VOICES.includes(body.voice)
      ? body.voice
      : "nova";

    if (!text || text.length > MAX_TEXT_LENGTH) {
      return res.status(400).json({
        error: `Text must be between 1 and ${MAX_TEXT_LENGTH} characters.`
      });
    }

    const model = process.env.TTS_MODEL || "tts-1";

    const response = await fetch("https://api.openai.com/v1/audio/speech", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        voice,
        input: text,
        response_format: "mp3"
      })
    });

    if (!response.ok) {
      return res.status(502).json({
        error: "Cloud TTS provider failed to generate audio."
      });
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).send(buffer);
  } catch (_) {
    return res.status(500).json({ error: "Unexpected error generating speech." });
  }
};
