export const CATEGORIES = [
  { id: 'cat-earrings', name: 'Earrings', slug: 'earrings', description: 'Jhumkas, studs, chandbalis & drops' },
  { id: 'cat-necklaces', name: 'Necklaces', slug: 'necklaces', description: 'Chokers, layered chains & kundan sets' },
  { id: 'cat-rings', name: 'Rings', slug: 'rings', description: 'Statement, cocktail & everyday rings' },
  { id: 'cat-bracelets', name: 'Bracelets', slug: 'bracelets', description: 'Delicate cuffs & tennis bracelets' },
  { id: 'cat-bangles', name: 'Bangles', slug: 'bangles', description: 'Traditional kadas & modern stackables' },
  { id: 'cat-sets', name: 'Jewellery Sets', slug: 'jewellery-sets', description: 'Bridal & festive coordinated sets' },
  { id: 'cat-anklets', name: 'Anklets', slug: 'anklets', description: 'Payals & minimal chain anklets' },
  { id: 'cat-accessories', name: 'Accessories', slug: 'accessories', description: 'Maang tikka, hairpins & brooches' },
];

export const SAMPLE_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Aaradhya Kundan Chandbali Earrings',
    slug: 'aaradhya-kundan-chandbali-earrings',
    categorySlug: 'earrings',
    categoryName: 'Earrings',
    sellingPrice: 1299,
    originalPrice: 1899,
    sku: 'PK-EAR-001',
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    inStock: true,
    stock: 18,
    material: 'Brass with 22K Gold Plating',
    plating: '22K Matte Gold',
    occasion: 'Festive & Wedding',
    weightGrams: 38,
    description: 'Handcrafted kundan chandbalis finished with delicate pearl drops and 22K matte gold plating. Lightweight for all-day festive wear.',
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80',
    ],
    variants: [
      { id: 'var-1a', name: 'Antique Gold / Pearl', sku: 'PK-EAR-001-GLD', stock: 12 },
      { id: 'var-1b', name: 'Rose Gold / Pearl', sku: 'PK-EAR-001-ROS', stock: 6 },
    ],
  },
  {
    id: 'prod-2',
    name: 'Noor Polki Choker Necklace Set',
    slug: 'noor-polki-choker-necklace-set',
    categorySlug: 'necklaces',
    categoryName: 'Necklaces',
    sellingPrice: 2499,
    originalPrice: 3499,
    sku: 'PK-NCK-002',
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: true,
    inStock: true,
    stock: 9,
    material: 'Alloy with Polki Stones',
    plating: 'Champagne Gold',
    occasion: 'Bridal & Reception',
    weightGrams: 95,
    description: 'Regal polki choker paired with matching jhumka studs. Designed to sit comfortably on the collarbone.',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
    ],
    variants: [
      { id: 'var-2a', name: 'Emerald Green', sku: 'PK-NCK-002-EMR', stock: 5 },
      { id: 'var-2b', name: 'Ruby Maroon', sku: 'PK-NCK-002-RBY', stock: 4 },
    ],
  },
  {
    id: 'prod-3',
    name: 'Zoya Minimalist Solitaire Ring',
    slug: 'zoya-minimalist-solitaire-ring',
    categorySlug: 'rings',
    categoryName: 'Rings',
    sellingPrice: 699,
    originalPrice: 999,
    sku: 'PK-RNG-003',
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: true,
    inStock: true,
    stock: 25,
    material: '925-grade Brass & Cubic Zirconia',
    plating: '18K Gold Vermeil',
    occasion: 'Daily & Office Wear',
    weightGrams: 8,
    description: 'Adjustable solitaire ring crafted with high-clarity cubic zirconia and anti-tarnish 18K gold plating.',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
    ],
    variants: [
      { id: 'var-3a', name: 'Adjustable (Free Size)', sku: 'PK-RNG-003-ADJ', stock: 25 },
    ],
  },
  {
    id: 'prod-4',
    name: 'Kavya Engraved Kada Bangle Pair',
    slug: 'kavya-engraved-kada-bangle-pair',
    categorySlug: 'bangles',
    categoryName: 'Bangles',
    sellingPrice: 1499,
    originalPrice: 1999,
    sku: 'PK-BNG-004',
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    inStock: true,
    stock: 14,
    material: 'Brass',
    plating: 'Antique Gold',
    occasion: 'Festive',
    weightGrams: 64,
    description: 'Intricately carved kada bangles with secure screw-clasp opening for effortless wear.',
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80',
    ],
    variants: [
      { id: 'var-4a', name: 'Size 2.4', sku: 'PK-BNG-004-24', stock: 7 },
      { id: 'var-4b', name: 'Size 2.6', sku: 'PK-BNG-004-26', stock: 7 },
    ],
  },
  {
    id: 'prod-5',
    name: 'Tara Delicate Tennis Bracelet',
    slug: 'tara-delicate-tennis-bracelet',
    categorySlug: 'bracelets',
    categoryName: 'Bracelets',
    sellingPrice: 999,
    originalPrice: 1399,
    sku: 'PK-BRC-005',
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false,
    inStock: true,
    stock: 20,
    material: 'Anti-tarnish Steel & CZ',
    plating: 'Champagne Gold',
    occasion: 'Party & Gifting',
    weightGrams: 16,
    description: 'Sleek everyday tennis bracelet with box clasp and waterproof anti-tarnish finish.',
    images: [
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80',
    ],
    variants: [
      { id: 'var-5a', name: 'Standard 7 inch', sku: 'PK-BRC-005-STD', stock: 20 },
    ],
  },
  {
    id: 'prod-6',
    name: 'Meera Bridal Jewellery Set',
    slug: 'meera-bridal-jewellery-set',
    categorySlug: 'jewellery-sets',
    categoryName: 'Jewellery Sets',
    sellingPrice: 3999,
    originalPrice: 5499,
    sku: 'PK-SET-006',
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    inStock: false,
    stock: 0,
    material: 'Kundan & Meenakari',
    plating: '22K Gold',
    occasion: 'Bridal',
    weightGrams: 180,
    description: 'Complete bridal set including choker, rani haar, jhumkas, and maang tikka.',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
    ],
    variants: [
      { id: 'var-6a', name: 'Bridal Gold / Pearl', sku: 'PK-SET-006-GLD', stock: 0 },
    ],
  },
];

