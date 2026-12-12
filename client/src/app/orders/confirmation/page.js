import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { Header } from '@/components/storefront/Header';
import { Footer } from '@/components/storefront/Footer';
import { Button } from '@/components/ui/Button';

export const metadata = {
  title: 'Order Confirmed | Pakshi',
};

export default async function OrderConfirmationPage({ searchParams }) {
  const params = await searchParams;
  const orderNumber = params?.order || 'PK-CONFIRMED';

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-xl w-full mx-auto px-4 py-20 text-center">
        <div className="bg-white p-10 rounded-2xl border border-[#1e1e1e]/10 shadow-sm">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
          <p className="text-xs uppercase tracking-[0.25em] text-[#a8874c] mb-2">
            Prepaid Payment Verified
          </p>
          <h1 className="font-serif text-3xl text-[#1e1e1e] mb-3">
            Thank You For Your Order
          </h1>
          <p className="text-sm text-[#5c5852] mb-6">
            Order <strong>#{orderNumber}</strong> has been confirmed. You will receive an email confirmation shortly.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/products">
              <Button variant="primary">Continue Shopping</Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline">Need Help?</Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
