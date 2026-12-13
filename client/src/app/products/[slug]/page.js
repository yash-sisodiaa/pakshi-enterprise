'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/storefront/Header';
import { Footer } from '@/components/storefront/Footer';
import { ProductCard } from '@/components/storefront/ProductCard';
import { ProductReviews } from '@/components/storefront/ProductReviews';
import { getProductBySlug, getDiscountPercent, SAMPLE_PRODUCTS } from '@/services/catalog';
import { useCart } from '@/context/CartContext';
import {
  Share2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ShieldCheck,
  Sparkles,
  Droplets,
  Award,
  Gift,
  CheckCircle2,
  Scale,
} from 'lucide-react';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addItem } = useCart();
  const product = getProductBySlug(params?.slug);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [giftWrap, setGiftWrap] = useState(false);
  const [pincode, setPincode] = useState('');
  const [deliveryMsg, setDeliveryMsg] = useState('');
  const [addedMsg, setAddedMsg] = useState('');
  const [openAccordion, setOpenAccordion] = useState('details');

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-[#faf7f2]">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center py-20 px-4 text-center">
          <h1 className="text-3xl font-serif mb-2 text-[#1c1917]">Piece Not Found</h1>
          <p className="text-sm text-[#6e655d] mb-6">
            This jewellery piece may have been moved or sold out.
          </p>
          <Link
            href="/products"
            className="px-7 py-3 rounded-full text-xs uppercase tracking-[0.18em] bg-[#113832] text-[#e6d5b1]"
          >
            Back to Collection
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const discount = getDiscountPercent(product.sellingPrice, product.originalPrice);
  const related = SAMPLE_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);
  const images = product.images?.length ? product.images : [''];

  const prevImage = () => setSelectedImage((i) => (i === 0 ? images.length - 1 : i - 1));
  const nextImage = () => setSelectedImage((i) => (i === images.length - 1 ? 0 : i + 1));

  const checkPincode = (e) => {
    e.preventDefault();
    if (/^[1-9][0-9]{5}$/.test(pincode)) {
      setDeliveryMsg(`Insured delivery to ${pincode} in 3–5 business days.`);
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

  const handleShare = () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      navigator.share({ title: product.name, url: window.location.href }).catch(() => {});
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2]">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumbs */}
        <nav className="text-xs text-[#6e655d] mb-6 flex flex-wrap gap-1.5">
          <Link href="/" className="hover:text-[#113832]">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-[#113832]">Collections</Link>
          <span>/</span>
          <Link href={`/products?category=${product.categorySlug}`} className="hover:text-[#113832]">
            {product.categoryName}
          </Link>
          <span>/</span>
          <span className="text-[#1c1917] font-medium">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left: Vertical Thumbnail Strip + 1:1 Main Image */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-3">
            {images.length > 1 && (
              <div className="flex sm:flex-col gap-2.5 overflow-x-auto sm:overflow-visible shrink-0">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    className={`w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-xl overflow-hidden border-2 transition-colors ${
                      selectedImage === idx ? 'border-[#b89146]' : 'border-[#e7dfd3]'
                    }`}
                  >
                    <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            <div className="relative flex-1 aspect-square rounded-2xl bg-[#f3ece1] border border-[#e7dfd3] overflow-hidden">
              <img
                src={images[selectedImage] || images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {discount > 0 && (
                <span className="absolute top-4 left-4 bg-[#113832] text-[#e6d5b1] text-[11px] uppercase tracking-[0.14em] font-medium px-3 py-1 rounded-full">
                  Save {discount}%
                </span>
              )}
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevImage}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#fffdf9]/90 text-[#1c1917] flex items-center justify-center shadow hover:bg-white"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextImage}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#fffdf9]/90 text-[#1c1917] flex items-center justify-center shadow hover:bg-white"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Right: Porcelain Atelier Buy Box */}
          <div className="lg:col-span-5 bg-[#fffdf9] rounded-2xl border border-[#e7dfd3] p-6 sm:p-7 space-y-5 shadow-sm">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <p className="atelier-kicker">
                  {product.categoryName} · {product.sku}
                </p>
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Share product"
                  className="p-1.5 rounded-full text-[#6e655d] hover:text-[#113832] hover:bg-[#f3ece1] transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif font-normal text-[#1c1917] leading-snug">
                {product.name}
              </h1>
            </div>

            {/* Price + Quantity Stepper */}
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#e7dfd3]">
              <div>
                <div className="flex items-baseline gap-2.5">
                  <span className="text-2xl font-semibold text-[#1c1917]">
                    ₹{product.sellingPrice.toLocaleString('en-IN')}
                  </span>
                  {product.originalPrice > product.sellingPrice && (
                    <span className="text-sm text-[#6e655d] line-through">
                      ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-[#6e655d] mt-0.5">Inclusive of all taxes</p>
              </div>

              <div className="inline-flex items-center rounded-full border border-[#e7dfd3] bg-[#faf7f2]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3.5 py-1.5 text-sm text-[#1c1917] hover:text-[#113832]"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="px-2.5 py-1.5 text-sm font-medium min-w-[2rem] text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3.5 py-1.5 text-sm text-[#1c1917] hover:text-[#113832]"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            {/* Finish / Variant Swatches */}
            {product.variants?.length > 0 && (
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#6e655d] mb-2">
                  Select Finish
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v, idx) => (
                    <button
                      key={v.id || idx}
                      type="button"
                      onClick={() => setSelectedVariant(idx)}
                      className={`px-4 py-2 rounded-full text-xs border transition-colors ${
                        selectedVariant === idx
                          ? 'border-[#113832] bg-[#113832] text-[#e6d5b1]'
                          : 'border-[#e7dfd3] bg-[#faf7f2] text-[#1c1917] hover:border-[#b89146]'
                      }`}
                    >
                      {v.name || v}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Complimentary Keepsake Gift Wrap Toggle */}
            <label className="flex items-center gap-3 p-3 rounded-xl bg-[#faf7f2] border border-[#e7dfd3] cursor-pointer hover:border-[#b89146] transition-colors">
              <input
                type="checkbox"
                checked={giftWrap}
                onChange={(e) => setGiftWrap(e.target.checked)}
                className="accent-[#113832] w-4 h-4"
              />
              <Gift className="w-4 h-4 text-[#b89146] shrink-0" />
              <div className="text-xs">
                <span className="font-medium text-[#1c1917]">Complimentary Velvet Gift Box</span>
                <span className="block text-[11px] text-[#6e655d]">
                  Includes signature Pakshi ribbon &amp; care card
                </span>
              </div>
            </label>

            {/* Split Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleBuyNow}
                className="py-3.5 rounded-full text-xs uppercase tracking-[0.16em] font-medium bg-white text-[#1c1917] border border-[#b89146] hover:bg-[#f3ece1] transition-colors"
              >
                Buy Now
              </button>
              <button
                type="button"
                onClick={handleAddToCart}
                className="py-3.5 rounded-full text-xs uppercase tracking-[0.16em] font-medium bg-[#113832] text-[#e6d5b1] hover:bg-[#0b2823] transition-colors"
              >
                Add To Bag
              </button>
            </div>

            {addedMsg && (
              <p className="text-xs text-[#113832] font-medium flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#b89146]" /> {addedMsg}
              </p>
            )}

            {/* Pincode Delivery Checker */}
            <div className="pt-1">
              <p className="text-xs font-medium text-[#1c1917] mb-2">Check Delivery Availability</p>
              <form onSubmit={checkPincode} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter 6-digit pincode"
                  className="flex-1 px-4 py-2 text-xs rounded-full bg-[#faf7f2] border border-[#e7dfd3] focus:outline-none focus:border-[#b89146]"
                />
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full text-xs uppercase tracking-wider font-medium bg-[#1c1917] text-white hover:bg-[#113832] transition-colors"
                >
                  Check
                </button>
              </form>
              {deliveryMsg && <p className="text-xs text-[#6e655d] mt-1.5">{deliveryMsg}</p>}
            </div>

            {/* 3x2 Atelier Craft Grid */}
            <div className="grid grid-cols-3 gap-2.5 py-4 border-y border-[#e7dfd3] text-center">
              {[
                { icon: Award, label: product.plating || '22K Gold Plated' },
                { icon: Sparkles, label: 'Anti-Tarnish Seal' },
                { icon: Droplets, label: 'Sweat Resistant' },
                { icon: ShieldCheck, label: 'Nickel Free' },
                { icon: Scale, label: product.weightGrams ? `${product.weightGrams}g Featherlight` : 'Lightweight' },
                { icon: Gift, label: 'Keepsake Box' },
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center gap-1.5 p-2 rounded-lg bg-[#faf7f2]">
                  <item.icon className="w-4 h-4 text-[#113832]" />
                  <span className="text-[11px] text-[#1c1917] leading-tight">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Collapsible Accordions */}
            <div className="divide-y divide-[#e7dfd3]">
              <div>
                <button
                  type="button"
                  onClick={() => setOpenAccordion(openAccordion === 'details' ? '' : 'details')}
                  className="w-full py-3.5 flex items-center justify-between text-xs uppercase tracking-[0.14em] font-medium text-[#1c1917]"
                >
                  <span>Craftsmanship, Material &amp; Care</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#b89146] transition-transform ${
                      openAccordion === 'details' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'details' && (
                  <div className="pb-4 text-xs text-[#6e655d] space-y-2 leading-relaxed">
                    <p>{product.description}</p>
                    {product.material && (
                      <p><strong className="text-[#1c1917]">Material:</strong> {product.material}</p>
                    )}
                    {product.occasion && (
                      <p><strong className="text-[#1c1917]">Occasion:</strong> {product.occasion}</p>
                    )}
                    <p>Care: Wipe gently with a soft dry cloth after wear and store inside your Pakshi velvet pouch away from perfume and moisture.</p>
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setOpenAccordion(openAccordion === 'shipping' ? '' : 'shipping')}
                  className="w-full py-3.5 flex items-center justify-between text-xs uppercase tracking-[0.14em] font-medium text-[#1c1917]"
                >
                  <span>Shipping &amp; Authenticity</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#b89146] transition-transform ${
                      openAccordion === 'shipping' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'shipping' && (
                  <div className="pb-4 text-xs text-[#6e655d] leading-relaxed">
                    Handcrafted in India by Pakshi Enterprise (SKU: {product.sku}). Dispatched within 24–48 hours with insured Pan-India courier tracking.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* You May Also Like */}
        <section className="mt-16 pt-12 border-t border-[#e7dfd3]">
          <div className="text-center mb-8">
            <p className="atelier-kicker mb-2">Complete The Look</p>
            <h2 className="atelier-heading text-3xl">You May Also Like</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>

        {/* Customer Reviews */}
        <section className="mt-16 pt-12 border-t border-[#e7dfd3]">
          <ProductReviews productId={product.id} />
        </section>
      </main>

      <Footer />
    </div>
  );
}
