import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { DIVISIONS_LIST } from '../data/destinioneData';
import {
  CARD_MOTION,
  MICRO_INTERACTION,
  SECTION_REVEAL,
  STAGGER_CONTAINER,
  STAGGER_ITEM,
  STANDARD_TRANSITION,
} from '../lib/motion';
import { DivisionVisual } from './DivisionVisual';

const ACCENT_LABEL = {
  lime: 'text-[#A3FF12]',
  cyan: 'text-cyan-300',
  violet: 'text-violet-300',
};

const MODAL_MAP = {
  news: 'Media',
  tech: 'Technology',
  branding: 'Branding',
  publishing: 'Publishing',
  ld: 'Learning',
  merch: 'Something else',
};

export function DivisionsExplorer({ activeDivisionId, onSelectDivision, onTalkToTeam }) {
  const activeDivision =
    DIVISIONS_LIST.find((d) => d.id === activeDivisionId) || DIVISIONS_LIST[0];

  return (
    <section
      id="ecosystem"
      className="border-b border-white/[0.08] py-18 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={SECTION_REVEAL}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-slate-400">
              <span className="text-[#A3FF12]">03</span>
              <span className="h-px w-6 bg-white/20" aria-hidden="true" />
              <span>OUR ECOSYSTEM</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Six interconnected divisions.
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Select any division card below to inspect its capabilities, offerings, and imprints.
          </p>
        </motion.div>

        {/* Editorial Bento Grid */}
        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-10 grid gap-5 lg:grid-cols-12"
        >
          {DIVISIONS_LIST.map((division) => {
            const isSelected = division.id === activeDivision.id;
            return (
              <motion.article
                key={division.id}
                variants={CARD_MOTION}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className={`${division.spanClass} min-w-0 group surface-card flex flex-col justify-between overflow-hidden p-4 transition-colors sm:p-6 ${
                  isSelected
                    ? 'border-[#A3FF12]/55 bg-[#09272D]'
                    : 'hover:border-white/25'
                }`}
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectDivision(division.id)}
                    className="w-full text-left focus:outline-none"
                    aria-pressed={isSelected}
                  >
                    <DivisionVisual type={division.visualType} />
                    <div className="mt-5 flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] tracking-wider uppercase ${ACCENT_LABEL[division.accentKey]}`}
                      >
                        {division.category}
                      </span>
                      {isSelected && (
                        <motion.span
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="font-mono text-[10px] text-[#A3FF12]"
                        >
                          SELECTED
                        </motion.span>
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-white transition-transform duration-200 group-hover:translate-x-0.5 sm:text-2xl">
                      {division.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {division.description}
                    </p>
                  </button>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4">
                  <motion.button
                    type="button"
                    whileTap={MICRO_INTERACTION.tapPress}
                    onClick={() => onSelectDivision(division.id)}
                    className="text-xs font-medium text-slate-300 transition-colors hover:text-white"
                  >
                    {isSelected ? 'Viewing Details Below' : 'Inspect Offerings'}
                  </motion.button>
                  {division.id === 'merch' ? (
                    <motion.a
                      href="/merch.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ x: 2 }}
                      whileTap={MICRO_INTERACTION.tapPress}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A3FF12] transition-all hover:underline"
                    >
                      Open Merchandise Store
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </motion.a>
                  ) : (
                    <motion.button
                      type="button"
                      whileHover={{ x: 2 }}
                      whileTap={MICRO_INTERACTION.tapPress}
                      onClick={() => onTalkToTeam(MODAL_MAP[division.id] || 'Media', division.name)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A3FF12] opacity-85 transition-all group-hover:opacity-100 hover:underline"
                    >
                      Talk to the Team
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </motion.button>
                  )}
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Preserved Detailed Division Breakdown Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDivision.id}
            id="division-detail-panel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={STANDARD_TRANSITION}
            className="surface-elevated mt-8 p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-center">
              <div>
                <span className="font-mono text-[11px] tracking-wider text-cyan-300 uppercase">
                  {activeDivision.eyebrow}
                </span>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
                  {activeDivision.name} — {activeDivision.headline}
                </h3>
              </div>
              {activeDivision.id === 'merch' ? (
                <motion.a
                  href="/merch.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={MICRO_INTERACTION.hoverLift}
                  whileTap={MICRO_INTERACTION.tapPress}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-[#A3FF12] px-6 py-2.5 text-xs font-semibold text-[#041518] transition-colors hover:bg-[#b8ff47]"
                >
                  Open Merchandise Store
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </motion.a>
              ) : (
                <motion.button
                  type="button"
                  whileHover={MICRO_INTERACTION.hoverLift}
                  whileTap={MICRO_INTERACTION.tapPress}
                  onClick={() =>
                    onTalkToTeam(MODAL_MAP[activeDivision.id] || 'Media', activeDivision.name)
                  }
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-[#A3FF12] px-6 py-2.5 text-xs font-semibold text-[#041518] transition-colors hover:bg-[#b8ff47]"
                >
                  Talk to the Team
                  <ArrowRight className="h-3.5 w-3.5" />
                </motion.button>
              )}
            </div>

            <motion.div
              variants={STAGGER_CONTAINER}
              initial="hidden"
              animate="visible"
              className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {activeDivision.highlights.map((item) => (
                <motion.div
                  key={item.title}
                  variants={STAGGER_ITEM}
                  whileHover={{ y: -2, borderColor: 'rgba(163, 255, 18, 0.35)' }}
                  className="rounded-xl border border-white/[0.08] bg-[#041518]/90 p-5"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-slate-400">
                    <span>{item.tag}</span>
                    <span className="text-[#A3FF12]">{item.metric}</span>
                  </div>
                  <h4 className="mt-2 font-display text-base font-semibold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {item.summary}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            <p className="mt-5 font-mono text-[11px] text-slate-400">
              {activeDivision.footerNote}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
