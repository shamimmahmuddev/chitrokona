import { useEffect, useState } from 'react';
import { ArrowLeft, ChartNoAxesColumn, ClipboardList, Flag, Image, Tag, Users } from 'lucide-react';
import API from '../api';
import { configurationDetails } from './FrameConfigurator';

const sections = [
  ['overview', 'Overview', 'সারাংশ', ChartNoAxesColumn, '/admin/overview'],
  ['orders', 'Orders', 'অর্ডার', ClipboardList, '/orders'],
  ['prints', 'Custom prints', 'কাস্টম প্রিন্ট', Image, '/admin/custom-prints'],
  ['customers', 'Customers', 'গ্রাহক', Users, '/admin/customers'],
  ['coupons', 'Coupons', 'কুপন', Tag, '/admin/coupons'],
  ['reports', 'User reports', 'ইউজার রিপোর্ট', Flag, '/reports'],
];
const card = 'rounded-xl border border-slate-200 bg-white p-4 sm:p-5';
const field = 'min-h-10 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm';
const button = 'rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-50 disabled:opacity-50';
const primary = 'rounded-lg bg-emerald-700 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-50';
const orderStatuses = ['Pending', 'Confirmed', 'Printing', 'Out for delivery', 'Delivered', 'Cancelled'];
const paymentStatuses = ['Unpaid', 'Pending Verification', 'Paid', 'Failed'];
const bdMoney = value => '৳' + new Intl.NumberFormat('en-BD', { maximumFractionDigits: 2 }).format(value);
const date = value => new Intl.DateTimeFormat('en-BD', { dateStyle: 'medium', timeZone: 'Asia/Dhaka' }).format(new Date(value));

function Select({ label, options, ...props }) {
  return <label className="block text-sm font-semibold">{label}
    <select className={field + ' mt-1 font-normal'} {...props}>
      {options.map(option => {
        const [value, text] = Array.isArray(option) ? option : [option, option];
        return <option key={value} value={value}>{text}</option>;
      })}
    </select>
  </label>;
}

function Overview({ data }) {
  const maximum = Math.max(1, ...data.sales.map(entry => entry.amount));
  return <>
    <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {[[ 'Total revenue', bdMoney(data.revenue)], ['Total orders', data.orders], ['Total customers', data.customers],
        ['Pending orders', data.pending], ['Delivered orders', data.delivered]].map(([label, value]) =>
        <div className={card} key={label}><dt className="text-sm text-slate-600">{label}</dt><dd className="mt-2 text-2xl font-bold">{value}</dd></div>)}
    </dl>
    <section className={card + ' mt-4'}>
      <h2 className="text-lg font-bold">Sales · Last 30 days</h2>
      <p className="mt-1 text-sm text-slate-600">Paid orders by order date, excluding cancellations.</p>
      {data.sales.length ? <ul className="mt-4 space-y-2">{data.sales.map(entry => (
        <li key={entry.day} className="grid grid-cols-[5rem_1fr_auto] items-center gap-2 text-sm">
          <time dateTime={entry.day}>{date(entry.day)}</time>
          <span aria-hidden="true" className="h-3 rounded-full bg-slate-100"><span className="block h-full rounded-full bg-emerald-600" style={{width: 100 * entry.amount / maximum + '%'}} /></span>
          <span className="font-semibold tabular-nums">{bdMoney(entry.amount)}</span>
        </li>
      ))}</ul> : <p className="mt-4 text-sm">No paid orders in this period.</p>}
    </section>
  </>;
}

