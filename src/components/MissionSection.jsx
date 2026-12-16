import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { SITE_META } from '../data/destinioneData';
import { LINE_REVEAL, MICRO_INTERACTION, SECTION_REVEAL, STANDARD_TRANSITION } from '../lib/motion';

export function MissionSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="our-story"
      className="border-b border-white/[0.08] bg-[#061A1E] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={SECTION_REVEAL}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-slate-400">
            <span className="text-violet-300">05</span>
            <motion.span
              variants={LINE_REVEAL}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="h-px w-6 bg-white/25"
              aria-hidden="true"
            />
            <span>WHY WE EXIST</span>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="mt-6 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl lg:leading-[1.12]"
          >
            {SITE_META.aboutHeading}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mt-6 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            {SITE_META.aboutBody}
          </motion.p>

          <div className="mt-8">
            <motion.button
              type="button"
              whileHover={MICRO_INTERACTION.hoverLift}
              whileTap={MICRO_INTERACTION.tapPress}
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#A3FF12] hover:text-[#A3FF12]"
            >
              <span>{expanded ? 'Hide Story Details' : 'Read Our Story'}</span>
              {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </motion.button>
          </div>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={STANDARD_TRANSITION}
                className="overflow-hidden"
              >
                <div className="mt-6 border-l-2 border-[#A3FF12]/60 pl-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                  <p>{SITE_META.extendedStory}</p>
                  <p className="mt-3 font-mono text-xs text-slate-400">
                    Based in {SITE_META.location} · Reach us at {SITE_META.email}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
