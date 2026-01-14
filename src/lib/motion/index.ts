// Motion.dev animation presets untuk Minesweeper

export const cellAnimations = {
  // Cell reveal dengan scale dan fade
  reveal: {
    initial: { opacity: 0, scale: 0.7 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.2 },
  },

  // Adjacent cell pulse saat parent cell di-click
  adjacentPulse: {
    initial: { scale: 1 },
    animate: {
      opacity: [1, 0.6, 1],
    },
    transition: { duration: 0.2 },
  },

  // Cell click dengan bounce
  click: {
    animate: {
      scale: [1, 0.95, 1],
    },
    transition: { duration: 0.15 },
  },

  // Flag placement dengan rotate
  flagPlace: {
    initial: { opacity: 0, rotate: -20 },
    animate: { opacity: 1, rotate: 0 },
    transition: { duration: 0.3, type: "spring" },
  },

  // Wrong flag shake
  wrongFlag: {
    animate: {
      x: [0, -8, 8, -8, 8, 0],
    },
    transition: { duration: 0.4 },
  },

  // Bomb reveal pulse
  bombReveal: {
    initial: { scale: 0.8 },
    animate: { scale: 1 },
    transition: { duration: 0.3, type: "spring" },
  },

  // Auto-reveal cascade (stagger effect)
  cascadeReveal: (index: number) => ({
    initial: { opacity: 0, scale: 0.7 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.2, delay: index * 0.05 },
  }),
};

export const modalAnimations = {
  // Modal entrance slide up + fade
  slideUp: {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, type: "spring", stiffness: 300, damping: 30 },
  },

  // Backdrop fade
  backdropFade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.3 },
  },

  // Icon animation - Trophy shake
  trophyShake: {
    animate: {
      rotate: [0, -5, 5, -5, 5, 0],
      y: [0, -5, 0],
    },
    transition: { duration: 0.6, delay: 0.2 },
  },

  // Icon animation - Skull rotate
  skullRotate: {
    animate: {
      rotate: [0, -8, 8, -8, 8, 0],
    },
    transition: { duration: 0.6, delay: 0.2 },
  },
};

export const pageAnimations = {
  // Header fade in
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.5 },
  },

  // Card slide up
  slideUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, type: "spring" },
  },

  // Counter smooth number change
  counterPulse: {
    animate: { scale: [1, 1.1, 1] },
    transition: { duration: 0.3 },
  },
};
