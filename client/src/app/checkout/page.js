'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Script from 'next/script';
import { Header } from '@/components/storefront/Header';
import { Footer } from '@/components/storefront/Footer';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/context/CartContext';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [user, setUser] = useState(null);
  const [paying, setPaying] = useState(false);
  const [address, setAddress] = useState({
    fullName: '',
    email: '',
    phone: '',
    line1: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    fetch('/api/auth/get-session')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data?.user) {
          router.replace('/account?redirect=/checkout');
        } else {
          setUser(data.user);
          setAddress((prev) => ({
            ...prev,
            fullName: data.user.name || '',
            email: data.user.email || '',
          }));
        }
      })
      .catch(() => {
        router.replace('/account?redirect=/checkout');
      })
      .finally(() => setCheckingAuth(false));
  }, [router]);

  const shipping = subtotal >= 999 || subtotal === 0 ? 0 : 79;
  const tax = Math.round(subtotal * 0.03 * 100) / 100;
  const grandTotal = Math.round((subtotal + shipping + tax) * 100) / 100;

  const handleProceedPayment = async (e) => {
    e.preventDefault();
    setStatusMsg('');
    if (!/^[1-9][0-9]{5}$/.test(address.pincode)) {
      setStatusMsg('Please enter a valid 6-digit Indian PIN code.');
      return;
    }

    setPaying(true);
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
      const orderRes = await fetch(`${apiBase}/api/checkout/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          items: items.map((i) => ({ productId: i.productId, variantId: i.variantId, quantity: i.quantity })),
          address,
          paymentMethod: 'PREPAID',
        }),
      });
      const orderData = await orderRes.json().catch(() => ({}));
      if (!orderRes.ok) {
        throw new Error(orderData.error || 'Could not initiate order');
      }

      const payRes = await fetch(`${apiBase}/api/payments/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          orderNumber: orderData.order.orderNumber,
          amount: orderData.order.grandTotal,
        }),
      });
      const payData = await payRes.json().catch(() => ({}));
      if (!payRes.ok) {
        throw new Error(payData.error || 'Could not create Razorpay order');
      }

      if (!payData.keyId || typeof window.Razorpay === 'undefined') {
        setStatusMsg(
          `Order ${orderData.order.orderNumber} created in Razorpay test/mock mode (add RAZORPAY_KEY_ID in .env to launch live modal).`
        );
        return;
      }

      const rzp = new window.Razorpay({
        key: payData.keyId,
        amount: payData.razorpayOrder.amount,
        currency: 'INR',
        name: 'Pakshi Jewellery',
        description: `Order #${orderData.order.orderNumber}`,
        order_id: payData.razorpayOrder.id,
        prefill: { name: address.fullName, email: address.email, contact: address.phone },
        handler: async (response) => {
          const verifyRes = await fetch(`${apiBase}/api/payments/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            }),
          });
          if (verifyRes.ok) {
            clearCart();
            router.push(`/orders/confirmation?order=${orderData.order.orderNumber}`);
          } else {
            setStatusMsg('Payment verification failed. Please contact support or retry.');
          }
        },
      });
      rzp.on('payment.failed', () => {
        setStatusMsg('Payment failed. No amount was captured — you can retry safely.');
      });
      rzp.open();
    } catch (err) {
      setStatusMsg(err.message || 'Payment initiation failed.');
    } finally {
      setPaying(false);
    }
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-20 text-sm text-[#5c5852]">
          Verifying your account session...
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <Header />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-serif text-3xl text-[#1e1e1e]">Secure Prepaid Checkout</h1>
          {user && (
            <span className="text-xs text-[#5c5852]">Signed in as {user.email}</span>
          )}
        </div>

        {items.length === 0 ? (
          <div className="bg-white p-10 rounded-xl border border-[#1e1e1e]/8 text-center">
            <p className="text-sm text-[#5c5852] mb-4">Your bag is empty.</p>
            <Link href="/products">
              <Button variant="primary">Shop Jewellery</Button>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleProceedPayment} className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-[#1e1e1e]/10 space-y-4">
              <h2 className="font-serif text-xl text-[#1e1e1e]">Shipping Address</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={address.fullName}
                  onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                  required
                  className="px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={address.email}
                  onChange={(e) => setAddress({ ...address, email: e.target.value })}
                  required
                  className="px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
                />
                <input
                  type="tel"
                  placeholder="10-digit Mobile Number"
                  value={address.phone}
                  onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                  required
                  className="px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
                />
                <input
                  type="text"
                  maxLength={6}
                  placeholder="6-digit PIN Code"
                  value={address.pincode}
                  onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                  required
                  className="px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
                />
              </div>
              <input
                type="text"
                placeholder="House No, Street, Landmark"
                value={address.line1}
                onChange={(e) => setAddress({ ...address, line1: e.target.value })}
                required
                className="w-full px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
              />
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="City"
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  required
                  className="px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
                />
                <input
                  type="text"
                  placeholder="State"
                  value={address.state}
                  onChange={(e) => setAddress({ ...address, state: e.target.value })}
                  required
                  className="px-3 py-2 text-sm border border-[#1e1e1e]/20 rounded-md"
                />
              </div>

              {statusMsg && (
                <div className="p-3 rounded-md bg-[#efeae2] text-[#1e1e1e] text-xs">
                  {statusMsg}
                </div>
              )}
            </div>

            <div className="bg-white p-6 rounded-xl border border-[#1e1e1e]/10 h-fit space-y-4">
              <h2 className="font-serif text-xl text-[#1e1e1e]">Order Summary</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#5c5852]">Subtotal ({items.length} items)</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5c5852]">Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5c5852]">GST (3%)</span>
                  <span>₹{tax.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between font-semibold text-base border-t border-[#1e1e1e]/10 pt-3">
                  <span>Final Payable</span>
                  <span>₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-[#efeae2]/60 text-xs text-[#5c5852]">
                Payment Method: <strong>Prepaid Only</strong> (UPI / Cards / NetBanking via Razorpay). Cash on Delivery is not available.
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full" disabled={paying}>
                {paying ? 'Initiating Payment...' : `Pay ₹${grandTotal.toLocaleString('en-IN')}`}
              </Button>
            </div>
          </form>
        )}
      </main>

      <Footer />
    </div>
  );
}
