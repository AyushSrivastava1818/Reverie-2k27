let confettiPromise = null;

/**
 * Lazily load and trigger canvas-confetti while honoring prefers-reduced-motion.
 */
export function fireConfetti(options) {
  if (typeof window === 'undefined') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

  if (!confettiPromise) {
    confettiPromise = import('canvas-confetti').then((m) => m.default || m);
  }
  confettiPromise
    .then((confetti) => {
      confetti(options);
    })
    .catch(() => {});
}
