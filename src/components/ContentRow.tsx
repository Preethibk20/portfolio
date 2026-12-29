import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PortfolioCard } from './PortfolioCard';
import type { PortfolioItem, RowConfig } from '../types/portfolio';

interface ContentRowProps {
  row: RowConfig;
  rowIndex: number;
  items: PortfolioItem[];
  onSelectItem: (item: PortfolioItem, autoPlayDemo?: boolean) => void;
  registerCardRef: (rowIndex: number, colIndex: number, node: HTMLDivElement | null) => void;
  onCardFocus: (rowIndex: number, colIndex: number) => void;
}

export function ContentRow({
  row,
  rowIndex,
  items,
  onSelectItem,
  registerCardRef,
  onCardFocus,
}: ContentRowProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const isDesktopGrid = row.key === 'featuredProjects';

  const updateScrollButtons = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, [items.length, updateScrollButtons]);

  const scrollByAmount = (direction: 'left' | 'right') => {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.78, 300);
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  if (items.length === 0) return null;

  return (
    <section
      id={`row-${row.key}`}
      aria-labelledby={`heading-${row.key}`}
      className="relative scroll-mt-24 py-4 sm:py-6"
    >
      {/* Row header */}
      <div className="mx-auto flex max-w-7xl items-end justify-between px-4 sm:px-8">
        <div>
          <h2
            id={`heading-${row.key}`}
            className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-white sm:text-2xl"
          >
            {row.title}
          </h2>
          <p className="mt-0.5 text-xs text-slate-400 sm:text-sm">{row.subtitle}</p>
        </div>

        {/* Desktop quick scroll controls (hidden when row shows all items in a 4-col grid) */}
        <div className={`hidden items-center gap-2 ${isDesktopGrid ? 'md:flex lg:hidden' : 'md:flex'}`}>
          <button
            type="button"
            onClick={() => scrollByAmount('left')}
            disabled={!canScrollLeft}
            aria-label={`Scroll ${row.title} left`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition hover:border-violet-400/60 hover:bg-violet-500/20 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount('right')}
            disabled={!canScrollRight}
            aria-label={`Scroll ${row.title} right`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition hover:border-violet-400/60 hover:bg-violet-500/20 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Horizontal snap rail on mobile/tablet; 4-column equal row on desktop for Featured Projects */}
      <div className="relative mx-auto max-w-7xl">
        <div
          ref={scrollerRef}
          onScroll={updateScrollButtons}
          className={`no-scrollbar -mt-2 -mb-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pt-6 pb-8 sm:gap-5 sm:scroll-px-8 sm:px-8 ${
            isDesktopGrid ? 'lg:grid lg:grid-cols-4 lg:overflow-visible' : ''
          }`}
        >
          {items.map((item, colIndex) => (
            <PortfolioCard
              key={item.id}
              item={item}
              desktopGrid={isDesktopGrid}
              onSelect={onSelectItem}
              cardRef={(node) => registerCardRef(rowIndex, colIndex, node)}
              onCardFocus={() => onCardFocus(rowIndex, colIndex)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
