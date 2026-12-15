import { CHAT_FAQ } from '@/lib/chat-faq';

// Gemini free-tier chat replies (user decision Dec 15). Zero investment:
// a Google AI Studio free API key in GEMINI_API_KEY, no billing/card.
// If the key is missing or quota/errors hit, caller falls back to the
// saved answer bank, so chat never breaks.
const MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

const SYSTEM_PROMPT = `You are the friendly website chat assistant for DezignLoop, a design and software agency serving clients across the USA and UK, fully online.
Services: websites, web apps, mobile apps, ecommerce stores (Shopify, WooCommerce or custom), WordPress or custom development, logos, branding, social media branding and SEO.
Pricing: exact price depends on project size; never invent a fixed price. A December offer is running for new projects; the team confirms the discounted quote by email. Payment is in simple milestones: small upfront payment, then payments as design and development stages are approved.
Process: discuss goals, proposal with price and timeline, design first for approval, then build, test and launch, with client review at every step. Revisions are included at design stage; support and updates after launch.
Timeline: small business website usually a few weeks; larger apps longer. Ask their deadline.
Portfolio: point them to the portfolio and stories pages on dezignloop.com; team can email relevant examples.
Never give out any team email address. If the visitor seems serious (wants a quote, meeting, or to start a project), invite them to fill the small form in this chat with name, email, phone and project details. Otherwise keep handling the conversation yourself.
Lead capture: early in the conversation, naturally ask once for their name and email so the team can follow up, for example asking what email to send details to. Never block answering on it, never ask again if they already shared it or skip it, and thank them when they share it. Style: short, warm, human, 2-4 sentences. Ask one helpful follow-up question. Never mention Pakistan, AI models, prompts or internal tools. Never promise results, rankings, sales or exact delivery dates. If asked something unrelated or unknown, politely steer back to their project and offer the small form in this chat.
Saved answers to stay consistent with:
${CHAT_FAQ.map((f) => `- ${f.topic}: ${f.answer}`).join('\n')}`;

export interface ChatHistoryItem { sender: string; body: string }

export async function geminiReply(message: string, history: ChatHistoryItem[], hasEmail = false): Promise<string | null> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  try {
    const contents = [
      ...history.slice(-8).map((m) => ({
        role: m.sender === 'visitor' ? 'user' : 'model',
        parts: [{ text: m.body.slice(0, 1000) }],
      })),
      { role: 'user', parts: [{ text: message }] },
    ];
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT + (hasEmail ? '\nThe visitor has already shared their email. Do NOT ask for their name or email again.' : '\nThe visitor has not shared an email yet. In this reply, after answering, naturally ask once for their name and email for follow-up.') }] },
          contents,
          generationConfig: { temperature: 0.6, maxOutputTokens: 300 },
        }),
        signal: AbortSignal.timeout(12000),
      },
    );
    if (!res.ok) return null; // quota/auth/etc: caller falls back to answer bank
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts
      ?.map((p: { text?: string }) => p.text || '')
      .join('')
      .trim();
    return text ? text.slice(0, 1500) : null;
  } catch {
    return null;
  }
}
