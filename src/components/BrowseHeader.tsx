import { useEffect, useState, type RefObject } from 'react';
import { RotateCcw, Search, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { BROWSE_COPY } from '../data/content';
import type { RowKey } from '../types/portfolio';

interface BrowseHeaderProps {
  visibleRowKeys: RowKey[];
  searchOpen: boolean;
  searchQuery: string;
  searchInputRef: RefObject<HTMLInputElement | null>;
  onSearchOpenChange: (open: boolean) => void;
  onSearchQueryChange: (query: string) => void;
  onReplayIntro: () => void;
}

const NAV_BY_ROW_KEY: Record<RowKey, { label: string; href: string }> = {
  continueWatching: { label: 'Continue', href: '#row-continueWatching' },
  featuredProjects: { label: 'Projects', href: '#row-featuredProjects' },
  trendingSkills: { label: 'Skills', href: '#row-trendingSkills' },
  behindTheScenes: { label: 'Debug Logs', href: '#row-behindTheScenes' },
  comingSoon: { label: 'Coming Soon', href: '#row-comingSoon' },
  aboutCreator: { label: 'Product', href: '#row-aboutCreator' },
};

export function BrowseHeader({
  visibleRowKeys,
  searchOpen,
  searchQuery,
  searchInputRef,
  onSearchOpenChange,
  onSearchQueryChange,
  onReplayIntro,
}: BrowseHeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      window.requestAnimationFrame(() => {
        searchInputRef.current?.focus();
      });
    }
  }, [searchOpen, searchInputRef]);

  const orderedNavLinks = visibleRowKeys
    .slice(0, 5)
    .map((key) => NAV_BY_ROW_KEY[key]);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-colors duration-300 ${
        scrolled || searchOpen
          ? 'border-b border-white/10 bg-[#07070C]/92 backdrop-blur-md'
          : 'bg-gradient-to-b from-[#07070C]/90 via-[#07070C]/45 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-8">
        <div className="flex items-center gap-7">
          <a href="#hero-billboard" aria-label="PREETHI+ home">
            <BrandMark size="sm" />
          </a>

          <nav aria-label="Section navigation" className="hidden items-center gap-5 lg:flex">
            <a
              href="#hero-billboard"
              className="text-xs font-medium text-slate-300 transition hover:text-white"
            >
              Home
            </a>
            {orderedNavLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-slate-300 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Expandable live search control */}
          {searchOpen ? (
            <div className="flex items-center gap-2 rounded-full border border-violet-400/55 bg-[#121322] px-3 py-1.5 shadow-[0_0_24px_rgba(139,92,246,0.22)]">
              <Search className="h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchQueryChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    e.preventDefault();
                    e.stopPropagation();
                    onSearchQueryChange('');
                    onSearchOpenChange(false);
                  }
                }}
                onBlur={() => {
                  if (!searchQuery.trim()) {
                    onSearchOpenChange(false);
                  }
                }}
                placeholder={BROWSE_COPY.search.placeholder}
                aria-label="Search projects, skills, and product notes"
                className="w-36 bg-transparent text-xs text-white placeholder-slate-400 focus:outline-none sm:w-56 md:w-64"
              />
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  onSearchQueryChange('');
                  onSearchOpenChange(false);
                }}
                aria-label="Clear and close search"
                className="rounded-full p-0.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onSearchOpenChange(true)}
              aria-label="Open search (shortcut /)"
              title="Search (/)"
              className="flex h-9 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 text-slate-200 transition hover:border-violet-400/55 hover:bg-violet-500/15 hover:text-white"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span className="hidden font-[family-name:var(--font-mono)] text-[10px] text-slate-400 sm:inline">
                /
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={onReplayIntro}
            title="Replay intro animation"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-violet-400/60 hover:bg-violet-500/15 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
            <span className="hidden sm:inline">Replay Intro</span>
          </button>
        </div>
      </div>
    </header>
  );
}
