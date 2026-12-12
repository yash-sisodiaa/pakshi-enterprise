import Link from 'next/link';
import { Header } from '@/components/storefront/Header';
import { Footer } from '@/components/storefront/Footer';
import { Button } from '@/components/ui/Button';

export const metadata = {
  title: 'My Wishlist | Pakshi',
};

export default function WishlistPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-16 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-[#a8874c] mb-2">Saved Pieces</p>
        <h1 className="text-3xl font-serif font-light text-[#1e1e1e] mb-4">Your Wishlist</h1>
        <p className="text-sm text-[#5c5852] mb-8">
          Sign in to sync your favourite jewellery pieces across devices.
        </p>
        <Link href="/products">
          <Button variant="primary">Explore Jewellery</Button>
        </Link>
      </main>
      <Footer />
    </div>
  );
}
