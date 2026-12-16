import { motion } from 'framer-motion';
import { CREDIBILITY_ECOSYSTEM_ITEMS } from '../data/destinioneData';
import { SECTION_REVEAL, STAGGER_CONTAINER, STAGGER_ITEM } from '../lib/motion';

export function CredibilityStrip() {
  return (
    <motion.section
      variants={SECTION_REVEAL}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      aria-label="Destinione Ecosystem Scope"
      className="border-b border-white/[0.08] bg-[#061A1E] py-4"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 sm:px-6 lg:px-8">
        <motion.span
          variants={STAGGER_ITEM}
          className="font-mono text-[11px] tracking-[0.18em] text-slate-400 uppercase"
        >
          Ecosystem Structure
        </motion.span>
        <motion.ul
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-medium text-slate-300 sm:text-sm"
        >
          {CREDIBILITY_ECOSYSTEM_ITEMS.map((item, idx) => (
            <motion.li
              key={item}
              variants={STAGGER_ITEM}
              whileHover={{ y: -1, color: '#A3FF12' }}
              className="flex items-center gap-5 transition-colors"
            >
              <span className={idx === 0 ? 'font-mono text-[#A3FF12]' : ''}>{item}</span>
              {idx < CREDIBILITY_ECOSYSTEM_ITEMS.length - 1 && (
                <span className="hidden text-white/20 sm:inline" aria-hidden="true">
                  /
                </span>
              )}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </motion.section>
  );
}
