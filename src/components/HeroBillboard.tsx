import { ArrowDown, Code2, ExternalLink } from 'lucide-react';
import { MediaBackdrop } from './MediaBackdrop';
import { CREATOR_INFO } from '../data/content';

export function HeroBillboard() {
  return (
    <section
      id="hero-billboard"
      aria-label="Portfolio overview"
      className="relative flex w-full items-end overflow-hidden border-b border-white/10 pt-28 pb-10 sm:pt-32 sm:pb-12"
    >
      {/* Animated gradient backdrop — neutral across all 4 projects */}
      <MediaBackdrop
        title={CREATOR_INFO.brandName}
        gradientFrom="#4C1D95"
        gradientVia="#181930"
        gradientTo="#07070C"
        isHero
        className="absolute inset-0 h-full w-full"
      />

      {/* Subtle vignette for contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07070C] via-[#07070C]/50 to-[#07070C]/40"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-[family-name:var(--font-mono)] text-xs font-medium tracking-wider text-violet-300 uppercase">
            {CREATOR_INFO.fullName} &middot; Full-Stack Developer
          </p>

          <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Projects I&apos;ve Built
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            Four web apps I built from scratch — watch the demos, check the code on GitHub, or try
            the live links.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#row-featuredProjects"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#07070C] shadow-lg transition hover:bg-violet-100"
            >
              <span>View Projects</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={CREATOR_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-violet-400/60 hover:bg-white/15"
            >
              <Code2 className="h-4 w-4 text-violet-300" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={CREATOR_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-violet-400/40 bg-violet-600/20 px-4 py-2.5 text-sm font-semibold text-violet-100 backdrop-blur-md transition hover:border-violet-300 hover:bg-violet-600/35"
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