function OrderList({ orders, mutate, onConfirmed, busy }) {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [payment, setPayment] = useState('');
  const term = search.trim().toLowerCase();
  const filtered = orders.filter(order => (!status || order.orderStatus === status) &&
    (!payment || order.paymentInfo.paymentStatus === payment) &&
    [order._id, order.customerInfo.name, order.customerInfo.email, order.customerInfo.phone, ...order.items.map(item => item.title)]
      .some(value => String(value ?? '').toLowerCase().includes(term)));
  return <>
    <div className={card + ' grid gap-3 sm:grid-cols-3'}>
      <label className="text-sm font-semibold">Search orders<input className={field + ' mt-1'} type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Order ID, customer or product" /></label>
      <Select label="Order status filter" options={[[ '', 'All statuses'], ...orderStatuses, 'Shipped']} value={status} onChange={event => setStatus(event.target.value)} />
      <Select label="Payment status filter" options={[[ '', 'All payments'], ...paymentStatuses]} value={payment} onChange={event => setPayment(event.target.value)} />
    </div>
    {filtered.length === 0 && <p className="text-sm">No matching orders.</p>}
    {filtered.map(order => (
      <article key={order._id} className={card}>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div><h2 className="break-all font-bold">Order {order._id.trim()}</h2><time className="text-xs text-slate-500">{date(order.createdAt)}</time></div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-800">{order.orderStatus}</span>
        </div>
        <div className="my-4 grid gap-4 text-sm sm:grid-cols-2">
          <div><ul className="space-y-2">{order.items.map((item, index) => (
            <li key={item._id ?? index}>{item.title} × {item.quantity}<p className="text-slate-600">{item.size} · {configurationDetails(item)}</p></li>
          ))}</ul><p className="mt-2 font-semibold">{bdMoney(order.totalAmount)} · {order.paymentInfo.method}{order.paymentInfo.isDemo ? ' (Demo)' : ''}</p>
            {order.couponCode && <p>Coupon {order.couponCode} · −{bdMoney(order.discount)}</p>}</div>
          <div className="break-words"><h3 className="font-bold">Delivery information</h3><p>{order.customerInfo.name} · {order.customerInfo.phone}</p>
            <p>{order.customerInfo.email}</p><p>{order.customerInfo.address}, {order.customerInfo.city}</p></div>
        </div>
        <form key={order.updatedAt} className="grid items-end gap-2 sm:grid-cols-[1fr_1fr_auto]" onSubmit={event => {
          event.preventDefault();
          const values = Object.fromEntries(new FormData(event.currentTarget));
          mutate(async () => onConfirmed((await API.put('/orders/' + order._id.trim() + '/status', values)).data.order));
        }}>
          <Select label="Order status" name="orderStatus" defaultValue={order.orderStatus} options={order.orderStatus === 'Shipped' ? [...orderStatuses, 'Shipped'] : orderStatuses} />
          <Select label="Payment status" name="paymentStatus" defaultValue={order.paymentInfo.paymentStatus} options={paymentStatuses} />
          <button className={button} disabled={busy}>Save statuses</button>
        </form>
        {order.orderStatus === 'Pending' && <button className={primary + ' mt-3'} disabled={busy}
          onClick={() => mutate(async () => onConfirmed((await API.put('/orders/' + order._id.trim() + '/confirmation')).data.order))}>Confirm order</button>}
      </article>
    ))}
  </>;
}

