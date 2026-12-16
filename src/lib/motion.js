export const MOTION_EASE = [0.22, 1, 0.36, 1];

export const MICRO_INTERACTION = {
  hoverLift: { y: -2, transition: { duration: 0.18, ease: MOTION_EASE } },
  tapPress: { scale: 0.97, transition: { duration: 0.12 } },
};

export const STANDARD_TRANSITION = {
  duration: 0.32,
  ease: MOTION_EASE,
};

export const EMPHASIS_TRANSITION = {
  duration: 0.52,
  ease: MOTION_EASE,
};

export const SECTION_REVEAL = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: MOTION_EASE },
  },
};

export const LINE_REVEAL = {
  hidden: { scaleX: 0, originX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.6, ease: MOTION_EASE },
  },
};

export const STAGGER_CONTAINER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
};

export const STAGGER_ITEM = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: MOTION_EASE },
  },
};

export const CARD_MOTION = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: MOTION_EASE },
  },
};
