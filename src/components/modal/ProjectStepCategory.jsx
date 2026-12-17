import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { MODAL_LOOKING_FOR_OPTIONS } from '../../data/siteData';

export function ProjectStepCategory({ category, onSelectCategory, onNext }) {
  return (
    <motion.div
      key="step1"
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      transition={{ duration: 0.18 }}
      className="mt-6"
    >
      <h2 id="project-modal-title" className="font-display text-2xl font-bold text-white">
        What are you looking for?
      </h2>
      <p className="mt-1.5 text-sm text-slate-400">
        Select the primary area for your project so we route you to the right team.
      </p>

      <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
        {MODAL_LOOKING_FOR_OPTIONS.map((opt) => {
          const active = category === opt.id;
          return (
            <motion.button
              key={opt.id}
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectCategory(opt.id)}
              aria-pressed={active}
              className={`rounded-xl border p-3.5 text-left transition-colors ${
                active
                  ? 'border-[#A3FF12] bg-[#A3FF12]/10 text-white'
                  : 'border-white/12 bg-[#041518] text-slate-300 hover:border-white/30'
              }`}
            >
              <div className="font-display text-sm font-semibold">{opt.id}</div>
              <div className="mt-0.5 text-xs text-slate-400">{opt.hint}</div>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#A3FF12] px-6 py-2.5 text-xs font-semibold text-[#041518] transition-colors hover:bg-[#b8ff47]"
        >
          Continue
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
}
