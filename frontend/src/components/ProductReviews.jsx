import { useEffect, useState } from 'react';
import API from '../api';

const maxImageBytes = 3 * 1024 * 1024;
const fieldStyle = 'mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm';
const buttonStyle = 'rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-60';

export default function ProductReviews({ productId, user, onLogin, lang }) {
  const [reviews, setReviews] = useState(null);
  const [loadError, setLoadError] = useState(false);
  const [body, setBody] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [imageTooLarge, setImageTooLarge] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [posted, setPosted] = useState(false);
  const path = '/stickers/' + encodeURIComponent(productId) + '/reviews';
  const bn = lang === 'bn';

  useEffect(() => {
    const controller = new AbortController();
    API.get(path, { signal: controller.signal })
      .then(({ data }) => setReviews(data.reviews))
      .catch(() => {
        if (!controller.signal.aborted) setLoadError(true);
      });
    return () => controller.abort();
  }, [path]);

  async function submit(event) {
    event.preventDefault();
    if (submitting || !body.trim()) return;
    const form = event.currentTarget;
    const fields = new FormData();
    fields.append('body', body.trim());
    const file = form.elements.image.files[0];
    if (file?.size > maxImageBytes) {
      setImageTooLarge(true);
      return;
    }
    if (file) fields.append('image', file);

    setSubmitting(true);
    setSubmitError('');
    setPosted(false);
    try {
      const { data } = await API.post(path, fields);
      setReviews(existing => [data.review, ...(existing || []).filter(review => review.id !== data.review.id)]);
      setBody('');
      form.reset();
      setPosted(true);
    } catch (error) {
      setSubmitError(error.response?.data?.message || (bn ? 'রিভিউ সেভ করা যায়নি।' : 'Could not post your review.'));
    } finally {
      setSubmitting(false);
    }
  }

  const apiBase = new URL(API.defaults.baseURL.replace(/\/$/, '') + '/', window.location.origin);
  const dateFormat = new Intl.DateTimeFormat(bn ? 'bn-BD' : 'en-BD', { dateStyle: 'medium' });

  return (
    <section aria-labelledby="product-reviews" className="mt-10 border-t border-slate-200 pt-7 sm:mt-14">
      <h2 id="product-reviews" className="text-2xl font-extrabold text-[#0b192c]">
        {bn ? 'পণ্যের রিভিউ' : 'Product reviews'}
        {reviews && <span className="ml-2 text-base font-semibold text-slate-500">({reviews.length})</span>}
      </h2>
      <div className="mt-5 grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_minmax(16rem,0.75fr)]">
        <div>
          {loadError ? (
            <p role="alert" className="text-sm text-rose-700">{bn ? 'রিভিউ লোড করা যায়নি।' : 'Could not load reviews.'}</p>
          ) : reviews === null ? (
            <p role="status" className="text-sm text-slate-600">{bn ? 'রিভিউ লোড হচ্ছে…' : 'Loading reviews…'}</p>
          ) : reviews.length === 0 ? (
            <p className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
              {bn ? 'এই পণ্যের জন্য এখনো কোনো রিভিউ নেই।' : 'There are no reviews for this product yet.'}
            </p>
          ) : (
            <ul className="space-y-3">
              {reviews.map(review => (
                <li key={review.id} className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="break-words text-sm font-bold">{review.author}</p>
                    <time dateTime={review.createdAt} className="text-xs text-slate-500">
                      {dateFormat.format(new Date(review.createdAt))}
                    </time>
                  </div>
                  <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-700">{review.body}</p>
                  {review.hasImage && (
                    <img loading="lazy" src={new URL(path.slice(1) + '/' + encodeURIComponent(review.id) + '/image', apiBase).href}
                      alt={bn ? 'রিভিউয়ের ছবি' : 'Review photo'}
                      className="mt-3 max-h-56 max-w-full rounded-lg border border-slate-200 object-contain" />
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
          <h3 className="font-bold text-[#0b192c]">{bn ? 'রিভিউ লিখুন' : 'Write a review'}</h3>
          {user ? (
            <form onSubmit={submit} className="mt-3 space-y-4">
              <label className="block text-sm font-semibold">
                {bn ? 'আপনার রিভিউ' : 'Your review'}
                <textarea value={body} onChange={event => setBody(event.target.value)} required maxLength={2000}
                  rows={4} className={fieldStyle + ' resize-y'} />
              </label>
              <label className="block text-sm font-semibold">
                {bn ? 'ছবি (ঐচ্ছিক)' : 'Photo (optional)'}
                <input name="image" type="file" accept="image/jpeg,image/png,image/webp"
                  aria-invalid={imageTooLarge || undefined}
                  aria-describedby={imageTooLarge ? 'review-photo-hint review-photo-error' : 'review-photo-hint'}
                  onChange={event => {
                    setImageTooLarge(event.target.files[0]?.size > maxImageBytes);
                    setSubmitError('');
                    setPosted(false);
                  }}
                  className={fieldStyle + ' cursor-pointer transition-colors hover:border-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 file:mr-2 file:cursor-pointer file:rounded-md file:border-0 file:bg-emerald-50 file:px-3 file:py-1.5 file:font-semibold file:text-emerald-800 file:transition-colors hover:file:bg-emerald-700 hover:file:text-white'}
                />
                <span id="review-photo-hint" className="mt-1 block text-xs font-normal text-slate-500">
                  {bn ? 'JPG, PNG বা WebP · সর্বোচ্চ ৩ এমবি' : 'JPG, PNG or WebP · Up to 3 MB'}
                </span>
              </label>
              {imageTooLarge && (
                <p id="review-photo-error" role="alert" className="text-sm text-rose-700">
                  {bn ? 'ছবির আকার সর্বোচ্চ ৩ এমবি হতে হবে।' : 'The image must be 3 MB or smaller.'}
                </p>
              )}
              {submitError && <p role="alert" className="text-sm text-rose-700">{submitError}</p>}
              {posted && <p role="status" className="text-sm text-emerald-800">{bn ? 'রিভিউ প্রকাশিত হয়েছে।' : 'Review posted.'}</p>}
              <button type="submit" disabled={submitting || imageTooLarge || !body.trim() || reviews === null} className={buttonStyle}>
                {submitting ? (bn ? 'পোস্ট হচ্ছে…' : 'Posting…') : (bn ? 'রিভিউ পোস্ট করুন' : 'Post review')}
              </button>
            </form>
          ) : (
            <button type="button" onClick={onLogin} className={buttonStyle + ' mt-3'}>
              {bn ? 'রিভিউ দিতে লগইন করুন' : 'Log in to review'}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
