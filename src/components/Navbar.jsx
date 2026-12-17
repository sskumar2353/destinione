import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE_META } from '../data/destinioneData';
import { MICRO_INTERACTION, STANDARD_TRANSITION } from '../lib/motion';
import { BrandMark } from './BrandMark';

export function Navbar({ activeSection, onNavigate, onStartProject }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLink = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={STANDARD_TRANSITION}
        className={`sticky top-0 z-40 h-[72px] border-b transition-colors duration-300 ${
          scrolled
            ? 'border-white/12 bg-[#041518]/92 backdrop-blur-md'
            : 'border-white/[0.06] bg-[#041518]/50'
        }`}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <motion.button
            type="button"
            whileHover={{ opacity: 0.9 }}
            whileTap={MICRO_INTERACTION.tapPress}
            onClick={() => handleLink('hero')}
            className="flex min-h-[44px] shrink-0 items-center gap-3 text-left"
            aria-label="Destinione Home"
          >
            <BrandMark size={32} />
            <div className="flex items-baseline gap-2.5">
              <span className="font-display text-sm font-bold tracking-[0.2em] text-white whitespace-nowrap">
                {SITE_META.shortBrand}
              </span>
              <span className="hidden font-mono text-[11px] text-slate-400 xl:inline whitespace-nowrap">
                / Destiny Communications
              </span>
            </div>
          </motion.button>

          <nav aria-label="Primary" className="hidden items-center gap-5 xl:gap-7 lg:flex">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...STANDARD_TRANSITION, delay: 0.04 * idx }}
                  whileHover={{ y: -1 }}
                  whileTap={MICRO_INTERACTION.tapPress}
                  onClick={() => handleLink(item.id)}
                  className={`relative flex min-h-[44px] items-center text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={STANDARD_TRANSITION}
                      className="absolute right-0 bottom-1.5 left-0 h-[2px] rounded-full bg-[#A3FF12]"
                    />
                  )}
                </motion.button>
              );
            })}
            <motion.a
              href="/merch.html"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -1 }}
              whileTap={MICRO_INTERACTION.tapPress}
              className="inline-flex min-h-[44px] items-center gap-1 text-sm font-medium whitespace-nowrap text-[#A3FF12] transition-colors hover:text-[#b8ff47]"
            >
              <span>Merchandise</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </motion.a>
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <motion.button
              type="button"
              whileHover={MICRO_INTERACTION.hoverLift}
              whileTap={MICRO_INTERACTION.tapPress}
              onClick={() => onStartProject('Media')}
              className="hidden min-h-[40px] items-center gap-2 rounded-full bg-[#A3FF12] px-5 py-2 text-xs font-semibold tracking-wide text-[#041518] whitespace-nowrap transition-colors hover:bg-[#b8ff47] sm:inline-flex"
            >
              Start a Project
            </motion.button>

            <motion.button
              ref={menuButtonRef}
              type="button"
              whileTap={MICRO_INTERACTION.tapPress}
              onClick={() => setMobileOpen(true)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-white/15 bg-white/[0.03] text-slate-200 transition-colors hover:border-white/30 lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-overlay"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </motion.button>
          </div>
        </div>

        {/* Scroll progress indicator along header bottom */}
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="absolute right-0 bottom-0 left-0 h-[1.5px] origin-left bg-[#A3FF12]/70"
        />
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#041518] px-6 py-5 lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={STANDARD_TRANSITION}
              className="flex h-[52px] items-center justify-between border-b border-white/10 pb-4"
            >
              <div className="flex items-center gap-3">
                <BrandMark size={30} />
                <span className="font-display text-sm font-bold tracking-[0.2em] text-white">
                  {SITE_META.shortBrand}
                </span>
              </div>
              <motion.button
                ref={closeButtonRef}
                type="button"
                whileTap={MICRO_INTERACTION.tapPress}
                onClick={() => {
                  setMobileOpen(false);
                  menuButtonRef.current?.focus();
                }}
                aria-label="Close navigation menu"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-white/15 text-slate-200"
              >
                <X className="h-5 w-5" />
              </motion.button>
            </motion.div>

            <nav aria-label="Mobile sections" className="my-auto flex flex-col gap-2 py-8">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.045, ...STANDARD_TRANSITION }}
                    whileTap={MICRO_INTERACTION.tapPress}
                    onClick={() => handleLink(item.id)}
                    className={`flex min-h-[56px] items-baseline justify-between border-b border-white/[0.07] py-3 text-left transition-colors ${
                      isActive ? 'text-[#A3FF12]' : 'text-slate-100 hover:text-[#A3FF12]'
                    }`}
                  >
                    <span className="font-display text-2xl font-semibold">{item.label}</span>
                    <span className="font-mono text-xs text-slate-500">{item.number}</span>
                  </motion.button>
                );
              })}
              <motion.a
                href="/merch.html"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.24, ...STANDARD_TRANSITION }}
                className="flex min-h-[56px] items-baseline justify-between border-b border-white/[0.07] py-3 text-left text-[#A3FF12]"
              >
                <span className="font-display text-2xl font-semibold">Merchandise Store</span>
                <span className="inline-flex items-center gap-1 font-mono text-xs">
                  NEW TAB <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </motion.a>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16, ...STANDARD_TRANSITION }}
              className="border-t border-white/10 pt-5"
            >
              <motion.button
                type="button"
                whileTap={MICRO_INTERACTION.tapPress}
                onClick={() => {
                  setMobileOpen(false);
                  onStartProject('Media');
                }}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#A3FF12] px-6 py-3 text-sm font-semibold text-[#041518]"
              >
                Start a Project
                <ArrowRight className="h-4 w-4" />
              </motion.button>
              <p className="mt-3 text-center font-mono text-[11px] text-slate-400">
                {SITE_META.location} · {SITE_META.email}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
