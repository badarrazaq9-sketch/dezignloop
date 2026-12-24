import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { supabaseAdmin } from '@/lib/supabaseAdmin';
import { sendLeadNotification } from '@/lib/ntfy';
import { matchFaq, MEETING_OFFER } from '@/lib/chat-faq';
import { geminiReply } from '@/lib/chat-gemini';
import { answerBankTopic, isSeriousIntent, normalizeQuestion, stripPersonal } from '@/lib/chat-answer-bank';
import { guardPublicApi, isHoneypotFilled, logBotTrap, rateLimit } from '@/lib/security';

// Website chat. Visitor messages are saved to Supabase. Replies: Gemini
// free API when GEMINI_API_KEY is set, otherwise the saved answer bank,
// otherwise an honest acknowledgement. Widget polls GET below.
const ACK =
  'Thanks for your message. Our team will reply here shortly. If you leave the page, we will follow up on your email.' + MEETING_OFFER;
const EMAIL_ASK = ' By the way, what is your name, and what email should we use if we need to follow up?';
const MEETING_ACK =
  'Thank you, your details are saved. Our team will contact you shortly to confirm the next step.';
const QUOTE_EMAIL_ASK =
  ' To send you a proper quote and follow up, what email and phone number should we use?';
const PHONE_ASK = ' And what phone number is best if our team needs to call you about this?';

// Spam/abuse patterns only (never shown to the visitor): script tags,
// link stuffing. Message flooding is checked against recent history.
function suspiciousType(body: string): string {
  if (/<\s*script|javascript:|on\w+\s*=/i.test(body)) return 'chat-script';
  const links = (body.match(/https?:\/\/|www\./gi) || []).length;
  if (links >= 3) return 'chat-link-spam';
  return '';
}

