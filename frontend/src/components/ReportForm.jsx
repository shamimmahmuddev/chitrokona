import { useState } from 'react';
import API from '../api';

export default function ReportForm({ lang, user, onLogin }) {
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
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-8 sm:py-14">
      <a href="/" className="mb-6 inline-block text-sm font-semibold text-emerald-800 hover:underline">
        {bn ? 'দোকানে ফিরুন' : 'Back to Store'}
      </a>
      <section aria-labelledby="report-title"
        className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 sm:p-8">
        <h1 id="report-title" className="text-3xl font-extrabold">{bn ? 'সমস্যা জানান' : 'Report an issue'}</h1>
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
    </main>
  );
}
