import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Loader2,
  Mail,
  MapPin,
  Minus,
  Plus,
  Printer,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { INDIAN_STATES } from '../../data/merchData';

const STAGE_ORDER = ['bag', 'address', 'payment', 'confirmed'];

export function CartCheckoutDrawer({
  isOpen,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onClose,
}) {
  const [stage, setStage] = useState('bag');
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  const [giftWrap, setGiftWrap] = useState(false);

  const [address, setAddress] = useState({
    fullName: '',
    phone: '',
    email: '',
    street: '',
    city: '',
    state: 'Telangana',
    pincode: '',
    note: '',
  });
  const [addrErrors, setAddrErrors] = useState({});

  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [card, setCard] = useState({ number: '', expiry: '', cvv: '' });
  const [bankName, setBankName] = useState('State Bank of India');
  const [payError, setPayError] = useState('');
  const [isPaying, setIsPaying] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const subtotal = items.reduce((sum, it) => sum + it.unitPrice * it.quantity, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const giftFee = giftWrap && items.length > 0 ? 99 : 0;
  const shipping = subtotal - discount >= 1499 || items.length === 0 ? 0 : 99;
  const grandTotal = Math.max(0, subtotal - discount + giftFee + shipping);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === 'DESTINY10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoApplied(false);
      setPromoError('Try promo code DESTINY10 for 10% off.');
    }
  };

  const handleValidateAddress = (e) => {
    e.preventDefault();
    const errs = {};
    if (!address.fullName.trim()) errs.fullName = 'Enter recipient full name.';
    if (!/^\d{10}$/.test(address.phone.replace(/\s+/g, ''))) {
      errs.phone = 'Enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address.email.trim())) {
      errs.email = 'Enter a valid email address.';
    }
    if (!address.street.trim()) errs.street = 'Enter house / street address.';
    if (!address.city.trim()) errs.city = 'Enter city.';
    if (!/^\d{6}$/.test(address.pincode.trim())) {
      errs.pincode = 'Enter a 6-digit PIN code.';
    }
    if (Object.keys(errs).length) {
      setAddrErrors(errs);
      return;
    }
    setAddrErrors({});
    setStage('payment');
  };

  const handlePayNow = (e) => {
    e.preventDefault();
    if (paymentMethod === 'upi' && !/^[\w.-]+@[\w.-]+$/.test(upiId.trim())) {
      setPayError('Enter a valid UPI ID (e.g. name@okicici).');
      return;
    }
    if (paymentMethod === 'card') {
      const digits = card.number.replace(/\s+/g, '');
      if (digits.length < 12 || !/^\d+$/.test(digits)) {
        setPayError('Enter a valid card number.');
        return;
      }
      if (!/^\d{2}\/\d{2}$/.test(card.expiry.trim())) {
        setPayError('Enter expiry as MM/YY.');
        return;
      }
      if (!/^\d{3,4}$/.test(card.cvv.trim())) {
        setPayError('Enter a 3 or 4-digit CVV.');
        return;
      }
    }
    setPayError('');
    setIsPaying(true);

    const orderSnapshot = {
      orderId: `DM-2027-${Math.floor(1000 + Math.random() * 9000)}`,
      items: [...items],
      address: { ...address },
      paymentLabel:
        paymentMethod === 'upi'
          ? `UPI (${upiId})`
          : paymentMethod === 'card'
            ? `Card ending •••• ${card.number.slice(-4)}`
            : paymentMethod === 'netbanking'
              ? `Net Banking (${bankName})`
              : 'Cash on Delivery',
      totalPaid: grandTotal,
      giftWrap,
      discount,
      shipping,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    setTimeout(() => {
      setIsPaying(false);
      setConfirmedOrder(orderSnapshot);
      onClearCart();
      setStage('confirmed');
    }, 550);
  };

  const handleFinishAndReset = () => {
    setStage('bag');
    setConfirmedOrder(null);
    onClose();
  };

  const currentStepIdx = STAGE_ORDER.indexOf(stage);

  const emailOrderHref = confirmedOrder
    ? `mailto:info@destinione.com?subject=${encodeURIComponent(
        `[Destiny Merch Order] ${confirmedOrder.orderId}`
      )}&body=${encodeURIComponent(
        `Order ID: ${confirmedOrder.orderId}\nCustomer: ${confirmedOrder.address.fullName} (${confirmedOrder.address.phone})\nAddress: ${confirmedOrder.address.street}, ${confirmedOrder.address.city}, ${confirmedOrder.address.state} - ${confirmedOrder.address.pincode}\nPayment: ${confirmedOrder.paymentLabel}\nTotal: ₹${confirmedOrder.totalPaid.toLocaleString('en-IN')}\n\nItems:\n${confirmedOrder.items
          .map(
            (it) =>
              `- ${it.quantity}x ${it.name} [${it.colorName}, ${it.size}, Text: "${it.customText}"]`
          )
          .join('\n')}`
      )}`
    : '#';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-[#1C1512]/55 backdrop-blur-xs"
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag and Checkout"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-xl flex-col bg-[#FAF7F2] text-[#1C1512] shadow-2xl"
          >
            {/* Header + 4-stage indicator */}
            <div className="border-b border-[#E6DCCF] bg-white px-5 py-4 sm:px-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="h-5 w-5 text-[#E05A33]" />
                  <h2 className="font-display text-lg font-bold">
                    {stage === 'bag' && `Your Bag (${items.reduce((s, i) => s + i.quantity, 0)})`}
                    {stage === 'address' && 'Shipping Address'}
                    {stage === 'payment' && 'Payment & Review'}
                    {stage === 'confirmed' && 'Order Confirmed'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={stage === 'confirmed' ? handleFinishAndReset : onClose}
                  aria-label="Close bag drawer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6DCCF] text-[#6E6058] hover:border-[#1C1512] hover:text-[#1C1512]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-3 grid grid-cols-4 gap-1.5">
                {['Bag', 'Address', 'Payment', 'Done'].map((lbl, idx) => (
                  <div key={lbl} className="space-y-1">
                    <div
                      className={`h-1 rounded-full transition-colors ${
                        idx <= currentStepIdx ? 'bg-[#E05A33]' : 'bg-[#E6DCCF]'
                      }`}
                    />
                    <span
                      className={`block font-mono text-[10px] ${
                        idx <= currentStepIdx ? 'font-semibold text-[#1C1512]' : 'text-[#9C8D82]'
                      }`}
                    >
                      0{idx + 1} {lbl}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              {stage === 'bag' && (
                <>
                  {items.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                      <ShoppingBag className="h-12 w-12 text-[#D5C9BA]" />
                      <h3 className="mt-4 font-display text-xl font-bold">Your bag is empty</h3>
                      <p className="mt-1.5 max-w-xs text-xs text-[#6E6058]">
                        Explore Christian-themed tees, 2027 calendars, office gift packs, and
                        customisable accessories to get started.
                      </p>
                      <button
                        type="button"
                        onClick={onClose}
                        className="mt-6 rounded-full bg-[#1C1512] px-6 py-2.5 text-xs font-semibold text-white"
                      >
                        Browse Products
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {items.map((item) => (
                        <div
                          key={item.cartKey}
                          className="rounded-2xl border border-[#E6DCCF] bg-white p-4"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h3 className="font-display text-sm font-bold text-[#1C1512]">
                                {item.name}
                              </h3>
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

                      {/* Gift Wrap & Promo Code */}
                      <div className="space-y-3 rounded-2xl border border-[#E6DCCF] bg-white p-4">
                        <label className="flex cursor-pointer items-center justify-between gap-2 text-xs font-medium">
                          <span>Add Premium Gift Wrap &amp; Scripture Card (+₹99)</span>
                          <input
                            type="checkbox"
                            checked={giftWrap}
                            onChange={(e) => setGiftWrap(e.target.checked)}
                            className="h-4 w-4 accent-[#E05A33]"
                          />
                        </label>

                        <form onSubmit={handleApplyPromo} className="flex gap-2 border-t border-[#F0E8DC] pt-3">
                          <input
                            type="text"
                            value={promoInput}
                            onChange={(e) => setPromoInput(e.target.value)}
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
                  )}
                </>
              )}

              {stage === 'address' && (
                <form id="shipping-address-form" onSubmit={handleValidateAddress} noValidate className="space-y-3.5">
                  <div className="flex items-center gap-2 rounded-xl bg-[#F3EDE3] px-3.5 py-2.5 text-xs text-[#6E6058]">
                    <MapPin className="h-4 w-4 shrink-0 text-[#E05A33]" />
                    <span>Pan-India tracked delivery from Hyderabad, Telangana.</span>
                  </div>

                  <div>
                    <label htmlFor="ship-name" className="block text-xs font-semibold">
                      Full Name
                    </label>
                    <input
                      id="ship-name"
                      type="text"
                      value={address.fullName}
                      onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                      placeholder="e.g. Samuel David"
                      className="mt-1 min-h-[42px] w-full rounded-xl border border-[#E6DCCF] bg-white px-3.5 text-sm focus:border-[#E05A33] focus:outline-none"
                    />
                    {addrErrors.fullName && (
                      <p role="alert" className="mt-1 text-xs text-rose-600">{addrErrors.fullName}</p>
                    )}
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ship-phone" className="block text-xs font-semibold">
                        Mobile Number (10 digits)
                      </label>
                      <input
                        id="ship-phone"
                        type="tel"
                        value={address.phone}
                        onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                        placeholder="9876543210"
                        className="mt-1 min-h-[42px] w-full rounded-xl border border-[#E6DCCF] bg-white px-3.5 text-sm focus:border-[#E05A33] focus:outline-none"
                      />
                      {addrErrors.phone && (
                        <p role="alert" className="mt-1 text-xs text-rose-600">{addrErrors.phone}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="ship-email" className="block text-xs font-semibold">
                        Email for Receipt
                      </label>
                      <input
                        id="ship-email"
                        type="email"
                        value={address.email}
                        onChange={(e) => setAddress({ ...address, email: e.target.value })}
                        placeholder="you@example.com"
                        className="mt-1 min-h-[42px] w-full rounded-xl border border-[#E6DCCF] bg-white px-3.5 text-sm focus:border-[#E05A33] focus:outline-none"
                      />
                      {addrErrors.email && (
                        <p role="alert" className="mt-1 text-xs text-rose-600">{addrErrors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="ship-street" className="block text-xs font-semibold">
                      House / Flat No., Building &amp; Street
                    </label>
                    <input
                      id="ship-street"
                      type="text"
                      value={address.street}
                      onChange={(e) => setAddress({ ...address, street: e.target.value })}
                      placeholder="12-4-88, Jubilee Hills Road No. 5"
                      className="mt-1 min-h-[42px] w-full rounded-xl border border-[#E6DCCF] bg-white px-3.5 text-sm focus:border-[#E05A33] focus:outline-none"
                    />
                    {addrErrors.street && (
                      <p role="alert" className="mt-1 text-xs text-rose-600">{addrErrors.street}</p>
                    )}
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3">
                    <div>
                      <label htmlFor="ship-city" className="block text-xs font-semibold">
                        City
                      </label>
                      <input
                        id="ship-city"
                        type="text"
                        value={address.city}
                        onChange={(e) => setAddress({ ...address, city: e.target.value })}
                        placeholder="Hyderabad"
                        className="mt-1 min-h-[42px] w-full rounded-xl border border-[#E6DCCF] bg-white px-3.5 text-sm focus:border-[#E05A33] focus:outline-none"
                      />
                      {addrErrors.city && (
                        <p role="alert" className="mt-1 text-xs text-rose-600">{addrErrors.city}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="ship-state" className="block text-xs font-semibold">
                        State
                      </label>
                      <select
                        id="ship-state"
                        value={address.state}
                        onChange={(e) => setAddress({ ...address, state: e.target.value })}
                        className="mt-1 min-h-[42px] w-full rounded-xl border border-[#E6DCCF] bg-white px-2.5 text-sm focus:border-[#E05A33] focus:outline-none"
                      >
                        {INDIAN_STATES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="ship-pin" className="block text-xs font-semibold">
                        PIN Code
                      </label>
                      <input
                        id="ship-pin"
                        type="text"
                        maxLength={6}
                        value={address.pincode}
                        onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                        placeholder="500033"
                        className="mt-1 min-h-[42px] w-full rounded-xl border border-[#E6DCCF] bg-white px-3.5 text-sm focus:border-[#E05A33] focus:outline-none"
                      />
                      {addrErrors.pincode && (
                        <p role="alert" className="mt-1 text-xs text-rose-600">{addrErrors.pincode}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="ship-note" className="block text-xs font-semibold">
                      Delivery / Gift Card Note (Optional)
                    </label>
                    <textarea
                      id="ship-note"
                      rows={2}
                      value={address.note}
                      onChange={(e) => setAddress({ ...address, note: e.target.value })}
                      placeholder="Message for recipient or gate delivery instruction..."
                      className="mt-1 w-full rounded-xl border border-[#E6DCCF] bg-white p-3 text-sm focus:border-[#E05A33] focus:outline-none"
                    />
                  </div>
                </form>
              )}

              {stage === 'payment' && (
                <form id="payment-form" onSubmit={handlePayNow} className="space-y-4">
                  <div className="rounded-2xl border border-[#E6DCCF] bg-white p-4 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[#6E6058]">DELIVER TO</span>
                      <button
                        type="button"
                        onClick={() => setStage('address')}
                        className="font-semibold text-[#E05A33] hover:underline"
                      >
                        Edit Address
                      </button>
                    </div>
                    <p className="mt-1.5 font-semibold text-[#1C1512]">
                      {address.fullName} · {address.phone}
                    </p>
                    <p className="mt-0.5 text-[#6E6058]">
                      {address.street}, {address.city}, {address.state} — {address.pincode}
                    </p>
                  </div>

                  <div>
                    <div className="text-xs font-semibold">Select Payment Method</div>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {[
                        { id: 'upi', label: 'UPI / QR', icon: Smartphone },
                        { id: 'card', label: 'Card', icon: CreditCard },
                        { id: 'netbanking', label: 'Net Banking', icon: ShieldCheck },
                        { id: 'cod', label: 'Cash on Delivery', icon: Truck },
                      ].map((m) => {
                        const Icon = m.icon;
                        const active = paymentMethod === m.id;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => {
                              setPaymentMethod(m.id);
                              setPayError('');
                            }}
                            className={`flex min-h-[44px] items-center gap-2 rounded-xl border px-3 text-xs font-semibold transition-colors ${
                              active
                                ? 'border-[#E05A33] bg-[#E05A33]/10 text-[#C54823]'
                                : 'border-[#E6DCCF] bg-white text-[#6E6058]'
                            }`}
                          >
                            <Icon className="h-4 w-4 shrink-0" />
                            <span>{m.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {paymentMethod === 'upi' && (
                    <div className="rounded-2xl border border-[#E6DCCF] bg-white p-4">
                      <label htmlFor="pay-upi" className="block text-xs font-semibold">
                        UPI ID (GPay, PhonePe, Paytm, BHIM)
                      </label>
                      <input
                        id="pay-upi"
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@okaxis"
                        className="mt-2 min-h-[42px] w-full rounded-xl border border-[#E6DCCF] px-3.5 text-sm focus:border-[#E05A33] focus:outline-none"
                      />
                    </div>
                  )}

                  {paymentMethod === 'card' && (
                    <div className="space-y-3 rounded-2xl border border-[#E6DCCF] bg-white p-4">
                      <div>
                        <label htmlFor="pay-card-num" className="block text-xs font-semibold">
                          Card Number
                        </label>
                        <input
                          id="pay-card-num"
                          type="text"
                          value={card.number}
                          onChange={(e) => setCard({ ...card, number: e.target.value })}
                          placeholder="4242 4242 4242 4242"
                          className="mt-1 min-h-[42px] w-full rounded-xl border border-[#E6DCCF] px-3.5 font-mono text-sm focus:border-[#E05A33] focus:outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="pay-card-exp" className="block text-xs font-semibold">
                            Expiry (MM/YY)
                          </label>
                          <input
                            id="pay-card-exp"
                            type="text"
                            maxLength={5}
                            value={card.expiry}
                            onChange={(e) => setCard({ ...card, expiry: e.target.value })}
                            placeholder="09/29"
                            className="mt-1 min-h-[42px] w-full rounded-xl border border-[#E6DCCF] px-3.5 font-mono text-sm focus:border-[#E05A33] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label htmlFor="pay-card-cvv" className="block text-xs font-semibold">
                            CVV
                          </label>
                          <input
                            id="pay-card-cvv"
                            type="password"
                            maxLength={4}
                            value={card.cvv}
                            onChange={(e) => setCard({ ...card, cvv: e.target.value })}
                            placeholder="123"
                            className="mt-1 min-h-[42px] w-full rounded-xl border border-[#E6DCCF] px-3.5 font-mono text-sm focus:border-[#E05A33] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'netbanking' && (
                    <div className="rounded-2xl border border-[#E6DCCF] bg-white p-4">
                      <label htmlFor="pay-bank" className="block text-xs font-semibold">
                        Choose Bank
                      </label>
                      <select
                        id="pay-bank"
                        value={bankName}
                        onChange={(e) => setBankName(e.target.value)}
                        className="mt-2 min-h-[42px] w-full rounded-xl border border-[#E6DCCF] px-3 text-sm focus:border-[#E05A33] focus:outline-none"
                      >
                        {['State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra'].map(
                          (b) => (
                            <option key={b} value={b}>
                              {b}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                  )}

                  {paymentMethod === 'cod' && (
                    <div className="rounded-2xl border border-[#E6DCCF] bg-white p-4 text-xs text-[#6E6058]">
                      Pay directly via cash or UPI upon doorstep delivery. Custom orders will be
                      confirmed by phone/email before dispatch.
                    </div>
                  )}

                  {payError && (
                    <p role="alert" className="text-xs font-semibold text-rose-600">
                      {payError}
                    </p>
                  )}

                  <p className="rounded-xl bg-[#F3EDE3] p-3 font-mono text-[11px] text-[#6E6058]">
                    Interactive order &amp; checkout preview — no real online charge is processed.
                    Confirming generates your complete order receipt for our fulfillment team.
                  </p>
                </form>
              )}

              {stage === 'confirmed' && confirmedOrder && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-5"
                >
                  <div className="rounded-3xl border border-[#059669]/30 bg-[#059669]/8 p-6 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-[#059669]" />
                    <span className="mt-3 inline-block rounded-full bg-[#059669] px-3 py-0.5 font-mono text-[10px] font-semibold text-white">
                      PAYMENT DONE · ORDER CONFIRMED
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold text-[#1C1512]">
                      Thank you, {confirmedOrder.address.fullName}!
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#6E6058]">
                      Order ID: <strong className="text-[#1C1512]">{confirmedOrder.orderId}</strong> ·{' '}
                      {confirmedOrder.date}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#E6DCCF] bg-white p-4 text-xs">
                    <div className="font-mono text-[10px] text-[#6E6058]">SHIPPING TO</div>
                    <p className="mt-1 font-semibold text-[#1C1512]">
                      {confirmedOrder.address.fullName} ({confirmedOrder.address.phone})
                    </p>
                    <p className="mt-0.5 text-[#6E6058]">
                      {confirmedOrder.address.street}, {confirmedOrder.address.city},{' '}
                      {confirmedOrder.address.state} — {confirmedOrder.address.pincode}
                    </p>
                    <div className="mt-3 border-t border-[#F0E8DC] pt-3 font-mono text-[11px] text-[#1C1512]">
                      Paid ₹{confirmedOrder.totalPaid.toLocaleString('en-IN')} via{' '}
                      {confirmedOrder.paymentLabel}
                    </div>
                  </div>

                  <div className="space-y-2 rounded-2xl border border-[#E6DCCF] bg-white p-4">
                    <div className="font-mono text-[10px] text-[#6E6058]">ITEMS ORDERED</div>
                    {confirmedOrder.items.map((it) => (
                      <div key={it.cartKey} className="flex justify-between gap-2 text-xs">
                        <div>
                          <span className="font-semibold">
                            {it.quantity}× {it.name}
                          </span>
                          <div className="text-[11px] text-[#6E6058]">
                            {it.colorName} · {it.size} · &ldquo;{it.customText}&rdquo;
                          </div>
                        </div>
                        <span className="font-mono font-semibold">
                          ₹{(it.unitPrice * it.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="grid gap-2.5 sm:grid-cols-2">
                    <a
                      href={emailOrderHref}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#E05A33] px-4 text-xs font-semibold text-white hover:bg-[#C54823]"
                    >
                      <Mail className="h-4 w-4" />
                      Send Order to Team
                    </a>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#E6DCCF] bg-white px-4 text-xs font-semibold text-[#1C1512] hover:border-[#1C1512]"
                    >
                      <Printer className="h-4 w-4" />
                      Print Receipt
                    </button>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Footer Action Bar */}
            {items.length > 0 && stage !== 'confirmed' && (
              <div className="border-t border-[#E6DCCF] bg-white px-5 py-4 sm:px-6">
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between text-[#6E6058]">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#059669]">
                      <span>Promo (DESTINY10)</span>
                      <span>−₹{discount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  {giftFee > 0 && (
                    <div className="flex justify-between text-[#6E6058]">
                      <span>Gift Wrap &amp; Card</span>
                      <span>₹{giftFee}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#6E6058]">
                    <span>Delivery</span>
                    <span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                  </div>
                  <div className="flex justify-between border-t border-[#F0E8DC] pt-2 font-display text-base font-bold text-[#1C1512]">
                    <span>Total</span>
                    <span>₹{grandTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="mt-4 flex gap-2.5">
                  {stage !== 'bag' && (
                    <button
                      type="button"
                      onClick={() => setStage(stage === 'payment' ? 'address' : 'bag')}
                      className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-[#E6DCCF] px-4 text-xs font-semibold text-[#1C1512] hover:border-[#1C1512]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      Back
                    </button>
                  )}

                  {stage === 'bag' && (
                    <button
                      type="button"
                      onClick={() => setStage('address')}
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#E05A33] px-6 text-sm font-semibold text-white hover:bg-[#C54823]"
                    >
                      Continue to Address
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}

                  {stage === 'address' && (
                    <button
                      type="submit"
                      form="shipping-address-form"
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#E05A33] px-6 text-sm font-semibold text-white hover:bg-[#C54823]"
                    >
                      Continue to Payment
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}

                  {stage === 'payment' && (
                    <button
                      type="submit"
                      form="payment-form"
                      disabled={isPaying}
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#059669] px-6 text-sm font-semibold text-white hover:bg-[#047857] disabled:opacity-70"
                    >
                      {isPaying ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Processing Payment...
                        </>
                      ) : (
                        <>
                          Pay ₹{grandTotal.toLocaleString('en-IN')} &amp; Place Order
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            )}

            {stage === 'confirmed' && (
              <div className="border-t border-[#E6DCCF] bg-white px-5 py-4 sm:px-6">
                <button
                  type="button"
                  onClick={handleFinishAndReset}
                  className="min-h-[46px] w-full rounded-full bg-[#1C1512] px-6 text-sm font-semibold text-white hover:bg-[#E05A33]"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
