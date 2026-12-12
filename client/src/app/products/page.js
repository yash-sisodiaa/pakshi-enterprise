import Link from 'next/link';
import { Header } from '@/components/storefront/Header';
import { Footer } from '@/components/storefront/Footer';
import { ProductCard } from '@/components/storefront/ProductCard';
import { CATEGORIES, filterProducts } from '@/services/catalog';

export const metadata = {
  title: 'Shop All Jewellery | Pakshi',
  description: 'Browse Pakshi earrings, necklaces, rings, bangles, bracelets, and bridal sets.',
};

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams;
  const category = params?.category || '';
  const search = params?.search || '';
  const sort = params?.sort || 'featured';
  const inStockOnly = params?.inStock === 'true';

  const products = filterProducts({ category, search, sort, inStockOnly });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 border-b border-[#1e1e1e]/10 pb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#a8874c] mb-1">Collection</p>
            <h1 className="text-3xl font-serif font-light text-[#1e1e1e]">
              {category
                ? CATEGORIES.find((c) => c.slug === category)?.name || 'Jewellery'
                : search
                ? `Search: "${search}"`
                : 'All Jewellery'}
            </h1>
            <p className="text-sm text-[#5c5852] mt-1">{products.length} pieces available</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/products${category ? `?category=${category}&` : '?'}sort=price-asc`}
              className={`px-3 py-1.5 text-xs rounded-full border ${
                sort === 'price-asc' ? 'bg-[#1e1e1e] text-white' : 'border-[#1e1e1e]/20 text-[#1e1e1e]'
              }`}
            >
              Price: Low to High
            </Link>
            <Link
              href={`/products${category ? `?category=${category}&` : '?'}sort=price-desc`}
              className={`px-3 py-1.5 text-xs rounded-full border ${
                sort === 'price-desc' ? 'bg-[#1e1e1e] text-white' : 'border-[#1e1e1e]/20 text-[#1e1e1e]'
              }`}
            >
              Price: High to Low
            </Link>
            <Link
              href={`/products${category ? `?category=${category}&` : '?'}inStock=true`}
              className={`px-3 py-1.5 text-xs rounded-full border ${
                inStockOnly ? 'bg-[#1e1e1e] text-white' : 'border-[#1e1e1e]/20 text-[#1e1e1e]'
              }`}
            >
              In Stock Only
            </Link>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          <Link
            href="/products"
            className={`px-4 py-1.5 text-xs rounded-full border ${
              !category ? 'bg-[#c9a96e] text-[#1e1e1e] border-[#c9a96e] font-medium' : 'border-[#1e1e1e]/15 text-[#5c5852]'
            }`}
          >
            All
          </Link>
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.slug}`}
              className={`px-4 py-1.5 text-xs rounded-full border ${
                category === cat.slug
                  ? 'bg-[#c9a96e] text-[#1e1e1e] border-[#c9a96e] font-medium'
                  : 'border-[#1e1e1e]/15 text-[#5c5852] hover:border-[#c9a96e]'
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>

        {products.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-lg border border-[#1e1e1e]/8">
            <p className="text-lg font-serif text-[#1e1e1e] mb-2">No jewellery pieces found</p>
            <p className="text-sm text-[#5c5852] mb-6">Try clearing your filters or searching another term.</p>
            <Link href="/products" className="text-sm text-[#a8874c] underline">
              Reset Filters
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
