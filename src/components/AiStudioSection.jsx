import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  FileText,
  Languages,
  Loader2,
  Sparkles,
} from 'lucide-react';
import {
  AI_ANALYSIS_PRESETS,
  AI_PROMPT_CATEGORIES,
  AI_TRANSLATION_SAMPLES,
} from '../data/destinioneData';
import { MICRO_INTERACTION, SECTION_REVEAL, STANDARD_TRANSITION } from '../lib/motion';

const WORKSPACE_MODES = [
  { id: 'planner', label: 'Execution Planner', icon: Sparkles },
  { id: 'translate', label: 'Translation Preview', icon: Languages },
  { id: 'analysis', label: 'Editorial Clarity', icon: FileText },
  { id: 'publishing', label: 'Print Estimator', icon: BookOpen },
];

export function AiStudioSection({ onSendBriefToProject }) {
  const [activeMode, setActiveMode] = useState('planner');

  // Prompt Planner state
  const [selectedCategory, setSelectedCategory] = useState('Campaign');
  const [promptInput, setPromptInput] = useState(AI_PROMPT_CATEGORIES[0].example);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState(() => ({
    category: AI_PROMPT_CATEGORIES[0].id,
    prompt: AI_PROMPT_CATEGORIES[0].example,
    division: AI_PROMPT_CATEGORIES[0].division,
    outputs: AI_PROMPT_CATEGORIES[0].outputs,
  }));

  // Translation state (preserved)
  const [sourceText, setSourceText] = useState(AI_TRANSLATION_SAMPLES.English);
  const [targetLang, setTargetLang] = useState('Telugu');
  const [tone, setTone] = useState('Editorial');
  const [copied, setCopied] = useState(false);

  // Editorial analysis state (preserved)
  const [selectedPresetId, setSelectedPresetId] = useState(AI_ANALYSIS_PRESETS[0].id);
  const [customDraft, setCustomDraft] = useState(AI_ANALYSIS_PRESETS[0].text);

  // Print estimator state (preserved)
  const [copies, setCopies] = useState(500);
  const [pages, setPages] = useState(144);
  const [binding, setBinding] = useState('Paperback');
  const [includeTranslation, setIncludeTranslation] = useState(true);

  const inferCategoryFromPrompt = (text, fallback) => {
    const q = text.toLowerCase();
    if (/\b(iot|web|website|dashboard|app|software|rpa|embedded|data science|portal)\b/.test(q)) {
      return 'Website';
    }
    if (/\b(book|print|publish|handbook|translate|translation|telugu|hindi|tamil|article|editorial)\b/.test(q)) {
      return 'Content';
    }
    if (/\b(brand|logo|identity|merch|apparel|rebrand)\b/.test(q)) {
      return 'Brand';
    }
    if (/\b(campaign|youtube|instagram|facebook|video|awareness|social)\b/.test(q)) {
      return 'Campaign';
    }
    return fallback;
  };

  const handleCategoryPick = (cat) => {
    setSelectedCategory(cat.id);
    setPromptInput(cat.example);
    setGeneratedPlan({
      category: cat.id,
      prompt: cat.example,
      division: cat.division,
      outputs: cat.outputs,
    });
  };

  const handleGeneratePlan = (e) => {
    e.preventDefault();
    const cleaned = promptInput.trim();
    if (!cleaned) return;
    const matchedId = inferCategoryFromPrompt(cleaned, selectedCategory);
    setSelectedCategory(matchedId);
    const cat =
      AI_PROMPT_CATEGORIES.find((c) => c.id === matchedId) || AI_PROMPT_CATEGORIES[0];

    setIsGenerating(true);
    setTimeout(() => {
      setGeneratedPlan({
        category: cat.id,
        prompt: cleaned,
        division: cat.division,
        outputs: cat.outputs,
      });
      setIsGenerating(false);
    }, 180);
  };

  const translatedPreview = useMemo(() => {
    const base = AI_TRANSLATION_SAMPLES[targetLang] || AI_TRANSLATION_SAMPLES.English;
    const isDefault = sourceText.trim() === AI_TRANSLATION_SAMPLES.English;
    if (isDefault) {
      return `${base}\n\n[Sample localization · Tone: ${tone} · ${targetLang}]`;
    }
    const words = sourceText.trim() ? sourceText.trim().split(/\s+/).length : 0;
    return `${base}\n\n[Draft queued for ${targetLang} (${tone}) · ${words} words — submit via Start a Project for human translation]`;
  }, [sourceText, targetLang, tone]);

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

  const printEstimate = useMemo(() => {
    const multiplier = binding === 'Hardcover' ? 1.55 : binding === 'Bilingual Digest' ? 1.25 : 1;
    const perCopy = Math.round((28 + pages * 0.62) * multiplier);
    const translationCost = includeTranslation ? pages * 95 : 0;
    const total = copies * perCopy + translationCost;
    const days = Math.max(5, Math.round(copies / 220) + (includeTranslation ? 4 : 2));
    return { perCopy, total, days };
  }, [copies, pages, binding, includeTranslation]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(translatedPreview);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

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
              <motion.div
                key="planner"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="space-y-6"
              >
                <form onSubmit={handleGeneratePlan} className="space-y-4">
                  <label
                    htmlFor="ai-studio-prompt"
                    className="block font-mono text-[11px] tracking-wider text-slate-400 uppercase"
                  >
                    Tell us what you&apos;re building...
                  </label>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <input
                      id="ai-studio-prompt"
                      type="text"
                      value={promptInput}
                      onChange={(e) => setPromptInput(e.target.value)}
                      placeholder="I need a campaign for..."
                      className="min-h-[48px] flex-1 rounded-xl border border-white/15 bg-[#041518] px-4 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#A3FF12] focus:outline-none"
                    />
                    <motion.button
                      type="submit"
                      whileHover={MICRO_INTERACTION.hoverLift}
                      whileTap={MICRO_INTERACTION.tapPress}
                      disabled={isGenerating}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#A3FF12] px-6 text-sm font-semibold text-[#041518] transition-colors hover:bg-[#b8ff47] disabled:opacity-70"
                    >
                      {isGenerating ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Structuring
                        </>
                      ) : (
                        <>
                          Generate
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </motion.button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="font-mono text-[11px] text-slate-400">CATEGORY:</span>
                    {AI_PROMPT_CATEGORIES.map((cat) => {
                      const active = selectedCategory === cat.id;
                      return (
                        <motion.button
                          key={cat.id}
                          type="button"
                          whileHover={{ y: -1 }}
                          whileTap={MICRO_INTERACTION.tapPress}
                          onClick={() => handleCategoryPick(cat)}
                          className={`min-h-[36px] rounded-full border px-3.5 py-1 text-xs font-medium transition-colors ${
                            active
                              ? 'border-[#A3FF12] bg-[#A3FF12]/12 text-[#A3FF12]'
                              : 'border-white/12 bg-transparent text-slate-300 hover:border-white/25 hover:text-white'
                          }`}
                        >
                          {cat.id}
                        </motion.button>
                      );
                    })}
                  </div>
                </form>

                {/* Structured Execution Blueprint Output */}
                <div className="surface-elevated p-5 sm:p-6">
                  <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-center">
                    <div>
                      <span className="font-mono text-[11px] text-cyan-300">
                        RECOMMENDED DIVISION · {generatedPlan.division.toUpperCase()}
                      </span>
                      <h3 className="mt-1 font-display text-lg font-semibold text-white">
                        {generatedPlan.category} Execution Blueprint
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onSendBriefToProject(
                          generatedPlan.category === 'Website'
                            ? 'Technology'
                            : generatedPlan.category === 'Content'
                              ? 'Publishing'
                              : 'Branding',
                          generatedPlan.prompt
                        )
                      }
                      className="inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full border border-[#A3FF12]/40 px-4 py-2 text-xs font-semibold text-[#A3FF12] transition-colors hover:bg-[#A3FF12] hover:text-[#041518]"
                    >
                      Send Brief to Team
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <p className="mt-4 text-sm text-slate-300">
                    <span className="font-mono text-xs text-slate-400">BRIEF: </span>
                    &ldquo;{generatedPlan.prompt}&rdquo;
                  </p>

                  <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                    {generatedPlan.outputs.map((step, i) => (
                      <motion.li
                        key={step}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.06, duration: 0.28 }}
                        whileHover={{ y: -2, borderColor: 'rgba(163, 255, 18, 0.35)' }}
                        className="rounded-xl border border-white/[0.08] bg-[#041518]/80 p-4"
                      >
                        <div className="font-mono text-[11px] text-[#A3FF12]">0{i + 1}</div>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-200">{step}</p>
                      </motion.li>
                    ))}
                  </ul>
                  <p className="mt-4 font-mono text-[11px] text-slate-500">
                    Interactive workflow preview — submit your brief to collaborate directly with our Hyderabad team.
                  </p>
                </div>
              </motion.div>
            )}

            {activeMode === 'translate' && (
              <motion.div
                key="translate"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="grid gap-6 lg:grid-cols-2"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="source-copy"
                      className="font-mono text-xs uppercase tracking-wider text-slate-400"
                    >
                      Source Copy (English)
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {['Editorial', 'Youth & Social', 'Print'].map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTone(t)}
                          className={`rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                            tone === t
                              ? 'bg-cyan-400/20 text-cyan-200 border border-cyan-400/40'
                              : 'border border-white/10 text-slate-400 hover:text-white'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea
                    id="source-copy"
                    rows={6}
                    value={sourceText}
                    onChange={(e) => setSourceText(e.target.value)}
                    className="mt-3 w-full rounded-xl border border-white/15 bg-[#041518] p-4 text-sm leading-relaxed text-white placeholder-slate-500 focus:border-[#A3FF12] focus:outline-none"
                    placeholder="Paste an article, manuscript paragraph, or announcement..."
                  />
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#041518] p-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {Object.keys(AI_TRANSLATION_SAMPLES).map((lang) => (
                          <button
                            key={lang}
                            type="button"
                            onClick={() => setTargetLang(lang)}
                            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                              targetLang === lang
                                ? 'bg-[#A3FF12] text-[#041518]'
                                : 'border border-white/10 text-slate-300 hover:border-white/25'
                            }`}
                          >
                            {lang}
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1 text-xs text-slate-200 transition-colors hover:border-white/30"
                      >
                        {copied ? <Check className="h-3.5 w-3.5 text-[#A3FF12]" /> : <Copy className="h-3.5 w-3.5" />}
                        {copied ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                    <div className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-100">
                      {translatedPreview}
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-xs text-slate-400">
                    <span>Destiny Publishing · Translation Desk</span>
                    <button
                      type="button"
                      onClick={() =>
                        onSendBriefToProject(
                          'Publishing',
                          `Translation request (${targetLang}, tone: ${tone}): ${sourceText.slice(0, 120)}`
                        )
                      }
                      className="font-semibold text-[#A3FF12] hover:underline"
                    >
                      Request Human Translation →
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {activeMode === 'analysis' && (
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
                              ? 'bg-cyan-400/20 text-cyan-200 border border-cyan-400/40'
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
            )}

            {activeMode === 'publishing' && (
              <motion.div
                key="publishing"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="grid gap-8 lg:grid-cols-12"
              >
                <div className="space-y-5 lg:col-span-7">
                  <div>
                    <div className="flex justify-between text-xs font-medium text-slate-200">
                      <span>Print Run Volume</span>
                      <span className="font-mono text-[#A3FF12]">{copies.toLocaleString()} copies</span>
                    </div>
                    <input
                      type="range"
                      min="100"
                      max="5000"
                      step="100"
                      value={copies}
                      onChange={(e) => setCopies(Number(e.target.value))}
                      aria-label="Print Run Volume"
                      className="mt-2 w-full accent-[#A3FF12]"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-medium text-slate-200">
                      <span>Page Count</span>
                      <span className="font-mono text-cyan-300">{pages} pages</span>
                    </div>
                    <input
                      type="range"
                      min="48"
                      max="400"
                      step="12"
                      value={pages}
                      onChange={(e) => setPages(Number(e.target.value))}
                      aria-label="Page Count"
                      className="mt-2 w-full accent-cyan-400"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['Paperback', 'Bilingual Digest', 'Hardcover'].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setBinding(type)}
                        className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                          binding === type
                            ? 'bg-[#A3FF12] text-[#041518]'
                            : 'border border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setIncludeTranslation((prev) => !prev)}
                      className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                        includeTranslation
                          ? 'border border-cyan-400/50 bg-cyan-400/15 text-cyan-200'
                          : 'border border-white/10 text-slate-300 hover:border-white/25'
                      }`}
                    >
                      {includeTranslation ? '✓ Translation & Edit Included' : '+ Add Translation & Edit'}
                    </button>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-white/12 bg-[#041518] p-6 lg:col-span-5">
                  <div>
                    <div className="font-mono text-[11px] text-slate-400">ESTIMATED PRINT QUOTE</div>
                    <div className="mt-2 font-display text-4xl font-bold text-white">
                      ₹{printEstimate.total.toLocaleString('en-IN')}
                    </div>
                    <p className="mt-1.5 text-xs text-slate-400">
                      Approx. ₹{printEstimate.perCopy}/copy · Est. turnaround: {printEstimate.days} business days
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onSendBriefToProject(
                        'Publishing',
                        `Print estimate: ${copies} copies, ${pages} pages, ${binding}${includeTranslation ? ' + Translation' : ''} (Est. ₹${printEstimate.total.toLocaleString('en-IN')})`
                      )
                    }
                    className="mt-6 min-h-[44px] w-full rounded-full bg-[#A3FF12] px-5 py-3 text-xs font-semibold text-[#041518] transition-colors hover:bg-[#b8ff47]"
                  >
                    Request Exact Publishing Quote →
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
