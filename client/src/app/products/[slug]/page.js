'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/storefront/Header';
import { Footer } from '@/components/storefront/Footer';
import { ProductCard } from '@/components/storefront/ProductCard';
import { ProductReviews } from '@/components/storefront/ProductReviews';
import { Button } from '@/components/ui/Button';
import { getProductBySlug, getDiscountPercent, SAMPLE_PRODUCTS } from '@/services/catalog';
import { useCart } from '@/context/CartContext';
import { Heart, ShieldCheck, Truck, CheckCircle2 } from 'lucide-react';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addItem } = useCart();
  const product = getProductBySlug(params?.slug);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState('');
  const [deliveryMsg, setDeliveryMsg] = useState('');
  const [addedMsg, setAddedMsg] = useState('');

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center py-20 px-4 text-center">
          <h1 className="text-2xl font-serif mb-2">Product Not Found</h1>
          <p className="text-sm text-[#5c5852] mb-6">This jewellery piece may have been moved or sold out.</p>
          <Link href="/products">
            <Button variant="primary">Back to Collection</Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const discount = getDiscountPercent(product.sellingPrice, product.originalPrice);
  const related = SAMPLE_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const checkPincode = (e) => {
    e.preventDefault();
    if (/^[1-9][0-9]{5}$/.test(pincode)) {
      setDeliveryMsg(`Estimated delivery to ${pincode} in 3–5 business days (Prepaid only).`);
    } else {
      setDeliveryMsg('Please enter a valid 6-digit Indian PIN code.');
    }
  };

  const handleAddToCart = () => {
    const variant = product.variants?.[selectedVariant] || null;
    addItem(product, variant, quantity);
    setAddedMsg(`Added ${quantity} × ${product.name} to your bag.`);
    setTimeout(() => setAddedMsg(''), 3000);
  };

  const handleBuyNow = () => {
    const variant = product.variants?.[selectedVariant] || null;
    addItem(product, variant, quantity);
    router.push('/checkout');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <nav className="text-xs text-[#5c5852] mb-6 flex gap-2">
          <Link href="/" className="hover:text-[#1e1e1e]">Home</Link>
          <span>/</span>
          <Link href={`/products?category=${product.categorySlug}`} className="hover:text-[#1e1e1e]">
            {product.categoryName}
          </Link>
          <span>/</span>
          <span className="text-[#1e1e1e]">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Images */}
          <div className="space-y-4">
            <div className="aspect-[4/5] bg-[#efeae2]/50 rounded-xl overflow-hidden border border-[#1e1e1e]/8">
              <img
                src={product.images[selectedImage] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    className={`w-20 h-24 rounded-md overflow-hidden border-2 ${
                      selectedImage === idx ? 'border-[#c9a96e]' : 'border-transparent'
                    }`}
                  >
                    <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#a8874c] mb-2">
              {product.categoryName} · SKU: {product.sku}
            </p>
            <h1 className="text-3xl font-serif font-light text-[#1e1e1e] mb-4">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-2xl font-semibold text-[#1e1e1e]">
                ₹{product.sellingPrice.toLocaleString('en-IN')}
              </span>
              {product.originalPrice > product.sellingPrice && (
                <>
                  <span className="text-base text-[#5c5852] line-through">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs font-medium bg-[#efeae2] text-[#a8874c] px-2 py-0.5 rounded">
                    Save {discount}%
                  </span>
                </>
              )}
            </div>

            <p className="text-sm text-[#5c5852] leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Variants */}
            {product.variants?.length > 0 && (
              <div className="mb-6">
                <p className="text-xs uppercase tracking-wider text-[#1e1e1e] mb-2">
                  Finish / Variant
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v, idx) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariant(idx)}
                      className={`px-4 py-2 text-xs rounded-md border transition-colors ${
                        selectedVariant === idx
                          ? 'border-[#1e1e1e] bg-[#1e1e1e] text-white'
                          : 'border-[#1e1e1e]/20 text-[#1e1e1e] hover:border-[#c9a96e]'
                      }`}
                    >
                      {v.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Actions */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <div className="flex items-center border border-[#1e1e1e]/20 rounded-md">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-sm"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="px-4 py-2 text-sm font-medium">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 text-sm"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <Button
                variant="primary"
                size="lg"
                disabled={!product.inStock}
                onClick={handleAddToCart}
                className="flex-1"
              >
                {product.inStock ? 'Add to Bag' : 'Out of Stock'}
              </Button>

              <Button
                variant="gold"
                size="lg"
                disabled={!product.inStock}
                onClick={handleBuyNow}
                className="flex-1"
              >
                Buy Now
              </Button>

              <Button variant="outline" size="lg" aria-label="Add to Wishlist">
                <Heart className="w-5 h-5" />
              </Button>
            </div>

            {addedMsg && (
              <div className="mb-6 p-3 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                {addedMsg}
              </div>
            )}

            {/* PIN Code Serviceability */}
            <form onSubmit={checkPincode} className="p-4 bg-[#efeae2]/50 rounded-lg mb-6">
              <label className="block text-xs uppercase tracking-wider text-[#1e1e1e] mb-2">
                Check Delivery Estimate
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter 6-digit PIN code"
                  className="flex-1 px-3 py-2 text-sm bg-white border border-[#1e1e1e]/15 rounded-md focus:outline-none focus:border-[#c9a96e]"
                />
                <Button type="submit" variant="outline" size="sm">Check</Button>
              </div>
              {deliveryMsg && <p className="text-xs text-[#5c5852] mt-2">{deliveryMsg}</p>}
            </form>

            {/* Specifications */}
            <div className="border-t border-[#1e1e1e]/10 pt-6 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[#5c5852]">Material</span>
                <span className="font-medium">{product.material}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5c5852]">Plating</span>
                <span className="font-medium">{product.plating}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5c5852]">Occasion</span>
                <span className="font-medium">{product.occasion}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5c5852]">Weight</span>
                <span className="font-medium">{product.weightGrams}g</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 text-xs text-[#5c5852]">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#a8874c]" />
                <span>Free shipping above ₹999</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#a8874c]" />
                <span>Secure Prepaid Checkout</span>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        <ProductReviews productId={product.id} />

        {/* Related Products */}
        <section className="mt-20">
          <h2 className="text-2xl font-serif font-light text-[#1e1e1e] mb-6">
            You May Also Like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
