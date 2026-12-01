import React, { useState } from 'react';
import { Bot, X, Send, Sparkles, MessageCircle } from 'lucide-react';
import API from './api';

const QUICK_PROMPTS = [
  'Best finish for bike helmet?',
  'Bulk logo sticker discount?',
  'How long does Dhaka delivery take?',
];

export default function AiAssistant({ onOpenStudio }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: 'ai',
      text: 'Assalamu Alaikum! I am ChitroKona AI Stylist (Gemini Powered). Ask me anything about sticker sizes, waterproof finishes, bulk discounts, or custom designs!',
    },
  ]);

  const replyToUser = async (query) => {
    setMessages((prev) => [...prev, { from: 'user', text: query }]);
    setThinking(true);
    try {
      const { data } = await API.post('/ai/chat', { message: query });
      setMessages((prev) => [...prev, { from: 'ai', text: data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { from: 'ai', text: 'For laptops choose 3x3 Matte (৳60), for bikes choose Glossy/Holographic. Need instant help? Tap WhatsApp below!' },
      ]);
    } finally {
      setThinking(false);
    }
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim() || thinking) return;
    const text = input.trim();
    setInput('');
    replyToUser(text);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open ? (
        <div className="w-80 sm:w-96 bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
          <div className="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-white/20 p-1.5 rounded-xl">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm leading-tight">ChitroKona AI Stylist</h4>
                <span className="text-[11px] text-indigo-100">Live Gemini Design & Order Advisor</span>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="p-1 rounded-lg hover:bg-white/15">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 h-64 overflow-y-auto space-y-3 bg-slate-50/70 text-xs">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl leading-relaxed ${
                    m.from === 'user'
                      ? 'bg-indigo-600 text-white rounded-br-sm'
                      : 'bg-white border border-slate-200 text-slate-700 rounded-bl-sm shadow-xs'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {thinking && (
              <div className="text-[11px] text-indigo-600 font-semibold animate-pulse">AI Stylist is typing...</div>
            )}
          </div>

          <div className="px-3 py-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto">
            {QUICK_PROMPTS.map((qp) => (
              <button
                key={qp}
                onClick={() => replyToUser(qp)}
                className="text-[11px] whitespace-nowrap bg-indigo-50 text-indigo-600 font-semibold px-2.5 py-1 rounded-full hover:bg-indigo-100"
              >
                {qp}
              </button>
            ))}
          </div>

          <form onSubmit={handleSend} className="p-2.5 bg-white border-t border-slate-100 flex items-center gap-2">
            <input
              type="text"
              placeholder="Ask AI Stylist anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 text-xs bg-slate-100 rounded-xl px-3 py-2 focus:outline-none"
            />
            <button type="submit" className="bg-indigo-600 text-white p-2 rounded-xl hover:bg-indigo-700">
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          <div className="bg-slate-50 px-4 py-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
            <button onClick={() => { setOpen(false); onOpenStudio(); }} className="text-indigo-600 font-bold hover:underline">
              Open Live Studio →
            </button>
            <a
              href="https://wa.me/8801700000000?text=Assalamu%20Alaikum%20ChitroKona!%20I%20want%20to%20order%20stickers."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-emerald-600 font-bold hover:underline"
            >
              <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
            </a>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 bg-slate-900 text-white px-4 py-3 rounded-full shadow-xl hover:bg-indigo-600 transition group"
        >
          <Sparkles className="w-4 h-4 text-amber-300 group-hover:rotate-12 transition" />
          <span className="text-xs font-bold">Ask AI Stylist</span>
        </button>
      )}
    </div>
  );
}