function PrintCard({ item, frames, mutate, busy }) {
  const [source, setSource] = useState('');
  const [downloadError, setDownloadError] = useState('');
  const endpoint = '/admin/custom-prints/' + item.orderId.trim() + '/' + item._id + '/image';
  useEffect(() => {
    const controller = new AbortController();
    let url;
    API.get(endpoint, { signal: controller.signal, responseType: 'blob' })
      .then(({ data }) => { if (!controller.signal.aborted) { url = URL.createObjectURL(data); setSource(url); } })
      .catch(() => {
        if (!controller.signal.aborted && /^https:\/\/res\.cloudinary\.com\//i.test(item.image)) setSource(item.image);
      });
    return () => { controller.abort(); if (url) URL.revokeObjectURL(url); };
  }, [endpoint, item.image]);
  async function download() {
    setDownloadError('');
    try {
      const { data } = await API.get(endpoint + '?download=1', { responseType: 'blob' });
      const url = URL.createObjectURL(data);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'custom-print-' + item._id + (data.type === 'image/png' ? '.png' : data.type === 'image/webp' ? '.webp' : '.jpg');
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setDownloadError('The uploaded image could not be downloaded.');
    }
  }
  const production = item.production ?? { size: item.size, paper: item.configuration?.paper ?? 'Glossy', frameId: item.configuration?.frameId ?? '', status: 'Queued' };
  return <article className={card + ' grid gap-4 sm:grid-cols-[10rem_1fr]'}>
    <div>{source ? <img src={source} alt={item.title} className="h-32 w-full rounded-lg bg-slate-50 object-contain" /> : <p className="text-sm text-slate-600">Image unavailable</p>}
      {source.startsWith('blob:') && <button className={button + ' mt-2'} onClick={download}>Download image</button>}
      {source.startsWith('https:') && <a className={button + ' mt-2 inline-block'} href={source.replace('/image/upload/', '/image/upload/fl_attachment/')} target="_blank" rel="noreferrer">Download image</a>}
      {downloadError && <p role="alert" className="text-sm text-rose-700">{downloadError}</p>}
    </div>
    <div><h2 className="font-bold">{item.title}</h2><p className="break-words text-sm text-slate-600">{item.customerName} · Order {item.orderId}</p>
      <form key={JSON.stringify(production)} className="mt-3 grid gap-2 sm:grid-cols-2" onSubmit={event => {
        event.preventDefault();
        const values = Object.fromEntries(new FormData(event.currentTarget));
        mutate(() => API.patch(endpoint.replace(/\/image$/, ''), values));
      }}>
        <label className="text-sm font-semibold">Print size<input className={field + ' mt-1'} required maxLength={50} name="size" defaultValue={production.size} /></label>
        <Select label="Paper type" name="paper" defaultValue={production.paper} options={['Glossy', 'Matte']} />
        <Select label="Frame" name="frameId" defaultValue={production.frameId} options={[[ '', 'No frame'], ...frames.map(frame => [frame.id, frame.name])]} />
        <Select label="Printing status" name="status" defaultValue={production.status} options={['Queued', 'Printing', 'Ready']} />
        <button className={primary + ' justify-self-start'} disabled={busy}>Save print details</button>
      </form>
    </div>
  </article>;
}

function Customers({ data, mutate, busy }) {
  const [selected, setSelected] = useState('');
  const [history, setHistory] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    if (!selected) return;
    const controller = new AbortController();
    API.get('/admin/customers/' + selected + '/orders', {signal:controller.signal})
      .then(({data}) => { if (!controller.signal.aborted) setHistory(data.orders); })
      .catch(() => { if (!controller.signal.aborted) setError('Could not load order history.'); });
    return () => controller.abort();
  }, [selected]);
  return data.map(customer => <article key={customer.id} className={card}>
    <h2 className="font-bold">{customer.name} {customer.isBlocked && <span className="text-sm text-rose-700">Blocked</span>}</h2>
    <p className="break-words text-sm text-slate-600">{customer.email} · {customer.phone}</p>
    <p className="mt-2 text-sm">{customer.orderCount} orders · Total purchases {bdMoney(customer.purchaseTotal)}</p>
    <div className="mt-3 flex flex-wrap gap-2">
      <button className={button} onClick={() => { setHistory(null); setError(''); setSelected(selected === customer.id ? '' : customer.id); }}>
        {selected === customer.id ? 'Hide order history' : 'View order history'}
      </button>
      <button className={button} disabled={busy} onClick={() => mutate(() => API.patch('/admin/customers/' + customer.id, { blocked: !customer.isBlocked }))}>
        {customer.isBlocked ? 'Unblock account' : 'Block account'}
      </button>
    </div>
    {selected === customer.id && <div className="mt-3 border-t border-slate-200 pt-3 text-sm">
      {error ? <p role="alert">{error}</p> : !history ? <p>Loading…</p> : !history.length ? <p>No orders.</p> :
        <ul className="space-y-2">{history.map(order => <li key={order._id}>{date(order.createdAt)} · {order.items.map(item => item.title).join(', ')} · {order.orderStatus} · {bdMoney(order.totalAmount)}</li>)}</ul>}
    </div>}
  </article>);
}