export async function POST(req: NextRequest) {
  const guard = guardPublicApi(req, 'chat', 20);
  if (guard) return guard;
  try {
    const payload = await req.json();
    if (isHoneypotFilled(payload)) {
      logBotTrap('chat', req, 'honeypot');
      return NextResponse.json({ reply: 'Thanks for your message.' });
    }
    const { token, name, email, message, page } = payload;
    const body = String(message || '').trim().slice(0, 2000);
    if (!body) return NextResponse.json({ error: 'Message required' }, { status: 400 });

    const capturedEmail = (body.match(/[^@\s]+@[^@\s]+\.[^@\s]+/) || [''])[0].replace(/[.,;]+$/, '');
    const capturedPhone = ((body.match(/(?:phone|call|whatsapp|number)[^0-9+]{0,20}(\+?[0-9][0-9\s().-]{6,}[0-9])/) || body.match(/(\+\d[\d\s().-]{7,}\d)/) || [])[1] || '').trim().slice(0,40);
    const capturedName = (body.match(/my name is ([A-Za-z][A-Za-z' -]{0,60})/i) || [])[1]?.trim().replace(/[.,;]+$/, '') || '';

    const visitorToken =
      typeof token === 'string' && /^[A-Za-z0-9-]{16,64}$/.test(token) ? token : randomUUID();

    const formEmail = String(email || '').trim().slice(0, 200);
    const validFormEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formEmail) ? formEmail : '';

    let { data: convo } = await supabaseAdmin
      .from('chat_conversations')
      .select('id,name,email,mode,interested,lead_created_at')
      .eq('visitor_token', visitorToken)
      .maybeSingle();

    let isNew = false;
    if (!convo) {
      const { data, error } = await supabaseAdmin
        .from('chat_conversations')
        .insert({
          visitor_token: visitorToken,
          brand: 'DezignLoop',
          name: String(name || '').trim().slice(0, 120) || capturedName || null,
          email: validFormEmail || capturedEmail || null,
          page_url: String(page || '').slice(0, 500) || null,
        })
        .select('id,name,email,mode,interested,lead_created_at')
        .single();
      if (error) throw error;
      convo = data;
      isNew = true;
    }

    const { error: msgError } = await supabaseAdmin
      .from('chat_messages')
      .insert({ conversation_id: convo.id, sender: 'visitor', body });
    if (msgError) throw msgError;

    // AI chat started (Muzammil 25 Dec): new conversation pings the
    // Notify app immediately, brand + time only, no message text.
    if (isNew) {
      await sendLeadNotification({ brand: 'DezignLoop', type: 'Chat started' });
    }

    const isLeadForm = body.startsWith('Meeting request:') || body.startsWith('Lead form:');
    const serious = isSeriousIntent(body);
    const knownEmail = convo.email || capturedEmail || validFormEmail;
    const knownName = convo.name || capturedName || String(name || '').trim().slice(0, 120);
    const interested = Boolean(convo.interested || serious || isLeadForm);

    await supabaseAdmin
      .from('chat_conversations')
      .update({
        last_message_at: new Date().toISOString(),
        ...(!convo.email && knownEmail ? { email: knownEmail } : {}),
        ...(!convo.name && knownName ? { name: knownName } : {}),
        ...(interested && !convo.interested ? { interested: true } : {}),
      })
      .eq('id', convo.id);

    // Suspicious pattern: log + high-priority ping, no personal data,
    // no warning to the visitor. Throttled to one event per type/10min.
    let suspect = suspiciousType(body);
    if (!suspect) {
      const since = new Date(Date.now() - 2 * 60 * 1000).toISOString();
      const { count } = await supabaseAdmin
        .from('chat_messages')
        .select('id', { count: 'exact', head: true })
        .eq('conversation_id', convo.id)
        .eq('sender', 'visitor')
        .gte('created_at', since);
      if ((count || 0) >= 8) suspect = 'chat-flood';
    }
    if (suspect) {
      const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
      const { data: recent } = await supabaseAdmin
        .from('suspicious_events')
        .select('id')
        .eq('brand', 'DezignLoop')
        .eq('type', suspect)
        .gte('created_at', since)
        .limit(1);
      if (!recent?.length) {
        await supabaseAdmin.from('suspicious_events').insert({
          brand: 'DezignLoop',
          type: suspect,
          path: '/api/chat',
          detail: 'Chat spam/abuse pattern detected',
        });
        await sendLeadNotification({ brand: 'DezignLoop', type: 'Suspicious chat' });
      }
    }

    // Interested + email known + no lead yet: create exactly one lead.
    // Claim lead_created_at first (only while null) so parallel posts
    // cannot duplicate it; release the claim if the insert fails.
    if (interested && knownEmail && !convo.lead_created_at) {
      const { data: claimed } = await supabaseAdmin
        .from('chat_conversations')
        .update({ lead_created_at: new Date().toISOString() })
        .eq('id', convo.id)
        .is('lead_created_at', null)
        .select('id');
      if (claimed?.length) {
        const { data: recentMsgs } = await supabaseAdmin
          .from('chat_messages')
          .select('body')
          .eq('conversation_id', convo.id)
          .eq('sender', 'visitor')
          .order('created_at', { ascending: false })
          .limit(5);
        const summary = (recentMsgs || []).map((m) => m.body).reverse().join('\n').slice(0, 2000) || body;
        const { error: leadError } = await supabaseAdmin.from('contact_messages').insert({
          name: knownName || 'Website chat visitor',
          email: knownEmail,
          phone: capturedPhone || null,
          service: 'Website chat',
          message: summary,
        });
        if (leadError) {
          await supabaseAdmin
            .from('chat_conversations')
            .update({ lead_created_at: null })
            .eq('id', convo.id);
          console.error('chat lead insert failed', leadError);
        } else {
          await sendLeadNotification({ brand: 'DezignLoop', type: 'Chat Lead' });
        }
      }
    }

    // Human takeover: save the visitor message only. The team reply
    // (sender 'human', written from the dashboard) reaches the widget
    // through its normal poll. No AI reply, no answer-bank save.
    if (convo.mode === 'human') {
      await sendLeadNotification({ brand: 'DezignLoop', type: 'Chat' });
      return NextResponse.json({ token: visitorToken, showLeadForm: false, mode: 'human' });
    }

    // Reply: meeting ack, else Gemini (trained on answer bank), else
    // instant saved answer, else acknowledgement. Never breaks chat.
    let reply = MEETING_ACK;
    if (!isLeadForm) {
      const { data: history } = await supabaseAdmin
        .from('chat_messages')
        .select('sender,body')
        .eq('conversation_id', convo.id)
        .order('created_at', { ascending: false })
        .limit(9);
      const hasEmail = Boolean(knownEmail);
      const knownNames = [convo.name || '', capturedName, String(name || '')];
      const normalized = normalizeQuestion(body, knownNames);
      const topic = normalized ? answerBankTopic(normalized) : '';
      let banked: string | null = null;
      if (topic) {
        const { data: bankRow } = await supabaseAdmin
          .from('chat_faq').select('answer').eq('topic', topic).maybeSingle();
        if (bankRow?.answer) {
          banked = stripPersonal(bankRow.answer, knownNames);
          await supabaseAdmin.from('chat_faq')
            .update({ updated_at: new Date().toISOString() }).eq('topic', topic);
        }
      }
      const ai = banked || await geminiReply(body, (history || []).slice(1).reverse(), hasEmail);
      const faq = matchFaq(body);
      const firstMessage = !(history || []).slice(1).some((m) => m.sender === 'visitor');
      reply = ai
        ? ai + (serious ? MEETING_OFFER : '')
        : faq
          ? faq.answer + (!hasEmail && firstMessage ? EMAIL_ASK : '') + MEETING_OFFER
          : ACK + (!hasEmail && firstMessage ? EMAIL_ASK : '');
      // Serious visitor, no email yet: ask clearly at the end so we can
      // send the quote and follow up. No upfront form.
      if (serious && !hasEmail && !/email/i.test(reply)) reply += QUOTE_EMAIL_ASK;
      else if (serious && hasEmail && !capturedPhone && !/phone/i.test(reply)) reply += PHONE_ASK;
    }
    if (!isLeadForm) {
      // Answer bank: save question + reply with personal details stripped.
      const knownNames = [convo.name || '', capturedName, String(name || '')];
      const normalized = normalizeQuestion(body, knownNames);
      const cleanAnswer = stripPersonal(reply.replace(MEETING_OFFER, '').replace(QUOTE_EMAIL_ASK, '').replace(PHONE_ASK, ''), knownNames);
      if (normalized && cleanAnswer) {
        await supabaseAdmin.from('chat_faq').upsert(
          { topic: answerBankTopic(normalized), keywords: [normalized], answer: cleanAnswer, updated_at: new Date().toISOString() },
          { onConflict: 'topic' },
        );
      }
    }
    await supabaseAdmin
      .from('chat_messages')
      .insert({ conversation_id: convo.id, sender: 'ai', body: reply });

    // Privacy: ntfy carries brand + type + time only, never message text.
    await sendLeadNotification({ brand: 'DezignLoop', type: 'Chat' });

    return NextResponse.json({ token: visitorToken, showLeadForm: serious && !isLeadForm });
  } catch (err) {
    console.error('chat POST error', err);
    return NextResponse.json({ error: 'Chat unavailable' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  // Widget polls every 5s (720/hr); cap well above that to blunt
  // token-guessing floods without touching real visitors.
  if (!rateLimit(req, 'chat-poll', 1200)) {
    return NextResponse.json({ messages: [] }, { status: 429 });
  }
  const token = req.nextUrl.searchParams.get('token') || '';
  if (!/^[A-Za-z0-9-]{16,64}$/.test(token))
    return NextResponse.json({ messages: [] });
  const { data: convo } = await supabaseAdmin
    .from('chat_conversations')
    .select('id,name,email')
    .eq('visitor_token', token)
    .maybeSingle();
  if (!convo) return NextResponse.json({ messages: [] });
  const { data } = await supabaseAdmin
    .from('chat_messages')
    .select('id,sender,body,created_at')
    .eq('conversation_id', convo.id)
    .order('created_at', { ascending: true })
    .limit(100);
  return NextResponse.json({ messages: data || [] });
}
