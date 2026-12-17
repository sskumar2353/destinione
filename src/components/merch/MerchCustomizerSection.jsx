import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Minus, Plus, ShoppingBag, Sparkles, Wand2 } from 'lucide-react';
import {
  CUSTOM_FONT_STYLES,
  MERCH_COLORS,
  MERCH_PRODUCTS,
} from '../../data/merchData';
import { MerchProductPreview } from './MerchProductPreview';

export function MerchCustomizerSection({ selectedProduct, onSelectProduct, onAddToCart }) {
  const product = selectedProduct || MERCH_PRODUCTS[2];

  const [colorId, setColorId] = useState(product.defaultColorId);
  const [size, setSize] = useState(product.sizes[0]);
  const [placement, setPlacement] = useState(product.placements[0]);
  const [fontStyleId, setFontStyleId] = useState('sans');
  const [customText, setCustomText] = useState(product.defaultText);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const isCustomized = customText.trim() !== product.defaultText || product.customFee === 0;
  const appliedCustomFee =
    customText.trim() && customText.trim() !== product.defaultText ? product.customFee : 0;
  const unitPrice = product.price + appliedCustomFee;

  const handleAddCustom = (e) => {
    e.preventDefault();
    const colorObj = MERCH_COLORS.find((c) => c.id === colorId) || MERCH_COLORS[0];
    const fontObj = CUSTOM_FONT_STYLES.find((f) => f.id === fontStyleId) || CUSTOM_FONT_STYLES[0];
    onAddToCart({
      productId: product.id,
      name: product.name,
      shape: product.shape,
      unitPrice,
      quantity,
      colorId,
      colorName: colorObj.name,
      size,
      placement,
      fontStyleId,
      fontLabel: fontObj.label,
      customText: customText.trim() || product.defaultText,
      isCustomized: true,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <section
      id="customizer-studio"
      className="border-y border-[#E6DCCF] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E05A33]/12 px-3.5 py-1 font-mono text-[11px] font-medium tracking-wider text-[#C54823] uppercase">
              <Wand2 className="h-3.5 w-3.5" />
              In-Page Customisation Studio
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#1C1512] sm:text-4xl">
              Personalise your item live.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#6E6058]">
            Choose any product below—customise scripture verses, names, colours, font styles, and
            placement right on this page before adding to your bag.
          </p>
        </div>

        {/* Product Switcher Strip */}
        <div className="mt-7 flex gap-2 overflow-x-auto pb-2">
          {MERCH_PRODUCTS.map((item) => {
            const active = item.id === product.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectProduct(item)}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'border-[#1C1512] bg-[#1C1512] text-[#FAF7F2]'
                    : 'border-[#E6DCCF] bg-[#FAF7F2] text-[#6E6058] hover:border-[#1C1512]/40 hover:text-[#1C1512]'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-8 rounded-3xl border border-[#E6DCCF] bg-[#FAF7F2] p-5 sm:p-8 lg:grid-cols-12">
          {/* Live Visual Preview */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <MerchProductPreview
              shape={product.shape}
              colorId={colorId}
              customText={customText}
              fontStyleId={fontStyleId}
              placement={placement}
            />
            <div className="rounded-2xl border border-[#E6DCCF] bg-white p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-[#6E6058]">SKU: {product.sku}</span>
                <span className="rounded-full bg-[#059669]/12 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#059669]">
                  In Stock · Custom Ready
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#6E6058]">
                {product.description}
              </p>
            </div>
          </div>

          {/* Interactive Customization Controls */}
          <form onSubmit={handleAddCustom} className="space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E6DCCF] pb-4">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#E05A33]">
                  {product.categoryLabel}
                </span>
                <h3 className="mt-0.5 font-display text-2xl font-bold text-[#1C1512]">
                  {product.name}
                </h3>
              </div>
              <div className="text-right">
                <div className="font-display text-2xl font-bold text-[#1C1512]">
                  ₹{unitPrice.toLocaleString('en-IN')}
                </div>
                <div className="font-mono text-[11px] text-[#6E6058]">
                  {appliedCustomFee > 0
                    ? `Includes ₹${appliedCustomFee} customisation`
                    : isCustomized
                      ? 'Custom print/engrave included'
                      : 'Base edition'}
                </div>
              </div>
            </div>

            {/* Custom Text / Verse Input */}
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="custom-verse-input" className="text-xs font-semibold text-[#1C1512]">
                  Custom Verse, Name, or Text
                </label>
                <span className="font-mono text-[11px] text-[#6E6058]">{product.verseHint}</span>
              </div>
              <input
                id="custom-verse-input"
                type="text"
                maxLength={42}
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="Type your Bible verse, name, or initials..."
                className="mt-2 min-h-[44px] w-full rounded-xl border border-[#E6DCCF] bg-white px-4 text-sm font-medium text-[#1C1512] placeholder-[#9C8D82] focus:border-[#E05A33] focus:outline-none"
              />
            </div>

            {/* Color Swatches */}
            <div>
              <div className="text-xs font-semibold text-[#1C1512]">
                Colour / Finish:{' '}
                <span className="font-normal text-[#6E6058]">
                  {MERCH_COLORS.find((c) => c.id === colorId)?.name}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2.5">
                {MERCH_COLORS.map((c) => {
                  const active = c.id === colorId;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setColorId(c.id)}
                      aria-label={`Select color ${c.name}`}
                      aria-pressed={active}
                      className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition-transform ${
                        active ? 'scale-110 border-[#E05A33]' : 'border-[#E6DCCF] hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    >
                      {active && (
                        <Check
                          className="h-4 w-4"
                          style={{ color: c.ink }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size / Edition & Font Style */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <div className="text-xs font-semibold text-[#1C1512]">Size / Edition</div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                        size === s
                          ? 'border-[#1C1512] bg-[#1C1512] text-white'
                          : 'border-[#E6DCCF] bg-white text-[#6E6058] hover:border-[#1C1512]/40'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-[#1C1512]">Typography Style</div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {CUSTOM_FONT_STYLES.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFontStyleId(f.id)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                        fontStyleId === f.id
                          ? 'border-[#E05A33] bg-[#E05A33]/12 text-[#C54823]'
                          : 'border-[#E6DCCF] bg-white text-[#6E6058] hover:border-[#1C1512]/40'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Placement */}
            <div>
              <div className="text-xs font-semibold text-[#1C1512]">Print / Engraving Placement</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.placements.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPlacement(p)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      placement === p
                        ? 'border-[#C98A1A] bg-[#C98A1A]/14 text-[#8D5E0C]'
                        : 'border-[#E6DCCF] bg-white text-[#6E6058] hover:border-[#1C1512]/40'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="inline-flex items-center rounded-full border border-[#E6DCCF] bg-white p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-[#1C1512] hover:bg-[#FAF7F2]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center font-mono text-sm font-semibold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(50, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-[#1C1512] hover:bg-[#FAF7F2]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <motion.button
                type="submit"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#E05A33] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(224,90,51,0.55)] transition-colors hover:bg-[#C54823]"
              >
                {justAdded ? (
                  <>
                    <Check className="h-4 w-4" />
                    Added Custom Item to Bag!
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    Add Customised Item · ₹{(unitPrice * quantity).toLocaleString('en-IN')}
                  </>
                )}
              </motion.button>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#6E6058]">
              <Sparkles className="h-3.5 w-3.5 text-[#C98A1A]" />
              <span>Bulk youth, church &amp; corporate rates available automatically in cart with promo code DESTINY10.</span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
