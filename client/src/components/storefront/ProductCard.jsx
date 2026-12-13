'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag, Check } from 'lucide-react';
import { getDiscountPercent } from '@/services/catalog';
import { useCart } from '@/context/CartContext';

export function ProductCard({ product, onToggleWishlist, isWishlisted = false }) {
  const { addItem } = useCart();
  const [quickAdded, setQuickAdded] = useState(false);

  const discount = getDiscountPercent(product.sellingPrice, product.originalPrice);
  const primaryImage = product.images?.[0];
  const secondaryImage = product.images?.[1];

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.inStock) return;
    const defaultVariant = product.variants?.[0] || null;
    addItem(product, defaultVariant, 1);
    setQuickAdded(true);
    setTimeout(() => setQuickAdded(false), 1800);
  };

  return (
    <div className="group relative bg-[#fffdf9] rounded-xl overflow-hidden border border-[#e7dfd3] hover:border-[#b89146]/70 hover:shadow-[0_12px_30px_-12px_rgba(17,56,50,0.16)] transition-all duration-300">
      <Link
        href={`/products/${product.slug}`}
        className="block relative aspect-[3/4] bg-[#f3ece1] overflow-hidden"
      >
        {/* Primary Image */}
        <img
          src={primaryImage}
          alt={product.name}
          className={`w-full h-full object-cover transition-all duration-700 ${
            secondaryImage
              ? 'group-hover:opacity-0 group-hover:scale-105'
              : 'group-hover:scale-105'
          }`}
          loading="lazy"
        />

        {/* Secondary Hover Image */}
        {secondaryImage && (
          <img
            src={secondaryImage}
            alt={`${product.name} alternate view`}
            className="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 group-hover:opacity-100 group-hover:scale-100 transition-all duration-700"
            loading="lazy"
          />
        )}

        {/* Top-left Heritage Tag */}
        {discount > 0 ? (
          <span className="absolute top-3 left-3 bg-[#113832] text-[#e6d5b1] text-[10px] uppercase tracking-[0.14em] font-medium px-2.5 py-1 rounded-full">
            Save {discount}%
          </span>
        ) : product.isBestSeller ? (
          <span className="absolute top-3 left-3 bg-[#b89146] text-white text-[10px] uppercase tracking-[0.14em] font-medium px-2.5 py-1 rounded-full">
            Atelier Pick
          </span>
        ) : null}

        {!product.inStock && (
          <span className="absolute inset-x-3 bottom-3 text-center bg-[#faf7f2]/95 text-[#1c1917] text-[10px] uppercase tracking-widest font-medium py-1.5 rounded-full">
            Currently Sold Out
          </span>
        )}

        {/* Quick Add Slide-Up Pill */}
        {product.inStock && (
          <button
            type="button"
            onClick={handleQuickAdd}
            className={`absolute inset-x-3 bottom-3 py-2 px-3 rounded-full text-[11px] uppercase tracking-[0.14em] font-medium flex items-center justify-center gap-1.5 shadow-md transition-all duration-300 ${
              quickAdded
                ? 'bg-[#113832] text-[#e6d5b1] opacity-100 translate-y-0'
                : 'bg-[#fffdf9]/95 text-[#1c1917] hover:bg-[#113832] hover:text-[#e6d5b1] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'
            }`}
          >
            {quickAdded ? (
              <>
                <Check className="w-3.5 h-3.5" /> Added to Bag
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" /> Quick Add
              </>
            )}
          </button>
        )}
      </Link>

      {onToggleWishlist && (
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={`Toggle wishlist for ${product.name}`}
          className="absolute top-3 right-3 p-2 rounded-full bg-[#fffdf9]/90 text-[#1c1917] hover:text-[#b89146] shadow-sm transition-colors"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#b89146] text-[#b89146]' : ''}`} />
        </button>
      )}

      <div className="p-4">
        <p className="text-[10px] uppercase tracking-[0.18em] text-[#b89146] mb-1 line-clamp-1">
          {product.plating || product.categoryName}
        </p>
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-serif text-base font-medium text-[#1c1917] line-clamp-1 group-hover:text-[#113832] transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-sm font-semibold text-[#1c1917]">
            ₹{product.sellingPrice.toLocaleString('en-IN')}
          </span>
          {product.originalPrice > product.sellingPrice && (
            <span className="text-xs text-[#6e655d] line-through">
              ₹{product.originalPrice.toLocaleString('en-IN')}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
