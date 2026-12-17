import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Loader2 } from 'lucide-react';
import { AI_PROMPT_CATEGORIES } from '../../data/aiStudioData';
import { MICRO_INTERACTION } from '../../lib/motion';

function inferCategoryFromPrompt(text, fallback) {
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
}

export function ExecutionPlannerTab({ onSendBriefToProject }) {
  const [selectedCategory, setSelectedCategory] = useState('Campaign');
  const [promptInput, setPromptInput] = useState(AI_PROMPT_CATEGORIES[0].example);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState(() => ({
    category: AI_PROMPT_CATEGORIES[0].id,
    prompt: AI_PROMPT_CATEGORIES[0].example,
    division: AI_PROMPT_CATEGORIES[0].division,
    outputs: AI_PROMPT_CATEGORIES[0].outputs,
  }));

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

  return (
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
  );
}
