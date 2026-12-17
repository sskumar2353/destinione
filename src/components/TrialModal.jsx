import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { MODAL_LOOKING_FOR_OPTIONS } from '../data/siteData';
import { STANDARD_TRANSITION } from '../lib/motion';
import { ProjectStepBrief } from './modal/ProjectStepBrief';
import { ProjectStepCategory } from './modal/ProjectStepCategory';
import { ProjectStepConfirmed } from './modal/ProjectStepConfirmed';
import { ProjectStepDetails } from './modal/ProjectStepDetails';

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
          STEP 0{step} OF 04 ·{' '}
          <span className="text-[#A3FF12]">{selectedOption.division.toUpperCase()}</span>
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

      <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/10">
        <motion.div
          animate={{ width: `${(step / 4) * 100}%` }}
          transition={STANDARD_TRANSITION}
          className="h-full rounded-full bg-[#A3FF12]"
        />
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <ProjectStepCategory
            category={category}
            onSelectCategory={setCategory}
            onNext={() => setStep(2)}
          />
        )}

        {step === 2 && (
          <ProjectStepBrief
            divisionName={selectedOption.division}
            brief={brief}
            briefRef={briefRef}
            error={errors.brief}
            onChangeBrief={(val) => {
              setBrief(val);
              if (errors.brief) setErrors({});
            }}
            onBack={() => setStep(1)}
            onNext={handleNextFromBrief}
          />
        )}

        {step === 3 && (
          <ProjectStepDetails
            name={name}
            email={email}
            errors={errors}
            onNameChange={(val) => {
              setName(val);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            onEmailChange={(val) => {
              setEmail(val);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            onBack={() => setStep(2)}
            onSubmit={handleComplete}
          />
        )}

        {step === 4 && (
          <ProjectStepConfirmed
            name={name}
            email={email}
            category={category}
            divisionName={selectedOption.division}
            brief={brief}
            onClose={onClose}
          />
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
