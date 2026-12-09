import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import {
  DEFAULT_BUILD,
  initSwipeRouting,
  isPaneRoute,
  paneIndexFromRoute,
  pushPaneRoute,
  currentRoutePath,
  type RigBuild,
} from './swipeCore';

export interface SwipeContextValue {
  /** Configurator state, shared by the RigConfigurator pane and the drawer. */
  build: RigBuild;
  updateBuild: (patch: Partial<RigBuild>) => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  /** Navigate to a pane route (e.g. '/launch-partner#partner-application'). */
  goToPane: (target: string) => void;
  /** Preselect a quote option and land on the home quote form. */
  requestQuote: (option: string) => void;
  /** False while a modal/lightbox owns the screen — freezes pager gestures. */
  gesturesEnabled: boolean;
}

const SwipeContext = createContext<SwipeContextValue | null>(null);

export function useSwipe(): SwipeContextValue {
  const context = useContext(SwipeContext);
  if (!context) throw new Error('useSwipe must be used inside <SwipeProvider>');
  return context;
}

function splitTarget(target: string): { path: string; hash: string } {
  const hashIndex = target.indexOf('#');
  if (hashIndex === -1) return { path: target, hash: '' };
  return { path: target.slice(0, hashIndex), hash: target.slice(hashIndex) };
}

function scrollHashIntoView(hash: string) {
  const id = hash.slice(1);
  if (!id) return;
  const frame = requestAnimationFrame(() => {
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ block: 'start', behavior: 'instant' });
  });
  // The frame is short-lived; cancelling is best-effort only.
  void frame;
}

interface SwipeProviderProps {
  children: ReactNode;
  /** App callback that records the chosen quote option (pre-selects the form). */
  onRequestQuote?: (option: string) => void;
  gesturesEnabled?: boolean;
}

export function SwipeProvider({ children, onRequestQuote, gesturesEnabled = true }: SwipeProviderProps) {
  const [build, setBuild] = useState<RigBuild>(DEFAULT_BUILD);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const onRequestQuoteRef = useRef(onRequestQuote);
  onRequestQuoteRef.current = onRequestQuote;

  const updateBuild = useCallback((patch: Partial<RigBuild>) => {
    setBuild((current) => ({ ...current, ...patch }));
  }, []);

  /**
   * Pane navigation. Pane-to-pane pushes real history entries (Back steps
   * back through views); same-pane hash targets just scroll, so quote-form
   * links never spam the history stack.
   */
  const goToPane = useCallback((target: string) => {
    const { path, hash } = splitTarget(target);
    if (!isPaneRoute(path)) return;
    if (paneIndexFromRoute(path) === paneIndexFromRoute(currentRoutePath())) {
      if (hash) {
        window.history.replaceState({ ...window.history.state }, '', path + hash);
        scrollHashIntoView(hash);
      }
      return;
    }
    pushPaneRoute(path + hash);
  }, []);

  const requestQuote = useCallback((option: string) => {
    onRequestQuoteRef.current?.(option);
    goToPane('/#quote-form');
  }, [goToPane]);

  // Route store init + same-origin pane-link interception.
  useEffect(() => initSwipeRouting(), []);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest?.('a[href]');
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('#') || anchor.target === '_blank' || anchor.hasAttribute('download')) return;

      let url: URL;
      try {
        url = new URL(href, window.location.origin);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (!isPaneRoute(url.pathname)) return; // insights & friends keep default loads

      event.preventDefault();
      const target = url.pathname + (url.hash || '');
      const { path, hash } = splitTarget(target);
      if (paneIndexFromRoute(path) === paneIndexFromRoute(currentRoutePath())) {
        if (hash) {
          window.history.pushState({ ...window.history.state }, '', target);
          scrollHashIntoView(hash);
        }
        return;
      }
      pushPaneRoute(target);
    }

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const value = useMemo<SwipeContextValue>(
    () => ({
      build,
      updateBuild,
      drawerOpen,
      setDrawerOpen,
      goToPane,
      requestQuote,
      gesturesEnabled,
    }),
    [build, updateBuild, drawerOpen, goToPane, requestQuote, gesturesEnabled]
  );

  return <SwipeContext.Provider value={value}>{children}</SwipeContext.Provider>;
}
