import { motion } from 'framer-motion';
import { CUSTOM_FONT_STYLES, MERCH_COLORS } from '../../data/merchData';
import { AccessoryPreview } from './previews/AccessoryPreview';
import { CalendarPreview } from './previews/CalendarPreview';
import { CushionPreview } from './previews/CushionPreview';
import { GiftPackPreview } from './previews/GiftPackPreview';
import { TShirtPreview } from './previews/TShirtPreview';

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

  return (
    <motion.div
      layout
      className={`relative flex w-full items-center justify-center overflow-hidden rounded-2xl border border-[#E6DCCF] bg-[#F5EFE6] ${
        compact ? 'h-52 p-4' : 'h-72 p-6 sm:h-84'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.85),transparent_72%)]"
      />

      {shape === 'tshirt' && (
        <TShirtPreview
          color={color}
          displayText={displayText}
          fontClass={fontObj.className}
          placement={placement}
        />
      )}
      {shape === 'calendar' && (
        <CalendarPreview color={color} displayText={displayText} fontClass={fontObj.className} />
      )}
      {shape === 'giftpack' && (
        <GiftPackPreview color={color} displayText={displayText} fontClass={fontObj.className} />
      )}
      {(shape === 'keychain' || shape === 'wallet' || shape === 'pen') && (
        <AccessoryPreview
          shape={shape}
          color={color}
          displayText={displayText}
          fontClass={fontObj.className}
        />
      )}
      {shape === 'cushion' && (
        <CushionPreview color={color} displayText={displayText} fontClass={fontObj.className} />
      )}
    </motion.div>
  );
}
