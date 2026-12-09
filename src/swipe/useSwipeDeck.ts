import { useCallback, useEffect, useRef, useState } from 'react';
import { animate, useDragControls, useMotionValue } from 'motion/react';
import type { PanInfo } from 'motion/react';
import { shouldStartSwipeDrag } from './gestureGuards';
import { SWIPE_TUNING, clamp } from './swipeCore';

export interface SwipeDeckApi {
  /** Motion value for the deck track translateX (px). */
  x: ReturnType<typeof useMotionValue<number>>;
  controls: ReturnType<typeof useDragControls>;
  index: number;
  count: number;
  /** 0..(count-1) progress of the track for indicator transforms. */
  progress: number;
  startDrag: (event: React.PointerEvent) => void;
  goTo: (index: number) => void;
  step: (delta: number) => void;
  /** Register the ResizeObserver target (the deck track element). */
  trackRef: (element: HTMLDivElement | null) => void;
  viewportRef: (element: HTMLDivElement | null) => void;
  /** Current viewport width (0 before first measure) — cards derive widths from it. */
  viewportWidth: number;
  /** Measured card stride (card width + gap) in px. */
  stride: number;
  /** Attach to the drag surface's onDragEnd (motion drag handler signature). */
  handleDragEnd: (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => void;
}

interface SwipeDeckOptions {
  count: number;
  onIndexChange?: (index: number) => void;
  /** Reduced-motion: jumps instead of springs. */
  reduced?: boolean;
}

/**
 * Inner horizontal card-stepper engine (configurator steps, option decks).
 *
 * Gesture isolation contract:
 * - Callers render the deck with `touch-action: pan-y` and wire
 *   `onPointerDown={api.startDrag}` on the viewport.
 * - `shouldStartSwipeDrag` already excludes mouse pointers, the 28px iOS
 *   back-gutter, `data-swipe-ignore` subtrees, and form controls, so a deck
 *   drag never hijacks text selection or vertical scrolling.
 * - Because the deck surface itself is a `pan-y` touch-action element, the
 *   browser resolves horizontal-intent touches HERE and never forwards them
 *   to outer pan-y surfaces — the top-level pager cannot double-fire.
 * - pointercancel (browser claimed the gesture for vertical scrolling) is
 *   ignored and the track simply settles back.
 */
export function useSwipeDeck({ count, onIndexChange, reduced }: SwipeDeckOptions): SwipeDeckApi {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(0);
  const [stride, setStride] = useState(0);
  const trackX = useMotionValue(0);
  const controls = useDragControls();
  const trackEl = useRef<HTMLDivElement | null>(null);
  const viewportEl = useRef<HTMLDivElement | null>(null);
  const strideRef = useRef(0);
  const prevStride = useRef(0);
  const indexRef = useRef(0);
  const onIndexChangeRef = useRef(onIndexChange);
  onIndexChangeRef.current = onIndexChange;

  /**
   * Stride = card width + gap, measured from the first card in the track.
   * Cards peek (~12%), so the stride is deliberately narrower than the
   * viewport — measuring it keeps snap positions and progress honest.
   */
  const measureStride = useCallback((): number => {
    const track = trackEl.current;
    if (!track) return 0;
    const first = track.firstElementChild as HTMLElement | null;
    if (!first) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap || '0') || 0;
    return first.offsetWidth + gap;
  }, []);

  useEffect(() => {
    return trackX.on('change', (value) => {
      const stride = strideRef.current;
      if (stride === 0) return;
      const next = clamp(-value / stride, 0, Math.max(count - 1, 0));
      setProgress(next);
    });
  }, [trackX, count]);

  useEffect(() => {
    return () => {
      trackX.stop();
    };
  }, [trackX]);

  const settle = useCallback(
    (targetIndex: number) => {
      const stride = strideRef.current;
      const target = -targetIndex * stride;
      if (reduced || prevStride.current !== stride) {
        prevStride.current = stride;
        trackX.jump(target);
      } else {
        animate(trackX, target, { type: 'spring', stiffness: 460, damping: 44, mass: 0.8 });
      }
    },
    [reduced, trackX]
  );

  const goTo = useCallback(
    (next: number) => {
      const bounded = clamp(next, 0, count - 1);
      if (bounded === indexRef.current) {
        settle(bounded);
        return;
      }
      indexRef.current = bounded;
      setIndex(bounded);
      onIndexChangeRef.current?.(bounded);
      settle(bounded);
    },
    [count, settle]
  );

  const step = useCallback((delta: number) => goTo(indexRef.current + delta), [goTo]);

  const trackRef = useCallback((element: HTMLDivElement | null) => {
    trackEl.current = element;
  }, []);

  const remeasure = useCallback((reposition: boolean) => {
    const viewport = viewportEl.current;
    if (!viewport) return;
    const width = viewport.clientWidth;
    if (width === 0) return;
    setViewportWidth(width);
    const nextStride = measureStride();
    strideRef.current = nextStride;
    setStride(nextStride);
    if (reposition) settle(indexRef.current);
  }, [measureStride, settle]);

  const viewportRef = useCallback((element: HTMLDivElement | null) => {
    viewportEl.current = element;
    if (element) remeasure(false);
  }, [remeasure]);

  useEffect(() => {
    const viewport = viewportEl.current;
    if (!viewport) return;
    const observer = new ResizeObserver(() => remeasure(true));
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [remeasure]);

  const startDrag = useCallback(
    (event: React.PointerEvent) => {
      if (!shouldStartSwipeDrag(event)) return;
      controls.start(event);
    },
    [controls]
  );

  function handleDragEnd(event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    if (event.type === 'pointercancel') {
      settle(indexRef.current);
      return;
    }
    const dx = info.offset.x;
    const dy = info.offset.y;
    const vx = info.velocity.x;
    const distancePassed =
      Math.abs(dx) >= SWIPE_TUNING.tabCommitPx || Math.abs(vx) >= SWIPE_TUNING.commitVelocityPxS;
    const axisLocked =
      Math.abs(dy) <= SWIPE_TUNING.axisDeadZonePx ||
      Math.abs(dx) >= SWIPE_TUNING.axisRatio * Math.abs(dy);
    if (distancePassed && axisLocked) {
      step(dx < 0 ? 1 : -1);
    } else {
      settle(indexRef.current);
    }
  }

  return {
    x: trackX,
    controls,
    index,
    count,
    progress,
    startDrag,
    goTo,
    step,
    trackRef,
    viewportRef,
    viewportWidth,
    stride,
    handleDragEnd,
  };
}
