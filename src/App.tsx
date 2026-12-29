import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { IntroSplash } from './components/IntroSplash';
import { INTRO_STORAGE_KEY, VIEWER_PROFILES } from './data/content';

const BrowsePage = lazy(() =>
  import('./components/BrowsePage').then((m) => ({ default: m.BrowsePage })),
);
const DirectorsCommentaryModal = lazy(() =>
  import('./components/DirectorsCommentaryModal').then((m) => ({
    default: m.DirectorsCommentaryModal,
  })),
);
const NotFoundFallback = lazy(() =>
  import('./components/NotFoundFallback').then((m) => ({
    default: m.NotFoundFallback,
  })),
);

type ExperienceStage = 'intro' | 'browse' | 'notFound';

function isUnknownRoute(): boolean {
  const path = window.location.pathname;
  return path !== '/' && path !== '/index.html';
}

function getInitialStage(): ExperienceStage {
  if (isUnknownRoute()) {
    return 'notFound';
  }
  try {
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) === '1'
      ? 'browse'
      : 'intro';
  } catch {
    return 'intro';
  }
}

export function App() {
  const [stage, setStage] = useState<ExperienceStage>(getInitialStage);
  const [showCommentary, setShowCommentary] = useState(false);

  const defaultProfile = VIEWER_PROFILES[0];

  const handleIntroComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
    setStage('browse');
  }, []);

  const handleReplayIntro = useCallback(() => {
    try {
      window.sessionStorage.removeItem(INTRO_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setStage('intro');
  }, []);

  const handleGoHomeFromNotFound = useCallback(() => {
    window.history.pushState({}, '', '/');
    setStage('browse');
  }, []);

  // Global '?' Easter egg shortcut for Director's Commentary
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTextInput =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        Boolean(target?.isContentEditable);

      if (isTextInput) return;

      if (event.key === '?') {
        event.preventDefault();
        setShowCommentary((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handle browser back/forward navigation for 404 fallback
  useEffect(() => {
    const onPopState = () => {
      if (isUnknownRoute()) {
        setStage('notFound');
      } else if (stage === 'notFound') {
        setStage('browse');
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [stage]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#07070C] text-[#F8FAFC]">
        <Suspense
          fallback={
            <div className="flex min-h-screen items-center justify-center bg-[#07070C] text-xs font-medium tracking-wider text-slate-300 uppercase">
              Loading PREETHI+...
            </div>
          }
        >
          <AnimatePresence mode="wait">
            {stage === 'notFound' && (
              <NotFoundFallback
                key="not-found"
                onGoHome={handleGoHomeFromNotFound}
              />
            )}

            {stage === 'intro' && (
              <IntroSplash key="intro" onComplete={handleIntroComplete} />
            )}

            {stage === 'browse' && (
              <BrowsePage
                key="browse"
                profile={defaultProfile}
                onReplayIntro={handleReplayIntro}
              />
            )}
          </AnimatePresence>

          <AnimatePresence>
            {showCommentary && (
              <DirectorsCommentaryModal
                onClose={() => setShowCommentary(false)}
              />
            )}
          </AnimatePresence>
        </Suspense>
      </div>
    </MotionConfig>
  );
}

export default App;
