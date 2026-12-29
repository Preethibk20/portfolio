import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FastForward } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { PHASE_ONE_CONTENT } from '../data/content';

interface IntroSplashProps {
  onComplete: () => void;
}

export function IntroSplash({ onComplete }: IntroSplashProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const duration = prefersReducedMotion ? 1100 : PHASE_ONE_CONTENT.introDurationMs;
    const timer = window.setTimeout(onComplete, duration);
    return () => window.clearTimeout(timer);
  }, [onComplete, prefersReducedMotion]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        onComplete();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onComplete]);

  return (
    <motion.div
      role="region"
      aria-label="PREETHI+ intro animation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35 } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#07070C] px-6"
    >
      {/* Ambient radial stage glow */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 0.75, scale: 1.15 }}
        transition={{ duration: prefersReducedMotion ? 0.4 : 1.6, ease: 'easeOut' }}
        className="pointer-events-none absolute h-[380px] w-[380px] rounded-full bg-radial from-violet-600/30 via-indigo-900/15 to-transparent blur-3xl sm:h-[520px] sm:w-[520px]"
      />

      {/* Sound-free horizontal whoosh light streak */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ x: '-120%', opacity: 0, scaleY: 0.6 }}
          animate={{ x: '130%', opacity: [0, 0.95, 0.7, 0], scaleY: [0.6, 1.4, 0.8] }}
          transition={{ duration: 1.05, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute h-20 w-[65vw] max-w-2xl -skew-x-12 bg-gradient-to-r from-transparent via-violet-400/50 to-amber-300/30 blur-xl"
        />
      )}

      {/* Center animated wordmark */}
      <motion.div
        initial={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, scale: 0.82, letterSpacing: '0.02em', filter: 'blur(8px)' }
        }
        animate={
          prefersReducedMotion
            ? { opacity: 1 }
            : {
                opacity: [0, 1, 1],
                scale: [0.82, 1.04, 1],
                filter: ['blur(8px)', 'blur(0px)', 'blur(0px)'],
              }
        }
        transition={{
          duration: prefersReducedMotion ? 0.45 : 1.35,
          delay: prefersReducedMotion ? 0 : 0.25,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <BrandMark size="lg" />

        {/* Subtle luminous underline sweep */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{
            duration: prefersReducedMotion ? 0.3 : 0.9,
            delay: prefersReducedMotion ? 0.1 : 0.75,
            ease: 'easeOut',
          }}
          className="mt-4 h-[2px] w-48 origin-center rounded-full bg-gradient-to-r from-transparent via-violet-400 to-amber-400 sm:w-64"
        />

        <motion.p
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: prefersReducedMotion ? 0.2 : 1.05,
          }}
          className="mt-4 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.28em] text-slate-400 uppercase sm:text-xs"
        >
          {PHASE_ONE_CONTENT.introSubtitle}
        </motion.p>
      </motion.div>

      {/* Skip Intro control */}
      <motion.button
        type="button"
        onClick={onComplete}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.3 }}
        className="fixed right-5 bottom-6 z-20 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium tracking-wide text-slate-200 backdrop-blur-md transition hover:border-violet-400/60 hover:bg-violet-500/15 hover:text-white sm:right-8 sm:bottom-8"
      >
        <span>Skip Intro</span>
        <FastForward className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
      </motion.button>
    </motion.div>
  );
}
