import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useDragControls, useMotionValue, useTransform, animate } from 'motion/react';
import type { MotionValue, PanInfo, Transition } from 'motion/react';
import * as m from 'motion/react-m';
import { scrollToTopImmediate, useMediaQuery, useMotionPreferences } from '../motion/SiteMotion';
import { useSwipe } from '../swipe/SwipeProvider';
import { shouldStartSwipeDrag } from '../swipe/gestureGuards';
import {
  PANE_ROUTES,
  SWIPE_TUNING,
  clamp,
  paneIndexFromRoute,
  pushPaneRoute,
  useAppRoute,
} from '../swipe/swipeCore';
import './AppPager.css';

export interface SwipePane {
  id: string;
  label: string;
  shortLabel: string;
  title: string;
  icon: LucideIcon;
  render: (active: boolean) => ReactNode;
}

const NUDGE_STORAGE_KEY = 'rfe-swipe-nudge-seen';

function paneTransition(reduced: boolean): Transition {
  return reduced
    ? { duration: 0 }
    : { type: 'spring', stiffness: 420, damping: 42, mass: 0.9 };
}

/**
 * One synced tab group. Renders twice (mobile dock + desktop pill bar) and
 * measures itself, so each instance keeps its own indicator geometry. The
 * indicator tracks `trackX` in real time — during drags, flicks and settle
 * springs alike.
 */
