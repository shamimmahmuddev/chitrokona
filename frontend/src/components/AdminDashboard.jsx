import { useEffect, useState } from 'react';
import { ArrowLeft, ClipboardList, Flag } from 'lucide-react';
import API from '../api';
import { configurationDetails } from './FrameConfigurator';

const copy = {
  en: {
    admin: 'Admin dashboard', back: 'Back to store', orders: 'Orders', reports: 'User reports',
    signIn: 'Admin login', restricted: 'Sign in with an admin account to view this page.',
    loading: 'Loading…', retry: 'Refresh', loadError: 'Could not load this list.',
    emptyOrders: 'No orders yet.', emptyReports: 'No reports yet.',
    confirm: 'Confirm order', confirming: 'Confirming…', confirmed: 'Order confirmed.',
    confirmError: 'Could not confirm the order.', order: 'Order', payment: 'Payment',
    demo: 'Demo', total: 'Total', customer: 'Delivery information',
  },
  bn: {
    admin: 'অ্যাডমিন ড্যাশবোর্ড', back: 'স্টোরে ফিরুন', orders: 'অর্ডার', reports: 'ইউজার রিপোর্ট',
    signIn: 'অ্যাডমিন লগইন', restricted: 'এই পেজ দেখতে অ্যাডমিন অ্যাকাউন্ট দিয়ে লগইন করুন।',
    loading: 'লোড হচ্ছে…', retry: 'রিফ্রেশ', loadError: 'তালিকাটি লোড করা যায়নি।',
    emptyOrders: 'এখনো কোনো অর্ডার নেই।', emptyReports: 'এখনো কোনো রিপোর্ট নেই।',
    confirm: 'অর্ডার নিশ্চিত করুন', confirming: 'নিশ্চিত করা হচ্ছে…', confirmed: 'অর্ডার নিশ্চিত হয়েছে।',
    confirmError: 'অর্ডার নিশ্চিত করা যায়নি।', order: 'অর্ডার', payment: 'পেমেন্ট',
    demo: 'ডেমো', total: 'মোট', customer: 'ডেলিভারির তথ্য',
  },
};

const primary = 'min-h-10 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-50';
const card = 'rounded-xl border border-slate-200 bg-white p-4 sm:p-5';

