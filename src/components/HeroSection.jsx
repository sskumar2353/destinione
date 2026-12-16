import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SITE_META } from '../data/destinioneData';
import { EMPHASIS_TRANSITION, LINE_REVEAL, MICRO_INTERACTION } from '../lib/motion';
import { HeroGlobe } from './HeroGlobe';

export function HeroSection({ onStartProject, onExplore }) {
  return (
    <motion.section
      id="hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="relative overflow-hidden border-b border-white/[0.08] pt-6 pb-12 sm:pt-10 sm:pb-14 lg:pt-10 lg:pb-16"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left: Dominant Editorial Hierarchy */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={EMPHASIS_TRANSITION}
            className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-slate-400"
          >
            <span className="text-[#A3FF12]">01</span>
            <motion.span
              variants={LINE_REVEAL}
              initial="hidden"
              animate="visible"
              className="h-px w-6 bg-white/25"
              aria-hidden="true"
            />
            <span>{SITE_META.shortBrand} PLATFORM</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...EMPHASIS_TRANSITION, delay: 0.07 }}
            className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]"
          >
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...EMPHASIS_TRANSITION, delay: 0.08 }}
              className="block"
            >
              Transforming Media.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...EMPHASIS_TRANSITION, delay: 0.16 }}
              className="block text-[#A3FF12]"
            >
              Transforming Lives.
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...EMPHASIS_TRANSITION, delay: 0.22 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            {SITE_META.heroDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...EMPHASIS_TRANSITION, delay: 0.28 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <motion.button
              type="button"
              whileHover={MICRO_INTERACTION.hoverLift}
              whileTap={MICRO_INTERACTION.tapPress}
              onClick={() => onStartProject('Media')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#A3FF12] px-7 py-3 text-sm font-semibold text-[#041518] transition-colors hover:bg-[#b8ff47]"
            >
              Start a Project
              <ArrowRight className="h-4 w-4" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={MICRO_INTERACTION.hoverLift}
              whileTap={MICRO_INTERACTION.tapPress}
              onClick={onExplore}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/20 bg-transparent px-7 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-white/40 hover:text-white"
            >
              Explore Destinione
            </motion.button>
          </motion.div>
        </div>

        {/* Right: Pure Interactive Planet Earth Globe */}
        <div className="lg:col-span-6">
          <HeroGlobe />
        </div>
      </div>
    </motion.section>
  );
}