function CouponForm({ coupon, mutate, busy, onDone }) {
  return <form className={card + ' grid items-end gap-3 sm:grid-cols-3'} onSubmit={event => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    mutate(async () => {
      if (coupon) await API.patch('/admin/coupons/' + coupon.code, values);
      else { await API.post('/admin/coupons', values); form.reset(); }
      onDone?.();
    });
  }}>
    <label className="text-sm font-semibold">Coupon code<input className={field + ' mt-1'} name="code" minLength={2} maxLength={32} required readOnly={Boolean(coupon)} defaultValue={coupon?.code} /></label>
    <Select label="Discount type" name="kind" defaultValue={coupon?.kind ?? 'fixed'} options={[[ 'fixed', 'Fixed amount (৳)'], ['percent', 'Percentage (%)']]} />
    <label className="text-sm font-semibold">Discount amount<input className={field + ' mt-1'} type="number" min="0.01" step="0.01" name="amount" required defaultValue={coupon?.amount} /></label>
    <label className="text-sm font-semibold">Expiry date<input className={field + ' mt-1'} type="date" name="expiresOn" defaultValue={coupon?.expiry ?? ''} /></label>
    <label className="text-sm font-semibold">Minimum subtotal (৳)<input className={field + ' mt-1'} type="number" min="0" step="0.01" name="minimum" required defaultValue={coupon?.minimum ?? 0} /></label>
    <label className="text-sm font-semibold">Usage limit<input className={field + ' mt-1'} type="number" min="1" step="1" name="usageLimit" placeholder="Unlimited" defaultValue={coupon?.usageLimit ?? ''} /></label>
    <button className={primary + ' justify-self-start'} disabled={busy}>{coupon ? 'Save coupon' : 'Create coupon'}</button>
  </form>;
}

function Coupons({ data, mutate, busy }) {
  const [editing, setEditing] = useState('');
  return <>
    <CouponForm mutate={mutate} busy={busy} />
    {data.map(coupon => <article key={coupon.code} className={card}>
      <h2 className="font-bold">{coupon.code}</h2>
      <p className="mt-1 text-sm text-slate-600">{coupon.kind === 'percent' ? coupon.amount + '%' : bdMoney(coupon.amount)} off · Minimum {bdMoney(coupon.minimum)} · {coupon.expiry || 'No expiry'} · {coupon.usedCount}/{coupon.usageLimit ?? 'Unlimited'} used</p>
      <div className="my-2 flex gap-2">
        <button className={button} disabled={busy} onClick={() => setEditing(editing === coupon.code ? '' : coupon.code)}>{editing === coupon.code ? 'Close editor' : 'Edit coupon'}</button>
        <button className={button + ' text-rose-700'} disabled={busy} onClick={() => {
          if (window.confirm('Remove coupon ' + coupon.code + ' from checkout?')) mutate(() => API.delete('/admin/coupons/' + coupon.code));
        }}>Delete coupon</button>
      </div>
      {editing === coupon.code && <CouponForm coupon={coupon} mutate={mutate} busy={busy} onDone={() => setEditing('')} />}
    </article>)}
  </>;
}

