import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Clapperboard, X } from 'lucide-react';
import { DIRECTORS_COMMENTARY } from '../data/content';

interface DirectorsCommentaryModalProps {
  onClose: () => void;
}

export function DirectorsCommentaryModal({
  onClose,
}: DirectorsCommentaryModalProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="directors-commentary-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 8 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-amber-400/35 bg-[#0E0F1A] p-6 shadow-[0_28px_80px_-20px_rgba(245,158,11,0.35)] sm:p-8"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close Director's Commentary"
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition hover:border-amber-400 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/10 px-3 py-1 font-[family-name:var(--font-mono)] text-xs text-amber-300">
          <Clapperboard className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{DIRECTORS_COMMENTARY.badge}</span>
        </div>

        <h2
          id="directors-commentary-title"
          className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl"
        >
          {DIRECTORS_COMMENTARY.title}
        </h2>

        <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
          {DIRECTORS_COMMENTARY.personalNote}
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {DIRECTORS_COMMENTARY.productionNotes.map((note) => (
            <div
              key={note.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
            >
              <div className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-violet-300 uppercase">
                {note.label}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {note.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 border-t border-white/10 pt-5">
          <h3 className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-wider text-slate-300 uppercase">
            Keyboard Shortcuts
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {DIRECTORS_COMMENTARY.shortcuts.map((shortcut) => (
              <div
                key={shortcut.keys}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2 text-xs"
              >
                <span className="text-slate-300">{shortcut.action}</span>
                <kbd className="rounded border border-white/20 bg-white/10 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-white">
                  {shortcut.keys}
                </kbd>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
