'use client';
import { useEffect, useRef, useState } from 'react';
import { CHAT_AVATAR } from '@/lib/chat-avatar';

type Msg = { id: string; sender: string; body: string };

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [text, setText] = useState('');
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState('');
  const [showMeeting, setShowMeeting] = useState(false);
  const [phone, setPhone] = useState('');
  const [when, setWhen] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  const token = () => localStorage.getItem('dl_chat_token') || '';

  async function poll() {
    const t = token();
    if (!t) return;
    try {
      const r = await fetch(`/api/chat?token=${encodeURIComponent(t)}`);
      const d = await r.json();
      if (Array.isArray(d.messages)) setMsgs(d.messages);
    } catch {}
  }

  useEffect(() => {
    if (token()) setStarted(true);
  }, []);
  useEffect(() => {
    if (!open) return;
    poll();
    const i = setInterval(poll, 5000);
    return () => clearInterval(i);
  }, [open]);
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [msgs, open]);

  async function send(override?: string) {
    const body = (override ?? text).trim();
    if (!body) return;
    if (!started && (!name.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))) {
      setError('Please add your name and a valid email so we can reply.');
      return;
    }
    setError('');
    setText('');
    setMsgs((m) => [...m, { id: `tmp-${Date.now()}`, sender: 'visitor', body }]);
    try {
      const r = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: token() || undefined,
          name,
          email,
          message: body,
          page: window.location.href,
        }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || 'failed');
      localStorage.setItem('dl_chat_token', d.token);
      setStarted(true);
      poll();
    } catch {
      setError('Message could not be sent. Please try again or email kelleyjackson004@gmail.com or ryan@dezignloop.com.');
    }
  }

  async function bookMeeting() {
    if (!name.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !phone.trim() || !when.trim()) {
      setError('For a meeting, please add name, email, phone and preferred time.');
      return;
    }
    setShowMeeting(false);
    send(`Meeting request: ${name}, ${email}, phone ${phone}, preferred time ${when}`);
  }

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end font-sans sm:flex-row sm:items-end sm:gap-2">
      {open && (
        <div className="mb-3 flex h-[min(480px,calc(100dvh-280px))] w-[340px] max-w-[calc(100vw-40px)] flex-col overflow-hidden rounded-2xl bg-[#0b2b33] text-white shadow-2xl ring-1 ring-teal-400/50 sm:mb-[92px] sm:h-[min(480px,calc(100dvh-210px))]">
          <div className="bg-gradient-to-r from-teal-700 to-[#2f5d8a] px-4 py-3">
            <div className="flex items-center gap-3">
              <img src={CHAT_AVATAR} alt="DezignLoop chat avatar" className="h-14 w-auto object-contain drop-shadow" />
              <div>
                <p className="font-semibold">Chat with DezignLoop</p>
                <p className="text-xs text-teal-50">We usually reply within a few hours.</p>
              </div>
            </div>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto px-3 py-3">
            {msgs.length === 0 && (
              <div className="flex flex-wrap gap-2 pb-1">
                {['What services do you offer?', 'How much does a website cost?', 'How long does it take?', 'How does the process work?'].map((q) => (
                  <button key={q} onClick={() => setText(q)} className="rounded-full bg-teal-900 px-3 py-1 text-xs ring-1 ring-teal-400/50 hover:bg-teal-800">{q}</button>
                ))}
              </div>
            )}
            {msgs.length === 0 && (
              <p className="text-sm text-slate-300">
                Hi, tell us about your project and we will get back to you here.
              </p>
            )}
            {msgs.map((m) => (
              <div
                key={m.id}
                className={
                  m.sender === 'visitor'
                    ? 'ml-auto w-fit max-w-[85%] rounded-2xl bg-[#2f5d8a] px-3 py-2 text-sm'
                    : 'mr-auto w-fit max-w-[85%] rounded-2xl bg-teal-800 px-3 py-2 text-sm'
                }
              >
                {m.body}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
          {!started && (
            <div className="space-y-2 px-3 pb-2">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-lg bg-[#082026] px-3 py-2 text-sm outline-none ring-1 ring-teal-800 focus:ring-teal-400"
              />
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                type="email"
                className="w-full rounded-lg bg-[#082026] px-3 py-2 text-sm outline-none ring-1 ring-teal-800 focus:ring-teal-400"
              />
            </div>
          )}
          <div className="px-3 pb-2">
            <button onClick={() => setShowMeeting(!showMeeting)} className="w-full rounded-lg bg-teal-700 px-3 py-2 text-sm font-semibold hover:bg-teal-600">
              Book a free meeting
            </button>
            {showMeeting && (
              <div className="mt-2 space-y-2">
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full rounded-lg bg-[#082026] px-3 py-2 text-sm outline-none ring-1 ring-teal-800 focus:ring-teal-400" />
                <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" type="email" className="w-full rounded-lg bg-[#082026] px-3 py-2 text-sm outline-none ring-1 ring-teal-800 focus:ring-teal-400" />
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Your phone" className="w-full rounded-lg bg-[#082026] px-3 py-2 text-sm outline-none ring-1 ring-teal-800 focus:ring-teal-400" />
                <input value={when} onChange={(e) => setWhen(e.target.value)} placeholder="Preferred time, for example tomorrow 10am" className="w-full rounded-lg bg-[#082026] px-3 py-2 text-sm outline-none ring-1 ring-teal-800 focus:ring-teal-400" />
                <button onClick={bookMeeting} className="w-full rounded-lg bg-[#2f5d8a] px-3 py-2 text-sm font-semibold hover:bg-[#38699c]">Request meeting</button>
                <p className="text-xs text-teal-100">Or email kelleyjackson004@gmail.com or ryan@dezignloop.com</p>
              </div>
            )}
          </div>
          {error && <p className="px-3 pb-1 text-xs text-red-300">{error}</p>}
          <div className="flex gap-2 px-3 pb-3">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              placeholder="Type your message"
              className="flex-1 rounded-lg bg-[#082026] px-3 py-2 text-sm outline-none ring-1 ring-teal-800 focus:ring-teal-400"
            />
            <button
              id="dl-chat-send"
              onClick={() => send()}
              className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold hover:bg-teal-500"
            >
              Send
            </button>
          </div>
        </div>
      )}
      <style>{`@keyframes dl-chat-bounce{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-7px) rotate(-1.5deg)}}@keyframes dl-chat-bubble{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}.dl-chat-avatar{animation:dl-chat-bounce 2.2s ease-in-out infinite;transform-origin:bottom center}.dl-chat-avatar:hover{animation-duration:.7s}.dl-chat-bubble{animation:dl-chat-bubble 2.2s ease-in-out infinite}`}</style>
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close chat' : 'Chat with DezignLoop'}
        title="Chat with DezignLoop"
        className="group relative ml-auto flex shrink-0 items-end gap-1 transition hover:scale-[1.03] sm:ml-0"
      >
        {!open && (
          <span className="dl-chat-bubble relative mb-24 max-w-[170px] rounded-2xl rounded-br-sm bg-white px-3 py-2 text-left text-[13px] font-semibold leading-snug text-slate-800 shadow-xl ring-1 ring-teal-200">
            Hi! Need a website? Chat with me
            <span className="absolute -right-1 bottom-2 h-3 w-3 rotate-45 bg-white ring-1 ring-teal-200" />
          </span>
        )}
        <img src={CHAT_AVATAR} alt="DezignLoop chat avatar" className="dl-chat-avatar h-[150px] w-auto shrink-0 object-contain drop-shadow-2xl" />
      </button>
    </div>
  );
}