export function filterProducts({
  category,
  search,
  minPrice,
  maxPrice,
  inStockOnly,
  sort = 'featured',
} = {}) {
  let list = [...SAMPLE_PRODUCTS];

  if (category) {
    list = list.filter((p) => p.categorySlug === category);
  }
  if (search) {
    const q = search.toLowerCase().trim();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q)
    );
  }
  if (minPrice !== undefined && minPrice !== '') {
    list = list.filter((p) => p.sellingPrice >= Number(minPrice));
  }
  if (maxPrice !== undefined && maxPrice !== '') {
    list = list.filter((p) => p.sellingPrice <= Number(maxPrice));
  }
  if (inStockOnly) {
    list = list.filter((p) => p.inStock && p.stock > 0);
  }

  if (sort === 'price-asc') {
    list.sort((a, b) => a.sellingPrice - b.sellingPrice);
  } else if (sort === 'price-desc') {
    list.sort((a, b) => b.sellingPrice - a.sellingPrice);
  } else if (sort === 'newest') {
    list.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
  } else {
    list.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
  }

  return list;
}

export function getProductBySlug(slug) {
  return SAMPLE_PRODUCTS.find((p) => p.slug === slug) || null;
}

export function getDiscountPercent(sellingPrice, originalPrice) {
  if (!originalPrice || originalPrice <= sellingPrice) return 0;
  return Math.round(((originalPrice - sellingPrice) / originalPrice) * 100);
}
