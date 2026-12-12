import Link from 'next/link';
import { Sparkles, ShieldCheck, Truck, Award } from 'lucide-react';
import { Header } from '@/components/storefront/Header';
import { Footer } from '@/components/storefront/Footer';
import { ProductCard } from '@/components/storefront/ProductCard';
import { Button } from '@/components/ui/Button';
import { CATEGORIES, SAMPLE_PRODUCTS } from '@/services/catalog';

export default function HomePage() {
  const bestSellers = SAMPLE_PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);
  const newArrivals = SAMPLE_PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Banner */}
        <section className="relative bg-[#efeae2] overflow-hidden border-b border-[#1e1e1e]/8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#a8874c] mb-4 font-medium">
                The Heritage Edit · 2026
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-light text-[#1e1e1e] leading-[1.1] mb-6">
                Adornments Crafted for Every Celebration
              </h1>
              <p className="text-base text-[#5c5852] max-w-lg mb-8 leading-relaxed">
                Discover Pakshi&apos;s curated collection of 22K gold-plated kundan, polki, and anti-tarnish demi-fine jewellery — handcrafted in India.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/products">
                  <Button variant="primary" size="lg">Shop Collection</Button>
                </Link>
                <Link href="/products?category=jewellery-sets">
                  <Button variant="outline" size="lg">Bridal &amp; Festive</Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-[#c9a96e]/30">
                <img
                  src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80"
                  alt="Pakshi Fine Artificial Jewellery"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="hidden sm:block absolute -bottom-5 -left-5 bg-white/95 backdrop-blur px-5 py-3.5 rounded-xl shadow-md border border-[#1e1e1e]/10">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#a8874c]">Artisan Crafted</p>
                <p className="font-serif text-base text-[#1e1e1e]">22K Matte Gold Finish</p>
              </div>
            </div>
          </div>
        </section>

        {/* Brand Promise Strip */}
        <section className="bg-white border-b border-[#1e1e1e]/8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Award, title: '22K Gold Plated', sub: 'Heirloom-grade finish' },
              { icon: Sparkles, title: 'Anti-Tarnish', sub: 'Long-lasting brilliance' },
              { icon: ShieldCheck, title: 'Skin Friendly', sub: 'Nickel & lead free' },
              { icon: Truck, title: 'Insured Delivery', sub: 'Free above ₹999' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div className="p-2.5 rounded-full bg-[#efeae2] text-[#a8874c]">
                  <item.icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#1e1e1e]">{item.title}</p>
                  <p className="text-[11px] text-[#5c5852]">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Collections */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="text-xs uppercase tracking-[0.25em] text-[#a8874c] mb-2">Signature Edits</p>
            <h2 className="text-3xl font-serif font-light text-[#1e1e1e]">
              Curated Collections
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'The Bridal Edit',
                sub: 'Regal Kundan & Polki Sets',
                href: '/products?category=jewellery-sets',
                img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
              },
              {
                title: 'Festive Chandbalis',
                sub: 'Statement Earrings for Sangeet & Diwali',
                href: '/products?category=earrings',
                img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
              },
              {
                title: 'Everyday Demi-Fine',
                sub: 'Minimal Rings & Tennis Bracelets',
                href: '/products?category=rings',
                img: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
              },
            ].map((col, idx) => (
              <Link
                key={idx}
                href={col.href}
                className="group relative aspect-[4/5] rounded-xl overflow-hidden shadow-sm"
              >
                <img
                  src={col.img}
                  alt={col.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent flex flex-col justify-end p-6 text-white">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#c9a96e] mb-1">Explore</p>
                  <h3 className="font-serif text-2xl font-light">{col.title}</h3>
                  <p className="text-xs text-white/80 mt-1">{col.sub}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Shop by Category */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#a8874c] mb-1">Browse</p>
              <h2 className="text-2xl sm:text-3xl font-serif font-light text-[#1e1e1e]">
                Shop by Category
              </h2>
            </div>
            <Link href="/products" className="text-sm text-[#a8874c] hover:underline">
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.slug}`}
                className="group p-6 bg-white rounded-xl border border-[#1e1e1e]/8 hover:border-[#c9a96e] hover:shadow-sm transition-all text-center"
              >
                <h3 className="font-serif text-lg text-[#1e1e1e] group-hover:text-[#a8874c] transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-[#5c5852] mt-1 line-clamp-1">{cat.description}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Best Sellers */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#a8874c] mb-1">Most Loved</p>
              <h2 className="text-2xl sm:text-3xl font-serif font-light text-[#1e1e1e]">
                Best-Selling Pieces
              </h2>
            </div>
            <Link href="/products?sort=featured" className="text-sm text-[#a8874c] hover:underline">
              Explore →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* New Arrivals */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#a8874c] mb-1">Fresh In</p>
              <h2 className="text-2xl sm:text-3xl font-serif font-light text-[#1e1e1e]">
                New Arrivals
              </h2>
            </div>
            <Link href="/products?sort=newest" className="text-sm text-[#a8874c] hover:underline">
              Shop New →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-[#efeae2]/60 py-16 mt-8 border-t border-[#1e1e1e]/8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-[#a8874c] mb-2">
              Client Stories
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif font-light text-[#1e1e1e] mb-10">
              Loved Across India
            </h2>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              {[
                {
                  quote: 'The Aaradhya Chandbalis looked like real 22K gold at my sister’s sangeet. So lightweight!',
                  author: 'Ananya Sharma, Jaipur',
                },
                {
                  quote: 'Packaging felt like a luxury boutique and delivery to Mumbai arrived in 3 days.',
                  author: 'Rhea Kapoor, Mumbai',
                },
                {
                  quote: 'My go-to brand for anti-tarnish office rings and festive chokers.',
                  author: 'Meenakshi Iyer, Bengaluru',
                },
              ].map((t, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl border border-[#1e1e1e]/8">
                  <p className="text-sm text-[#1e1e1e]/85 italic mb-4">&ldquo;{t.quote}&rdquo;</p>
                  <p className="text-xs font-medium text-[#a8874c]">{t.author}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
