import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { ProfileAvatar } from './ProfileAvatar';
import { CREATOR_INFO, PHASE_ONE_CONTENT, VIEWER_PROFILES } from '../data/content';
import type { ViewerProfile } from '../types/portfolio';

interface ProfilePickerProps {
  onSelectProfile: (profile: ViewerProfile) => void;
  onReplayIntro: () => void;
}

export function ProfilePicker({ onSelectProfile, onReplayIntro }: ProfilePickerProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="relative flex min-h-screen flex-col justify-between bg-[#07070C] px-5 py-6 sm:px-10 sm:py-8"
    >
      {/* Subtle atmospheric gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(139,92,246,0.16),transparent_55%)]"
      />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between">
        <BrandMark size="md" />
        <button
          type="button"
          onClick={onReplayIntro}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
          <span>{PHASE_ONE_CONTENT.replayIntroLabel}</span>
        </button>
      </header>

      {/* Center picker */}
      <main className="relative z-10 mx-auto my-10 flex w-full max-w-5xl flex-col items-center text-center">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-white sm:text-5xl"
        >
          {PHASE_ONE_CONTENT.profilePickerTitle}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="mt-3 max-w-xl text-sm text-slate-400 sm:text-base"
        >
          {PHASE_ONE_CONTENT.profilePickerSubtitle}
        </motion.p>

        <div
          role="list"
          aria-label="Viewer profiles"
          className="mt-10 grid w-full grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
        >
          {VIEWER_PROFILES.map((profile, index) => (
            <motion.button
              key={profile.id}
              type="button"
              role="listitem"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 + index * 0.06 }}
              onClick={() => onSelectProfile(profile)}
              className="group flex flex-col items-center rounded-2xl border border-white/[0.06] bg-[#0F1018]/80 p-3 text-left transition duration-300 hover:-translate-y-1 hover:border-violet-400/55 hover:bg-[#151624] hover:shadow-[0_18px_45px_-15px_rgba(139,92,246,0.45)] focus-visible:border-violet-400 sm:p-4"
            >
              <ProfileAvatar
                profileId={profile.id}
                accentFrom={profile.accentFrom}
                accentTo={profile.accentTo}
              />

              <div className="mt-4 w-full text-center">
                <span className="block font-[family-name:var(--font-display)] text-base font-semibold text-slate-100 transition-colors group-hover:text-white sm:text-lg">
                  {profile.name}
                </span>
                <span className="mt-1.5 block text-xs leading-relaxed text-slate-400">
                  {profile.landingFocus}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </main>

      <footer className="relative z-10 text-center text-xs text-slate-400">
        {CREATOR_INFO.degreeLabel} &middot; Product-First Engineering
      </footer>
    </motion.div>
  );
}
