import { SWIPE_TUNING } from './swipeCore';

/**
 * Shared gesture-start guard for every manual drag surface (top-level pager,
 * inner configurator decks, quote drawer). Component files stay component-only
 * so Fast Refresh stays live.
 */
export function shouldStartSwipeDrag(event: PointerEvent | React.PointerEvent): boolean {
  if (event.pointerType === 'mouse') return false; // desktop parity: tabs, chevrons, arrow keys
  if (!event.isPrimary) return false; // ignore second-finger touches: no phantom drag sessions
  if (event.clientX <= SWIPE_TUNING.edgeBackGutterPx) return false; // iOS back-gesture zone
  const target = event.target as Element | null;
  if (target?.closest?.('[data-swipe-ignore]')) return false;
  if (target?.closest?.('input, textarea, select, [contenteditable], [role="slider"]')) return false;
  return true;
}
