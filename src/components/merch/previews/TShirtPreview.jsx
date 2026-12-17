import { motion } from 'framer-motion';

export function TShirtPreview({ color, displayText, fontClass, placement }) {
  const isCrest =
    placement.toLowerCase().includes('crest') || placement.toLowerCase().includes('corner');
  const isBack = placement.toLowerCase().includes('back');

  return (
    <motion.div
      key={`${color.id}-${placement}`}
      initial={{ opacity: 0.75, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25 }}
      className="relative flex h-full w-full items-center justify-center"
    >
      <svg
        viewBox="0 0 260 240"
        className="h-full max-h-[245px] w-auto drop-shadow-[0_14px_24px_rgba(28,21,18,0.16)]"
        aria-hidden="true"
      >
        <path
          d="M78 30 L102 22 C112 36 148 36 158 22 L182 30 L236 62 L214 108 L188 94 L188 214 L72 214 L72 94 L46 108 L24 62 Z"
          fill={color.hex}
          stroke="rgba(28,21,18,0.16)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {isBack ? (
          <path d="M104 23 Q130 30 156 23" fill="none" stroke={color.ink} strokeOpacity="0.25" strokeWidth="2" />
        ) : (
          <path d="M102 22 Q130 48 158 22" fill="none" stroke={color.ink} strokeOpacity="0.28" strokeWidth="2.5" />
        )}
      </svg>

      <div
        style={{ color: color.ink }}
        className={`pointer-events-none absolute text-center transition-all duration-200 ${
          isCrest
            ? 'top-[33%] left-[54%] max-w-[66px] text-left text-[9px] leading-tight'
            : 'top-[40%] left-1/2 max-w-[116px] -translate-x-1/2 text-xs leading-snug sm:text-sm'
        } ${fontClass}`}
      >
        {displayText}
        {isBack && (
          <span className="mt-1 block font-mono text-[8px] tracking-widest opacity-65">
            BACK PRINT
          </span>
        )}
      </div>
    </motion.div>
  );
}
