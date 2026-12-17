import { motion } from 'framer-motion';

export function CalendarPreview({ color, displayText, fontClass }) {
  return (
    <motion.div
      key={color.id}
      initial={{ opacity: 0.8, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative flex w-[210px] flex-col overflow-hidden rounded-xl border border-[#D8CCBC] bg-white shadow-[0_18px_32px_-12px_rgba(28,21,18,0.2)]"
    >
      <div className="flex items-center justify-between bg-[#1C1512] px-3 py-1.5 font-mono text-[9px] tracking-widest text-[#FAF7F2]">
        <span>2027 EDITION</span>
        <span className="text-[#E05A33]">JAN — DEC</span>
      </div>
      <div style={{ backgroundColor: color.hex, color: color.ink }} className="px-3.5 py-4 text-center">
        <div className={`text-xs leading-snug ${fontClass}`}>{displayText}</div>
      </div>
      <div className="grid grid-cols-7 gap-1 bg-white px-3 py-2.5 text-center font-mono text-[8px] text-[#6E6058]">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
          <span key={`${d}-${i}`} className="font-bold text-[#E05A33]">
            {d}
          </span>
        ))}
        {Array.from({ length: 14 }, (_, idx) => (
          <span
            key={idx}
            className={idx === 0 ? 'rounded bg-[#E05A33]/15 font-bold text-[#E05A33]' : ''}
          >
            {idx + 1}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
