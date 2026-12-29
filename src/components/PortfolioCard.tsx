import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Bell, Check, Code2, ExternalLink, Film, Info, Play } from 'lucide-react';
import { MediaBackdrop } from './MediaBackdrop';
import { BROWSE_COPY, CREATOR_INFO } from '../data/content';
import type { PortfolioItem } from '../types/portfolio';

interface PortfolioCardProps {
  item: PortfolioItem;
  onSelect: (item: PortfolioItem, autoPlayDemo?: boolean) => void;
  cardRef?: (node: HTMLDivElement | null) => void;
  onCardFocus?: () => void;
  fullWidth?: boolean;
  desktopGrid?: boolean;
}

export function PortfolioCard({
  item,
  onSelect,
  cardRef,
  onCardFocus,
  fullWidth = false,
  desktopGrid = false,
}: PortfolioCardProps) {
  const [copied, setCopied] = useState(false);
  const [isDesktopHoverCapable, setIsDesktopHoverCapable] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const hoverTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setIsDesktopHoverCapable(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  const handleMouseEnter = () => {
    if (!isDesktopHoverCapable) return;
    hoverTimerRef.current = window.setTimeout(() => {
      setIsHovered(true);
    }, 160);
  };

  const handleMouseLeave = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setIsHovered(false);
  };

  const handleRemindMe = async (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    try {
      await navigator.clipboard.writeText(CREATOR_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const showPreview = isDesktopHoverCapable && isHovered;

  return (
    <article
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`group relative shrink-0 snap-start transition-transform duration-300 ${
        fullWidth
          ? 'w-full'
          : desktopGrid
            ? 'w-[270px] sm:w-[305px] lg:w-full'
            : 'w-[270px] sm:w-[305px] lg:w-[325px]'
      } ${showPreview ? 'z-30 scale-[1.08]' : 'z-10 scale-100'}`}
    >
      <div
        ref={cardRef}
        role="button"
        tabIndex={0}
        onFocus={onCardFocus}
        onClick={() => onSelect(item, false)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(item, false);
          }
        }}
        aria-label={`Open details for ${item.title}`}
        className={`flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border bg-[#0F1018] transition duration-300 focus-visible:border-violet-400 focus-visible:ring-2 focus-visible:ring-violet-400/60 ${
          showPreview
            ? 'border-violet-400/75 bg-[#161728] shadow-[0_22px_50px_-14px_rgba(139,92,246,0.55)]'
            : 'border-white/10 hover:border-violet-400/45 hover:bg-[#151624]'
        }`}
      >
        {/* 16:9 poster / muted hover video preview */}
        <div className="relative aspect-video w-full overflow-hidden">
          <MediaBackdrop
            title={item.title}
            videoUrl={showPreview ? item.videoUrl : ''}
            thumbnailUrl={item.thumbnailUrl}
            gradientFrom={item.gradientFrom}
            gradientVia={item.gradientVia}
            gradientTo={item.gradientTo}
            accentLabel={item.accentLabel}
            autoplayWhenVisible={showPreview}
            className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F1018] via-transparent to-black/20"
          />

          {/* Muted preview badge when expanded on desktop */}
          {showPreview && (
            <span className="absolute top-2.5 right-2.5 z-10 rounded-full border border-violet-300/35 bg-black/65 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-violet-200 backdrop-blur-sm">
              {item.videoUrl ? 'Muted Preview' : 'Poster Preview'}
            </span>
          )}

          {/* Corner play hint */}
          <div
            className={`pointer-events-none absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full border text-white backdrop-blur-sm transition ${
              showPreview
                ? 'scale-105 border-violet-300 bg-violet-600'
                : 'border-white/25 bg-black/60 opacity-85'
            }`}
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
          </div>

          {/* Continue Watching progress bar */}
          {typeof item.progressPercent === 'number' && (
            <div className="absolute right-0 bottom-0 left-0 h-1.5 bg-white/15">
              <div
                className="h-full bg-gradient-to-r from-violet-500 to-amber-400"
                style={{ width: `${item.progressPercent}%` }}
                aria-label={`${item.progressPercent}% completed`}
              />
            </div>
          )}
        </div>

        {/* Card copy + desktop hover mini panel */}
        <div className="flex flex-1 flex-col justify-between p-4">
          <div>
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="font-semibold text-emerald-400">{item.matchBadge}</span>
              <span className="font-[family-name:var(--font-mono)] text-slate-400">
                {item.yearOrStatus}
              </span>
            </div>

            <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-base font-semibold text-white group-hover:text-violet-200 sm:text-lg">
              {item.title}
            </h3>

            {item.subtitle && (
              <p className="mt-0.5 text-xs font-medium text-violet-300/90">
                {item.subtitle}
              </p>
            )}

            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
              {item.logline}
            </p>
          </div>

          {/* Tags + quick actions */}
          <div className="mt-3.5 pt-2">
            <div className="flex flex-wrap gap-1.5">
              {item.tags.slice(0, showPreview ? 3 : 2).map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between gap-2">
              {showPreview ? (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelect(item, true);
                    }}
                    aria-label={`Play demo for ${item.title}`}
                    className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-[#07070C] transition hover:bg-violet-100"
                  >
                    <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                    <span>Play</span>
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelect(item, false);
                    }}
                    aria-label={`More info for ${item.title}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white transition hover:border-violet-400"
                  >
                    <Info className="h-3 w-3 text-violet-300" aria-hidden="true" />
                    <span>Details</span>
                  </button>
                </div>
              ) : (
                <span className="text-[11px] font-medium text-slate-400 group-hover:text-violet-300">
                  View details &rarr;
                </span>
              )}

              {item.isTrailer ? (
                <button
                  type="button"
                  onClick={handleRemindMe}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-500/15 px-2.5 py-1 text-[11px] font-medium text-amber-200 transition hover:border-amber-300 hover:bg-amber-500/25"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>{BROWSE_COPY.remindMe.copiedLabel}</span>
                    </>
                  ) : (
                    <>
                      <Bell className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{BROWSE_COPY.remindMe.label}</span>
                    </>
                  )}
                </button>
              ) : (item.liveUrl || item.explainerUrl || (item.codeUrl && !item.codeUrl.startsWith('TODO'))) ? (
                <div className="flex shrink-0 items-center gap-1.5">
                  {item.explainerUrl && (
                    <a
                      href={item.explainerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Watch explainer reel for ${item.title}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-amber-400/35 bg-amber-500/15 px-2 py-1 text-[11px] font-medium text-amber-200 transition hover:border-amber-300 hover:text-white"
                    >
                      <Film className="h-3 w-3 text-amber-300" aria-hidden="true" />
                      <span>Reel</span>
                    </a>
                  )}
                  {item.codeUrl && !item.codeUrl.startsWith('TODO') && (
                    <a
                      href={item.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`View code for ${item.title}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200 transition hover:border-violet-400 hover:text-white"
                    >
                      <Code2 className="h-3 w-3 text-violet-300" aria-hidden="true" />
                      <span>Code</span>
                    </a>
                  )}
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Open live site for ${item.title}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200 transition hover:border-violet-400 hover:text-white"
                    >
                      <span>Live</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
