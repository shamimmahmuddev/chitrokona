import { useState } from 'react';
import API from '../api';

export default function ReportForm({ lang, user, onLogin, onClose }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const bn = lang === 'bn';

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const fields = new FormData(event.currentTarget);
    const report = { subject: fields.get('subject').trim(), message: fields.get('message').trim() };
    if (!report.subject || !report.message) {
      setError(bn ? 'বিষয় আর বিস্তারিত লিখুন।' : 'Enter a subject and a message.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      await API.post('/reports', report);
      setSent(true);
    } catch (error) {
      setError(error.response?.data?.message || (bn ? 'রিপোর্ট পাঠানো যায়নি।' : 'Could not send the report.'));
    } finally {
      setBusy(false);
    }
  }

  const field = 'mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm';
  const primary = 'rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-50';
  return (
    <div className="fixed inset-0 z-[110] grid place-items-center bg-slate-950/60 p-4">
      <section role="dialog" aria-modal="true" aria-labelledby="report-title"
        className="w-full max-w-lg rounded-xl bg-white p-5 text-slate-900 shadow-xl sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 id="report-title" className="text-lg font-bold">{bn ? 'সমস্যা জানান' : 'Report an issue'}</h2>
          <button type="button" onClick={onClose} disabled={busy} aria-label={bn ? 'বন্ধ করুন' : 'Close'} className="rounded px-2 py-1 hover:bg-slate-100">✕</button>
        </div>
        {sent ? <p role="status" className="mt-4 text-sm font-semibold text-emerald-800">{bn ? 'রিপোর্ট পাঠানো হয়েছে।' : 'Report sent.'}</p>
          : !user ? <button type="button" className={primary + ' mt-4'} onClick={onLogin}>{bn ? 'রিপোর্ট করতে লগইন করুন' : 'Log in to report'}</button>
          : (
            <form onSubmit={submit} className="mt-4 space-y-3">
              <label className="block text-sm font-semibold">{bn ? 'বিষয়' : 'Subject'}
                <input required name="subject" maxLength={120} className={field} />
              </label>
              <label className="block text-sm font-semibold">{bn ? 'বিস্তারিত' : 'Message'}
                <textarea required name="message" rows={5} maxLength={2000} className={field} />
              </label>
              {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
              <button type="submit" disabled={busy} className={primary}>
                {busy ? (bn ? 'পাঠানো হচ্ছে…' : 'Sending…') : (bn ? 'রিপোর্ট পাঠান' : 'Send report')}
              </button>
            </form>
          )}
      </section>
    </div>
  );
}
