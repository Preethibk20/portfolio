import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface MediaBackdropProps {
  title: string;
  videoUrl?: string;
  thumbnailUrl?: string;
  gradientFrom: string;
  gradientVia: string;
  gradientTo: string;
  accentLabel?: string;
  autoplayWhenVisible?: boolean;
  isHero?: boolean;
  interactive?: boolean;
  skipIntroClicked?: boolean;
  className?: string;
}

function buildEmbedUrl(
  rawUrl: string,
  shouldAutoplay: boolean,
  interactive: boolean,
  skipIntroClicked: boolean,
): string {
  if (!rawUrl) return '';
  try {
    const url = new URL(rawUrl);

    // Loom share or embed links
    if (url.hostname.includes('loom.com')) {
      const embedPath = url.pathname.replace(/^\/share\//, '/embed/');
      const embedUrl = new URL(`https://www.loom.com${embedPath}`);
      embedUrl.searchParams.set('hide_owner', 'true');
      embedUrl.searchParams.set('hide_share', 'true');
      embedUrl.searchParams.set('hide_title', 'true');
      embedUrl.searchParams.set('hideEmbedTopBar', 'true');
      if (shouldAutoplay) {
        embedUrl.searchParams.set('autoplay', '1');
        embedUrl.searchParams.set('muted', interactive ? '0' : '1');
      }
      if (skipIntroClicked) {
        embedUrl.searchParams.set('t', '10');
      }
      return embedUrl.toString();
    }

    // YouTube watch, short, or embed links
    if (url.hostname.includes('youtube.com') || url.hostname.includes('youtu.be')) {
      let videoId = '';
      if (url.hostname.includes('youtu.be')) {
        videoId = url.pathname.replace(/^\//, '');
      } else if (url.pathname.startsWith('/embed/')) {
        videoId = url.pathname.replace('/embed/', '').split('/')[0];
      } else if (url.pathname.startsWith('/shorts/')) {
        videoId = url.pathname.replace('/shorts/', '').split('/')[0];
      } else {
        videoId = url.searchParams.get('v') ?? '';
      }

      const embedUrl = videoId
        ? new URL(`https://www.youtube.com/embed/${videoId}`)
        : url;

      embedUrl.searchParams.set('autoplay', shouldAutoplay ? '1' : '0');
      embedUrl.searchParams.set('mute', interactive ? '0' : '1');
      embedUrl.searchParams.set('controls', interactive ? '1' : '0');
      embedUrl.searchParams.set('modestbranding', '1');
      embedUrl.searchParams.set('rel', '0');
      embedUrl.searchParams.set('loop', '1');
      if (videoId) {
        embedUrl.searchParams.set('playlist', videoId);
      }
      if (skipIntroClicked) {
        embedUrl.searchParams.set('start', '10');
      }
      return embedUrl.toString();
    }

    // Google Drive view -> preview links
    if (url.hostname.includes('drive.google.com') && url.pathname.includes('/view')) {
      url.pathname = url.pathname.replace(/\/view.*$/, '/preview');
      return url.toString();
    }

    return rawUrl;
  } catch {
    return rawUrl;
  }
}

export function MediaBackdrop({
  title,
  videoUrl = '',
  thumbnailUrl = '',
  gradientFrom,
  gradientVia,
  gradientTo,
  accentLabel,
  autoplayWhenVisible = false,
  isHero = false,
  interactive = false,
  skipIntroClicked = false,
  className = '',
}: MediaBackdropProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(isHero);
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document !== 'undefined' ? document.visibilityState === 'visible' : true,
  );

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || !videoUrl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [videoUrl]);

  const canAutoplay =
    Boolean(videoUrl) &&
    autoplayWhenVisible &&
    isVisible &&
    isTabVisible &&
    !prefersReducedMotion;

  const isDirectVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(videoUrl);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientVia} 52%, ${gradientTo} 100%)`,
      }}
    >
      {/* Stylish animated gradient poster fallback when no video/image is configured */}
      {!videoUrl && (
        <>
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    scale: [1, 1.12, 1],
                    x: [0, 18, -12, 0],
                    y: [0, -14, 10, 0],
                  }
            }
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="pointer-events-none absolute -top-1/3 -right-1/4 h-[120%] w-[75%] rounded-full opacity-45 blur-3xl"
            style={{
              background: `radial-gradient(circle, ${gradientFrom} 0%, transparent 70%)`,
            }}
          />

          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    scale: [1.06, 0.96, 1.06],
                    x: [0, -16, 12, 0],
                  }
            }
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="pointer-events-none absolute -bottom-1/3 -left-1/4 h-[110%] w-[70%] rounded-full opacity-35 blur-3xl"
            style={{
              background: `radial-gradient(circle, #8B5CF6 0%, transparent 72%)`,
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.14]"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
              backgroundSize: isHero ? '48px 48px' : '28px 28px',
            }}
          />
        </>
      )}

      {/* Optional thumbnail image */}
      {thumbnailUrl && (
        <img
          src={thumbnailUrl}
          alt={title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
      )}

      {/* Embedded Loom / YouTube / Drive or direct video when provided */}
      {videoUrl && isVisible && (
        isDirectVideo ? (
          <video
            src={videoUrl}
            muted={!interactive}
            controls={interactive}
            loop
            playsInline
            autoPlay={canAutoplay}
            aria-label={`${title} preview video`}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <iframe
            title={`${title} video preview`}
            src={buildEmbedUrl(
              videoUrl,
              canAutoplay,
              interactive,
              skipIntroClicked,
            )}
            loading="lazy"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className={`absolute inset-0 h-full w-full border-0 ${
              interactive ? 'pointer-events-auto' : 'pointer-events-none scale-[1.06]'
            }`}
          />
        )
      )}

      {/* Optional corner poster label */}
      {accentLabel && !isHero && (
        <span className="absolute top-2.5 left-2.5 z-10 rounded-md border border-white/15 bg-black/55 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-medium tracking-wider text-slate-200 uppercase backdrop-blur-sm">
          {accentLabel}
        </span>
      )}
    </div>
  );
}
