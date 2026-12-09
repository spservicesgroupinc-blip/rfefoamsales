import { createContext, useCallback, useContext, useLayoutEffect, useSyncExternalStore } from 'react';
import type { ReactNode } from 'react';
import Lenis from 'lenis';
import { LazyMotion, useScroll } from 'motion/react';
import * as m from 'motion/react-m';
import { gsap, ScrollTrigger } from './scroll';
import 'lenis/dist/lenis.css';
import './motion.css';

const reducedQuery = '(prefers-reduced-motion: reduce)';
const desktopQuery = '(min-width: 54rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';
const MotionPreferences = createContext({ reduced: false, desktop: false });
const loadMotionFeatures = () => import('./motionFeatures').then(({ default: features }) => features);

let activeLenis: Lenis | null = null;

/**
 * Scroll reset that stays correct on desktop, where Lenis smooths the
 * window scroll. Going through Lenis keeps its internal animatedScroll in
 * sync; elsewhere a native instant scroll is used.
 */
export function scrollToTopImmediate(target = 0): void {
  if (activeLenis) activeLenis.scrollTo(target, { immediate: true });
  else window.scrollTo({ top: target, behavior: 'instant' });
}

export function useMediaQuery(query: string) {
  const subscribe = useCallback((notify: () => void) => {
    const media = window.matchMedia(query);
    media.addEventListener('change', notify);
    return () => media.removeEventListener('change', notify);
  }, [query]);
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}

export function useMotionPreferences() {
  return useContext(MotionPreferences);
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return <m.div className="scroll-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />;
}

export function SiteMotion({ children }: { children: ReactNode }) {
  const reduced = useMediaQuery(reducedQuery);
  const desktop = useMediaQuery(desktopQuery) && navigator.maxTouchPoints === 0;

  useLayoutEffect(() => {
    // Initial fragment navigation can run before React has rendered the target.
    if (window.scrollY === 0) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }, []);

  useLayoutEffect(() => {
    if (!desktop) return;

    const lenis = new Lenis({ lerp: 0.085 });
    activeLenis = lenis;
    const stopInertia = () => {
      if (lenis.isScrolling === 'smooth') lenis.scrollTo(lenis.actualScroll, { immediate: true });
    };
    const update = (time: number) => lenis.raf(time * 1000);
    const unsubscribe = lenis.on('scroll', ScrollTrigger.update);

    // Let links, form focus and keyboard scroll use their native behavior.
    window.addEventListener('pointerdown', stopInertia, { capture: true, passive: true });
    window.addEventListener('keydown', stopInertia, true);
    window.addEventListener('popstate', stopInertia);
    gsap.ticker.lagSmoothing(0);
    gsap.ticker.add(update);

    return () => {
      activeLenis = null;
      gsap.ticker.remove(update);
      gsap.ticker.lagSmoothing(500, 33);
      unsubscribe();
      window.removeEventListener('pointerdown', stopInertia, true);
      window.removeEventListener('keydown', stopInertia, true);
      window.removeEventListener('popstate', stopInertia);
      lenis.destroy();
    };
  }, [desktop]);

  return (
    <MotionPreferences.Provider value={{ reduced, desktop }}>
      <LazyMotion features={loadMotionFeatures} strict>
        {!reduced && <ScrollProgress />}
        {children}
      </LazyMotion>
    </MotionPreferences.Provider>
  );
}
