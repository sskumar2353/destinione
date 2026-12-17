import { motion } from 'framer-motion';
import { CheckCircle2, Mail, Printer } from 'lucide-react';

export function OrderConfirmedStep({ confirmedOrder }) {
  const emailOrderHref = `mailto:info@destinione.com?subject=${encodeURIComponent(
    `[Destiny Merchandise Order] ${confirmedOrder.orderId}`
  )}&body=${encodeURIComponent(
    `Order ID: ${confirmedOrder.orderId}\nCustomer: ${confirmedOrder.address.fullName} (${confirmedOrder.address.phone})\nAddress: ${confirmedOrder.address.street}, ${confirmedOrder.address.city}, ${confirmedOrder.address.state} - ${confirmedOrder.address.pincode}\nPayment: ${confirmedOrder.paymentLabel}\nTotal: ₹${confirmedOrder.totalPaid.toLocaleString('en-IN')}\n\nItems:\n${confirmedOrder.items
      .map(
        (it) =>
          `- ${it.quantity}x ${it.name} [${it.colorName}, ${it.size}, Text: "${it.customText}"]`
      )
      .join('\n')}`
  )}`;

  return (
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
  );
}
