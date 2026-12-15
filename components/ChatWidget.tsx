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
        <div className="dl-thought-panel relative mb-3 flex h-[min(480px,calc(100dvh-280px))] w-[350px] max-w-[calc(100vw-40px)] flex-col text-slate-800 sm:mb-[92px] sm:h-[min(480px,calc(100dvh-210px))]">
          <span aria-hidden className="dl-thought-tail dl-thought-tail-1" />
          <span aria-hidden className="dl-thought-tail dl-thought-tail-2" />
          <span aria-hidden className="dl-thought-tail dl-thought-tail-3" />
          <div className="mx-3 mt-3 rounded-[28px] bg-gradient-to-r from-teal-600 via-teal-500 to-[#2f7fd0] px-4 py-2.5 text-white shadow-md shadow-teal-600/20">
            <div className="flex items-center gap-3">
              <img src={CHAT_AVATAR} alt="DezignLoop chat avatar" className="h-14 w-auto object-contain drop-shadow" />
              <div>
                <p className="font-semibold">Chat with DezignLoop</p>
                <p className="text-xs text-teal-50">Thinking about your project? Ask me anything.</p>
              </div>
            </div>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto px-4 py-3">
            {msgs.length === 0 && (
              <div className="flex flex-wrap gap-2 pb-1">
                {['What services do you offer?', 'How much does a website cost?', 'How long does it take?', 'How does the process work?'].map((q) => (
                  <button key={q} onClick={() => setText(q)} className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-teal-800 shadow-sm ring-1 ring-teal-200 transition hover:bg-teal-50">{q}</button>
                ))}
              </div>
            )}
            {msgs.length === 0 && (
              <p className="rounded-[22px] rounded-bl-md bg-white px-3 py-2 text-sm text-slate-700 shadow-sm ring-1 ring-teal-100">
                Hi, tell us about your project and we will get back to you here.
              </p>
            )}
            {msgs.map((m) => (
              <div
                key={m.id}
                className={
                  m.sender === 'visitor'
                    ? 'ml-auto w-fit max-w-[85%] rounded-[22px] rounded-br-md bg-gradient-to-br from-[#2f7fd0] to-[#2563eb] px-3 py-2 text-sm text-white shadow-sm'
                    : 'mr-auto w-fit max-w-[85%] rounded-[22px] rounded-bl-md bg-white px-3 py-2 text-sm text-slate-700 shadow-sm ring-1 ring-teal-100'
                }
              >
                {m.body}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
          {!started && (
            <div className="space-y-2 px-4 pb-2">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-full bg-white px-4 py-2 text-sm text-slate-800 shadow-inner outline-none ring-1 ring-teal-200 placeholder:text-slate-400 focus:ring-2 focus:ring-teal-400"
              />
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                type="email"
                className="w-full rounded-full bg-white px-4 py-2 text-sm text-slate-800 shadow-inner outline-none ring-1 ring-teal-200 placeholder:text-slate-400 focus:ring-2 focus:ring-teal-400"
              />
            </div>
          )}
          <div className="px-4 pb-2">
            <button onClick={() => setShowMeeting(!showMeeting)} className="w-full rounded-full bg-gradient-to-r from-teal-600 to-teal-500 px-3 py-2 text-sm font-semibold text-white shadow-md shadow-teal-600/25 transition hover:from-teal-500 hover:to-teal-400">
              Book a free meeting
            </button>
            {showMeeting && (
              <div className="mt-2 space-y-2">
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full rounded-full bg-white px-4 py-2 text-sm text-slate-800 shadow-inner outline-none ring-1 ring-teal-200 placeholder:text-slate-400 focus:ring-2 focus:ring-teal-400" />
                <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" type="email" className="w-full rounded-full bg-white px-4 py-2 text-sm text-slate-800 shadow-inner outline-none ring-1 ring-teal-200 placeholder:text-slate-400 focus:ring-2 focus:ring-teal-400" />
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Your phone" className="w-full rounded-full bg-white px-4 py-2 text-sm text-slate-800 shadow-inner outline-none ring-1 ring-teal-200 placeholder:text-slate-400 focus:ring-2 focus:ring-teal-400" />
                <input value={when} onChange={(e) => setWhen(e.target.value)} placeholder="Preferred time, for example tomorrow 10am" className="w-full rounded-full bg-white px-4 py-2 text-sm text-slate-800 shadow-inner outline-none ring-1 ring-teal-200 placeholder:text-slate-400 focus:ring-2 focus:ring-teal-400" />
                <button onClick={bookMeeting} className="w-full rounded-full bg-gradient-to-r from-[#2f7fd0] to-[#2563eb] px-3 py-2 text-sm font-semibold text-white shadow-md transition hover:brightness-110">Request meeting</button>
                <p className="text-xs text-slate-500">Or email kelleyjackson004@gmail.com or ryan@dezignloop.com</p>
              </div>
            )}
          </div>
          {error && <p className="px-4 pb-1 text-xs font-medium text-red-600">{error}</p>}
          <div className="flex gap-2 px-4 pb-4">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              placeholder="Type your message"
              className="flex-1 rounded-full bg-white px-4 py-2 text-sm text-slate-800 shadow-inner outline-none ring-1 ring-teal-200 placeholder:text-slate-400 focus:ring-2 focus:ring-teal-400"
            />
            <button
              id="dl-chat-send"
              onClick={() => send()}
              className="rounded-full bg-gradient-to-br from-teal-500 to-[#2f7fd0] px-5 py-2 text-sm font-semibold text-white shadow-md shadow-teal-600/30 transition hover:brightness-110"
            >
              Send
            </button>
          </div>
        </div>
      )}
      <style>{`.dl-thought-panel{background:linear-gradient(160deg,#ffffff 0%,#f0fdfa 55%,#eff6ff 100%);border:3px solid #5eead4;border-radius:46px;box-shadow:0 24px 50px -18px rgba(13,148,136,.45),inset 0 0 0 4px rgba(255,255,255,.7)}.dl-thought-panel::before,.dl-thought-panel::after{content:'';position:absolute;background:inherit;border:3px solid #5eead4;border-radius:9999px;z-index:-1}.dl-thought-panel::before{width:110px;height:64px;top:-26px;left:36px;border-bottom:none}.dl-thought-panel::after{width:84px;height:52px;top:-18px;right:44px;border-bottom:none}.dl-thought-tail{position:absolute;background:#fff;border:3px solid #5eead4;border-radius:9999px;box-shadow:0 6px 14px -6px rgba(13,148,136,.5)}.dl-thought-tail-1{width:26px;height:26px;right:-14px;bottom:64px}.dl-thought-tail-2{width:17px;height:17px;right:-30px;bottom:40px}.dl-thought-tail-3{width:10px;height:10px;right:-40px;bottom:22px}.dl-thought-mini{background:linear-gradient(160deg,#ffffff,#f0fdfa);border:3px solid #5eead4;border-radius:32px;box-shadow:0 18px 36px -16px rgba(13,148,136,.5)}.dl-thought-mini-1{width:16px;height:16px;right:-10px;bottom:-6px}.dl-thought-mini-2{width:10px;height:10px;right:-20px;bottom:-18px}@media(max-width:639px){.dl-thought-tail-1{right:64px;bottom:-14px}.dl-thought-tail-2{right:44px;bottom:-30px}.dl-thought-tail-3{right:30px;bottom:-42px}}@keyframes dl-chat-bounce{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-7px) rotate(-1.5deg)}}@keyframes dl-chat-bubble{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}.dl-chat-avatar{animation:dl-chat-bounce 2.2s ease-in-out infinite;transform-origin:bottom center}.dl-chat-avatar:hover{animation-duration:.7s}.dl-chat-bubble{animation:dl-chat-bubble 2.2s ease-in-out infinite}`}</style>
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close chat' : 'Chat with DezignLoop'}
        title="Chat with DezignLoop"
        className="group relative ml-auto flex shrink-0 items-end gap-1 transition hover:scale-[1.03] sm:ml-0"
      >
        {!open && (
          <span className="dl-chat-bubble dl-thought-mini relative mb-24 max-w-[175px] px-4 py-3 text-left text-[13px] font-semibold leading-snug text-slate-800">
            Hi! Need a website? Chat with me
            <span aria-hidden className="dl-thought-tail dl-thought-mini-1" />
            <span aria-hidden className="dl-thought-tail dl-thought-mini-2" />
          </span>
        )}
        <img src={CHAT_AVATAR} alt="DezignLoop chat avatar" className="dl-chat-avatar h-[150px] w-auto shrink-0 object-contain drop-shadow-2xl" />
      </button>
    </div>
  );
}
