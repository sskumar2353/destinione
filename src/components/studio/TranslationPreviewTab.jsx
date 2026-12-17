import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { AI_TRANSLATION_SAMPLES } from '../../data/aiStudioData';

export function TranslationPreviewTab({ onSendBriefToProject }) {
  const [sourceText, setSourceText] = useState(AI_TRANSLATION_SAMPLES.English);
  const [targetLang, setTargetLang] = useState('Telugu');
  const [tone, setTone] = useState('Editorial');
  const [copied, setCopied] = useState(false);

  const translatedPreview = useMemo(() => {
    const base = AI_TRANSLATION_SAMPLES[targetLang] || AI_TRANSLATION_SAMPLES.English;
    const isDefault = sourceText.trim() === AI_TRANSLATION_SAMPLES.English;
    if (isDefault) {
      return `${base}\n\n[Sample localization · Tone: ${tone} · ${targetLang}]`;
    }
    const words = sourceText.trim() ? sourceText.trim().split(/\s+/).length : 0;
    return `${base}\n\n[Draft queued for ${targetLang} (${tone}) · ${words} words — submit via Start a Project for human translation]`;
  }, [sourceText, targetLang, tone]);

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
                    ? 'border border-cyan-400/40 bg-cyan-400/20 text-cyan-200'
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
  );
}
