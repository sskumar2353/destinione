import { motion } from 'framer-motion';
import { ArrowRight, ArrowUp, Mail, MapPin } from 'lucide-react';
import { DIVISIONS_LIST, SITE_META } from '../data/destinioneData';
import {
  LINE_REVEAL,
  MICRO_INTERACTION,
  SECTION_REVEAL,
  STAGGER_CONTAINER,
  STAGGER_ITEM,
} from '../lib/motion';
import { BrandMark } from './BrandMark';

export function Footer({ onSelectDivision, onStartProject }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#031013] pt-18 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Final Editorial Conversion Block */}
        <motion.div
          variants={SECTION_REVEAL}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="border-b border-white/10 pb-14"
        >
          <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-slate-400">
            <span className="text-[#A3FF12]">06</span>
            <motion.span
              variants={LINE_REVEAL}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="h-px w-6 bg-white/25"
              aria-hidden="true"
            />
            <span>START A PROJECT</span>
          </div>
          <div className="mt-6 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl"
              >
                READY TO BUILD
                <br />
                <span className="text-[#A3FF12]">WHAT&apos;S NEXT?</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base"
              >
                Partner with Destiny Communications across News, Technology, Branding, Publishing,
                Learning, and Merchandise.
              </motion.p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                whileHover={MICRO_INTERACTION.hoverLift}
                whileTap={MICRO_INTERACTION.tapPress}
                onClick={() => onStartProject('Media')}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#A3FF12] px-7 py-3 text-sm font-semibold text-[#041518] transition-colors hover:bg-[#b8ff47]"
              >
                Start a Project
                <ArrowRight className="h-4 w-4" />
              </motion.button>
              <motion.a
                whileHover={MICRO_INTERACTION.hoverLift}
                whileTap={MICRO_INTERACTION.tapPress}
                href={`mailto:${SITE_META.email}`}
                className="inline-flex min-h-[48px] items-center rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-white/40 hover:text-white"
              >
                {SITE_META.email}
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Structured Bottom Directory */}
        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-10 py-12 md:grid-cols-12"
        >
          <motion.div variants={STAGGER_ITEM} className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandMark size={34} />
              <div>
                <div className="font-display text-sm font-bold tracking-[0.2em] text-white">
                  {SITE_META.shortBrand}
                </div>
                <div className="font-mono text-[11px] text-slate-400">
                  {SITE_META.brand}
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {SITE_META.tagline}
            </p>
          </motion.div>

          <motion.div variants={STAGGER_ITEM} className="md:col-span-4">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-400">
              Divisions
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-y-2.5 gap-x-4">
              {DIVISIONS_LIST.map((item) => (
                <li key={item.id}>
                  {item.id === 'merch' ? (
                    <a
                      href="/merch.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-left text-sm text-[#A3FF12] transition-colors hover:underline"
                    >
                      {item.name.replace('Destiny ', '')} ↗
                    </a>
                  ) : (
                    <motion.button
                      type="button"
                      whileHover={{ x: 2 }}
                      whileTap={MICRO_INTERACTION.tapPress}
                      onClick={() => onSelectDivision(item.id)}
                      className="text-left text-sm text-slate-300 transition-colors hover:text-[#A3FF12]"
                    >
                      {item.name.replace('Destiny ', '')}
                    </motion.button>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={STAGGER_ITEM} className="md:col-span-3">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-400">
              Contact
            </h3>
            <div className="mt-3 space-y-2.5 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-cyan-300" />
                <span>{SITE_META.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-cyan-300" />
                <a href={`mailto:${SITE_META.email}`} className="hover:text-[#A3FF12]">
                  {SITE_META.email}
                </a>
              </div>
            </div>
            <motion.button
              type="button"
              whileHover={MICRO_INTERACTION.hoverLift}
              whileTap={MICRO_INTERACTION.tapPress}
              onClick={scrollToTop}
              className="mt-6 inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-[#A3FF12] hover:text-[#A3FF12]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Go Up
            </motion.button>
          </motion.div>
        </motion.div>

        <div className="flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <span>{SITE_META.copyright}</span>
          <span>destinione.com</span>
        </div>
      </div>
    </footer>
  );
}
