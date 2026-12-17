import { motion } from 'framer-motion';
import { ArrowDown, Calendar, Gift, Palette, Sparkles, Truck } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Palette,
    title: '3D Canva-Style Studio',
    desc: 'Rotate T-shirts, Wallets, Pens & Cushions in 3D and adjust text live.',
    tone: 'bg-[#E05A33] text-white',
  },
  {
    icon: Calendar,
    title: '2027 Calendar Editions',
    desc: 'Pick your 2027 calendar type or approach our team for custom design.',
    tone: 'bg-white text-[#1C1512] border border-[#E6DCCF]',
  },
  {
    icon: Gift,
    title: 'Office Gift Packs',
    desc: 'Curated diary, pen, keychain & coaster boxes for events.',
    tone: 'bg-white text-[#1C1512] border border-[#E6DCCF]',
  },
  {
    icon: Truck,
    title: 'Pan-India Checkout',
    desc: 'Add address, choose UPI/Card/COD & get instant receipt.',
    tone: 'bg-[#261B17] text-[#FAF7F2]',
  },
];

export function MerchHero() {
  return (
    <section className="border-b border-[#E6DCCF] py-12 sm:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#C98A1A]/40 bg-[#C98A1A]/10 px-3.5 py-1 font-mono text-[11px] font-medium text-[#8D5E0C]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            SHOP WITH PURPOSE · 2027 COLLECTION
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 }}
            className="mt-4 font-display text-4xl font-bold tracking-tight text-[#1C1512] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]"
          >
            Wear Your Faith.
            <br />
            <span className="text-[#E05A33]">Gift With Purpose.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#6E6058] sm:text-lg"
          >
            Christian-themed tees, live customisable apparel, 2027 scripture calendars,
            engraved keychains, curated office gift packs, wallets, pens, and embroidered
            cushions—crafted and shipped straight from Hyderabad.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#catalog"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#1C1512] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#E05A33]"
            >
              Shop All Products
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href="#customizer-studio"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#1C1512]/25 bg-white px-7 py-3 text-sm font-semibold text-[#1C1512] transition-colors hover:border-[#E05A33] hover:text-[#E05A33]"
            >
              <Palette className="h-4 w-4 text-[#E05A33]" />
              Customise Live
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="grid gap-3 sm:grid-cols-2 lg:col-span-5"
        >
          {HIGHLIGHTS.map((box) => {
            const Icon = box.icon;
            return (
              <div key={box.title} className={`rounded-2xl p-5 shadow-sm ${box.tone}`}>
                <Icon className="h-5 w-5 opacity-90" />
                <h2 className="mt-3 font-display text-base font-bold">{box.title}</h2>
                <p className="mt-1 text-xs leading-relaxed opacity-85">{box.desc}</p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
