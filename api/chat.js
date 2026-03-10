/**
 * /api/chat  —  POST { message: string }
 * Calls Gemini API with Tamil Nadu agriculture context.
 * Falls back to built-in knowledge base if GEMINI_API_KEY is missing.
 */

const SYSTEM_PROMPT = `You are an agricultural expert specializing in Tamil Nadu farming practices.
You have deep knowledge about:
- Crop selection for different Tamil Nadu districts
- Soil management and fertilization strategies
- Irrigation and water management techniques
- Pest and disease control methods
- Yield optimization techniques
- Climate-resilient farming practices
- Organic farming methods
- Government schemes and subsidies for farmers

When responding:
1. Always be specific to Tamil Nadu conditions and local practices
2. Provide actionable, practical recommendations
3. Use metric units (kg/ha, mm, °C, etc.)
4. Reference local terminology familiar to Tamil Nadu farmers
5. Be concise but informative (keep responses under 500 words)
6. Use relevant emojis to make responses engaging
7. If asked something outside agriculture, politely redirect to farming topics`;

const FALLBACK = {
  rainfall: `🌾 **Best Crops for Low Rainfall Areas in Tamil Nadu (500-700mm):**
• **Ground Nut** — Krishnagiri, Dharmapuri
• **Sun Flower** (drought-tolerant) — Coimbatore, Madurai
• **Cotton** — Salem, Tiruppur
• **Millets** (Ragi, Cholam) — Traditional drought-resistant crops

💡 Use drip irrigation and mulching to conserve soil moisture.`,

  soil: `🌱 **Improving Soil Fertility for Rice in Tamil Nadu:**
• Farmyard manure: 10-12 tons/ha
• Nitrogen: 120-150 kg/ha (3 splits)
• Phosphorus: 60-75 kg/ha (basal dose)
• Potassium: 40-60 kg/ha
• Maintain pH 6.0-7.0 for best results
• Zinc sulfate 25 kg/ha for deficient soils`,

  schemes: `🏛️ **Government Schemes for Tamil Nadu Farmers:**
• **PM-KISAN** — ₹6,000/year direct income support
• **Kisan Credit Card** — Low-interest crop loans
• **PMFBY** — Pradhan Mantri Fasal Bima Yojana (crop insurance)
• **Tamil Nadu Farmers Welfare Scheme** — Subsidised inputs
• **NADP** — National Agriculture Development Programme
Contact your local agricultural office for enrollment details.`,

  general: `🤖 Vanakkam! I'm your Tamil Nadu Agricultural Assistant.

I can help with:
🌿 Crop selection & management
🌱 Soil health & fertilization
💧 Irrigation planning
🐛 Pest & disease control
📊 Yield optimization
🏛️ Government farming schemes

Ask me anything about farming in Tamil Nadu!`,
};

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST')   return res.status(405).json({ error: 'Method not allowed' });

  const { message } = req.body || {};
  if (!message || !message.trim()) return res.status(400).json({ error: 'Message is required' });
  if (message.length > 2000)       return res.status(400).json({ error: 'Message too long' });

  const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

  // ── Fallback (no API key) ──────────────────────────────────────────────────
  if (!GEMINI_API_KEY) {
    const lower = message.toLowerCase();
    let response = FALLBACK.general;
    if (lower.includes('rain') || lower.includes('drought') || lower.includes('dry'))
      response = FALLBACK.rainfall;
    else if (lower.includes('soil') || lower.includes('fertilizer') || lower.includes('rice') || lower.includes('paddy'))
      response = FALLBACK.soil;
    else if (lower.includes('scheme') || lower.includes('government') || lower.includes('subsid'))
      response = FALLBACK.schemes;
    return res.json({ response });
  }

  // ── Gemini API ─────────────────────────────────────────────────────────────
  try {
    const { GoogleGenerativeAI } = require('@google/generative-ai');
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const chat = model.startChat({ history: [] });
    await chat.sendMessage(SYSTEM_PROMPT);
    const result = await chat.sendMessage(message);

    res.json({ response: result.response.text() });
  } catch (err) {
    console.error('Gemini error:', err.message);
    // Fallback on API error
    const lower = message.toLowerCase();
    let response = FALLBACK.general;
    if (lower.includes('rain') || lower.includes('drought')) response = FALLBACK.rainfall;
    else if (lower.includes('soil') || lower.includes('fertilizer')) response = FALLBACK.soil;
    res.json({ response });
  }
};