export default function AdminDashboard({ isAdmin, lang, onLogin, onBack, onConfirmed, frames = [] }) {
  const [section, setSection] = useState('overview');
  const [data, setData] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [refresh, setRefresh] = useState(0);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const bn = lang === 'bn';
  const title = bn ? 'অ্যাডমিন ড্যাশবোর্ড' : 'Admin dashboard';

  useEffect(() => {
    if (!isAdmin) return;
    const controller = new AbortController();
    const endpoint = sections.find(entry => entry[0] === section)[4];
    API.get(endpoint, { signal: controller.signal })
      .then(({data}) => { if (!controller.signal.aborted) { setLoadError(''); setData(data[section]); } })
      .catch(error => { if (!controller.signal.aborted) setLoadError(error.response?.data?.message || 'Could not load this section.'); });
    return () => controller.abort();
  }, [isAdmin, section, refresh]);

  async function mutate(action) {
    if (busy) return;
    setBusy(true);
    setFeedback(null);
    try {
      await action();
      setFeedback({ message: 'Changes saved.' });
      setRefresh(value => value + 1);
    } catch (error) {
      setFeedback({ error: true, message: error.response?.data?.message || 'Could not save changes.' });
    } finally { setBusy(false); }
  }

  return <main className="flex-1 bg-slate-50">
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <a href="/#/" onClick={onBack} className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:underline">
        <ArrowLeft aria-hidden="true" size={16} />{bn ? 'স্টোরে ফিরুন' : 'Back to store'}
      </a>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0b192c] sm:text-4xl">{title}</h1>
      {!isAdmin ? <section className={card + ' mt-6 max-w-lg'}>
        <p className="mb-4 text-sm">Sign in with an admin account to view this page.</p>
        <button className={primary} onClick={onLogin}>Admin login</button>
      </section> : <>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <nav aria-label={title} className="flex flex-wrap gap-2">
            {sections.map(([key, en, bengali, Icon]) => <button key={key} type="button" aria-pressed={section === key} disabled={busy}
              onClick={() => { if (section !== key) { setData(null); setLoadError(''); setFeedback(null); setSection(key); } }}
              className={button + ' inline-flex items-center gap-2 bg-white aria-pressed:border-emerald-400 aria-pressed:bg-emerald-50 aria-pressed:text-emerald-900'}>
              <Icon aria-hidden="true" size={16} />{bn ? bengali : en}
            </button>)}
          </nav>
          <button className="text-sm font-semibold text-emerald-800 underline" disabled={busy} onClick={() => setRefresh(value => value + 1)}>Refresh</button>
        </div>
        {feedback && <p role={feedback.error ? 'alert' : 'status'} className={'mt-4 text-sm ' + (feedback.error ? 'text-rose-700' : 'text-emerald-800')}>{feedback.message}</p>}
        <div className="mt-5 space-y-3">
          {loadError ? <p role="alert" className={card}>{loadError}</p> : data === null ? <p role="status">Loading…</p> : <>
            {section === 'overview' && <Overview data={data} />}
            {section === 'orders' && <OrderList orders={data} mutate={mutate} busy={busy} onConfirmed={onConfirmed} />}
            {section === 'prints' && data.map(item => <PrintCard key={item._id} item={item} frames={frames} mutate={mutate} busy={busy} />)}
            {section === 'customers' && <Customers data={data} mutate={mutate} busy={busy} />}
            {section === 'coupons' && <Coupons data={data} mutate={mutate} busy={busy} />}
            {section === 'reports' && data.map(report => <article key={report.id} className={card}>
              <h2 className="break-words font-bold">{report.subject}</h2>
              <p className="break-words text-xs text-slate-600">{report.author} · {report.email} · {date(report.createdAt)}</p>
              <p className="my-3 whitespace-pre-wrap break-words text-sm">{report.message}</p>
              <form key={report.status} className="flex flex-wrap items-end gap-2" onSubmit={event => {
                event.preventDefault();
                const status = new FormData(event.currentTarget).get('status');
                mutate(() => API.patch('/reports/' + report.id.trim(), { status }));
              }}>
                <Select label="Report status" name="status" defaultValue={report.status} options={['Open', 'Reviewed', 'Resolved']} />
                <button className={button} disabled={busy}>Save status</button>
              </form>
            </article>)}
            {['prints','customers','reports'].includes(section) && data.length === 0 && <p className={card}>No records yet.</p>}
          </>}
        </div>
      </>}
    </div>
  </main>;
}
