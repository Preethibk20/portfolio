import type { SVGProps } from 'react';
import { FileText, Mail } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { BROWSE_COPY, CREATOR_INFO } from '../data/content';

interface StreamingFooterProps {
  onPlaceholderNotice: (message: string) => void;
}

function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  );
}

export function StreamingFooter({ onPlaceholderNotice }: StreamingFooterProps) {
  const links = [
    { label: 'GitHub', href: CREATOR_INFO.githubUrl, icon: GitHubIcon },
    { label: 'LinkedIn', href: CREATOR_INFO.linkedinUrl, icon: LinkedInIcon },
    {
      label: 'Email',
      href: CREATOR_INFO.email.startsWith('TODO')
        ? CREATOR_INFO.email
        : `mailto:${CREATOR_INFO.email}`,
      icon: Mail,
    },
    { label: 'Resume', href: CREATOR_INFO.resumeUrl, icon: FileText },
  ].filter((link) => Boolean(link.href && link.href.trim()));

  return (
    <footer className="mt-12 border-t border-white/10 bg-[#050509] py-12 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-md">
            <BrandMark size="sm" />
            <p className="mt-3 text-xs leading-relaxed text-slate-400 sm:text-sm">
              {BROWSE_COPY.footerTagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4">
            {links.map(({ label, href, icon: Icon }) => {
              const isTodo = href.startsWith('TODO');
              if (isTodo) {
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() =>
                      onPlaceholderNotice(
                        `${label} link is marked TODO in src/data/content.ts (${href})`,
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-xl border border-dashed border-white/15 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-amber-400/50 hover:text-amber-200"
                  >
                    <Icon className="h-4 w-4 text-amber-300" aria-hidden="true" />
                    <span>{label}</span>
                    <span className="rounded bg-amber-500/20 px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-amber-300">
                      TODO
                    </span>
                  </button>
                );
              }

              return (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-violet-400/60 hover:bg-violet-500/15 hover:text-white"
                >
                  <Icon className="h-4 w-4 text-violet-300" aria-hidden="true" />
                  <span>{label}</span>
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/5 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <span>
            {CREATOR_INFO.fullName} &middot; Full-Stack Developer
          </span>
          <span className="font-[family-name:var(--font-mono)] text-[11px]">
            {CREATOR_INFO.email}
          </span>
        </div>
      </div>
    </footer>
  );
}
