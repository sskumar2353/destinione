import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';

export function CartBagStep({
  items,
  giftWrap,
  promoInput,
  promoApplied,
  promoError,
  onUpdateQty,
  onRemoveItem,
  onToggleGiftWrap,
  onPromoInputChange,
  onApplyPromo,
  onBrowseProducts,
}) {
  if (items.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center py-12 text-center">
        <ShoppingBag className="h-12 w-12 text-[#D5C9BA]" />
        <h3 className="mt-4 font-display text-xl font-bold">Your bag is empty</h3>
        <p className="mt-1.5 max-w-xs text-xs text-[#6E6058]">
          Explore Christian-themed tees, 2027 calendars, office gift packs, and customisable
          accessories to get started.
        </p>
        <button
          type="button"
          onClick={onBrowseProducts}
          className="mt-6 rounded-full bg-[#1C1512] px-6 py-2.5 text-xs font-semibold text-white"
        >
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.cartKey} className="rounded-2xl border border-[#E6DCCF] bg-white p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-sm font-bold text-[#1C1512]">{item.name}</h3>
              <p className="mt-1 text-[11px] text-[#6E6058]">
                {item.colorName} · {item.size}
              </p>
              <p className="mt-1 font-mono text-[11px] text-[#E05A33]">
                Text: &ldquo;{item.customText}&rdquo; ({item.placement})
              </p>
            </div>
            <button
              type="button"
              onClick={() => onRemoveItem(item.cartKey)}
              aria-label={`Remove ${item.name}`}
              className="text-[#9C8D82] hover:text-rose-600"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-[#F0E8DC] pt-3">
            <div className="inline-flex items-center rounded-full border border-[#E6DCCF] p-0.5">
              <button
                type="button"
                onClick={() => onUpdateQty(item.cartKey, item.quantity - 1)}
                aria-label="Decrease item quantity"
                className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-[#FAF7F2]"
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="w-7 text-center font-mono text-xs font-semibold">
                {item.quantity}
              </span>
              <button
                type="button"
                onClick={() => onUpdateQty(item.cartKey, item.quantity + 1)}
                aria-label="Increase item quantity"
                className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-[#FAF7F2]"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
            <span className="font-display text-sm font-bold">
              ₹{(item.unitPrice * item.quantity).toLocaleString('en-IN')}
            </span>
          </div>
        </div>
      ))}

      <div className="space-y-3 rounded-2xl border border-[#E6DCCF] bg-white p-4">
        <label className="flex cursor-pointer items-center justify-between gap-2 text-xs font-medium">
          <span>Add Premium Gift Wrap &amp; Scripture Card (+₹99)</span>
          <input
            type="checkbox"
            checked={giftWrap}
            onChange={(e) => onToggleGiftWrap(e.target.checked)}
            className="h-4 w-4 accent-[#E05A33]"
          />
        </label>

        <form onSubmit={onApplyPromo} className="flex gap-2 border-t border-[#F0E8DC] pt-3">
          <input
            type="text"
            value={promoInput}
            onChange={(e) => onPromoInputChange(e.target.value)}
            placeholder="Promo code (try DESTINY10)"
            className="min-h-[38px] flex-1 rounded-xl border border-[#E6DCCF] px-3 font-mono text-xs uppercase focus:border-[#E05A33] focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-xl bg-[#1C1512] px-4 text-xs font-semibold text-white hover:bg-[#E05A33]"
          >
            Apply
          </button>
        </form>
        {promoApplied && (
          <p className="text-xs font-medium text-[#059669]">
            Code DESTINY10 applied — 10% saved!
          </p>
        )}
        {promoError && <p className="text-xs text-[#E05A33]">{promoError}</p>}
      </div>
    </div>
  );
}