function SwipeTabs({
  panes,
  activeIndex,
  compact,
  trackX,
  viewportWidth,
  onSelect,
}: {
  panes: SwipePane[];
  activeIndex: number;
  compact: boolean;
  trackX: MotionValue<number>;
  viewportWidth: number;
  onSelect: (index: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [stride, setStride] = useState(0);

  useLayoutEffect(() => {
    const group = ref.current;
    if (!group) return;
    const observer = new ResizeObserver(() => setStride(group.clientWidth / panes.length));
    observer.observe(group);
    setStride(group.clientWidth / panes.length);
    return () => observer.disconnect();
  }, [panes.length]);

  const indicatorX = useTransform(trackX, (value) => {
    if (viewportWidth === 0 || stride === 0) return 0;
    const progress = clamp(-value / viewportWidth, 0, panes.length - 1);
    return progress * stride;
  });

  return (
    <div ref={ref} className="swipe-tabs" aria-label="App views">
      {panes.map((pane, index) => {
        const Icon = pane.icon;
        const current = index === activeIndex;
        return (
          <button
            key={pane.id}
            type="button"
            className="swipe-tab"
            aria-current={current ? 'location' : undefined}
            data-current={current || undefined}
            onClick={() => onSelect(index)}
          >
            <Icon size={17} aria-hidden="true" />
            <span className="swipe-tab-label">{compact ? pane.shortLabel : pane.label}</span>
          </button>
        );
      })}
      {stride > 0 && (
        <m.div className="swipe-indicator" style={{ x: indicatorX, width: Math.max(stride - 10, 0) }} aria-hidden="true">
          <span className="swipe-indicator-slant" />
        </m.div>
      )}
    </div>
  );
}

export function AppPager({ panes }: { panes: SwipePane[] }) {
  const route = useAppRoute();
  const swipe = useSwipe();
  const { reduced } = useMotionPreferences();
  const compact = useMediaQuery('(max-width: 63.999rem)');

  const routeIndex = paneIndexFromRoute(route);
  const activeIndex = routeIndex >= 0 ? routeIndex : 0;
  const activePane = panes[activeIndex] ?? panes[0];

  const viewportRef = useRef<HTMLDivElement>(null);
  const paneRefs = useRef<(HTMLElement | null)[]>([]);
  const [viewportWidth, setViewportWidth] = useState(0);
  const [paneHeight, setPaneHeight] = useState<number | null>(null);
  const controls = useDragControls();
  const trackX = useMotionValue(0);
  const prevWidth = useRef(0);
  const prevActiveIndex = useRef(activeIndex);

  /* ------------------------------ measurements ---------------------------- */

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const observer = new ResizeObserver(() => setViewportWidth(viewport.clientWidth));
    observer.observe(viewport);
    setViewportWidth(viewport.clientWidth);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const pane = paneRefs.current[activeIndex];
    if (!pane) return;
    const observer = new ResizeObserver(() => setPaneHeight(pane.offsetHeight));
    observer.observe(pane);
    setPaneHeight(pane.offsetHeight);
    return () => observer.disconnect();
  }, [activeIndex, viewportWidth, panes]);

  /* ------------------------------- track settle --------------------------- */

  useEffect(() => {
    if (viewportWidth === 0) return;
    const instant = prevWidth.current !== viewportWidth;
    prevWidth.current = viewportWidth;
    const target = -activeIndex * viewportWidth;
    if (instant || reduced) trackX.jump(target);
    else animate(trackX, target, paneTransition(reduced));
  }, [activeIndex, viewportWidth, reduced, trackX]);

  /* --------------------------- scroll reset on switch --------------------- */

  useLayoutEffect(() => {
    if (prevActiveIndex.current === activeIndex) return;
    prevActiveIndex.current = activeIndex;
    const hash = window.location.hash;
    if (hash) {
      // Consume the hash exactly once: land on the target (quote form,
      // partner application…), then strip it so every later pane switch
      // starts the next pane at the top instead of re-finding the target.
      const frame = requestAnimationFrame(() => {
        const target = document.getElementById(hash.slice(1));
        if (target) target.scrollIntoView({ block: 'start', behavior: 'instant' });
        else scrollToTopImmediate();
        if (window.location.hash === hash) {
          window.history.replaceState({ ...window.history.state }, '', window.location.pathname);
        }
      });
      return () => cancelAnimationFrame(frame);
    }
    scrollToTopImmediate();
  }, [activeIndex]);

  /* ------------------------------- body chrome ---------------------------- */

  useEffect(() => {
    document.body.classList.toggle('swipe-dock-active', compact);
    return () => document.body.classList.remove('swipe-dock-active');
  }, [compact]);

  /**
   * Pane-owned document titles. Adjacent panes mount lazily (active ±1), so
   * page components must NOT set document.title themselves — an inactive
   * neighbor would stomp the active pane's title in the same commit.
   */
  useEffect(() => {
    const pane = panes[activeIndex];
    if (pane?.title) document.title = pane.title;
  }, [activeIndex, panes]);

  /* -------------------------------- gestures ------------------------------ */

  function onPointerDown(event: React.PointerEvent) {
    if (!swipe.gesturesEnabled || swipe.drawerOpen) return;
    if (!shouldStartSwipeDrag(event)) return;
    controls.start(event);
  }

  function onDragEnd(event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    // pointercancel = the browser took the gesture for vertical scrolling;
    // the settle effect below snaps the track home.
    if (event.type === 'pointercancel') return;
    const dx = info.offset.x;
    const dy = info.offset.y;
    const vx = info.velocity.x;
    const nextIndex = activeIndex + (dx < 0 ? 1 : -1);
    const distancePassed =
      Math.abs(dx) >= SWIPE_TUNING.commitDistancePx ||
      Math.abs(vx) >= SWIPE_TUNING.commitVelocityPxS;
    const axisLocked =
      Math.abs(dy) <= SWIPE_TUNING.axisDeadZonePx ||
      Math.abs(dx) >= SWIPE_TUNING.axisRatio * Math.abs(dy);
    const inRange = nextIndex >= 0 && nextIndex < panes.length;

    if (inRange && distancePassed && axisLocked) {
      pushPaneRoute(PANE_ROUTES[nextIndex]); // route change re-renders and settles the track
    } else {
      animate(trackX, -activeIndex * viewportWidth, paneTransition(reduced));
    }
  }

  /* ------------------------------- keyboard ------------------------------- */

  useEffect(() => {
    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      if (!swipe.gesturesEnabled || swipe.drawerOpen) return;
      const target = event.target as Element | null;
      if (target?.closest?.('input, textarea, select, [contenteditable], .rc-stepper, .quote-drawer')) return;
      const next = activeIndex + (event.key === 'ArrowRight' ? 1 : -1);
      if (next < 0 || next >= panes.length) return;
      event.preventDefault();
      pushPaneRoute(PANE_ROUTES[next]);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, panes.length, swipe.gesturesEnabled, swipe.drawerOpen]);

  /* ----------------------------- nudge cue -------------------------------- */

  const [nudgeVisible, setNudgeVisible] = useState(false);
  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia('(pointer: coarse)').matches) return;
    try {
      if (window.localStorage.getItem(NUDGE_STORAGE_KEY) === '1') return;
      window.localStorage.setItem(NUDGE_STORAGE_KEY, '1');
    } catch {
      // Private mode: still show the cue once for this session.
    }
    setNudgeVisible(true);
    const timer = window.setTimeout(() => setNudgeVisible(false), 3400);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  /* ------------------------------- navigation ----------------------------- */

  function goToIndex(index: number) {
    if (index < 0 || index >= panes.length || index === activeIndex) return;
    pushPaneRoute(PANE_ROUTES[index]);
  }

  const visibleIndices = panes
    .map((_, index) => index)
    .filter((index) => Math.abs(index - activeIndex) <= 1);
  const dockActionLabel = activePane?.id === 'launch-partner' ? 'Apply' : 'Quote';

  return (
    <div className="swipe-root">
      {/* Desktop synced pill bar (mobile uses the bottom dock instead). */}
      <div className="swipe-pillbar">
        <div className="swipe-pillbar-inner">
          <SwipeTabs
            panes={panes}
            activeIndex={activeIndex}
            compact={compact}
            trackX={trackX}
            viewportWidth={viewportWidth}
            onSelect={goToIndex}
          />
          <div className="swipe-pillbar-arrows">
            <button
              type="button"
              className="swipe-chevron"
              onClick={() => goToIndex(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous view"
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="swipe-chevron"
              onClick={() => goToIndex(activeIndex + 1)}
              disabled={activeIndex === panes.length - 1}
              aria-label="Next view"
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div ref={viewportRef} className="swipe-viewport" style={paneHeight === null ? undefined : { height: paneHeight }}>
        <m.div
          className="swipe-track"
          style={{ x: trackX, touchAction: 'pan-y' }}
          drag="x"
          dragListener={false}
          dragControls={controls}
          dragConstraints={{ left: -Math.max((panes.length - 1) * viewportWidth, 0), right: 0 }}
          dragElastic={SWIPE_TUNING.dragElastic}
          dragMomentum={false}
          onPointerDown={onPointerDown}
          onDragEnd={onDragEnd}
        >
          {visibleIndices.map((index) => {
            const pane = panes[index];
            const active = index === activeIndex;
            return (
              <section
                key={pane.id}
                ref={(element) => {
                  paneRefs.current[index] = element;
                }}
                className="swipe-pane"
                data-pane={pane.id}
                data-active={active || undefined}
                aria-hidden={!active || undefined}
                inert={!active}
                style={{ left: index * viewportWidth }}
              >
                {pane.render(active)}
              </section>
            );
          })}
        </m.div>
      </div>

      <div className="swipe-sr" aria-live="polite">{activePane?.label ?? ''} view</div>

      {/* Mobile / tablet bottom dock with synced sliding indicator. */}
      <nav className="swipe-dock" aria-label="App views">
        <div className="swipe-dock-inner">
          <SwipeTabs
            panes={panes}
            activeIndex={activeIndex}
            compact={compact}
            trackX={trackX}
            viewportWidth={viewportWidth}
            onSelect={goToIndex}
          />
          <button
            type="button"
            className="swipe-dock-action"
            onClick={() => swipe.setDrawerOpen(true)}
          >
            {dockActionLabel}
          </button>
        </div>
      </nav>

      {nudgeVisible && (
        <div className="swipe-nudge" aria-hidden="true">
          <ChevronLeft size={14} />
          <span>Swipe to switch views</span>
          <ChevronRight size={14} />
        </div>
      )}
    </div>
  );
}
