import { motion } from 'framer-motion';

export function GiftPackPreview({ color, displayText, fontClass }) {
  return (
    <motion.div
      key={color.id}
      initial={{ opacity: 0.8, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      style={{ backgroundColor: color.hex, color: color.ink }}
      className="relative flex h-[175px] w-[225px] flex-col items-center justify-between rounded-2xl border border-black/15 p-4 shadow-[0_18px_34px_-10px_rgba(28,21,18,0.28)]"
    >
      <div className="h-1.5 w-full rounded-full bg-[#D99B26]/85" />
      <div className="text-center">
        <span className="font-mono text-[8px] tracking-[0.22em] opacity-75">
          OFFICE GIFT BOX
        </span>
        <div className={`mt-1 text-sm leading-tight ${fontClass}`}>{displayText}</div>
      </div>
      <div className="flex w-full items-center justify-between border-t border-current/15 pt-2 font-mono text-[8px] opacity-80">
        <span>DIARY</span>
        <span>PEN</span>
        <span>KEYCHAIN</span>
        <span>COASTER</span>
      </div>
    </motion.div>
  );
}
