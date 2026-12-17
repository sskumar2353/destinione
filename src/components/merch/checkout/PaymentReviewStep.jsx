import { CreditCard, ShieldCheck, Smartphone, Truck } from 'lucide-react';

const PAYMENT_OPTIONS = [
  { id: 'upi', label: 'UPI / QR', icon: Smartphone },
  { id: 'card', label: 'Card', icon: CreditCard },
  { id: 'netbanking', label: 'Net Banking', icon: ShieldCheck },
  { id: 'cod', label: 'Cash on Delivery', icon: Truck },
];

export function PaymentReviewStep({
  address,
  paymentMethod,
  upiId,
  card,
  bankName,
  payError,
  onEditAddress,
  onSelectMethod,
  onUpiChange,
  onCardChange,
  onBankChange,
  onSubmit,
}) {
  return (
    <form id="payment-form" onSubmit={onSubmit} className="space-y-4">
      <div className="rounded-2xl border border-[#E6DCCF] bg-white p-4 text-xs">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[#6E6058]">DELIVER TO</span>
          <button
            type="button"
            onClick={onEditAddress}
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
          {PAYMENT_OPTIONS.map((m) => {
            const Icon = m.icon;
            const active = paymentMethod === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onSelectMethod(m.id)}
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
            onChange={(e) => onUpiChange(e.target.value)}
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
              onChange={(e) => onCardChange({ ...card, number: e.target.value })}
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
                onChange={(e) => onCardChange({ ...card, expiry: e.target.value })}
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
                onChange={(e) => onCardChange({ ...card, cvv: e.target.value })}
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
            onChange={(e) => onBankChange(e.target.value)}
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
          Pay directly via cash or UPI upon doorstep delivery. Custom orders will be confirmed by
          phone/email before dispatch.
        </div>
      )}

      {payError && (
        <p role="alert" className="text-xs font-semibold text-rose-600">
          {payError}
        </p>
      )}

      <p className="rounded-xl bg-[#F3EDE3] p-3 font-mono text-[11px] text-[#6E6058]">
        Interactive order &amp; checkout preview — no real online charge is processed. Confirming
        generates your complete order receipt for our fulfillment team.
      </p>
    </form>
  );
}
