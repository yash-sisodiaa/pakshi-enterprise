import Link from 'next/link';
import { Award, Sparkles, ShieldCheck, Gift, ArrowRight } from 'lucide-react';
import { Header } from '@/components/storefront/Header';
import { Footer } from '@/components/storefront/Footer';
import { ProductCard } from '@/components/storefront/ProductCard';
import { CATEGORIES, SAMPLE_PRODUCTS } from '@/services/catalog';

const CATEGORY_FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80';

function getCategoryImage(slug) {
  const match = SAMPLE_PRODUCTS.find((p) => p.categorySlug === slug);
  return match?.images?.[0] || CATEGORY_FALLBACK_IMAGE;
}

export default function HomePage() {
  const bestSellers = SAMPLE_PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);
  const newArrivals = SAMPLE_PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);
  const curatedCategories = CATEGORIES.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2]">
      <Header />

      <main className="flex-1">
        {/* Royal Ivory & Peacock Emerald Hero */}
        <section className="relative bg-gradient-to-b from-[#f3ece1] to-[#faf7f2] border-b border-[#e7dfd3] overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <p className="atelier-kicker mb-4">The Heritage Atelier · 2026</p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-serif font-light text-[#1c1917] leading-[1.08] mb-6">
                Heirloom Poetry in 22K Gold &amp; Kundan
              </h1>
              <p className="text-sm sm:text-base text-[#6e655d] max-w-lg mb-8 leading-relaxed">
                Thoughtfully handcrafted Indian ethnic and anti-tarnish demi-fine jewellery — sculpted for weddings, festive evenings, and effortless everyday grace.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.18em] font-medium bg-[#113832] text-[#e6d5b1] hover:bg-[#0b2823] transition-colors"
                >
                  Explore Collection <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/products?category=jewellery-sets"
                  className="inline-flex items-center px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.18em] font-medium border border-[#b89146] text-[#1c1917] hover:bg-[#f3ece1] transition-colors"
                >
                  Bridal &amp; Trousseau
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="aspect-[4/5] rounded-t-[200px] rounded-b-2xl overflow-hidden border-2 border-[#b89146]/40 shadow-2xl bg-[#f3ece1]">
                  <img
                    src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=80"
                    alt="Pakshi Fine Artificial Jewellery"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="hidden sm:block absolute -bottom-4 -left-6 bg-[#fffdf9] px-5 py-3.5 rounded-xl shadow-lg border border-[#e7dfd3]">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#b89146]">Artisan Crafted</p>
                  <p className="font-serif text-lg text-[#1c1917]">22K Matte Gold Finish</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Category Strip with Real Product Thumbnails */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-[#e7dfd3]">
          <div className="flex items-center gap-6 sm:gap-8 overflow-x-auto pb-2 justify-start lg:justify-center">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.slug}`}
                className="group flex flex-col items-center shrink-0 w-20 sm:w-24 text-center"
              >
                <div className="w-20 h-20 sm:w-22 sm:h-22 rounded-full p-0.5 border-2 border-[#e7dfd3] group-hover:border-[#b89146] transition-colors mb-2.5">
                  <img
                    src={getCategoryImage(cat.slug)}
                    alt={cat.name}
                    className="w-full h-full rounded-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <span className="text-xs font-serif tracking-wide text-[#1c1917] group-hover:text-[#113832] transition-colors line-clamp-1">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Curated Collections (Arched Architectural Cards) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-10">
            <p className="atelier-kicker mb-2">Signature Edits</p>
            <h2 className="atelier-heading text-3xl sm:text-4xl">Curated For Every Occasion</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {curatedCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.slug}`}
                className="group flex flex-col items-center text-center"
              >
                <div className="w-full aspect-[4/5] rounded-t-[160px] rounded-b-xl overflow-hidden border border-[#e7dfd3] group-hover:border-[#b89146] bg-[#f3ece1] mb-4 transition-colors">
                  <img
                    src={getCategoryImage(cat.slug)}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-serif text-xl text-[#1c1917] group-hover:text-[#113832] transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-[#6e655d] mt-1 max-w-xs">{cat.description}</p>
                <span className="mt-2.5 inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] text-[#b89146] font-medium">
                  Discover <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Our Best Sellers */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-[#e7dfd3]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="atelier-kicker mb-2">Most Adored</p>
              <h2 className="atelier-heading text-3xl sm:text-4xl">Atelier Best Sellers</h2>
            </div>
            <Link
              href="/products?sort=bestseller"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#113832] font-medium hover:text-[#b89146] transition-colors"
            >
              View All Best Sellers <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Peacock Emerald Brand Craft Story Band */}
        <section className="bg-[#113832] text-[#faf7f2] py-16 border-y border-[#b89146]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#e6d5b1] mb-3">
                The Pakshi Standard
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-white">
                Designed Like Fine Jewellery, Crafted for Everyday Joy
              </h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {[
                {
                  icon: Award,
                  title: '22K Micro-Plating',
                  desc: 'Rich heirloom gold lustre applied over precision-cast brass.',
                },
                {
                  icon: Sparkles,
                  title: 'Anti-Tarnish Seal',
                  desc: 'Protective lacquer barrier resists humidity and daily wear.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Nickel & Lead Free',
                  desc: 'Featherlight and gentle on sensitive skin from morning to midnight.',
                },
                {
                  icon: Gift,
                  title: 'Keepsake Packaging',
                  desc: 'Every order arrives in a velvet-lined Pakshi gift box.',
                },
              ].map((pillar, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-xl bg-[#0b2823]/70 border border-[#b89146]/25 text-center"
                >
                  <div className="w-10 h-10 rounded-full bg-[#113832] border border-[#b89146]/50 text-[#e6d5b1] flex items-center justify-center mx-auto mb-4">
                    <pillar.icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-lg text-[#e6d5b1] mb-1.5">{pillar.title}</h3>
                  <p className="text-xs text-[#faf7f2]/75 leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* New Arrivals */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-10">
            <p className="atelier-kicker mb-2">Fresh From The Studio</p>
            <h2 className="atelier-heading text-3xl sm:text-4xl">New Arrivals</h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/products"
              className="inline-block px-9 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-medium bg-[#113832] text-[#e6d5b1] hover:bg-[#0b2823] transition-colors"
            >
              Browse Full Catalogue
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
