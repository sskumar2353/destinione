import { motion } from 'framer-motion';
import { CheckCircle2, Mail } from 'lucide-react';
import { SITE_META } from '../../data/siteData';

export function ProjectStepConfirmed({ name, email, category, divisionName, brief, onClose }) {
  const mailtoHref = `mailto:${SITE_META.email}?subject=${encodeURIComponent(
    `[Destinione Project] ${divisionName} — ${name}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nArea: ${category} (${divisionName})\n\nProject Brief:\n${brief}`
  )}`;

  return (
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
        Your inquiry for <strong className="text-white">{divisionName}</strong> ({category}) is
        compiled. Send it directly to our team via your email client:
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
  );
}
