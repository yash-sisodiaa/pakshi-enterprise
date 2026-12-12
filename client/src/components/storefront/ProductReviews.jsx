'use client';

import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export function ProductReviews({ productId }) {
  const [reviews, setReviews] = useState([]);
  const [summary, setSummary] = useState({ averageRating: 0, totalReviews: 0 });
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    fetch(`${API_BASE}/api/operations/reviews/${productId}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) {
          setReviews(data.reviews || []);
          setSummary(data.summary || { averageRating: 0, totalReviews: 0 });
        }
      })
      .catch(() => {});
  }, [productId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMsg('');
    try {
      const res = await fetch(`${API_BASE}/api/operations/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ productId, rating: Number(rating), title, comment }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Please sign in to submit a review.');
      }
      setReviews([data.review, ...reviews]);
      setTitle('');
      setComment('');
      setStatusMsg('Thank you! Your review has been published.');
    } catch (err) {
      setStatusMsg(err.message);
    }
  };

  return (
    <section className="mt-16 pt-12 border-t border-[#1e1e1e]/10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#a8874c] mb-1">
            Customer Feedback
          </p>
          <h2 className="text-2xl font-serif font-light text-[#1e1e1e]">
            Reviews &amp; Ratings
          </h2>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Star className="w-4 h-4 fill-[#c9a96e] text-[#c9a96e]" />
          <span className="font-semibold">{summary.averageRating || 'New'}</span>
          <span className="text-[#5c5852]">({summary.totalReviews} verified reviews)</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl border border-[#1e1e1e]/10 space-y-4 h-fit">
          <h3 className="font-serif text-lg text-[#1e1e1e]">Write a Review</h3>
          <div>
            <label className="block text-xs text-[#5c5852] mb-1">Rating</label>
            <select
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
            >
              <option value={5}>5 Stars — Loved It</option>
              <option value={4}>4 Stars — Very Good</option>
              <option value={3}>3 Stars — Good</option>
              <option value={2}>2 Stars — Fair</option>
              <option value={1}>1 Star — Poor</option>
            </select>
          </div>
          <input
            type="text"
            placeholder="Review Headline (optional)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
          />
          <textarea
            rows={3}
            placeholder="Share your experience with this piece..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            required
            minLength={5}
            className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
          />
          {statusMsg && <p className="text-xs text-[#a8874c]">{statusMsg}</p>}
          <Button type="submit" variant="primary" className="w-full">
            Submit Review
          </Button>
        </form>

        <div className="lg:col-span-2 space-y-4">
          {reviews.length === 0 ? (
            <div className="bg-white p-8 rounded-xl border border-[#1e1e1e]/8 text-center text-sm text-[#5c5852]">
              No reviews yet. Be the first verified customer to review this piece!
            </div>
          ) : (
            reviews.map((rev) => (
              <div key={rev.id} className="bg-white p-5 rounded-xl border border-[#1e1e1e]/8">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-[#1e1e1e]">{rev.userName}</span>
                    {rev.isVerifiedPurchase && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                        Verified Buyer
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-[#a8874c] font-medium">{rev.rating} ★</span>
                </div>
                {rev.title && <p className="text-sm font-medium text-[#1e1e1e] mb-1">{rev.title}</p>}
                <p className="text-sm text-[#5c5852]">{rev.comment}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
