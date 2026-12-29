import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SearchX, X } from 'lucide-react';
import { BrowseHeader } from './BrowseHeader';
import { HeroBillboard } from './HeroBillboard';
import { ContentRow } from './ContentRow';
import { PortfolioCard } from './PortfolioCard';
import { StreamingFooter } from './StreamingFooter';

const DetailModal = lazy(() =>
  import('./DetailModal').then((m) => ({ default: m.DetailModal })),
);
import {
  BROWSE_COPY,
  PORTFOLIO_ITEMS,
  ROW_CONFIGS,
} from '../data/content';
import type { PortfolioItem, RowConfig, ViewerProfile } from '../types/portfolio';

interface BrowsePageProps {
  profile: ViewerProfile;
  onReplayIntro: () => void;
}

function matchesQuery(item: PortfolioItem, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;

  const haystack = [
    item.title,
    item.subtitle ?? '',
    item.logline,
    item.yearOrStatus,
    item.matchBadge,
    ...item.tags,
    ...item.cast,
    ...item.genres,
    ...(item.roles ?? []),
    ...(item.episodes?.flatMap((ep) => [ep.title, ep.description]) ?? []),
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(q);
}

export function BrowsePage({
  profile,
  onReplayIntro,
}: BrowsePageProps) {
  const [notice, setNotice] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedModal, setSelectedModal] = useState<{
    item: PortfolioItem;
    autoPlayDemo: boolean;
  } | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const focusedCoordRef = useRef<{ rowIndex: number; colIndex: number } | null>(null);

  const showNotice = useCallback((message: string) => {
    setNotice(message);
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 3500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  // Reset card focus coordinate when switching profiles or toggling search
  useEffect(() => {
    focusedCoordRef.current = null;
  }, [profile.id, searchQuery]);

  // Profile-based row reordering
  const orderedRows = useMemo(() => {
    const configMap = new Map<string, RowConfig>(
      ROW_CONFIGS.map((row) => [row.key, row]),
    );
    const ordered = profile.rowOrder
      .map((key) => {
        const config = configMap.get(key);
        if (!config) return null;
        const items = PORTFOLIO_ITEMS.filter((item) => item.rowKey === key);
        return { config, items };
      })
      .filter((entry): entry is { config: RowConfig; items: PortfolioItem[] } =>
        Boolean(entry && entry.items.length > 0),
      );
    return ordered;
  }, [profile.rowOrder]);

  // Live search results across projects, skills, and product notes
  const isSearching = searchQuery.trim().length > 0;
  const searchResults = useMemo(() => {
    if (!isSearching) return [];
    return PORTFOLIO_ITEMS.filter((item) => matchesQuery(item, searchQuery));
  }, [isSearching, searchQuery]);

  const handleOpenModal = useCallback(
    (item: PortfolioItem, autoPlayDemo = false) => {
      if (!selectedModal && document.activeElement instanceof HTMLElement) {
        lastFocusedRef.current = document.activeElement;
      }
      setSelectedModal({ item, autoPlayDemo });
    },
    [selectedModal],
  );

  const handleCloseModal = useCallback(() => {
    setSelectedModal(null);
    window.requestAnimationFrame(() => {
      lastFocusedRef.current?.focus();
    });
  }, []);

  const registerCardRef = useCallback(
    (rowIndex: number, colIndex: number, node: HTMLDivElement | null) => {
      const key = `${rowIndex}:${colIndex}`;
      if (node) {
        cardRefs.current.set(key, node);
      } else {
        cardRefs.current.delete(key);
      }
    },
    [],
  );

  const focusCardAt = useCallback((rowIndex: number, colIndex: number) => {
    const node = cardRefs.current.get(`${rowIndex}:${colIndex}`);
    if (!node) return;
    focusedCoordRef.current = { rowIndex, colIndex };
    node.focus({ preventScroll: true });
    node.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center',
    });
  }, []);

  // Global keyboard shortcuts: '/' focuses search, arrows move across rows/cards, Esc closes search
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (selectedModal) return;

      const target = event.target as HTMLElement | null;
      const isTextInput =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        Boolean(target?.isContentEditable);

      if (event.key === '/' && !isTextInput) {
        event.preventDefault();
        setSearchOpen(true);
        window.requestAnimationFrame(() => {
          searchInputRef.current?.focus();
        });
        return;
      }

      if (event.key === 'Escape' && (searchOpen || searchQuery)) {
        event.preventDefault();
        setSearchQuery('');
        setSearchOpen(false);
        return;
      }

      if (isTextInput) return;

      const gridRowLengths = isSearching
        ? searchResults.length > 0
          ? [searchResults.length]
          : []
        : orderedRows.map((entry) => entry.items.length);

      if (gridRowLengths.length === 0) return;

      if (
        event.key === 'ArrowRight' ||
        event.key === 'ArrowLeft' ||
        event.key === 'ArrowDown' ||
        event.key === 'ArrowUp'
      ) {
        event.preventDefault();

        const current = focusedCoordRef.current;
        if (!current) {
          focusCardAt(0, 0);
          return;
        }

        let { rowIndex, colIndex } = current;
        rowIndex = Math.max(0, Math.min(rowIndex, gridRowLengths.length - 1));
        colIndex = Math.max(0, Math.min(colIndex, gridRowLengths[rowIndex] - 1));

        if (event.key === 'ArrowRight') {
          colIndex = Math.min(colIndex + 1, gridRowLengths[rowIndex] - 1);
        } else if (event.key === 'ArrowLeft') {
          colIndex = Math.max(colIndex - 1, 0);
        } else if (event.key === 'ArrowDown') {
          rowIndex = Math.min(rowIndex + 1, gridRowLengths.length - 1);
          colIndex = Math.min(colIndex, gridRowLengths[rowIndex] - 1);
        } else if (event.key === 'ArrowUp') {
          rowIndex = Math.max(rowIndex - 1, 0);
          colIndex = Math.min(colIndex, gridRowLengths[rowIndex] - 1);
        }

        focusCardAt(rowIndex, colIndex);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    focusCardAt,
    isSearching,
    orderedRows,
    searchOpen,
    searchQuery,
    searchResults.length,
    selectedModal,
  ]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-[#07070C] text-slate-100"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <BrowseHeader
        visibleRowKeys={orderedRows.map((entry) => entry.config.key)}
        searchOpen={searchOpen}
        searchQuery={searchQuery}
        searchInputRef={searchInputRef}
        onSearchOpenChange={setSearchOpen}
        onSearchQueryChange={setSearchQuery}
        onReplayIntro={onReplayIntro}
      />

      <main id="main-content">
        {isSearching ? (
          <section
            aria-label="Search results"
            className="mx-auto min-h-[70vh] max-w-7xl px-4 pt-24 pb-12 sm:px-8 sm:pt-28"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-xs text-violet-300 uppercase">
                  Live Search
                </p>
                <h1 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
                  {searchResults.length}{' '}
                  {searchResults.length === 1 ? 'result' : 'results'} for &ldquo;
                  {searchQuery.trim()}&rdquo;
                </h1>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSearchOpen(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-violet-400 hover:text-white"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{BROWSE_COPY.search.clearButton}</span>
              </button>
            </div>

            {searchResults.length > 0 ? (
              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {searchResults.map((item, colIndex) => (
                  <PortfolioCard
                    key={item.id}
                    item={item}
                    fullWidth
                    onSelect={handleOpenModal}
                    cardRef={(node) => registerCardRef(0, colIndex, node)}
                    onCardFocus={() => {
                      focusedCoordRef.current = { rowIndex: 0, colIndex };
                    }}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-16 flex flex-col items-center rounded-3xl border border-white/10 bg-[#0F1018] px-6 py-14 text-center">
                <SearchX className="h-10 w-10 text-slate-500" aria-hidden="true" />
                <h2 className="mt-4 font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                  {BROWSE_COPY.search.emptyTitle}
                </h2>
                <p className="mt-2 max-w-md text-sm text-slate-400">
                  {BROWSE_COPY.search.emptySubtitle}
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-6 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-violet-500"
                >
                  {BROWSE_COPY.search.clearButton}
                </button>
              </div>
            )}
          </section>
        ) : (
          <>
            <HeroBillboard />

            <div className="pt-6 pb-6">
              {orderedRows.map(({ config, items }, rowIndex) => (
                <ContentRow
                  key={config.key}
                  row={config}
                  rowIndex={rowIndex}
                  items={items}
                  onSelectItem={handleOpenModal}
                  registerCardRef={registerCardRef}
                  onCardFocus={(rIdx, cIdx) => {
                    focusedCoordRef.current = { rowIndex: rIdx, colIndex: cIdx };
                  }}
                />
              ))}
            </div>
          </>
        )}
      </main>

      <StreamingFooter onPlaceholderNotice={showNotice} />

      {/* Title Detail Modal */}
      <Suspense fallback={null}>
        <AnimatePresence>
          {selectedModal && (
            <DetailModal
              item={selectedModal.item}
              autoPlayDemo={selectedModal.autoPlayDemo}
              onClose={handleCloseModal}
              onSelectRelated={(relatedItem) => handleOpenModal(relatedItem, false)}
              onPlaceholderNotice={showNotice}
            />
          )}
        </AnimatePresence>
      </Suspense>

      {/* Non-blocking status toast */}
      <AnimatePresence>
        {notice && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed right-4 bottom-5 z-50 flex max-w-sm items-start gap-3 rounded-xl border border-violet-400/40 bg-[#121322]/95 px-4 py-3 text-xs text-slate-100 shadow-2xl backdrop-blur-md sm:right-6"
          >
            <span className="leading-relaxed">{notice}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              aria-label="Dismiss notification"
              className="mt-0.5 text-slate-400 transition hover:text-white"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
