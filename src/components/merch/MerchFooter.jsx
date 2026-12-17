import { ShieldCheck } from 'lucide-react';
import { BrandMark } from '../BrandMark';

export function MerchFooter() {
  return (
    <footer className="border-t border-[#E6DCCF] bg-[#1C1512] py-12 text-[#FAF7F2]">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <BrandMark size={34} />
          <div>
            <div className="font-display text-sm font-bold tracking-[0.18em]">
              DESTINY MERCHANDISE
            </div>
            <div className="font-mono text-[11px] text-[#B8ABA0]">
              Destiny Communications · Hyderabad, Telangana, India
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs text-[#D5C9BA]">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-[#059669]" />
            Secure Checkout Flow
          </span>
          <a href="mailto:info@destinione.com" className="hover:text-[#F5B041]">
            info@destinione.com
          </a>
        </div>
      </div>
    </footer>
  );
}
