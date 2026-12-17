import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { AI_ANALYSIS_PRESETS } from '../../data/aiStudioData';

export function EditorialClarityTab() {
  const [selectedPresetId, setSelectedPresetId] = useState(AI_ANALYSIS_PRESETS[0].id);
  const [customDraft, setCustomDraft] = useState(AI_ANALYSIS_PRESETS[0].text);

  const activeAnalysis = useMemo(() => {
    const preset =
      AI_ANALYSIS_PRESETS.find((p) => p.id === selectedPresetId) || AI_ANALYSIS_PRESETS[0];
    const words = customDraft.trim() ? customDraft.trim().split(/\s+/).length : 0;
    const score =
      customDraft.trim() === preset.text
        ? preset.clarityScore
        : Math.min(98, Math.max(76, Math.round(preset.clarityScore - Math.abs(24 - words) * 0.15)));
    return { ...preset, wordCount: words, clarityScore: score };
  }, [selectedPresetId, customDraft]);

  return (
    <motion.div
      key="analysis"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.15 }}
      className="grid gap-6 lg:grid-cols-12"
    >
      <div className="lg:col-span-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
            Sample or Draft Text
          </span>
          <div className="flex flex-wrap gap-2">
            {AI_ANALYSIS_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setSelectedPresetId(preset.id);
                  setCustomDraft(preset.text);
                }}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  selectedPresetId === preset.id
                    ? 'border border-cyan-400/40 bg-cyan-400/20 text-cyan-200'
                    : 'border border-white/10 text-slate-300 hover:border-white/25'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
        <textarea
          rows={6}
          value={customDraft}
          onChange={(e) => setCustomDraft(e.target.value)}
          aria-label="Editorial draft text"
          className="mt-3 w-full rounded-xl border border-white/15 bg-[#041518] p-4 text-sm leading-relaxed text-white focus:border-cyan-400 focus:outline-none"
        />
      </div>

      <div className="rounded-xl border border-white/10 bg-[#041518] p-5 lg:col-span-6">
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-lg border border-white/10 bg-[#071F24] p-3">
            <div className="font-mono text-[10px] text-slate-400">READABILITY</div>
            <div className="mt-1 font-display text-2xl font-bold text-[#A3FF12]">
              {activeAnalysis.clarityScore}%
            </div>
          </div>
          <div className="rounded-lg border border-white/10 bg-[#071F24] p-3">
            <div className="font-mono text-[10px] text-slate-400">TONE</div>
            <div className="mt-1 font-display text-xs font-semibold text-cyan-300 sm:text-sm">
              {activeAnalysis.tone}
            </div>
          </div>
          <div className="rounded-lg border border-white/10 bg-[#071F24] p-3">
            <div className="font-mono text-[10px] text-slate-400">WORDS</div>
            <div className="mt-1 font-display text-2xl font-bold text-white">
              {activeAnalysis.wordCount}
            </div>
          </div>
        </div>
        <div className="mt-4">
          <div className="font-mono text-[11px] text-slate-400">SUGGESTED HEADLINE</div>
          <p className="mt-1 font-display text-base font-semibold text-white">
            {activeAnalysis.recommendedHeadline}
          </p>
        </div>
        <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
          {activeAnalysis.takeaways.map((tip) => (
            <li key={tip} className="text-xs leading-relaxed text-slate-300">
              • {tip}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
