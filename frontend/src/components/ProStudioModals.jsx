import React, { useState, useEffect, useRef } from 'react';

function detectLanguageMode(text) {
  const t = (text || '').trim().toLowerCase();
  if (/[\u0980-\u09FF]/.test(t)) return 'bn';
  if (
    t.includes('english') ||
    t.includes('in english') ||
    t.includes('speak english')
  ) {
    return 'en';
  }
  const banglishWords = [
    'kire', 'kemon', 'acho', 'achen', 'ki', 'kisu', 'kicu', 'kothay', 'keno',
    'kobe', 'kivabe', 'bolo', 'bolen', 'amar', 'tomar', 'apnar', 'ami', 'tumi',
    'apni', 'valo', 'bhalo', 'khobor', 'cha', 'chai', 'chacci', 'chacchi',
    'parbo', 'parben', 'korbo', 'korben', 'dekhao', 'dekhaw', 'jante', 'bujte',
    'bhai', 'apu', 'didi', 'dada', 'shunno', 'ekta', 'onek', 'ajke', 'kal'
  ];
  const tokens = t.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
  const banglishHits = tokens.filter((w) => banglishWords.includes(w)).length;
  if (banglishHits > 0) return 'banglish';
  if (/^[a-z0-9\s.,?!'"()-]+$/i.test(t) && tokens.length >= 1) {
    return 'en';
  }
  return 'bn';
}

function buildSmartReply(promptText, hasImage) {
  const clean = (promptText || '').trim();
  const lower = clean.toLowerCase();
  const lang = detectLanguageMode(clean);

  const wantsStickerDemo =
    lower.includes('sticker demo') ||
    lower.includes('স্টিকার ডেমো') ||
    lower.includes('demo') ||
    lower.includes('ডেমো') ||
    (lower.includes('sticker') && (lower.includes('make') || lower.includes('create') || lower.includes('order'))) ||
    (lower.includes('স্টিকার') && (lower.includes('বানা') || lower.includes('তৈরি') || lower.includes('অর্ডার')));

  if (hasImage) {
    if (lang === 'en') {
      return {
        reply: `I can see your photo! We can chat about this image or turn it into a custom waterproof vinyl sticker.\n\nA **3x3 inch Die-Cut Holographic Vinyl** sticker works great for a bold, durable look. Here is a live sticker demo preview for your photo:`,
        demoSticker: {
          title: 'Custom Photo Die-Cut Sticker',
          size: '3x3 inch',
          finish: 'Holographic Waterproof',
          price: 85
        }
      };
    }
    if (lang === 'banglish') {
      return {
        reply: `Apnar photo ta dekhte parlam! Chaile ei chobi niye kotha bolte paren ba eta diye custom waterproof vinyl sticker banate paren.\n\n**3x3 inch Die-Cut Holographic Vinyl** finish dile darun lagbe. Nicher live sticker demo preview ta check korte paren:`,
        demoSticker: {
          title: 'Custom Photo Die-Cut Sticker',
          size: '3x3 inch',
          finish: 'Holographic Waterproof',
          price: 85
        }
      };
    }
    return {
      reply: `ছবিটি আমি দেখেছি! আপনি চাইলে এই ছবিটি নিয়ে সাধারণ আলোচনা করতে পারেন, অথবা এটিকে কাস্টম স্টিকার হিসেবে প্রিন্ট করতে পারেন।\n\n**3x3 inch Die-Cut Holographic Vinyl** স্টিকার হিসেবে প্রিন্ট করলে দারুণ মানাবে। নিচে আপনার ছবির **Live Sticker Demo** দেওয়া হলো:`,
      demoSticker: {
        title: 'Custom Photo Die-Cut Sticker',
        size: '3x3 inch',
        finish: 'Holographic Waterproof',
        price: 85
      }
    };
  }

  if (wantsStickerDemo) {
    if (lang === 'en') {
      return {
        reply: `Here is a live sticker demo card based on "${clean}". You can also click **📷 + Photo** to upload any image and preview it as a die-cut sticker.`,
        demoSticker: {
          title: `${clean.slice(0, 26) || 'Custom'} Sticker`,
          size: '3x3 inch',
          finish: 'Holographic Waterproof',
          price: 80
        }
      };
    }
    if (lang === 'banglish') {
      return {
        reply: `"${clean}" er upor base kore nicher sticker demo card ta toiri kora holo. Aro custom look chaile **📷 + Photo** diye chobi upload korte paren.`,
        demoSticker: {
          title: `${clean.slice(0, 26) || 'Custom'} Sticker`,
          size: '3x3 inch',
          finish: 'Holographic Waterproof',
          price: 80
        }
      };
    }
    return {
      reply: `"${clean}" — আপনার চাহিদা অনুযায়ী একটি স্টিকার ডেমো কার্ড নিচে তৈরি করে দেওয়া হলো। আরও কাস্টম লুক চাইলে **📷 + Photo** দিয়ে ছবি আপলোড করতে পারেন।`,
      demoSticker: {
        title: `${clean.slice(0, 26) || 'Custom'} Sticker`,
        size: '3x3 inch',
        finish: 'Holographic Waterproof',
        price: 80
      }
    };
  }

  if (lang === 'en') {
    return {
      reply: `Sure! Here is a response in English for "${clean}".\n\nI'm **ChitroKona GPT**. Ask me anything, brainstorm ideas, or click **📷 + Photo** anytime to upload an image and preview a live sticker demo.`,
      demoSticker: null
    };
  }

  if (lang === 'banglish') {
    return {
      reply: `Ami **ChitroKona GPT**! "${clean}" — ei niye kotha bolte paren.\n\nApni je kono proshno korte paren, idea chaite paren, ba **📷 + Photo** click kore chobi dile live sticker demo dekhte paren.`,
      demoSticker: null
    };
  }

  return {
    reply: `আমি **ChitroKona GPT**। "${clean}" — এই বিষয়ে আমি আপনাকে সাহায্য করতে পারি।\n\nআপনি যেকোনো প্রশ্ন করতে পারেন, যেকোনো বিষয় নিয়ে কথা বলতে পারেন, অথবা **📷 + Photo** বাটনে ক্লিক করে ছবি দিলে সাথে সাথে সেটির **Live Sticker Demo** দেখতে পারেন।`,
    demoSticker: null
  };
}

export function ChatGPTStudioModal({ isOpen, onClose, user, onAddToCart, apiBase = 'http://localhost:5001' }) {
  const storageKey = `chitrokona_chats_${user?._id || user?.email || 'guest'}`;
  const [sessions, setSessions] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (saved && saved.length) return saved;
    } catch {}
    return [{
      id: Date.now().toString(),
      title: 'New Chat',
      updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      messages: [{
        role: 'assistant',
        text: 'হ্যালো! আমি **ChitroKona GPT**। যেকোনো প্রশ্ন করুন, কথা বলুন, অথবা **📷 + Photo** দিয়ে ছবি আপলোড করে **Live Sticker Demo** দেখুন!'
      }]
    }];
  });
  const [activeId, setActiveId] = useState(sessions[0]?.id);
  const [input, setInput] = useState('');
  const [selectedImg, setSelectedImg] = useState(null);
  const [sending, setSending] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [copiedIdx, setCopiedIdx] = useState(null);
  const bottomRef = useRef(null);
  const fileRef = useRef(null);
  const streamTimerRef = useRef(null);

  const activeSession = sessions.find((s) => s.id === activeId) || sessions[0];

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(sessions));
    if (user?._id || user?.email) {
      fetch(`${apiBase}/api/ai/history/${encodeURIComponent(user._id || user.email)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessions })
      }).catch(() => {});
    }
  }, [sessions]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeSession?.messages?.length, sending, streamingText]);

  useEffect(() => {
    return () => {
      if (streamTimerRef.current) clearInterval(streamTimerRef.current);
    };
  }, []);

  if (!isOpen) return null;

  const createNewChat = () => {
    if (streamTimerRef.current) clearInterval(streamTimerRef.current);
    setSending(false);
    setStreamingText('');
    const newSess = {
      id: Date.now().toString(),
      title: 'New Chat',
      updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      messages: [{
        role: 'assistant',
        text: 'নতুন চ্যাট শুরু হয়েছে! কী নিয়ে কথা বলতে চান?'
      }]
    };
    setSessions([newSess, ...sessions]);
    setActiveId(newSess.id);
  };

  const renameChat = (id, e) => {
    e.stopPropagation();
    const target = sessions.find((s) => s.id === id);
    const nextTitle = window.prompt('চ্যাটের নতুন নাম লিখুন:', target?.title || 'Chat');
    if (nextTitle && nextTitle.trim()) {
      setSessions((prev) => prev.map((s) => (s.id === id ? { ...s, title: nextTitle.trim() } : s)));
    }
  };

  const deleteChat = (id, e) => {
    e.stopPropagation();
    const filtered = sessions.filter((s) => s.id !== id);
    if (!filtered.length) {
      createNewChat();
    } else {
      setSessions(filtered);
      if (activeId === id) setActiveId(filtered[0].id);
    }
  };

  const handleImagePick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setSelectedImg({ dataUrl: reader.result, type: file.type, name: file.name });
    reader.readAsDataURL(file);
  };

  const streamAssistantReply = (sessionId, baseMessages, fullText, demoSticker, demoImage) => {
    if (streamTimerRef.current) clearInterval(streamTimerRef.current);
    let idx = 0;
    const step = Math.max(2, Math.ceil(fullText.length / 60));
    setStreamingText('');

    streamTimerRef.current = setInterval(() => {
      idx += step;
      if (idx >= fullText.length) {
        clearInterval(streamTimerRef.current);
        streamTimerRef.current = null;
        setStreamingText('');
        setSending(false);
        const finalMsg = {
          role: 'assistant',
          text: fullText,
          demoSticker: demoSticker || null,
          demoImage: demoSticker ? demoImage : null
        };
        setSessions((prev) =>
          prev.map((s) =>
            s.id === sessionId ? { ...s, messages: [...baseMessages, finalMsg] } : s
          )
        );
      } else {
        setStreamingText(fullText.slice(0, idx));
      }
    }, 16);
  };

  const sendMessage = async (e) => {
    e?.preventDefault();
    if ((!input.trim() && !selectedImg) || sending) return;

    const currentSessionId = activeSession.id;
    const rawText = input.trim();
    const userMsg = {
      role: 'user',
      text: rawText || 'এই ছবিটি দিয়ে একটি স্টিকার ডেমো তৈরি করে দেখাও!',
      image: selectedImg?.dataUrl || null
    };

    const updatedMsgs = [...(activeSession?.messages || []), userMsg];
    const newTitle =
      activeSession.title === 'New Chat' || activeSession.title === 'New Sticker Chat'
        ? userMsg.text.slice(0, 26) + (userMsg.text.length > 26 ? '...' : '')
        : activeSession.title;

    setSessions((prev) =>
      prev.map((s) =>
        s.id === currentSessionId
          ? { ...s, title: newTitle, updatedAt: 'Just now', messages: updatedMsgs }
          : s
      )
    );

    const imgPayload = selectedImg;
    setInput('');
    setSelectedImg(null);
    setSending(true);
    setStreamingText('');

    const localAns = buildSmartReply(userMsg.text, Boolean(imgPayload));
    const demoImgUrl =
      imgPayload?.dataUrl ||
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80';

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(`${apiBase}/api/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          messages: updatedMsgs.map((m) => ({ role: m.role, text: m.text })),
          imageBase64: imgPayload?.dataUrl || null,
          mimeType: imgPayload?.type || 'image/jpeg'
        })
      });
      clearTimeout(timer);
      const data = await res.json();
      const backendReply = data?.reply || '';
      const isGenericFallback =
        !backendReply ||
        backendReply.includes('তৈরি করা যায়নি') ||
        backendReply.includes('আপনার আইডিয়া অনুযায়ী প্রিমিয়াম ওয়াটারপ্রুফ ভিনাইল স্টিকার তৈরি করা যাবে');

      const finalText = isGenericFallback ? localAns.reply : backendReply;
      const finalSticker = imgPayload
        ? (data?.demoSticker || localAns.demoSticker)
        : localAns.demoSticker;

      streamAssistantReply(currentSessionId, updatedMsgs, finalText, finalSticker, demoImgUrl);
    } catch {
      streamAssistantReply(
        currentSessionId,
        updatedMsgs,
        localAns.reply,
        localAns.demoSticker,
        demoImgUrl
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-0 sm:p-4">
      <div className="w-full h-full sm:max-w-5xl sm:h-[88vh] bg-slate-900 text-white sm:rounded-3xl border border-white/15 shadow-2xl flex overflow-hidden">
        <div className={`${sidebarOpen ? 'w-64' : 'w-0'} transition-all duration-300 bg-slate-950/90 border-r border-white/10 flex flex-col overflow-hidden shrink-0`}>
          <div className="p-3 border-b border-white/10 flex items-center justify-between gap-2">
            <button
              onClick={createNewChat}
              className="flex-1 py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold flex items-center justify-center gap-2 transition"
            >
              <span>+ New Chat</span>
            </button>
          </div>
          <div className="p-2 text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-3 pt-3">
            Chat History ({sessions.length})
          </div>
          <div className="flex-1 overflow-y-auto px-2 space-y-1">
            {sessions.map((s) => (
              <div
                key={s.id}
                onClick={() => setActiveId(s.id)}
                className={`group flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer text-xs transition ${
                  s.id === activeSession?.id
                    ? 'bg-white/15 text-white font-semibold'
                    : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                <div className="truncate pr-2">
                  <div className="truncate">{s.title}</div>
                  <div className="text-[10px] text-slate-400">{s.updatedAt}</div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={(e) => renameChat(s.id, e)}
                    className="opacity-60 hover:opacity-100 text-slate-300 text-xs px-1"
                    title="Rename chat"
                  >
                    ✎
                  </button>
                  <button
                    onClick={(e) => deleteChat(s.id, e)}
                    className="opacity-60 hover:opacity-100 text-rose-400 text-xs px-1"
                    title="Delete chat"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col min-w-0 bg-gradient-to-b from-slate-900 to-slate-950">
          <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between bg-slate-900/80 backdrop-blur">
            <div className="flex items-center gap-2.5">
              <button
                onClick={onClose}
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold flex items-center gap-1"
              >
                ← Home
              </button>
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/15 text-xs"
                title="Toggle History"
              >
                ☰ History
              </button>
              <div>
                <h3 className="text-sm font-bold flex items-center gap-1.5">
                  ✨ ChitroKona GPT <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">Multi-Lang + Vision Demo</span>
                </h3>
              </div>
            </div>
            <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/10 hover:bg-rose-500/30 text-sm">✕</button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {activeSession?.messages?.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-3.5 text-sm leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-indigo-600 text-white rounded-br-sm'
                      : 'bg-white/10 border border-white/10 text-slate-100 rounded-bl-sm'
                  }`}
                >
                  {m.image && (
                    <img src={m.image} alt="Uploaded" className="w-44 h-44 object-cover rounded-xl mb-2.5 border border-white/20" />
                  )}
                  <div className="whitespace-pre-wrap">{m.text}</div>

                  {m.role === 'assistant' && (
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(m.text);
                          setCopiedIdx(i);
                          setTimeout(() => setCopiedIdx(null), 1500);
                        }}
                        className="text-[11px] px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-slate-300"
                      >
                        {copiedIdx === i ? '✓ Copied' : '📋 Copy'}
                      </button>
                    </div>
                  )}

                  {m.demoSticker && (
                    <div className="mt-3 p-3.5 rounded-2xl bg-slate-950/80 border border-indigo-400/40 flex flex-col sm:flex-row items-center gap-3.5">
                      <div className="relative p-2 bg-white rounded-2xl shadow-lg rotate-[-2deg]">
                        <img
                          src={m.demoImage}
                          alt="Sticker Demo"
                          className="w-24 h-24 object-cover rounded-xl"
                        />
                        <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow">
                          DEMO
                        </span>
                      </div>
                      <div className="flex-1 text-center sm:text-left">
                        <div className="text-xs font-bold text-indigo-300 uppercase">Live Sticker Preview</div>
                        <div className="font-bold text-white text-sm">{m.demoSticker.title}</div>
                        <div className="text-xs text-slate-300 mt-0.5">
                          {m.demoSticker.size} • {m.demoSticker.finish}
                        </div>
                        <div className="mt-2 flex items-center justify-center sm:justify-start gap-2">
                          <span className="font-extrabold text-emerald-400">৳{m.demoSticker.price}</span>
                          {onAddToCart && (
                            <button
                              onClick={() => {
                                onAddToCart({
                                  _id: 'ai-' + Date.now(),
                                  name: m.demoSticker.title,
                                  price: m.demoSticker.price,
                                  size: m.demoSticker.size,
                                  finish: m.demoSticker.finish,
                                  image: m.demoImage
                                });
                                onClose();
                              }}
                              className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition"
                            >
                              + Order This Demo
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {sending && (
              <div className="flex justify-start">
                <div className="max-w-[85%] sm:max-w-[75%] bg-white/10 border border-white/10 rounded-2xl rounded-bl-sm p-3.5 text-sm leading-relaxed text-slate-100 whitespace-pre-wrap">
                  {streamingText || '✨ ChitroKona GPT লিখছে...'}
                  <span className="inline-block w-1.5 h-4 ml-1 bg-indigo-400 animate-pulse align-middle" />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form onSubmit={sendMessage} className="p-3 border-t border-white/10 bg-slate-900">
            {selectedImg && (
              <div className="mb-2 inline-flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-xl text-xs">
                <img src={selectedImg.dataUrl} alt="preview" className="w-8 h-8 rounded object-cover" />
                <span className="truncate max-w-[160px]">{selectedImg.name}</span>
                <button type="button" onClick={() => setSelectedImg(null)} className="text-rose-400 font-bold">✕</button>
              </div>
            )}
            <div className="flex items-center gap-2">
              <input ref={fileRef} type="file" accept="image/*" onChange={handleImagePick} className="hidden" />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold shrink-0"
                title="Upload your photo for sticker demo"
              >
                📷 + Photo
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask in English, Bangla, or Banglish / ছবি দিয়ে ডেমো দেখুন..."
                className="flex-1 bg-white/10 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-400"
              />
              <button
                type="submit"
                disabled={sending}
                className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-bold text-xs shrink-0"
              >
                Send ↑
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export function SettingsModal({ isOpen, onClose, user, onOpenDashboard, onOpenChatGPT }) {
  const [prefs, setPrefs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('chitrokona_settings')) || {
        lang: 'বাংলা (Bangla)',
        defaultFinish: 'Holographic Waterproof',
        deliveryZone: 'Dhaka Metro',
        notifications: true
      };
    } catch {
      return {
        lang: 'বাংলা (Bangla)',
        defaultFinish: 'Holographic Waterproof',
        deliveryZone: 'Dhaka Metro',
        notifications: true
      };
    }
  });
  const [savedToast, setSavedToast] = useState(false);

  if (!isOpen) return null;

  const saveSettings = (e) => {
    e.preventDefault();
    localStorage.setItem('chitrokona_settings', JSON.stringify(prefs));
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
        <div className="px-5 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <button
              onClick={onClose}
              className="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold"
            >
              ← Home
            </button>
            <h2 className="font-extrabold text-base">⚙️ Studio & Account Settings</h2>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-sm">✕</button>
        </div>

        <form onSubmit={saveSettings} className="p-5 space-y-4 text-sm text-slate-800">
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">Language / ভাষা</label>
            <select
              value={prefs.lang}
              onChange={(e) => setPrefs({ ...prefs, lang: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 bg-slate-50 font-semibold"
            >
              <option>বাংলা (Bangla)</option>
              <option>English</option>
              <option>Banglish</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">Default Sticker Finish</label>
            <select
              value={prefs.defaultFinish}
              onChange={(e) => setPrefs({ ...prefs, defaultFinish: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 bg-slate-50 font-semibold"
            >
              <option>Holographic Waterproof</option>
              <option>Glossy Die-Cut</option>
              <option>Waterproof Matte</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">Preferred Delivery Zone</label>
            <select
              value={prefs.deliveryZone}
              onChange={(e) => setPrefs({ ...prefs, deliveryZone: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 bg-slate-50 font-semibold"
            >
              <option>Dhaka Metro</option>
              <option>Outside Dhaka (All Bangladesh)</option>
            </select>
          </div>

          <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200 cursor-pointer">
            <span className="font-semibold text-xs text-slate-700">Order & AI Studio Alerts</span>
            <input
              type="checkbox"
              checked={prefs.notifications}
              onChange={(e) => setPrefs({ ...prefs, notifications: e.target.checked })}
              className="w-4 h-4 accent-indigo-600"
            />
          </label>

          {savedToast && (
            <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold text-center">
              ✓ Settings saved successfully!
            </div>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100">
            <div className="flex items-center gap-2">
              {user && onOpenDashboard && (
                <button
                  type="button"
                  onClick={() => { onClose(); onOpenDashboard(); }}
                  className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800"
                >
                  👤 Dashboard
                </button>
              )}
              {onOpenChatGPT && (
                <button
                  type="button"
                  onClick={() => { onClose(); onOpenChatGPT(); }}
                  className="px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-xs font-bold text-indigo-700"
                >
                  ✨ ChitroKona GPT
                </button>
              )}
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow"
            >
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function UserDashboardModal({ isOpen, onClose, user, orders = [],
  onUpdateOrder,
  onDeleteOrder, onOpenChatGPT, onOpenSettings, onLogout }) {
  const [tab, setTab] = useState('orders');
  if (!isOpen || !user) return null;

  const storageKey = `chitrokona_chats_${user?._id || user?.email || 'guest'}`;
  let savedChats = [];
  try {
    savedChats = JSON.parse(localStorage.getItem(storageKey)) || [];
  } catch {}

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-2 sm:p-4">
      <div className="w-full max-w-4xl max-h-[90vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        <div className="px-5 py-4 bg-gradient-to-r from-indigo-600 to-violet-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-xs font-bold"
            >
              ← Home
            </button>
            <div>
              <h2 className="font-extrabold text-base sm:text-lg">{user.name || 'ChitroKona Member'}</h2>
              <p className="text-xs text-indigo-100">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {onOpenSettings && (
              <button
                onClick={() => { onClose(); onOpenSettings(); }}
                className="px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-xs font-bold"
              >
                ⚙️ Settings
              </button>
            )}
            {onLogout && (
              <button
                onClick={() => { onLogout(); onClose(); }}
                className="px-3 py-1.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-xs font-bold"
              >
                Logout
              </button>
            )}
          </div>
        </div>

        <div className="flex border-b border-slate-200 px-4 bg-slate-50 gap-2 overflow-x-auto">
          {[
            { id: 'orders', label: `📦 My Orders (${orders.length})` },
            { id: 'chats', label: `💬 Saved AI Chats (${savedChats.length})` },
            { id: 'profile', label: '👤 Profile Info' }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`py-3 px-4 text-xs font-bold border-b-2 transition whitespace-nowrap ${
                tab === t.id ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {tab === 'orders' && (
            <div className="space-y-3">
              {orders.length === 0 ? (
                <div className="text-center py-10 text-slate-500 text-sm">
                  এখনো কোনো অর্ডার করা হয়নি। স্টোর থেকে পছন্দের স্টিকার অর্ডার করুন!
                </div>
              ) : (
                orders.map((ord, idx) => (
                  <div key={ord._id || idx} className="p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-sm text-slate-800">Order #{(ord._id || '').slice(-6) || idx + 1}</div>
                      <div className="text-xs text-slate-500">{ord.address || 'Dhaka Delivery'} • Total: ৳{ord.totalAmount || ord.total || 0}</div>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700">
                      {ord.status || 'Confirmed'}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'chats' && (
            <div className="space-y-3">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-slate-500">আপনার আগের সব AI স্টিকার চ্যাট হিস্ট্রি</span>
                <button
                  onClick={() => { onClose(); onOpenChatGPT(); }}
                  className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold"
                >
                  + Open AI Workspace
                </button>
              </div>
              {savedChats.map((c) => (
                <div
                  key={c.id}
                  onClick={() => { onClose(); onOpenChatGPT(); }}
                  className="p-3.5 rounded-2xl border border-slate-200 hover:border-indigo-400 cursor-pointer flex items-center justify-between"
                >
                  <div>
                    <div className="font-bold text-sm text-slate-800">{c.title}</div>
                    <div className="text-xs text-slate-500">{c.messages?.length || 0} messages • {c.updatedAt}</div>
                  </div>
                  <span className="text-xs font-bold text-indigo-600">Open →</span>
                </div>
              ))}
            </div>
          )}

          {tab === 'profile' && (
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-sm">
              <div><span className="font-bold text-slate-600">Name:</span> {user.name || 'N/A'}</div>
              <div><span className="font-bold text-slate-600">Email:</span> {user.email}</div>
              <div><span className="font-bold text-slate-600">Phone:</span> {user.phone || 'Not added'}</div>
              <div><span className="font-bold text-slate-600">Role:</span> {user.role || 'Customer'}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

