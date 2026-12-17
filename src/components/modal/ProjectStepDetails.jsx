import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SITE_META } from '../../data/siteData';

export function ProjectStepDetails({
  name,
  email,
  errors,
  onNameChange,
  onEmailChange,
  onBack,
  onSubmit,
}) {
  return (
    <motion.form
      key="step3"
      onSubmit={onSubmit}
      noValidate
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      transition={{ duration: 0.18 }}
      className="mt-6 space-y-4"
    >
      <div>
        <h2 id="project-modal-title" className="font-display text-2xl font-bold text-white">
          Your details
        </h2>
        <p className="mt-1.5 text-sm text-slate-400">
          Prepare your structured inquiry for {SITE_META.location}.
        </p>
      </div>

      <div>
        <label htmlFor="modal-name" className="block text-xs font-medium text-slate-200">
          Full Name
        </label>
        <input
          id="modal-name"
          type="text"
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder="e.g. Aarav Reddy"
          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#041518] px-3.5 text-sm text-white placeholder-slate-500 focus:border-[#A3FF12] focus:outline-none"
        />
        {errors.name && (
          <p role="alert" className="mt-1 text-xs text-rose-400">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="modal-email" className="block text-xs font-medium text-slate-200">
          Email Address
        </label>
        <input
          id="modal-email"
          type="email"
          value={email}
          onChange={(e) => onEmailChange(e.target.value)}
          placeholder="you@organization.org"
          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#041518] px-3.5 text-sm text-white placeholder-slate-500 focus:border-[#A3FF12] focus:outline-none"
        />
        {errors.email && (
          <p role="alert" className="mt-1 text-xs text-rose-400">
            {errors.email}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 hover:border-white/30 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back
        </button>
        <button
          type="submit"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#A3FF12] px-6 py-2.5 text-xs font-semibold text-[#041518] transition-colors hover:bg-[#b8ff47]"
        >
          Prepare Project Brief
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </motion.form>
  );
}
