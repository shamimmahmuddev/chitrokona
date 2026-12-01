import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const HISTORY_FILE = path.join(__dirname, '../../chat_history.json');

function readHistory() {
  try {
    if (!fs.existsSync(HISTORY_FILE)) return {};
    return JSON.parse(fs.readFileSync(HISTORY_FILE, 'utf8'));
  } catch { return {}; }
}

function writeHistory(data) {
  try { fs.writeFileSync(HISTORY_FILE, JSON.stringify(data, null, 2), 'utf8'); } catch {}
}

router.get('/history/:userId', (req, res) => {
  const all = readHistory();
  res.json({ sessions: all[req.params.userId] || [] });
});

router.post('/history/:userId', (req, res) => {
  const all = readHistory();
  all[req.params.userId] = req.body.sessions || [];
  writeHistory(all);
  res.json({ success: true });
});

router.post('/chat', async (req, res) => {
  try {
    const { messages = [], imageBase64, mimeType } = req.body;
    const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
    const lastUserMsg = messages[messages.length - 1]?.text || 'Suggest a cool vinyl sticker';

    if (!apiKey) {
      return res.json({
        reply: imageBase64
          ? 'আপনার ছবিটি দারুণ হয়েছে! এটিকে **3x3 inch Die-Cut Holographic Vinyl** স্টিকারে প্রিন্ট করলে অসাধারণ লাগবে। নিচে আপনার ছবির **Live Sticker Demo Preview** তৈরি করে দেওয়া হলো!'
          : `**ChitroKona AI:** "${lastUserMsg}" — আপনার আইডিয়া অনুযায়ী প্রিমিয়াম ওয়াটারপ্রুফ ভিনাইল স্টিকার তৈরি করা যাবে! নিচে একটি কাস্টম ডেমো কার্ড দেওয়া হলো।`,
        demoSticker: {
          title: imageBase64 ? 'Custom Photo Die-Cut Sticker' : 'AI Custom Concept Sticker',
          size: '3x3 inch',
          finish: 'Holographic Waterproof',
          price: 85
        }
      });
    }

    const parts = [{
      text: 'You are ChitroKona AI Sticker Stylist in Dhaka, Bangladesh. Reply in the user language (Bangla/Banglish/English). If user uploads a photo or asks for a sticker, suggest best size (3x3 inch), finish (Matte/Glossy/Holographic), and price in BDT (60-120). End with JSON if demo applies: ```json\n{"title":"Sticker Name","size":"3x3 inch","finish":"Holographic","price":80}\n```'
    }];

    messages.slice(-8).forEach((m) => parts.push({ text: `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.text}` }));

    if (imageBase64) {
      parts.push({
        inline_data: {
          mime_type: mimeType || 'image/jpeg',
          data: imageBase64.replace(/^data:image\/\w+;base64,/, '')
        }
      });
    }

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts }] })
    });
    const data = await response.json();
    let rawReply = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'উত্তর তৈরি করা যায়নি, আবার চেষ্টা করুন!';
    let demoSticker = null;
    const jsonMatch = rawReply.match(/```json\s*([\s\S]*?)```/);
    if (jsonMatch) {
      try { demoSticker = JSON.parse(jsonMatch[1].trim()); rawReply = rawReply.replace(jsonMatch[0], '').trim(); } catch {}
    } else if (imageBase64) {
      demoSticker = { title: 'My Custom Photo Sticker', size: '3x3 inch', finish: 'Glossy Die-Cut', price: 80 };
    }
    res.json({ reply: rawReply, demoSticker });
  } catch (err) {
    res.json({
      reply: 'আপনার স্টিকার ডেমো নিচে প্রস্তুত করা হয়েছে!',
      demoSticker: { title: 'Custom Vinyl Sticker Demo', size: '3x3 inch', finish: 'Waterproof Matte', price: 75 }
    });
  }
});

export default router;
