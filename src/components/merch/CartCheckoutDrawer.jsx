import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Loader2, ShoppingBag, X } from 'lucide-react';
import { CartBagStep } from './checkout/CartBagStep';
import { OrderConfirmedStep } from './checkout/OrderConfirmedStep';
import { PaymentReviewStep } from './checkout/PaymentReviewStep';
import { ShippingAddressStep } from './checkout/ShippingAddressStep';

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

            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              {stage === 'bag' && (
                <CartBagStep
                  items={items}
                  giftWrap={giftWrap}
                  promoInput={promoInput}
                  promoApplied={promoApplied}
                  promoError={promoError}
                  onUpdateQty={onUpdateQty}
                  onRemoveItem={onRemoveItem}
                  onToggleGiftWrap={setGiftWrap}
                  onPromoInputChange={setPromoInput}
                  onApplyPromo={handleApplyPromo}
                  onBrowseProducts={onClose}
                />
              )}

              {stage === 'address' && (
                <ShippingAddressStep
                  address={address}
                  errors={addrErrors}
                  onChange={(field, val) => setAddress((prev) => ({ ...prev, [field]: val }))}
                  onSubmit={handleValidateAddress}
                />
              )}

              {stage === 'payment' && (
                <PaymentReviewStep
                  address={address}
                  paymentMethod={paymentMethod}
                  upiId={upiId}
                  card={card}
                  bankName={bankName}
                  payError={payError}
                  onEditAddress={() => setStage('address')}
                  onSelectMethod={(method) => {
                    setPaymentMethod(method);
                    setPayError('');
                  }}
                  onUpiChange={setUpiId}
                  onCardChange={setCard}
                  onBankChange={setBankName}
                  onSubmit={handlePayNow}
                />
              )}

              {stage === 'confirmed' && confirmedOrder && (
                <OrderConfirmedStep confirmedOrder={confirmedOrder} />
              )}
            </div>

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
