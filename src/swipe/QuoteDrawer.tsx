import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { animate, useDragControls, useMotionValue, useTransform } from 'motion/react';
import type { PanInfo } from 'motion/react';
import * as m from 'motion/react-m';
import { Phone, MessageSquareText, FileText, Wrench, X } from 'lucide-react';
import { useMotionPreferences } from '../motion/SiteMotion';
import { useSwipe } from './SwipeProvider';
import { shouldStartSwipeDrag } from './gestureGuards';
import {
  LIVE_PRICES,
  SALES_PHONE_DISPLAY,
  SALES_PHONE_TEL,
  SWIPE_TUNING,
  formatUsd,
  hosePrice,
  machineOption,
} from './swipeCore';
import './QuoteDrawer.css';

function pathLabel(path: 'partnership' | 'byot' | 'equipment'): string {
  return { partnership: 'Business Starter Partnership', byot: 'BYOT / Turnkey Rig', equipment: 'Direct Equipment' }[path];
}

export function QuoteDrawer() {
  const swipe = useSwipe();
  const { reduced } = useMotionPreferences();
  const open = swipe.drawerOpen;
  const panelRef = useRef<HTMLDivElement>(null);
  const tabRef = useRef<HTMLButtonElement>(null);
  const [panelWidth, setPanelWidth] = useState(0);
  const controls = useDragControls();
  const drawerX = useMotionValue(0);
  const settledWidth = useRef(0);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const observer = new ResizeObserver(() => setPanelWidth(panel.offsetWidth));
    observer.observe(panel);
    setPanelWidth(panel.offsetWidth);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (panelWidth === 0) return;
    if (settledWidth.current !== panelWidth) {
      settledWidth.current = panelWidth;
      drawerX.jump(open ? 0 : panelWidth);
      return;
    }
    animate(drawerX, open ? 0 : panelWidth, reduced ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 42 });
  }, [open, panelWidth, reduced, drawerX]);

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => panelRef.current?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') {
        event.stopPropagation();
        swipe.setDrawerOpen(false);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, swipe]);

  const close = useCallback(() => swipe.setDrawerOpen(false), [swipe]);

  function requestFocusBack() {
    tabRef.current?.focus({ preventScroll: true });
  }

  function onCloseFinish() {
    if (!open) requestFocusBack();
  }

  function startDrawerDrag(event: React.PointerEvent) {
    if (!shouldStartSwipeDrag(event)) return;
    controls.start(event);
  }

  function onDrawerDragEnd(event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    if (event.type === 'pointercancel') {
      animate(drawerX, open ? 0 : panelWidth, { type: 'spring', stiffness: 380, damping: 42 });
      return;
    }
    const dx = info.offset.x;
    const vx = info.velocity.x;
    if (open) {
      const shouldClose =
        dx >= SWIPE_TUNING.drawerCommitPx ||
        vx >= SWIPE_TUNING.drawerVelocityPxS ||
        drawerX.get() > panelWidth * 0.45;
      if (shouldClose) swipe.setDrawerOpen(false);
      else animate(drawerX, 0, { type: 'spring', stiffness: 380, damping: 42 });
    } else {
      const shouldOpen =
        -dx >= SWIPE_TUNING.drawerCommitPx ||
        -vx >= SWIPE_TUNING.drawerVelocityPxS ||
        drawerX.get() < panelWidth * 0.55;
      if (shouldOpen) swipe.setDrawerOpen(true);
      else animate(drawerX, panelWidth, { type: 'spring', stiffness: 380, damping: 42 });
    }
  }

  const backdropOpacity = useTransform(drawerX, [0, Math.max(panelWidth, 1)], [0.62, 0]);
  const tabOpacity = useTransform(drawerX, [0, Math.max(panelWidth * 0.55, 1)], [0, 1]);

  /* ------------------------------ build summary ---------------------------- */

  const { build } = swipe;
  const machine = machineOption(build.machine);
  const hose = hosePrice(build.hoseFt);
  const hardwareTotal = machine.price + build.gunCount * LIVE_PRICES.sprayGun + hose;

  const quoteOptionByPath: Record<typeof build.path, string> = {
    partnership: 'Complete Commercial Spray Rig Package',
    byot: 'Complete Commercial Spray Rig Package',
    equipment: machine.quoteOption,
  };

  const priceLine =
    build.path === 'partnership'
      ? `${formatUsd(LIVE_PRICES.partnershipUpfront)} upfront · flexible 12–48 month term`
      : build.path === 'byot'
        ? `Rig packages from ${formatUsd(LIVE_PRICES.byotStarting)} — written quote confirms your exact build`
        : `${formatUsd(hardwareTotal)} direct, configured`;

  const smsBody = encodeURIComponent(
    `RFE build: ${machine.name}, ${build.gunCount} gun(s), ${build.hoseFt} ft hose. ${priceLine} — ${pathLabel(build.path)}`
  );

  function handleQuoteCta() {
    swipe.requestQuote(quoteOptionByPath[build.path]);
    swipe.setDrawerOpen(false);
  }

  return (
    <div className="quote-drawer-root" data-open={open || undefined}>
      {/* Scrim: tap to close; it also swallows stray horizontal drags. */}
      <m.div
        className="quote-drawer-scrim"
        style={{ opacity: backdropOpacity }}
        onClick={close}
        aria-hidden="true"
      />

      {/* Mid-height industrial pull tab. Tap opens; swipe-left from it too. */}
      <m.button
        ref={tabRef}
        type="button"
        className="quote-drawer-tab"
        style={{ opacity: tabOpacity, touchAction: 'pan-y' }}
        onPointerDown={startDrawerDrag}
        onClick={() => {
          if (Math.abs(drawerX.get() - panelWidth) < 8) swipe.setDrawerOpen(true);
        }}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="quote-drawer-panel"
      >
        <span className="quote-drawer-tab-slant" aria-hidden="true" />
        <span className="quote-drawer-tab-label">
          <Wrench size={13} aria-hidden="true" />
          BUILD
        </span>
      </m.button>

      <m.div
        id="quote-drawer-panel"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Your build and quote"
        tabIndex={-1}
        className="quote-drawer-panel"
        style={{ x: drawerX, touchAction: 'pan-y' }}
        drag="x"
        dragListener={false}
        dragControls={controls}
        dragConstraints={{ left: 0, right: Math.max(panelWidth, 0) }}
        dragElastic={{ left: 0, right: 0.08 }}
        dragMomentum={false}
        onPointerDown={startDrawerDrag}
        onDragEnd={onDrawerDragEnd}
        onAnimationComplete={onCloseFinish}
        inert={!open}
        aria-hidden={!open}
      >
        <header className="quote-drawer-head">
          <div>
            <p className="quote-drawer-kicker">Your build</p>
            <p className="quote-drawer-title">{pathLabel(build.path)}</p>
          </div>
          <button type="button" className="quote-drawer-close" onClick={close} aria-label="Close build summary">
            <X size={16} aria-hidden="true" />
          </button>
        </header>

        <div className="quote-drawer-body">
          <dl className="quote-drawer-specs">
            <div>
              <dt>Machine</dt>
              <dd>{machine.name}</dd>
            </div>
            <div>
              <dt>Output</dt>
              <dd>{machine.output} · {machine.pressure}</dd>
            </div>
            <div>
              <dt>Spray guns</dt>
              <dd>{build.gunCount} × RFE Air-Purge ({formatUsd(LIVE_PRICES.sprayGun)} ea)</dd>
            </div>
            <div>
              <dt>Heated hose</dt>
              <dd>{build.hoseFt} ft ({formatUsd(hose)})</dd>
            </div>
          </dl>

          <div className="quote-drawer-price">
            <p className="quote-drawer-price-label">Estimated package</p>
            <p className="quote-drawer-price-value">{priceLine}</p>
          </div>

          <p className="quote-drawer-note">
            Written quote confirms the exact build, install, and delivery. Prices exclude tax and freight.
          </p>
        </div>

        <div className="quote-drawer-actions">
          <a className="quote-drawer-cta quote-drawer-cta--outline" href={`tel:${SALES_PHONE_TEL}`}>
            <Phone size={15} aria-hidden="true" /> Call shop
          </a>
          <a className="quote-drawer-cta quote-drawer-cta--outline" href={`sms:${SALES_PHONE_TEL}?&body=${smsBody}`}>
            <MessageSquareText size={15} aria-hidden="true" /> Text
          </a>
          <button type="button" className="quote-drawer-cta quote-drawer-cta--primary" onClick={handleQuoteCta}>
            <FileText size={15} aria-hidden="true" /> Get written quote
          </button>
        </div>
      </m.div>
    </div>
  );
}
