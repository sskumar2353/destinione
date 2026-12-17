import { motion } from 'framer-motion';

export function AccessoryPreview({ shape, color, displayText, fontClass }) {
  if (shape === 'keychain') {
    return (
      <motion.div
        key={color.id}
        initial={{ rotate: -4, opacity: 0.8 }}
        animate={{ rotate: 0, opacity: 1 }}
        className="relative flex flex-col items-center"
      >
        <div className="h-10 w-10 rounded-full border-4 border-[#C98A1A] shadow-sm" />
        <div className="h-3 w-2 bg-[#C98A1A]" />
        <div
          style={{ backgroundColor: color.hex, color: color.ink }}
          className="flex min-w-[148px] max-w-[180px] items-center justify-center rounded-xl border border-black/15 px-4 py-4 text-center shadow-[0_14px_24px_-8px_rgba(28,21,18,0.25)]"
        >
          <span className={`text-xs leading-tight ${fontClass}`}>{displayText}</span>
        </div>
      </motion.div>
    );
  }

  if (shape === 'wallet') {
    return (
      <motion.div
        key={color.id}
        initial={{ opacity: 0.8, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{ backgroundColor: color.hex, color: color.ink }}
        className="relative flex h-[135px] w-[210px] flex-col justify-between rounded-2xl border-2 border-dashed border-current/25 p-4 shadow-[0_18px_30px_-10px_rgba(28,21,18,0.28)]"
      >
        <div className="flex items-center justify-between font-mono text-[8px] tracking-widest opacity-70">
          <span>RFID SHIELD</span>
          <span>CRAFTED</span>
        </div>
        <div className={`text-right text-xs leading-snug ${fontClass}`}>{displayText}</div>
      </motion.div>
    );
  }

  return (
    <motion.div
      key={color.id}
      initial={{ x: -10, opacity: 0.8 }}
      animate={{ x: 0, opacity: 1 }}
      className="relative flex w-full max-w-[240px] items-center justify-center"
    >
      <div className="flex w-full -rotate-12 items-center drop-shadow-[0_12px_18px_rgba(28,21,18,0.22)]">
        <div className="h-3 w-4 rounded-l-full bg-[#C98A1A]" />
        <div
          style={{ backgroundColor: color.hex, color: color.ink }}
          className="flex h-8 flex-1 items-center justify-center border-y border-black/15 px-3 text-center"
        >
          <span className={`truncate text-[10px] ${fontClass}`}>{displayText}</span>
        </div>
        <div className="h-8 w-8 rounded-r-md bg-[#C98A1A]" />
      </div>
    </motion.div>
  );
}
