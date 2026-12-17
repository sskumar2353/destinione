import { motion } from 'framer-motion';
import { CUSTOM_FONT_STYLES, MERCH_COLORS } from '../../data/merchData';

export function MerchProductPreview({
  shape,
  colorId,
  customText,
  fontStyleId = 'sans',
  placement = '',
  compact = false,
}) {
  const color = MERCH_COLORS.find((c) => c.id === colorId) || MERCH_COLORS[0];
  const fontObj = CUSTOM_FONT_STYLES.find((f) => f.id === fontStyleId) || CUSTOM_FONT_STYLES[0];
  const displayText = (customText || '').trim() || 'DESTINY 2027';

  const isCrest = placement.toLowerCase().includes('crest') || placement.toLowerCase().includes('corner');
  const isBack = placement.toLowerCase().includes('back');

  return (
    <motion.div
      layout
      className={`relative flex w-full items-center justify-center overflow-hidden rounded-2xl border border-[#E6DCCF] bg-[#F5EFE6] ${
        compact ? 'h-52 p-4' : 'h-72 p-6 sm:h-84'
      }`}
    >
      {/* Subtle warm radial stage light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.85),transparent_72%)]"
      />

      {shape === 'tshirt' && (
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
            } ${fontObj.className}`}
          >
            {displayText}
            {isBack && (
              <span className="mt-1 block font-mono text-[8px] tracking-widest opacity-65">
                BACK PRINT
              </span>
            )}
          </div>
        </motion.div>
      )}

      {shape === 'calendar' && (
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
          <div
            style={{ backgroundColor: color.hex, color: color.ink }}
            className="px-3.5 py-4 text-center"
          >
            <div className={`text-xs leading-snug ${fontObj.className}`}>{displayText}</div>
          </div>
          <div className="grid grid-cols-7 gap-1 bg-white px-3 py-2.5 text-center font-mono text-[8px] text-[#6E6058]">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <span key={`${d}-${i}`} className="font-bold text-[#E05A33]">
                {d}
              </span>
            ))}
            {Array.from({ length: 14 }, (_, idx) => (
              <span key={idx} className={idx === 0 ? 'rounded bg-[#E05A33]/15 font-bold text-[#E05A33]' : ''}>
                {idx + 1}
              </span>
            ))}
          </div>
        </motion.div>
      )}

      {shape === 'giftpack' && (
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
            <div className={`mt-1 text-sm leading-tight ${fontObj.className}`}>{displayText}</div>
          </div>
          <div className="flex w-full items-center justify-between border-t border-current/15 pt-2 font-mono text-[8px] opacity-80">
            <span>DIARY</span>
            <span>PEN</span>
            <span>KEYCHAIN</span>
            <span>COASTER</span>
          </div>
        </motion.div>
      )}

      {shape === 'keychain' && (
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
            <span className={`text-xs leading-tight ${fontObj.className}`}>{displayText}</span>
          </div>
        </motion.div>
      )}

      {shape === 'wallet' && (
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
          <div className={`text-right text-xs leading-snug ${fontObj.className}`}>
            {displayText}
          </div>
        </motion.div>
      )}

      {shape === 'pen' && (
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
              <span className={`truncate text-[10px] ${fontObj.className}`}>{displayText}</span>
            </div>
            <div className="h-8 w-8 rounded-r-md bg-[#C98A1A]" />
          </div>
        </motion.div>
      )}

      {shape === 'cushion' && (
        <motion.div
          key={color.id}
          initial={{ opacity: 0.8, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{ backgroundColor: color.hex, color: color.ink }}
          className="relative flex h-[170px] w-[170px] items-center justify-center rounded-[26px] border border-black/10 p-5 text-center shadow-[0_20px_34px_-10px_rgba(28,21,18,0.24)]"
        >
          <div className="pointer-events-none absolute inset-2.5 rounded-[18px] border border-dashed border-current/25" />
          <div className={`relative z-10 text-sm leading-snug ${fontObj.className}`}>
            {displayText}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
