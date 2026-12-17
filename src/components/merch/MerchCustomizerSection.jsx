import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Minus,
  Plus,
  RotateCcw,
  ShoppingBag,
  Sliders,
  Wand2,
} from 'lucide-react';
import {
  CUSTOM_FONT_STYLES,
  CUSTOMIZABLE_3D_PRODUCTS,
  MERCH_COLORS,
  TEXT_INK_COLORS,
} from '../../data/merchData';
import { Merch3DViewer } from './Merch3DViewer';

const MAIN_FONTS = CUSTOM_FONT_STYLES.filter((f) => f.tier === 'main');
const MORE_FONTS = CUSTOM_FONT_STYLES.filter((f) => f.tier === 'more');

export function MerchCustomizerSection({ selectedProduct, onSelectProduct, onAddToCart }) {
  const product =
    CUSTOMIZABLE_3D_PRODUCTS.find((p) => p.id === selectedProduct?.id) ||
    CUSTOMIZABLE_3D_PRODUCTS[0];

  const [colorId, setColorId] = useState(product.defaultColorId);
  const [textColorId, setTextColorId] = useState('auto');
  const [size, setSize] = useState(product.sizes[0]);
  const [placement, setPlacement] = useState(product.placements[0]);
  const [fontStyleId, setFontStyleId] = useState(MAIN_FONTS[0].id);
  const [showMoreFonts, setShowMoreFonts] = useState(false);
  const [customText, setCustomText] = useState(product.defaultText);

  // Canva-style layout controls
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [textScale, setTextScale] = useState(1);
  const [rotationDeg, setRotationDeg] = useState(0);

  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const appliedCustomFee =
    customText.trim() && customText.trim() !== product.defaultText ? product.customFee : 0;
  const unitPrice = product.price + appliedCustomFee;

  const handleResetCanva = () => {
    setOffsetX(0);
    setOffsetY(0);
    setTextScale(1);
    setRotationDeg(0);
    setTextColorId('auto');
  };

  const handleAddCustom = (e) => {
    e.preventDefault();
    const colorObj = MERCH_COLORS.find((c) => c.id === colorId) || MERCH_COLORS[0];
    const fontObj = CUSTOM_FONT_STYLES.find((f) => f.id === fontStyleId) || MAIN_FONTS[0];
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

  const activeFont = CUSTOM_FONT_STYLES.find((f) => f.id === fontStyleId) || MAIN_FONTS[0];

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
              3D Canva-Style Personalisation Studio
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#1C1512] sm:text-4xl">
              Personalise T-Shirts, Wallets, Pens &amp; Cushions in 3D.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#6E6058]">
            Rotate any item 360°, pick your placement, choose from 10 font styles, and fine-tune
            position, scale, rotation, and colour live.
          </p>
        </div>

        {/* Strictly the 4 customisable categories (T-shirts, Wallets, Pens, Cushions) */}
        <div className="mt-7 flex flex-wrap gap-2">
          {CUSTOMIZABLE_3D_PRODUCTS.map((item) => {
            const active = item.id === product.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectProduct(item)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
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
          {/* Left: Interactive 3D Product Viewer */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <Merch3DViewer
              shape={product.shape}
              colorId={colorId}
              customText={customText}
              fontStyleId={fontStyleId}
              textColorId={textColorId}
              placement={placement}
              offsetX={offsetX}
              offsetY={offsetY}
              textScale={textScale}
              rotationDeg={rotationDeg}
            />

            <div className="rounded-2xl border border-[#E6DCCF] bg-white p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-[#6E6058]">SKU: {product.sku}</span>
                <span className="rounded-full bg-[#059669]/12 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#059669]">
                  3D Live Preview Active
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#6E6058]">
                {product.description}
              </p>
            </div>
          </div>

          {/* Right: Canva-Style Editing Controls */}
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
                    : 'Custom print/engrave included'}
                </div>
              </div>
            </div>

            {/* Custom Text Input */}
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="custom-verse-input" className="text-xs font-semibold text-[#1C1512]">
                  Custom Verse, Name, or Initials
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

            {/* Placement Pills (all 6 zones on T-Shirt) */}
            <div>
              <div className="text-xs font-semibold text-[#1C1512]">
                Print / Engraving Placement
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.placements.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPlacement(p)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      placement === p
                        ? 'border-[#E05A33] bg-[#E05A33] text-white'
                        : 'border-[#E6DCCF] bg-white text-[#6E6058] hover:border-[#1C1512]/40'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Typography Style: 3 Main + More (7) */}
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#1C1512]">
                  Typography Style:{' '}
                  <span className="font-normal text-[#E05A33]">{activeFont.label}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setShowMoreFonts((prev) => !prev)}
                  aria-expanded={showMoreFonts}
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#1C1512] hover:text-[#E05A33]"
                >
                  <span>{showMoreFonts ? 'Fewer Fonts' : `More Fonts (${MORE_FONTS.length})`}</span>
                  {showMoreFonts ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="mt-2 grid grid-cols-3 gap-2">
                {MAIN_FONTS.map((f) => {
                  const active = fontStyleId === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFontStyleId(f.id)}
                      style={{ fontFamily: f.fontFamily }}
                      className={`min-h-[42px] rounded-xl border px-3 py-2 text-xs transition-colors ${
                        active
                          ? 'border-[#E05A33] bg-[#E05A33]/12 text-[#C54823]'
                          : 'border-[#E6DCCF] bg-white text-[#1C1512] hover:border-[#1C1512]/40'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {showMoreFonts && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {MORE_FONTS.map((f) => {
                        const active = fontStyleId === f.id;
                        return (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => setFontStyleId(f.id)}
                            style={{ fontFamily: f.fontFamily }}
                            className={`min-h-[40px] rounded-xl border px-2.5 py-1.5 text-xs transition-colors ${
                              active
                                ? 'border-[#E05A33] bg-[#E05A33]/12 text-[#C54823]'
                                : 'border-[#E6DCCF] bg-white text-[#1C1512] hover:border-[#1C1512]/40'
                            }`}
                          >
                            {f.label}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Canva-Style Layout Adjustments (X, Y, Size, Rotation) */}
            <div className="rounded-2xl border border-[#E6DCCF] bg-white p-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1512]">
                  <Sliders className="h-3.5 w-3.5 text-[#E05A33]" />
                  Canva Position &amp; Transform Controls
                </span>
                <button
                  type="button"
                  onClick={handleResetCanva}
                  className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#6E6058] hover:text-[#E05A33]"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset Layout
                </button>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div>
                  <div className="flex justify-between font-mono text-[10px] text-[#6E6058]">
                    <span>Horizontal (X)</span>
                    <span>{offsetX}px</span>
                  </div>
                  <input
                    type="range"
                    min="-70"
                    max="70"
                    step="2"
                    value={offsetX}
                    onChange={(e) => setOffsetX(Number(e.target.value))}
                    aria-label="Horizontal position X"
                    className="mt-1 w-full accent-[#E05A33]"
                  />
                </div>
                <div>
                  <div className="flex justify-between font-mono text-[10px] text-[#6E6058]">
                    <span>Vertical (Y)</span>
                    <span>{offsetY}px</span>
                  </div>
                  <input
                    type="range"
                    min="-70"
                    max="70"
                    step="2"
                    value={offsetY}
                    onChange={(e) => setOffsetY(Number(e.target.value))}
                    aria-label="Vertical position Y"
                    className="mt-1 w-full accent-[#E05A33]"
                  />
                </div>
                <div>
                  <div className="flex justify-between font-mono text-[10px] text-[#6E6058]">
                    <span>Text Size</span>
                    <span>{Math.round(textScale * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.6"
                    max="1.6"
                    step="0.05"
                    value={textScale}
                    onChange={(e) => setTextScale(Number(e.target.value))}
                    aria-label="Text scale"
                    className="mt-1 w-full accent-[#E05A33]"
                  />
                </div>
                <div>
                  <div className="flex justify-between font-mono text-[10px] text-[#6E6058]">
                    <span>Rotation</span>
                    <span>{rotationDeg}°</span>
                  </div>
                  <input
                    type="range"
                    min="-45"
                    max="45"
                    step="1"
                    value={rotationDeg}
                    onChange={(e) => setRotationDeg(Number(e.target.value))}
                    aria-label="Text rotation degrees"
                    className="mt-1 w-full accent-[#E05A33]"
                  />
                </div>
              </div>
            </div>

            {/* Product Color + Text Ink Color */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <div className="text-xs font-semibold text-[#1C1512]">
                  Product Colour:{' '}
                  <span className="font-normal text-[#6E6058]">
                    {MERCH_COLORS.find((c) => c.id === colorId)?.name}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {MERCH_COLORS.map((c) => {
                    const active = c.id === colorId;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setColorId(c.id)}
                        aria-label={`Select color ${c.name}`}
                        aria-pressed={active}
                        className={`flex h-8 w-8 items-center justify-center rounded-full border-2 transition-transform ${
                          active ? 'scale-110 border-[#E05A33]' : 'border-[#E6DCCF] hover:scale-105'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      >
                        {active && <Check className="h-3.5 w-3.5" style={{ color: c.ink }} />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-[#1C1512]">
                  Text Colour:{' '}
                  <span className="font-normal text-[#6E6058]">
                    {TEXT_INK_COLORS.find((t) => t.id === textColorId)?.name}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {TEXT_INK_COLORS.map((t) => {
                    const active = t.id === textColorId;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTextColorId(t.id)}
                        aria-label={`Text ink ${t.name}`}
                        aria-pressed={active}
                        className={`flex h-8 items-center justify-center rounded-full border-2 px-2.5 font-mono text-[10px] font-semibold transition-transform ${
                          active ? 'border-[#E05A33] scale-105' : 'border-[#E6DCCF]'
                        }`}
                        style={{
                          backgroundColor: t.hex || '#FAF7F2',
                          color: t.id === 'black' || !t.hex ? '#1C1512' : '#1C1512',
                        }}
                      >
                        {t.id === 'auto' ? 'Auto' : ''}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Size / Edition */}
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

            {/* Quantity & Add Customised Item */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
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
          </form>
        </div>
      </div>
    </section>
  );
}
