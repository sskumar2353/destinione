import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal } from 'lucide-react';
import {
  MERCH_CATEGORIES,
  MERCH_COLORS,
  MERCH_PRODUCTS,
} from '../../data/merchData';
import { MerchProductCard } from './MerchProductCard';

export function MerchCatalog({ onCustomizeProduct, onQuickAdd }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = MERCH_PRODUCTS.filter((p) => {
      const catMatch = activeCategory === 'all' || p.category === activeCategory;
      const searchMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  const handleQuickAdd = (product, chosenSize) => {
    const colorObj =
      MERCH_COLORS.find((c) => c.id === product.defaultColorId) || MERCH_COLORS[0];
    onQuickAdd({
      productId: product.id,
      name: product.name,
      shape: product.shape,
      unitPrice: product.price,
      quantity: 1,
      colorId: colorObj.id,
      colorName: colorObj.name,
      size: chosenSize || product.sizes[0],
      placement: product.placements[0],
      fontStyleId: 'space',
      fontLabel: 'Modern Bold',
      customText: product.defaultText,
      isCustomized: false,
    });
  };

  return (
    <section id="catalog" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs tracking-[0.18em] text-[#E05A33] uppercase">
              01 · CURATED COLLECTION
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#1C1512] sm:text-4xl">
              Apparel, 2027 Editions &amp; Purposeful Gifts
            </h2>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6E6058]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tees, 2027 calendars, pens..."
                aria-label="Search merchandise"
                className="min-h-[42px] w-full rounded-full border border-[#E6DCCF] bg-white pr-4 pl-10 text-xs text-[#1C1512] placeholder-[#9C8D82] focus:border-[#E05A33] focus:outline-none sm:w-64"
              />
            </div>

            <div className="flex items-center gap-2 rounded-full border border-[#E6DCCF] bg-white px-3.5 py-1.5">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#6E6058]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
                className="bg-transparent text-xs font-medium text-[#1C1512] focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-2">
          {MERCH_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'text-white'
                    : 'border border-[#E6DCCF] bg-white text-[#6E6058] hover:text-[#1C1512]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="merch-cat-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#1C1512]"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#E6DCCF] bg-white p-10 text-center text-sm text-[#6E6058]">
            No products matched &ldquo;{searchQuery}&rdquo;. Try clearing your search or selecting All Products.
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, idx) => (
              <MerchProductCard
                key={product.id}
                product={product}
                index={idx}
                onCustomize={onCustomizeProduct}
                onQuickAdd={handleQuickAdd}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
