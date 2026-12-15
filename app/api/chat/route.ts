import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { supabaseAdmin } from '@/lib/supabaseAdmin';
import { sendLeadNotification } from '@/lib/ntfy';
import { matchFaq, MEETING_OFFER } from '@/lib/chat-faq';
import { geminiReply } from '@/lib/chat-gemini';

// Website chat. Visitor messages are saved to Supabase. Replies: Gemini
// free API when GEMINI_API_KEY is set, otherwise the saved answer bank,
// otherwise an honest acknowledgement. Widget polls GET below.
const ACK =
  'Thanks for your message. Our team will reply here shortly. If you leave the page, we will follow up on your email.' + MEETING_OFFER;
const EMAIL_ASK = ' By the way, what is your name, and what email should we use if we need to follow up?';
const MEETING_ACK =
  'Thank you, your meeting request is saved. Our team will confirm your call by email shortly. You can also reach us at kelleyjackson004@gmail.com or ryan@dezignloop.com.';

export async function POST(req: NextRequest) {
  try {
    const { token, name, email, message, page } = await req.json();
    const body = String(message || '').trim().slice(0, 2000);
    if (!body) return NextResponse.json({ error: 'Message required' }, { status: 400 });

    const capturedEmail = (body.match(/[^@\s]+@[^@\s]+\.[^@\s]+/) || [''])[0].replace(/[.,;]+$/, '');
    const capturedName = (body.match(/my name is ([A-Za-z][A-Za-z' -]{0,60})/i) || [])[1]?.trim().replace(/[.,;]+$/, '') || '';

    const visitorToken =
      typeof token === 'string' && /^[A-Za-z0-9-]{16,64}$/.test(token) ? token : randomUUID();

    let { data: convo } = await supabaseAdmin
      .from('chat_conversations')
      .select('id,name,email')
      .eq('visitor_token', visitorToken)
      .maybeSingle();

    let isNew = false;
    if (!convo) {
      const { data, error } = await supabaseAdmin
        .from('chat_conversations')
        .insert({
          visitor_token: visitorToken,
          name: String(name || '').trim().slice(0, 120) || capturedName || null,
          email: String(email || '').trim().slice(0, 200) || capturedEmail || null,
          page_url: String(page || '').slice(0, 500) || null,
        })
        .select('id,name,email')
        .single();
      if (error) throw error;
      convo = data;
      isNew = true;
    }

    const { error: msgError } = await supabaseAdmin
      .from('chat_messages')
      .insert({ conversation_id: convo.id, sender: 'visitor', body });
    if (msgError) throw msgError;

    await supabaseAdmin
      .from('chat_conversations')
      .update({
        last_message_at: new Date().toISOString(),
        ...(!convo.email && capturedEmail ? { email: capturedEmail } : {}),
        ...(!convo.name && capturedName ? { name: capturedName } : {}),
      })
      .eq('id', convo.id);

    // Reply: meeting ack, else Gemini (trained on answer bank), else
    // instant saved answer, else acknowledgement. Never breaks chat.
    let reply = MEETING_ACK;
    if (!body.startsWith('Meeting request:')) {
      const { data: history } = await supabaseAdmin
        .from('chat_messages')
        .select('sender,body')
        .eq('conversation_id', convo.id)
        .order('created_at', { ascending: false })
        .limit(9);
      const hasEmail = Boolean(convo.email || capturedEmail || String(email || '').trim());
      const ai = await geminiReply(body, (history || []).slice(1).reverse(), hasEmail);
      const faq = matchFaq(body);
      const firstMessage = !(history || []).slice(1).some((m) => m.sender === 'visitor');
      reply = ai
        ? ai + (ai.includes('kelleyjackson004@gmail.com') ? '' : MEETING_OFFER)
        : faq
          ? faq.answer + (!hasEmail && firstMessage ? EMAIL_ASK : '') + MEETING_OFFER
          : ACK + (!hasEmail && firstMessage ? EMAIL_ASK : '');
    }
    await supabaseAdmin
      .from('chat_messages')
      .insert({ conversation_id: convo.id, sender: 'ai', body: reply });

    // Privacy: ntfy carries brand + type + time only, never message text.
    await sendLeadNotification({ brand: 'DezignLoop', type: 'Chat' });

    return NextResponse.json({ token: visitorToken });
  } catch (err) {
    console.error('chat POST error', err);
    return NextResponse.json({ error: 'Chat unavailable' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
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
