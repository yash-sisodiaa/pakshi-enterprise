'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Trash2 } from 'lucide-react';
import { Header } from '@/components/storefront/Header';
import { Footer } from '@/components/storefront/Footer';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState('');

  const shipping = subtotal >= 999 || subtotal === 0 ? 0 : 79;
  const taxable = Math.max(0, subtotal - discount);
  const tax = Math.round(taxable * 0.03 * 100) / 100;
  const grandTotal = Math.round((taxable + shipping + tax) * 100) / 100;

  const applyCoupon = (e) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (code === 'PAKSHI10' && subtotal >= 999) {
      const disc = Math.min(Math.round(subtotal * 0.1), 500);
      setDiscount(disc);
      setCouponMsg(`Coupon PAKSHI10 applied (-₹${disc})`);
    } else if (code === 'PAKSHI10') {
      setDiscount(0);
      setCouponMsg('Minimum order of ₹999 required for PAKSHI10');
    } else {
      setDiscount(0);
      setCouponMsg('Invalid or expired coupon code');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-serif text-3xl text-[#1e1e1e] mb-8">Shopping Bag</h1>

        {items.length === 0 ? (
          <div className="bg-white rounded-xl border border-[#1e1e1e]/8 p-12 text-center">
            <p className="font-serif text-xl text-[#1e1e1e] mb-2">Your bag is empty</p>
            <p className="text-sm text-[#5c5852] mb-6">
              Explore our handcrafted earrings, necklaces, and festive sets.
            </p>
            <Link href="/products">
              <Button variant="primary">Explore Collection</Button>
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId}`}
                  className="bg-white p-4 rounded-xl border border-[#1e1e1e]/8 flex gap-4 items-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-24 object-cover rounded-lg bg-[#efeae2]"
                  />
                  <div className="flex-1 min-w-0">
                    <Link href={`/products/${item.slug}`} className="font-serif text-lg text-[#1e1e1e] hover:text-[#a8874c]">
                      {item.name}
                    </Link>
                    {item.variantName && (
                      <p className="text-xs text-[#5c5852]">{item.variantName}</p>
                    )}
                    <p className="text-sm font-semibold mt-1">
                      ₹{item.sellingPrice.toLocaleString('en-IN')}
                    </p>
                  </div>

                  <div className="flex items-center border border-[#1e1e1e]/20 rounded-md">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                      className="px-2.5 py-1 text-sm"
                    >
                      −
                    </button>
                    <span className="px-3 py-1 text-sm">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                      className="px-2.5 py-1 text-sm"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(item.productId, item.variantId)}
                    aria-label="Remove item"
                    className="p-2 text-[#5c5852] hover:text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-white p-6 rounded-xl border border-[#1e1e1e]/10 h-fit space-y-5">
              <h2 className="font-serif text-xl text-[#1e1e1e]">Order Summary</h2>

              <form onSubmit={applyCoupon} className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Coupon code (e.g. PAKSHI10)"
                  className="flex-1 px-3 py-2 text-xs border border-[#1e1e1e]/20 rounded-md uppercase"
                />
                <Button type="submit" variant="outline" size="sm">Apply</Button>
              </form>
              {couponMsg && <p className="text-xs text-[#a8874c]">{couponMsg}</p>}

              <div className="space-y-2 text-sm border-t border-[#1e1e1e]/10 pt-4">
                <div className="flex justify-between">
                  <span className="text-[#5c5852]">Subtotal</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Coupon Discount</span>
                    <span>-₹{discount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#5c5852]">Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5c5852]">GST (3%)</span>
                  <span>₹{tax.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between font-semibold text-base border-t border-[#1e1e1e]/10 pt-3">
                  <span>Total Payable</span>
                  <span>₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <Link href="/checkout" className="block">
                <Button variant="primary" size="lg" className="w-full">
                  Proceed to Checkout
                </Button>
              </Link>
              <p className="text-[11px] text-center text-[#5c5852]">
                Prepaid orders only (UPI, Cards, NetBanking). Login required at checkout.
              </p>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
