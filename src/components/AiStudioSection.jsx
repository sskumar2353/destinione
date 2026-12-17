import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, FileText, Languages, Sparkles } from 'lucide-react';
import { SECTION_REVEAL, STANDARD_TRANSITION } from '../lib/motion';
import { EditorialClarityTab } from './studio/EditorialClarityTab';
import { ExecutionPlannerTab } from './studio/ExecutionPlannerTab';
import { PrintEstimatorTab } from './studio/PrintEstimatorTab';
import { TranslationPreviewTab } from './studio/TranslationPreviewTab';

const WORKSPACE_MODES = [
  { id: 'planner', label: 'Execution Planner', icon: Sparkles },
  { id: 'translate', label: 'Translation Preview', icon: Languages },
  { id: 'analysis', label: 'Editorial Clarity', icon: FileText },
  { id: 'publishing', label: 'Print Estimator', icon: BookOpen },
];

export function AiStudioSection({ onSendBriefToProject }) {
  const [activeMode, setActiveMode] = useState('planner');

  return (
    <section
      id="ai-studio"
      className="border-b border-white/[0.08] py-18 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={SECTION_REVEAL}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-slate-400">
              <span className="text-cyan-300">02</span>
              <span className="h-px w-6 bg-white/20" aria-hidden="true" />
              <span>AI STUDIO</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Your idea <span className="text-[#A3FF12]">→</span> our execution.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-300 sm:text-base">
              Scope a campaign, preview regional translation, check draft clarity, or estimate
              print production before connecting with our team.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="AI Studio Tools"
            className="grid grid-cols-2 gap-1.5 rounded-xl border border-white/10 bg-[#071F24] p-1.5 sm:flex sm:flex-nowrap"
          >
            {WORKSPACE_MODES.map((mode) => {
              const Icon = mode.icon;
              const active = activeMode === mode.id;
              return (
                <button
                  key={mode.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveMode(mode.id)}
                  className={`relative flex min-h-[40px] items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                    active ? 'text-[#041518]' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="studio-mode-pill"
                      transition={STANDARD_TRANSITION}
                      className="absolute inset-0 rounded-lg bg-[#A3FF12]"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
                  <span className="relative z-10">{mode.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          variants={SECTION_REVEAL}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="surface-card mt-8 p-5 sm:p-8"
        >
          <AnimatePresence mode="wait">
            {activeMode === 'planner' && (
              <ExecutionPlannerTab onSendBriefToProject={onSendBriefToProject} />
            )}
            {activeMode === 'translate' && (
              <TranslationPreviewTab onSendBriefToProject={onSendBriefToProject} />
            )}
            {activeMode === 'analysis' && <EditorialClarityTab />}
            {activeMode === 'publishing' && (
              <PrintEstimatorTab onSendBriefToProject={onSendBriefToProject} />
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
