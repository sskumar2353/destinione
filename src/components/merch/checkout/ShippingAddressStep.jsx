import { MapPin } from 'lucide-react';
import { INDIAN_STATES } from '../../../data/merchData';

export function ShippingAddressStep({ address, errors, onChange, onSubmit }) {
  return (
    <form id="shipping-address-form" onSubmit={onSubmit} noValidate className="space-y-3.5">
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
          onChange={(e) => onChange('fullName', e.target.value)}
          placeholder="e.g. Samuel David"
          className="mt-1 min-h-[42px] w-full rounded-xl border border-[#E6DCCF] bg-white px-3.5 text-sm focus:border-[#E05A33] focus:outline-none"
        />
        {errors.fullName && (
          <p role="alert" className="mt-1 text-xs text-rose-600">{errors.fullName}</p>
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
            onChange={(e) => onChange('phone', e.target.value)}
            placeholder="9876543210"
            className="mt-1 min-h-[42px] w-full rounded-xl border border-[#E6DCCF] bg-white px-3.5 text-sm focus:border-[#E05A33] focus:outline-none"
          />
          {errors.phone && (
            <p role="alert" className="mt-1 text-xs text-rose-600">{errors.phone}</p>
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
            onChange={(e) => onChange('email', e.target.value)}
            placeholder="you@example.com"
            className="mt-1 min-h-[42px] w-full rounded-xl border border-[#E6DCCF] bg-white px-3.5 text-sm focus:border-[#E05A33] focus:outline-none"
          />
          {errors.email && (
            <p role="alert" className="mt-1 text-xs text-rose-600">{errors.email}</p>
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
          onChange={(e) => onChange('street', e.target.value)}
          placeholder="12-4-88, Jubilee Hills Road No. 5"
          className="mt-1 min-h-[42px] w-full rounded-xl border border-[#E6DCCF] bg-white px-3.5 text-sm focus:border-[#E05A33] focus:outline-none"
        />
        {errors.street && (
          <p role="alert" className="mt-1 text-xs text-rose-600">{errors.street}</p>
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
            onChange={(e) => onChange('city', e.target.value)}
            placeholder="Hyderabad"
            className="mt-1 min-h-[42px] w-full rounded-xl border border-[#E6DCCF] bg-white px-3.5 text-sm focus:border-[#E05A33] focus:outline-none"
          />
          {errors.city && (
            <p role="alert" className="mt-1 text-xs text-rose-600">{errors.city}</p>
          )}
        </div>

        <div>
          <label htmlFor="ship-state" className="block text-xs font-semibold">
            State
          </label>
          <select
            id="ship-state"
            value={address.state}
            onChange={(e) => onChange('state', e.target.value)}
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
            onChange={(e) => onChange('pincode', e.target.value)}
            placeholder="500033"
            className="mt-1 min-h-[42px] w-full rounded-xl border border-[#E6DCCF] bg-white px-3.5 text-sm focus:border-[#E05A33] focus:outline-none"
          />
          {errors.pincode && (
            <p role="alert" className="mt-1 text-xs text-rose-600">{errors.pincode}</p>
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
          onChange={(e) => onChange('note', e.target.value)}
          placeholder="Message for recipient or gate delivery instruction..."
          className="mt-1 w-full rounded-xl border border-[#E6DCCF] bg-white p-3 text-sm focus:border-[#E05A33] focus:outline-none"
        />
      </div>
    </form>
  );
}
