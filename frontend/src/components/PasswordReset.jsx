import { useId, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import API from '../api';

function PasswordField({ label, fieldName, value, onChange, minLength, bn }) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOff : Eye;
  const action = visible ? (bn ? 'লুকাও' : 'Hide') : (bn ? 'দেখাও' : 'Show');
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold">{label}</label>
      <div className="relative mt-1">
        <input id={id} type={visible ? 'text' : 'password'} required minLength={minLength}
          autoComplete="new-password" value={value} onChange={event => onChange(event.target.value)}
          className="w-full rounded-lg border border-slate-300 py-2 pl-3 pr-12" />
        <button type="button" aria-controls={id} aria-label={bn ? fieldName + ' ' + action : action + ' ' + fieldName}
          onClick={() => setVisible(current => !current)}
          className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-r-lg text-slate-600 hover:bg-slate-100 hover:text-emerald-800 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-700">
          <Icon aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export default function PasswordReset({ standalone = false, token, close, lang }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const bn = lang === 'bn';

  async function submit(event) {
    event.preventDefault();
    if (pending) return;
    if (token && password !== confirmation) {
      setError(bn ? 'দুইবার একই পাসওয়ার্ড দাও।' : 'Passwords must match.');
      return;
    }
    setPending(true);
    setError('');
    try {

      if (standalone) {
        await API.post('/auth/reset-password', { token, password });
        localStorage.removeItem('chitrokona_token');
        localStorage.removeItem('chitrokona_user');
        window.history.replaceState(null, '', '/reset-password');
      } else {
        await API.post('/auth/forgot-password', { email: email.trim() });
      }
      setPassword('');
      setConfirmation('');
      setDone(true);
    } catch (err) {
      setError(err.response?.data?.message || (bn ? 'আবার চেষ্টা করো।' : 'Could not complete the request. Try again.'));
    } finally {
      setPending(false);
    }
  }

  const inputStyle = 'mt-1 w-full rounded-lg border border-slate-300 px-3 py-2';
  return (
    <div className={standalone
      ? 'min-h-screen grid place-items-center bg-slate-100 p-4'
      : 'fixed inset-0 z-[130] grid place-items-center bg-slate-900/60 p-4'}>
      <form onSubmit={submit} role={standalone ? undefined : "dialog"} aria-modal={standalone ? undefined : true} aria-labelledby="password-reset-title"
        className="w-full max-w-md space-y-4 rounded-xl bg-white p-6 shadow-xl">
        <h2 id="password-reset-title" className="text-lg font-bold">
          {standalone ? (bn ? 'নতুন পাসওয়ার্ড সেট করো' : 'Set a new password') : (bn ? 'পাসওয়ার্ড ভুলে গেছ?' : 'Forgot password?')}
        </h2>
        {done ? (
          <p role="status" className="text-sm">
            {token
              ? (bn ? 'পাসওয়ার্ড বদলেছে। নতুন পাসওয়ার্ড দিয়ে লগইন করো।' : 'Password updated. Log in with your new password.')
              : (bn ? 'অ্যাকাউন্ট থাকলে রিসেট লিংক পাঠানো হবে।' : 'If the account exists, a reset link will be sent.')}
          </p>
        ) : standalone && !token ? (
          <p role="alert" className="text-sm text-rose-700">
            {bn ? 'রিসেট লিংকটি সম্পূর্ণ নয়। লগইন পেজ থেকে নতুন লিংক চাও।' : 'This reset link is incomplete. Request a new one from the login page.'}
          </p>
        ) : standalone ? (
          <>
            <PasswordField bn={bn} minLength={8} value={password} onChange={setPassword}
              label={bn ? 'নতুন পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)' : 'New password (at least 8 characters)'}
              fieldName={bn ? 'নতুন পাসওয়ার্ড' : 'new password'} />
            <PasswordField bn={bn} value={confirmation} onChange={setConfirmation}
              label={bn ? 'নতুন পাসওয়ার্ড আবার দাও' : 'Confirm new password'}
              fieldName={bn ? 'কনফার্ম পাসওয়ার্ড' : 'confirmation password'} />
          </>
        ) : (
          <label className="block text-sm font-semibold">
            {bn ? 'অ্যাকাউন্টের ইমেইল' : 'Account email'}
            <input type="email" required maxLength={320} autoComplete="email" className={inputStyle}
              value={email} onChange={event => setEmail(event.target.value)} />
          </label>
        )}
        {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
        <div className="flex justify-end gap-3">
          {standalone
            ? <a href="/?login=1" className="rounded-lg px-3 py-2 font-semibold text-emerald-800">{bn ? 'লগইনে যাও' : 'Back to login'}</a>
            : <button type="button" disabled={pending} onClick={close}>{bn ? 'বন্ধ করো' : 'Close'}</button>}
          {!done && (!standalone || token) && (
            <button type="submit" disabled={pending} className="rounded-lg bg-emerald-700 px-4 py-2 font-bold text-white">
              {pending ? '…' : token ? (bn ? 'সেভ করো' : 'Save password') : (bn ? 'রিসেট লিংক পাঠাও' : 'Send reset link')}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