export default function AdminDashboard({ isAdmin, lang, onLogin, onBack, onConfirmed }) {
  const [section, setSection] = useState('orders');
  const [data, setData] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [refresh, setRefresh] = useState(0);
  const [busyId, setBusyId] = useState('');
  const [feedback, setFeedback] = useState(null);
  const t = copy[lang] || copy.en;
  const bn = lang === 'bn';
  const formatDate = new Intl.DateTimeFormat(bn ? 'bn-BD' : 'en-BD', { dateStyle: 'medium', timeStyle: 'short' });
  const formatAmount = amount => '৳' + new Intl.NumberFormat(bn ? 'bn-BD' : 'en-BD').format(amount);

  useEffect(() => {
    if (!isAdmin) return;
    const controller = new AbortController();
    API.get('/' + section, { signal: controller.signal })
      .then(({ data: result }) => setData(result[section]))
      .catch(error => {
        if (!controller.signal.aborted) setLoadError(error.response?.data?.message || t.loadError);
      });
    return () => controller.abort();
  }, [isAdmin, section, refresh, t.loadError]);

  function reload(nextSection = section) {
    setSection(nextSection);
    setData(null);
    setLoadError('');
    setFeedback(null);
    setRefresh(current => current + 1);
  }

  async function confirm(orderId) {
    if (busyId) return;
    setBusyId(orderId);
    setFeedback(null);
    try {
      const { data: result } = await API.put('/orders/' + encodeURIComponent(orderId) + '/confirmation');
      setData(current => current?.map(order => order._id === orderId ? { ...order, orderStatus: result.order.orderStatus } : order));
      onConfirmed(result.order);
      setFeedback({ message: t.confirmed });
    } catch (error) {
      setFeedback({ error: true, message: error.response?.data?.message || t.confirmError });
    } finally {
      setBusyId('');
    }
  }

  return (
    <main className="flex-1 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <a href="/#/" onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:underline">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />{t.back}
        </a>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0b192c] sm:text-4xl">{t.admin}</h1>
        {!isAdmin ? (
          <section className={card + ' mt-6 max-w-lg'}>
            <p className="mb-4 text-sm text-slate-700">{t.restricted}</p>
            <button type="button" onClick={onLogin} className={primary}>{t.signIn}</button>
          </section>
        ) : (
          <>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <nav aria-label={t.admin} className="flex flex-wrap gap-2">
                {[['orders', t.orders, ClipboardList], ['reports', t.reports, Flag]].map(([key, label, Icon]) => (
                  <button key={key} type="button" aria-pressed={section === key} disabled={Boolean(busyId)}
                    onClick={() => { if (key !== section) reload(key); }}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 aria-pressed:border-emerald-300 aria-pressed:bg-emerald-50 aria-pressed:text-emerald-900">
                    <Icon aria-hidden="true" className="h-4 w-4" />{label}
                  </button>
                ))}
              </nav>
              <button type="button" disabled={Boolean(busyId)} onClick={() => reload()}
                className="text-sm font-semibold text-emerald-800 underline">{t.retry}</button>
            </div>
            {feedback && <p role={feedback.error ? 'alert' : 'status'} className={'mt-4 text-sm ' + (feedback.error ? 'text-rose-700' : 'text-emerald-800')}>{feedback.message}</p>}
            <div className="mt-5 space-y-3">
              {loadError ? <p role="alert" className={card + ' text-sm text-rose-700'}>{loadError}</p>
                : data === null ? <p role="status" className="text-sm text-slate-600">{t.loading}</p>
                : data.length === 0 ? <p className={card + ' text-sm text-slate-600'}>{section === 'orders' ? t.emptyOrders : t.emptyReports}</p>
                : section === 'orders' ? data.map(order => (
                  <article key={order._id} className={card}>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h2 className="break-all font-bold">{t.order} <span className="font-mono text-sm">{order._id}</span></h2>
                        <time dateTime={order.createdAt} className="text-xs text-slate-500">{formatDate.format(new Date(order.createdAt))}</time>
                      </div>
                      <span className={'rounded-full px-3 py-1 text-xs font-bold ' + (order.orderStatus === 'Pending' ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-900')}>
                        {order.orderStatus}
                      </span>
                    </div>
                    <div className="mt-4 grid gap-4 text-sm text-slate-700 sm:grid-cols-2">
                      <div>
                        <ul className="space-y-1">{order.items.map((item, index) => <li key={item._id || index}>{item.title} × {item.quantity}
                          {item.configuration && <span className="block text-xs text-slate-600">{item.size} · {configurationDetails(item)}</span>}</li>)}</ul>
                        <p className="mt-3"><strong>{t.total}</strong> {formatAmount(order.totalAmount)}</p>
                        <p><strong>{t.payment}</strong> {order.paymentInfo.method} · {order.paymentInfo.isDemo ? t.demo : order.paymentInfo.paymentStatus}</p>
                      </div>
                      <div className="break-words">
                        <h3 className="font-bold">{t.customer}</h3>
                        <p>{order.customerInfo.name} · {order.customerInfo.phone}</p>
                        <p>{order.customerInfo.address}, {order.customerInfo.city}</p>
                        {order.customerInfo.email && <p>{order.customerInfo.email}</p>}
                      </div>
                    </div>
                    {order.orderStatus === 'Pending' && (
                      <button type="button" disabled={Boolean(busyId)} onClick={() => confirm(order._id)}
                        className={primary + ' mt-4'}>{busyId === order._id ? t.confirming : t.confirm}</button>
                    )}
                  </article>
                )) : data.map(report => (
                  <article key={report.id} className={card}>
                    <h2 className="break-words font-bold text-[#0b192c]">{report.subject}</h2>
                    <p className="mt-1 break-all text-xs text-slate-600">{report.author} · {report.email} · <time dateTime={report.createdAt}>{formatDate.format(new Date(report.createdAt))}</time></p>
                    <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-800">{report.message}</p>
                  </article>
                ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
