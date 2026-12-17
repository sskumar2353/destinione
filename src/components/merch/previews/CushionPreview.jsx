import { motion } from 'framer-motion';

export function CushionPreview({ color, displayText, fontClass }) {
  return (
    <motion.div
      key={color.id}
      initial={{ opacity: 0.8, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      style={{ backgroundColor: color.hex, color: color.ink }}
      className="relative flex h-[170px] w-[170px] items-center justify-center rounded-[26px] border border-black/10 p-5 text-center shadow-[0_20px_34px_-10px_rgba(28,21,18,0.24)]"
    >
      <div className="pointer-events-none absolute inset-2.5 rounded-[18px] border border-dashed border-current/25" />
      <div className={`relative z-10 text-sm leading-snug ${fontClass}`}>{displayText}</div>
    </motion.div>
  );
}
