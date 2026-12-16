import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, Mail, X } from 'lucide-react';
import { MODAL_LOOKING_FOR_OPTIONS, SITE_META } from '../data/destinioneData';
import { STANDARD_TRANSITION } from '../lib/motion';

function MultiStepDialogContent({ initialCategory, initialNotes, onClose }) {
  const [step, setStep] = useState(initialNotes ? 2 : 1);
  const [category, setCategory] = useState(initialCategory || 'Media');
  const [brief, setBrief] = useState(initialNotes || '');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const briefRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();

    const handleTabTrap = (e) => {
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusables = dialogRef.current.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), a[href]'
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleTabTrap);
    return () => window.removeEventListener('keydown', handleTabTrap);
  }, [step]);

  const selectedOption =
    MODAL_LOOKING_FOR_OPTIONS.find((opt) => opt.id === category) ||
    MODAL_LOOKING_FOR_OPTIONS[0];

  const handleNextFromBrief = () => {
    if (!brief.trim()) {
      setErrors({ brief: 'Please share a brief description of what you are building.' });
      briefRef.current?.focus();
      return;
    }
    setErrors({});
    setStep(3);
  };

  const handleComplete = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setStep(4);
  };

  const mailtoHref = `mailto:${SITE_META.email}?subject=${encodeURIComponent(
    `[Destinione Project] ${selectedOption.division} — ${name}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nArea: ${category} (${selectedOption.division})\n\nProject Brief:\n${brief}`
  )}`;

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      initial={{ opacity: 0, scale: 0.96, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, y: 8 }}
      transition={STANDARD_TRANSITION}
      onClick={(e) => e.stopPropagation()}
      className="surface-elevated relative my-auto max-h-[90vh] w-full max-w-xl overflow-y-auto p-6 shadow-2xl sm:p-8"
    >
      <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="font-mono text-[11px] tracking-wider text-slate-400">
          STEP 0{step} OF 04 · <span className="text-[#A3FF12]">{selectedOption.division.toUpperCase()}</span>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-white/15 text-slate-300 transition-colors hover:border-white/30 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Subtle step progress bar */}
      <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/10">
        <motion.div
          animate={{ width: `${(step / 4) * 100}%` }}
          transition={STANDARD_TRANSITION}
          className="h-full rounded-full bg-[#A3FF12]"
        />
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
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
                    onClick={() => setCategory(opt.id)}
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
                onClick={() => setStep(2)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#A3FF12] px-6 py-2.5 text-xs font-semibold text-[#041518] transition-colors hover:bg-[#b8ff47]"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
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
              <span className="text-slate-200">{selectedOption.division}</span>.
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
                aria-invalid={Boolean(errors.brief)}
                aria-describedby={errors.brief ? 'modal-brief-error' : undefined}
                onChange={(e) => {
                  setBrief(e.target.value);
                  if (errors.brief) setErrors({});
                }}
                placeholder="Describe what you're building, publishing, or launching..."
                className={`mt-2 w-full rounded-xl border bg-[#041518] p-3.5 text-sm text-white placeholder-slate-500 focus:outline-none ${
                  errors.brief
                    ? 'border-rose-400 focus:border-rose-400'
                    : 'border-white/15 focus:border-[#A3FF12]'
                }`}
              />
              {errors.brief && (
                <p id="modal-brief-error" role="alert" className="mt-1.5 text-xs font-medium text-rose-400">
                  {errors.brief}
                </p>
              )}
            </div>

            <div className="mt-6 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 hover:border-white/30 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back
              </button>
              <button
                type="button"
                onClick={handleNextFromBrief}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#A3FF12] px-6 py-2.5 text-xs font-semibold text-[#041518] transition-colors hover:bg-[#b8ff47]"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.form
            key="step3"
            onSubmit={handleComplete}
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
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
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
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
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
                onClick={() => setStep(2)}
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
        )}

        {step === 4 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="mt-6 py-2"
          >
            <CheckCircle2 className="h-10 w-10 text-[#A3FF12]" />
            <h2 id="project-modal-title" className="mt-3 font-display text-2xl font-bold text-white">
              Project Brief Ready, {name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Your inquiry for <strong className="text-white">{selectedOption.division}</strong> ({category}) is compiled. Send it directly to our team via your email client:
            </p>

            <div className="mt-4 rounded-xl border border-white/10 bg-[#041518] p-4 text-xs text-slate-300">
              <div className="font-mono text-[10px] text-slate-400">SUMMARY</div>
              <p className="mt-1.5 text-slate-200">{brief}</p>
              <p className="mt-2 font-mono text-[11px] text-slate-400">Reply to: {email}</p>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={mailtoHref}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#A3FF12] px-5 py-2.5 text-xs font-semibold text-[#041518] transition-colors hover:bg-[#b8ff47]"
              >
                <Mail className="h-4 w-4" />
                Send via {SITE_META.email}
              </a>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] rounded-full border border-white/20 px-5 py-2.5 text-xs font-medium text-slate-200 hover:border-white/40"
              >
                Done
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function TrialModal({ isOpen, initialCategory, initialNotes, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <MultiStepDialogContent
            key={`${initialCategory}-${initialNotes}`}
            initialCategory={initialCategory}
            initialNotes={initialNotes}
            onClose={onClose}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
