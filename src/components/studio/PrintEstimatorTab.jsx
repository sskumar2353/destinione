import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';

export function PrintEstimatorTab({ onSendBriefToProject }) {
  const [copies, setCopies] = useState(500);
  const [pages, setPages] = useState(144);
  const [binding, setBinding] = useState('Paperback');
  const [includeTranslation, setIncludeTranslation] = useState(true);

  const printEstimate = useMemo(() => {
    const multiplier = binding === 'Hardcover' ? 1.55 : binding === 'Bilingual Digest' ? 1.25 : 1;
    const perCopy = Math.round((28 + pages * 0.62) * multiplier);
    const translationCost = includeTranslation ? pages * 95 : 0;
    const total = copies * perCopy + translationCost;
    const days = Math.max(5, Math.round(copies / 220) + (includeTranslation ? 4 : 2));
    return { perCopy, total, days };
  }, [copies, pages, binding, includeTranslation]);

  return (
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
  );
}
