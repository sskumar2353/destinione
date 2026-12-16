import { motion } from 'framer-motion';

export function BrandMark({ size = 40 }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      whileHover={{ scale: 1.06, rotate: 2 }}
      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
      className="shrink-0"
    >
      <circle
        cx="32"
        cy="32"
        r="28"
        stroke="url(#dc-ring)"
        strokeWidth="2.5"
        strokeOpacity="0.45"
      />
      <path
        d="M34 15C24.059 15 16 23.059 16 33C16 42.941 24.059 51 34 51C39.2 51 43.9 48.8 47.2 45.3"
        stroke="#A3FF12"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M28 19V45H36.5C43.4 45 49 39.4 49 32C49 24.6 43.4 19 36.5 19H28Z"
        stroke="#A3FF12"
        strokeWidth="3.6"
        strokeLinejoin="round"
      />
      <path
        d="M11 31.5C20 27 29 36.5 39.5 31.5C45 28.9 49.5 29.5 53 31.5"
        stroke="#22D3EE"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="dc-ring" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A3FF12" />
          <stop offset="0.55" stopColor="#06B6D4" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
    </motion.svg>
  );
}
