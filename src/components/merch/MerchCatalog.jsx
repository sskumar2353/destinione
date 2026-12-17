import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import {
  MERCH_CATEGORIES,
  MERCH_COLORS,
  MERCH_PRODUCTS,
} from '../../data/merchData';
import { MerchProductPreview } from './MerchProductPreview';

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

  const handleQuickAdd = (product) => {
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
      size: product.sizes[0],
      placement: product.placements[0],
      fontStyleId: 'sans',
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

        {/* Category Filter Tabs */}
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

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#E6DCCF] bg-white p-10 text-center text-sm text-[#6E6058]">
            No products matched &ldquo;{searchQuery}&rdquo;. Try clearing your search or selecting All Products.
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, idx) => {
              const discountPct = Math.round(
                ((product.compareAt - product.price) / product.compareAt) * 100
              );
              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
                  whileHover={{ y: -4 }}
                  className="group flex flex-col justify-between rounded-3xl border border-[#E6DCCF] bg-white p-4 shadow-[0_8px_24px_-16px_rgba(28,21,18,0.22)] transition-shadow hover:shadow-[0_18px_38px_-14px_rgba(28,21,18,0.22)]"
                >
                  <div>
                    <div className="relative">
                      <MerchProductPreview
                        shape={product.shape}
                        colorId={product.defaultColorId}
                        customText={product.defaultText}
                        compact
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-[#1C1512] px-3 py-1 font-mono text-[10px] font-medium text-[#FAF7F2]">
                        {product.badge}
                      </span>
                      <span className="absolute top-3 right-3 rounded-full bg-[#E05A33] px-2.5 py-1 font-mono text-[10px] font-bold text-white">
                        SAVE {discountPct}%
                      </span>
                    </div>

                    <div className="mt-4 px-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] tracking-wider text-[#C98A1A] uppercase">
                          {product.categoryLabel}
                        </span>
                        <span className="font-mono text-[10px] text-[#6E6058]">
                          {product.sizes[0]}
                        </span>
                      </div>
                      <h3 className="mt-1 font-display text-lg font-bold text-[#1C1512]">
                        {product.name}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#6E6058]">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-[#F0E8DC] px-1 pt-4">
                    <div className="flex items-baseline justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="font-display text-xl font-bold text-[#1C1512]">
                          ₹{product.price.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs text-[#9C8D82] line-through">
                          ₹{product.compareAt.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] text-[#059669]">In Stock</span>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => onCustomizeProduct(product)}
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#1C1512]/20 bg-[#FAF7F2] px-3 text-xs font-semibold text-[#1C1512] transition-colors hover:border-[#E05A33] hover:text-[#E05A33]"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        Customize
                      </button>
                      <button
                        type="button"
                        onClick={() => handleQuickAdd(product)}
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#1C1512] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#E05A33]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add to Bag
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
