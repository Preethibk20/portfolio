import { ArrowLeft, Film } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { NOT_FOUND_COPY } from '../data/content';

interface NotFoundFallbackProps {
  onGoHome: () => void;
}

export function NotFoundFallback({ onGoHome }: NotFoundFallbackProps) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-[#07070C] px-6 text-center text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-80 w-80 rounded-full bg-violet-600/20 blur-3xl"
      />

      <div className="relative z-10 flex max-w-md flex-col items-center">
        <BrandMark size="md" />

        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 font-[family-name:var(--font-mono)] text-xs text-violet-300">
          <Film className="h-3.5 w-3.5" aria-hidden="true" />
          <span>ERROR {NOT_FOUND_COPY.code}</span>
        </div>

        <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
          {NOT_FOUND_COPY.title}
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          {NOT_FOUND_COPY.description}
        </p>

        <button
          type="button"
          onClick={onGoHome}
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#07070C] transition hover:bg-violet-100"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{NOT_FOUND_COPY.cta}</span>
        </button>
      </div>
    </div>
  );
}
