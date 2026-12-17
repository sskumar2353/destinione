import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export function ProjectStepBrief({
  divisionName,
  brief,
  briefRef,
  error,
  onChangeBrief,
  onBack,
  onNext,
}) {
  return (
    <motion.div
      key="step2"
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      transition={{ duration: 0.18 }}
      className="mt-6"
    >
      <h2 id="project-modal-title" className="font-display text-2xl font-bold text-white">
        Tell us about it
      </h2>
      <p className="mt-1.5 text-sm text-slate-400">
        Share your goals, timeline, language needs, or deliverables for{' '}
        <span className="text-slate-200">{divisionName}</span>.
      </p>

      <div className="mt-5">
        <label htmlFor="modal-brief" className="block font-mono text-xs text-slate-300">
          PROJECT BRIEF
        </label>
        <textarea
          ref={briefRef}
          id="modal-brief"
          rows={4}
          value={brief}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'modal-brief-error' : undefined}
          onChange={(e) => onChangeBrief(e.target.value)}
          placeholder="Describe what you're building, publishing, or launching..."
          className={`mt-2 w-full rounded-xl border bg-[#041518] p-3.5 text-sm text-white placeholder-slate-500 focus:outline-none ${
            error
              ? 'border-rose-400 focus:border-rose-400'
              : 'border-white/15 focus:border-[#A3FF12]'
          }`}
        />
        {error && (
          <p id="modal-brief-error" role="alert" className="mt-1.5 text-xs font-medium text-rose-400">
            {error}
          </p>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 hover:border-white/30 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back
        </button>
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
