import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bell,
  Check,
  CheckCircle2,
  Code2,
  ExternalLink,
  FastForward,
  Film,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import { MediaBackdrop } from './MediaBackdrop';
import { BROWSE_COPY, CREATOR_INFO, PORTFOLIO_ITEMS } from '../data/content';
import type { PortfolioItem } from '../types/portfolio';

interface DetailModalProps {
  item: PortfolioItem;
  autoPlayDemo?: boolean;
  onClose: () => void;
  onSelectRelated: (item: PortfolioItem) => void;
  onPlaceholderNotice: (message: string) => void;
}

export function DetailModal({
  item,
  autoPlayDemo = false,
  onClose,
  onSelectRelated,
  onPlaceholderNotice,
}: DetailModalProps) {
  const modalBodyRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [introSkipped, setIntroSkipped] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [videoSource, setVideoSource] = useState<'primary' | 'demo'>('primary');

  // Lock page scroll and focus close button on open
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  // Reset modal scroll & local intro skip state when switching via "More Like This"
  useEffect(() => {
    setIntroSkipped(false);
    setVideoSource('primary');
    modalBodyRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [item.id]);

  const activeVideoUrl =
    videoSource === 'demo' && item.demoUrl ? item.demoUrl : item.videoUrl;

  const relatedItems = (item.relatedIds ?? [])
    .map((id) => PORTFOLIO_ITEMS.find((entry) => entry.id === id))
    .filter((entry): entry is PortfolioItem => Boolean(entry));

  const fallbackRelated =
    relatedItems.length > 0
      ? relatedItems
      : PORTFOLIO_ITEMS.filter(
          (entry) => entry.id !== item.id && entry.rowKey === item.rowKey,
        ).slice(0, 3);

  const handleRemindMe = async () => {
    try {
      await navigator.clipboard.writeText(CREATOR_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  const isCodeTodo = !item.codeUrl || item.codeUrl.startsWith('TODO');

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
    >
      <motion.div
        ref={modalBodyRef}
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 10 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0D0E17] shadow-[0_30px_90px_-20px_rgba(139,92,246,0.5)]"
      >
        {/* Close button */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close details modal"
          className="absolute top-4 right-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-slate-200 backdrop-blur-md transition hover:border-violet-400 hover:bg-violet-600 hover:text-white"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Large player / animated poster header */}
        <div className="relative aspect-video w-full overflow-hidden bg-[#07070C]">
          <MediaBackdrop
            title={item.title}
            videoUrl={activeVideoUrl}
            thumbnailUrl={item.thumbnailUrl}
            gradientFrom={item.gradientFrom}
            gradientVia={item.gradientVia}
            gradientTo={item.gradientTo}
            autoplayWhenVisible={autoPlayDemo || Boolean(activeVideoUrl)}
            isHero
            interactive={Boolean(activeVideoUrl)}
            skipIntroClicked={introSkipped}
            className="h-full w-full"
          />

          {!activeVideoUrl && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0E17] via-[#0D0E17]/30 to-black/25"
            />
          )}

          {/* Video status pill if no video embed URL is set yet */}
          {!activeVideoUrl && (
            <div className="absolute top-4 left-4 z-20 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-3 py-1.5 text-[11px] text-slate-200 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              <span>{BROWSE_COPY.modalLabels.videoPlaceholderTitle}</span>
            </div>
          )}

          {/* Skip Intro button: top-left when video is interactive so player controls stay clear */}
          <button
            type="button"
            onClick={() => setIntroSkipped(true)}
            className={`absolute z-20 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/65 px-3.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md transition hover:border-violet-400 hover:bg-violet-500/25 hover:text-white ${
              activeVideoUrl ? 'top-4 left-4' : 'right-4 bottom-4'
            }`}
          >
            {introSkipped ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                <span>{BROWSE_COPY.modalLabels.introSkipped}</span>
              </>
            ) : (
              <>
                <FastForward className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                <span>{BROWSE_COPY.modalLabels.skipIntro}</span>
              </>
            )}
          </button>

          {/* Title overlay on poster mode; moved into body when real video player is active */}
          {!activeVideoUrl && (
            <div className="absolute right-4 bottom-4 left-4 z-10 pr-28 sm:right-8 sm:bottom-6 sm:left-8">
              <span className="font-[family-name:var(--font-mono)] text-[11px] tracking-wider text-violet-300 uppercase">
                {item.accentLabel}
              </span>
              <h2
                id="detail-modal-title"
                className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-4xl"
              >
                {item.title}
              </h2>
              {item.subtitle && (
                <p className="mt-1 text-xs text-slate-300 sm:text-sm">{item.subtitle}</p>
              )}
            </div>
          )}
        </div>

        {/* Main modal details body */}
        <div className="space-y-8 p-5 sm:p-8">
          {activeVideoUrl && (
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="font-[family-name:var(--font-mono)] text-[11px] tracking-wider text-violet-300 uppercase">
                  {item.accentLabel}
                </span>
                <h2
                  id="detail-modal-title"
                  className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-4xl"
                >
                  {item.title}
                </h2>
                {item.subtitle && (
                  <p className="mt-1 text-xs text-slate-300 sm:text-sm">{item.subtitle}</p>
                )}
              </div>

              {item.demoUrl && (
                <div
                  role="tablist"
                  aria-label="Switch video source"
                  className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-white/15 bg-white/5 p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={videoSource === 'primary'}
                    onClick={() => setVideoSource('primary')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      videoSource === 'primary'
                        ? 'bg-violet-600 text-white shadow'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Presentation
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={videoSource === 'demo'}
                    onClick={() => setVideoSource('demo')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      videoSource === 'demo'
                        ? 'bg-cyan-600 text-white shadow'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {item.demoLabel ?? 'Demo Video'}
                  </button>
                </div>
              )}
            </div>
          )}
          {/* Primary metadata + action bar */}
          <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-6 md:flex-row md:items-start">
            <div className="max-w-2xl space-y-3">
              <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
                <span className="font-semibold text-emerald-400">
                  {item.matchBadge}
                </span>
                <span className="text-slate-500">&bull;</span>
                <span className="rounded border border-white/15 bg-white/5 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-slate-200">
                  {item.yearOrStatus}
                </span>
                {typeof item.progressPercent === 'number' && (
                  <>
                    <span className="text-slate-500">&bull;</span>
                    <span className="font-[family-name:var(--font-mono)] text-xs text-amber-300">
                      {item.progressPercent}% watched
                    </span>
                  </>
                )}
              </div>

              <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                {item.logline}
              </p>
            </div>

            {/* Action buttons: Live Site, Code, Remind me */}
            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              {item.liveUrl && (
                <a
                  href={item.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-[#07070C] shadow-lg transition hover:bg-violet-100 sm:text-sm"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>{BROWSE_COPY.modalLabels.openLiveSite}</span>
                </a>
              )}

              {item.codeUrl &&
                (isCodeTodo ? (
                  <button
                    type="button"
                    onClick={() =>
                      onPlaceholderNotice(
                        `Repo link for ${item.title} is marked TODO in src/data/content.ts (${item.codeUrl})`,
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-xl border border-dashed border-white/25 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:border-amber-400/60 hover:text-amber-200 sm:text-sm"
                  >
                    <Code2 className="h-4 w-4 text-amber-300" aria-hidden="true" />
                    <span>{BROWSE_COPY.modalLabels.viewCode}</span>
                  </button>
                ) : (
                  <a
                    href={item.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-violet-400 hover:bg-violet-500/20 sm:text-sm"
                  >
                    <Code2 className="h-4 w-4 text-violet-300" aria-hidden="true" />
                    <span>{BROWSE_COPY.modalLabels.viewCode}</span>
                  </a>
                ))}

              {item.demoUrl && (
                <a
                  href={item.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2.5 text-xs font-semibold text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-500/25 sm:text-sm"
                >
                  <Play className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                  <span>{item.demoLabel ?? 'Demo Video'}</span>
                </a>
              )}

              {item.explainerUrl && (
                <a
                  href={item.explainerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-amber-400/40 bg-amber-500/15 px-4 py-2.5 text-xs font-semibold text-amber-200 transition hover:border-amber-300 hover:bg-amber-500/25 sm:text-sm"
                >
                  <Film className="h-4 w-4 text-amber-300" aria-hidden="true" />
                  <span>{item.explainerLabel ?? 'Watch Explainer'}</span>
                </a>
              )}

              {item.isTrailer && (
                <button
                  type="button"
                  onClick={handleRemindMe}
                  className="inline-flex items-center gap-2 rounded-xl border border-amber-400/45 bg-amber-500/15 px-4 py-2.5 text-xs font-semibold text-amber-200 transition hover:border-amber-300 hover:bg-amber-500/25 sm:text-sm"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                      <span>{BROWSE_COPY.remindMe.copiedLabel}</span>
                    </>
                  ) : (
                    <>
                      <Bell className="h-4 w-4" aria-hidden="true" />
                      <span>{BROWSE_COPY.remindMe.label}</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Cast (Tech Stack), Genres, and Roles */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <h3 className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-wider text-slate-400 uppercase">
                {BROWSE_COPY.modalLabels.cast}
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {item.cast.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1 font-[family-name:var(--font-mono)] text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  {BROWSE_COPY.modalLabels.genres}
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {item.genres.map((genre) => (
                    <span
                      key={genre}
                      className="rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-200"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </div>

              {item.roles && item.roles.length > 0 && (
                <div>
                  <h3 className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    {BROWSE_COPY.modalLabels.roles}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {item.roles.map((role) => (
                      <span
                        key={role}
                        className="rounded border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-emerald-300"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Episodes (Key Features / Flows) */}
          {item.episodes && item.episodes.length > 0 && (
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white sm:text-xl">
                  {BROWSE_COPY.modalLabels.episodes}
                </h3>
                {item.episodesSubtitle && (
                  <span className="text-xs text-slate-400">{item.episodesSubtitle}</span>
                )}
              </div>

              <div className="mt-3 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
                {item.episodes.map((ep) => (
                  <div
                    key={ep.number}
                    className="flex flex-col gap-2 p-4 transition hover:bg-white/[0.03] sm:flex-row sm:items-center sm:gap-5"
                  >
                    <div className="flex items-center gap-3 sm:w-16 sm:shrink-0">
                      <span className="font-[family-name:var(--font-mono)] text-lg font-bold text-slate-500">
                        {String(ep.number).padStart(2, '0')}
                      </span>
                      <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-violet-300">
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      </div>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-[family-name:var(--font-display)] text-sm font-semibold text-white sm:text-base">
                          {ep.title}
                        </h4>
                        <span className="font-[family-name:var(--font-mono)] text-[11px] text-slate-400">
                          {ep.duration}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
                        {ep.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* More Like This strip */}
          {fallbackRelated.length > 0 && (
            <div>
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white sm:text-xl">
                {BROWSE_COPY.modalLabels.moreLikeThis}
              </h3>

              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {fallbackRelated.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectRelated(rel)}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121322] text-left transition hover:border-violet-400/60 hover:bg-[#181A2E]"
                  >
                    <div className="relative aspect-video w-full overflow-hidden">
                      <MediaBackdrop
                        title={rel.title}
                        thumbnailUrl={rel.thumbnailUrl}
                        gradientFrom={rel.gradientFrom}
                        gradientVia={rel.gradientVia}
                        gradientTo={rel.gradientTo}
                        accentLabel={rel.accentLabel}
                        className="h-full w-full transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-3.5">
                      <div className="text-[11px] font-semibold text-emerald-400">
                        {rel.matchBadge}
                      </div>
                      <div className="mt-1 font-[family-name:var(--font-display)] text-sm font-semibold text-white group-hover:text-violet-200">
                        {rel.title}
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs text-slate-400">
                        {rel.logline}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
