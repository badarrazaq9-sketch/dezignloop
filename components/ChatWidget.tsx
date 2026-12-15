'use client';
import { useEffect, useRef, useState } from 'react';

type Msg = { id: string; sender: string; body: string };

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [text, setText] = useState('');
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState('');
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

  async function send() {
    const body = text.trim();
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
      setError('Message could not be sent. Please try again or email support@dezignloop.com.');
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 font-sans">
      {open && (
        <div className="mb-3 flex h-[480px] w-[340px] max-w-[calc(100vw-40px)] flex-col overflow-hidden rounded-2xl bg-black text-white shadow-2xl ring-1 ring-blue-500/40">
          <div className="bg-gradient-to-r from-black to-blue-700 px-4 py-3">
            <p className="font-semibold">Chat with DezignLoop</p>
            <p className="text-xs text-blue-100">We usually reply within a few hours.</p>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto px-3 py-3">
            {msgs.length === 0 && (
              <div className="flex flex-wrap gap-2 pb-1">
                {['What services do you offer?', 'How much does a website cost?', 'How long does it take?', 'How does the process work?'].map((q) => (
                  <button key={q} onClick={() => setText(q)} className="rounded-full bg-slate-800 px-3 py-1 text-xs ring-1 ring-blue-500/40 hover:bg-slate-700">{q}</button>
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
                    ? 'ml-auto w-fit max-w-[85%] rounded-2xl bg-blue-600 px-3 py-2 text-sm'
                    : 'mr-auto w-fit max-w-[85%] rounded-2xl bg-slate-800 px-3 py-2 text-sm'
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
                className="w-full rounded-lg bg-slate-900 px-3 py-2 text-sm outline-none ring-1 ring-slate-700 focus:ring-blue-500"
              />
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                type="email"
                className="w-full rounded-lg bg-slate-900 px-3 py-2 text-sm outline-none ring-1 ring-slate-700 focus:ring-blue-500"
              />
            </div>
          )}
          {error && <p className="px-3 pb-1 text-xs text-red-300">{error}</p>}
          <div className="flex gap-2 px-3 pb-3">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              placeholder="Type your message"
              className="flex-1 rounded-lg bg-slate-900 px-3 py-2 text-sm outline-none ring-1 ring-slate-700 focus:ring-blue-500"
            />
            <button
              onClick={send}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold hover:bg-blue-500"
            >
              Send
            </button>
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Open chat"
        className="ml-auto block rounded-full bg-blue-600 px-5 py-3 font-semibold text-white shadow-xl hover:bg-blue-500"
      >
        {open ? 'Close chat' : 'Chat with us'}
      </button>
    </div>
  );
}
