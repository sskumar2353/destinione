import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { BrandMark } from '../BrandMark';

export function MerchHeader({ totalCount, totalSubtotal, onOpenCart }) {
  return (
    <>
      <div className="bg-[#1C1512] px-4 py-2 text-center font-mono text-[11px] tracking-wide text-[#FAF7F2]">
        SALEPOINT OFFER: Use code <strong className="text-[#F5B041]">DESTINY10</strong> for 10%
        off · Free delivery across India on orders ₹1,499+ · 2027 Calendars now live
      </div>

      <header className="sticky top-0 z-40 border-b border-[#E6DCCF] bg-[#FAF7F2]/92 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <a
              href="/"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#E6DCCF] bg-white px-3 py-1.5 text-xs font-medium text-[#6E6058] transition-colors hover:border-[#1C1512] hover:text-[#1C1512]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Destinione Home</span>
            </a>
            <div className="flex items-center gap-2.5">
              <BrandMark size={30} />
              <div>
                <span className="block font-display text-sm font-bold tracking-[0.16em] text-[#1C1512]">
                  DESTINY MERCHANDISE
                </span>
                <span className="hidden font-mono text-[10px] text-[#E05A33] sm:block">
                  APPAREL · 2027 CALENDARS · CUSTOM GIFTS
                </span>
              </div>
            </div>
          </div>

          <nav aria-label="Store navigation" className="hidden items-center gap-6 md:flex">
            <a href="#catalog" className="text-sm font-medium text-[#6E6058] hover:text-[#1C1512]">
              Collection
            </a>
            <a
              href="#customizer-studio"
              className="text-sm font-medium text-[#6E6058] hover:text-[#1C1512]"
            >
              Customiser Studio
            </a>
          </nav>

          <motion.button
            type="button"
            key={totalCount}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenCart}
            className="inline-flex min-h-[42px] items-center gap-2.5 rounded-full bg-[#E05A33] px-5 py-2 text-xs font-semibold whitespace-nowrap text-white shadow-sm transition-colors hover:bg-[#C54823]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" />
            <span>Bag ({totalCount})</span>
            {totalSubtotal > 0 && (
              <span className="hidden border-l border-white/30 pl-2 font-mono sm:inline">
                ₹{totalSubtotal.toLocaleString('en-IN')}
              </span>
            )}
          </motion.button>
        </div>
      </header>
    </>
  );
}
