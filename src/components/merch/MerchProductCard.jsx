import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Plus, Sparkles } from 'lucide-react';
import { MerchProductPreview } from './MerchProductPreview';

export function MerchProductCard({ product, index, onCustomize, onQuickAdd }) {
  const [selectedType, setSelectedType] = useState(product.sizes[0]);

  const discountPct = Math.round(
    ((product.compareAt - product.price) / product.compareAt) * 100
  );

  const calendarDesignMailto = `mailto:info@destinione.com?subject=${encodeURIComponent(
    `[2027 Calendar Custom Design Inquiry] ${product.name}`
  )}&body=${encodeURIComponent(
    `Hello Destiny Communications team,\n\nI would like to approach you for a custom 2027 calendar design.\nProduct: ${product.name}\nPreferred Calendar Type: ${selectedType}\n\nPlease share timeline and design options.`
  )}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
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
              {product.isCalendar ? 'Type Selection Only' : selectedType}
            </span>
          </div>
          <h3 className="mt-1 font-display text-lg font-bold text-[#1C1512]">
            {product.name}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#6E6058]">
            {product.description}
          </p>

          {product.isCalendar && (
            <div className="mt-3">
              <span className="block font-mono text-[10px] text-[#6E6058] uppercase">
                Select Calendar Type
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {product.sizes.map((typeOption) => (
                  <button
                    key={typeOption}
                    type="button"
                    onClick={() => setSelectedType(typeOption)}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      selectedType === typeOption
                        ? 'border-[#1C1512] bg-[#1C1512] text-white'
                        : 'border-[#E6DCCF] bg-[#FAF7F2] text-[#6E6058] hover:border-[#1C1512]/40'
                    }`}
                  >
                    {typeOption}
                  </button>
                ))}
              </div>
            </div>
          )}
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

        {product.isCalendar ? (
          <div className="mt-3 grid grid-cols-2 gap-2">
            <a
              href={calendarDesignMailto}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#1C1512]/20 bg-[#FAF7F2] px-3 text-[11px] font-semibold text-[#1C1512] transition-colors hover:border-[#E05A33] hover:text-[#E05A33]"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" />
              Approach for Design
            </a>
            <button
              type="button"
              onClick={() => onQuickAdd(product, selectedType)}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#1C1512] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#E05A33]"
            >
              <Plus className="h-3.5 w-3.5" />
              Add to Bag
            </button>
          </div>
        ) : product.customizable3D ? (
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onCustomize(product)}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#1C1512]/20 bg-[#FAF7F2] px-3 text-xs font-semibold text-[#1C1512] transition-colors hover:border-[#E05A33] hover:text-[#E05A33]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              3D Customise
            </button>
            <button
              type="button"
              onClick={() => onQuickAdd(product, selectedType)}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#1C1512] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#E05A33]"
            >
              <Plus className="h-3.5 w-3.5" />
              Add to Bag
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onQuickAdd(product, selectedType)}
            className="mt-3 inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-full bg-[#1C1512] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#E05A33]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add to Bag
          </button>
        )}
      </div>
    </motion.article>
  );
}
