import { useEffect, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  Calendar,
  Gift,
  Palette,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { CartCheckoutDrawer } from '../components/merch/CartCheckoutDrawer';
import { MerchCatalog } from '../components/merch/MerchCatalog';
import { MerchCustomizerSection } from '../components/merch/MerchCustomizerSection';
import { MERCH_PRODUCTS } from '../data/merchData';

const STORAGE_KEY = 'destinione_merch_cart_v1';

export function MerchPage() {
  const [selectedForCustomizer, setSelectedForCustomizer] = useState(MERCH_PRODUCTS[2]);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  const addItemToCart = (newItem) => {
    const cartKey = `${newItem.productId}__${newItem.colorId}__${newItem.size}__${newItem.placement}__${newItem.fontStyleId}__${newItem.customText}`;
    setCartItems((prev) => {
      const existing = prev.find((it) => it.cartKey === cartKey);
      if (existing) {
        return prev.map((it) =>
          it.cartKey === cartKey ? { ...it, quantity: it.quantity + newItem.quantity } : it
        );
      }
      return [...prev, { ...newItem, cartKey }];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (cartKey, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((it) => it.cartKey !== cartKey));
      return;
    }
    setCartItems((prev) =>
      prev.map((it) => (it.cartKey === cartKey ? { ...it, quantity: nextQty } : it))
    );
  };

  const handleRemoveItem = (cartKey) => {
    setCartItems((prev) => prev.filter((it) => it.cartKey !== cartKey));
  };

  const handleCustomizeFromCard = (product) => {
    setSelectedForCustomizer(product);
    const el = document.getElementById('customizer-studio');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const totalCount = cartItems.reduce((sum, it) => sum + it.quantity, 0);
  const totalSubtotal = cartItems.reduce((sum, it) => sum + it.unitPrice * it.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="merch-dot-pattern min-h-screen text-[#1C1512]">
        {/* Salepoint Promo Ribbon */}
        <div className="bg-[#1C1512] px-4 py-2 text-center font-mono text-[11px] tracking-wide text-[#FAF7F2]">
          SALEPOINT OFFER: Use code <strong className="text-[#F5B041]">DESTINY10</strong> for 10%
          off · Free delivery across India on orders ₹1,499+ · 2027 Calendars now live
        </div>

        {/* Sticky Boutique Header */}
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
                    DESTINY MERCH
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
              onClick={() => setCartOpen(true)}
              className="inline-flex min-h-[42px] items-center gap-2.5 rounded-full bg-[#E05A33] px-5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#C54823]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Bag ({totalCount})</span>
              {totalSubtotal > 0 && (
                <span className="hidden border-l border-white/30 pl-2 font-mono sm:inline">
                  ₹{totalSubtotal.toLocaleString('en-IN')}
                </span>
              )}
            </motion.button>
          </div>
        </header>

        <main>
          {/* Editorial Store Hero */}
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

              {/* Catchy Highlight Feature Bento */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="grid gap-3 sm:grid-cols-2 lg:col-span-5"
              >
                {[
                  {
                    icon: Palette,
                    title: 'In-Page Custom Studio',
                    desc: 'Preview your verse, name, colour & font live before ordering.',
                    tone: 'bg-[#E05A33] text-white',
                  },
                  {
                    icon: Calendar,
                    title: '2027 Calendar Editions',
                    desc: 'Desk & Wall scripture calendars ready for families and teams.',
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
                ].map((box) => {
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

          <MerchCatalog
            onCustomizeProduct={handleCustomizeFromCard}
            onQuickAdd={addItemToCart}
          />

          <MerchCustomizerSection
            key={selectedForCustomizer.id}
            selectedProduct={selectedForCustomizer}
            onSelectProduct={setSelectedForCustomizer}
            onAddToCart={addItemToCart}
          />
        </main>

        {/* Store Footer */}
        <footer className="border-t border-[#E6DCCF] bg-[#1C1512] py-12 text-[#FAF7F2]">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <BrandMark size={34} />
              <div>
                <div className="font-display text-sm font-bold tracking-[0.18em]">
                  DESTINY MERCH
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

        <CartCheckoutDrawer
          isOpen={cartOpen}
          items={cartItems}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearCart={() => setCartItems([])}
          onClose={() => setCartOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
