import { useEffect, useRef } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { useMediaQuery } from '../motion/SiteMotion';
import { price, rigPrices } from '../data/byot';
import './Byot.css';

const sessionKey = 'rfe-byot-intro-shown';
let shownOnPage = false;

type DragState = {
  pointerId: number;
  startY: number;
  startTime: number;
};

function clearDragStyles(dialog: HTMLDialogElement) {
  // Keep the entrance animation disabled once the user has grabbed the sheet.
  dialog.style.transition = '';
  dialog.style.transform = '';
}

function ByotOffer({ onExplore }: { onExplore?: () => void }) {
  return (
      <>
        <p className="section-kicker">RFE BYOT program</p>
        <h2 id="byot-intro-title">Your truck. An RFE rig.</h2>
        <p>
          Bring your own truck or trailer for a complete spray foam system from{' '}
          <strong>{price(rigPrices.air.byot)}</strong>. Choose an RFE shop install or a wet-tested drop-in
          skid.
        </p>
        <a className="button button--primary" href="/byot" onClick={onExplore}>
          Explore RFE BYOT <ArrowUpRight size={18} />
        </a>
      </>
  );
}

function ByotPopupOffer({ onExplore }: { onExplore?: () => void }) {
  return (
      <>
        <p className="section-kicker">RFE BYOT program</p>
        <h2 id="byot-popup-title">Bring Your Own Truck or Trailer</h2>
        <p>
          BYOT means you supply the truck or trailer — we install the complete RFE spray foam system in it,
          from <strong>{price(rigPrices.air.byot)}</strong>. RFE shop install or wet-tested drop-in skid.
        </p>
        <a className="button button--primary" href="/byot" onClick={onExplore}>
          Explore RFE BYOT <ArrowUpRight size={18} />
        </a>
      </>
  );
}

export function ByotIntro() {
  const mobile = useMediaQuery('(max-width: 767px)');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dragRef = useRef<DragState | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!mobile || !dialog || shownOnPage) return;
    try {
      if (sessionStorage.getItem(sessionKey)) return;
    } catch { /* Use the in-memory flag when storage is unavailable. */ }

    let timer: number;
    function schedule() {
      window.clearTimeout(timer);
      if (document.hidden || shownOnPage) return;
      timer = window.setTimeout(() => {
        const hash = window.location.hash;
        if ((hash && hash !== '#top') || document.querySelector('dialog[open], .menu-toggle[aria-expanded="true"]')) return;
        if (document.activeElement?.closest('form, a, button, nav') || document.querySelector('form:focus-within')) return;
        dialog!.showModal();
        shownOnPage = true;
        try { sessionStorage.setItem(sessionKey, '1'); } catch { /* The page flag still applies. */ }
      }, 4000);
    }
    const close = () => dialog.close();
    schedule();
    document.addEventListener('visibilitychange', schedule);
    window.addEventListener('pagehide', close);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', schedule);
      window.removeEventListener('pagehide', close);
      close();
    };
  }, [mobile]);

  function onDragStart(event: ReactPointerEvent<HTMLDivElement>) {
    const dialog = dialogRef.current;
    if (!dialog || event.button !== 0 || dragRef.current) return;
    if ((event.target as Element).closest('.byot-popup-copy, .byot-popup-close')) return;
    dragRef.current = { pointerId: event.pointerId, startY: event.clientY, startTime: event.timeStamp };
    event.currentTarget.setPointerCapture(event.pointerId);
    dialog.style.animation = 'none';
    dialog.style.transition = 'none';
  }

  function onDragMove(event: ReactPointerEvent<HTMLDivElement>) {
    const dialog = dialogRef.current;
    const drag = dragRef.current;
    if (!dialog || !drag || event.pointerId !== drag.pointerId) return;
    const offset = Math.max(0, event.clientY - drag.startY);
    dialog.style.transform = `translateY(${offset}px)`;
  }

  function onDragEnd(event: ReactPointerEvent<HTMLDivElement>) {
    const dialog = dialogRef.current;
    const drag = dragRef.current;
    dragRef.current = null;
    if (!dialog || !drag || event.pointerId !== drag.pointerId) return;
    const offset = Math.max(0, event.clientY - drag.startY);
    const velocity = offset / Math.max(1, event.timeStamp - drag.startTime);
    const dismiss = offset > Math.min(120, dialog.offsetHeight * 0.25) || (offset > 40 && velocity > 0.6);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ms = reduced ? 0 : 280;
    dialog.style.transition = `transform ${ms}ms cubic-bezier(.3,.7,.3,1)`;
    dialog.style.transform = dismiss ? `translateY(${dialog.offsetHeight + 48}px)` : 'translateY(0)';
    let settled = false;
    const settle = () => {
      if (settled) return;
      settled = true;
      dialog.removeEventListener('transitionend', settle);
      if (dismiss) dialog.close();
      clearDragStyles(dialog);
    };
    dialog.addEventListener('transitionend', settle);
    window.setTimeout(settle, ms + 120);
  }

  if (!mobile) return (
    <section className="byot-intro" aria-labelledby="byot-intro-title">
      <div className="page-shell"><ByotOffer /></div>
    </section>
  );

  return (
    <dialog className="byot-popup" aria-labelledby="byot-popup-title" ref={dialogRef}
      onClick={event => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}>
      <div
        className="byot-popup-panel"
        onPointerDown={onDragStart}
        onPointerMove={onDragMove}
        onPointerUp={onDragEnd}
        onPointerCancel={onDragEnd}
      >
        <div className="byot-popup-grip" aria-hidden="true" />
        <div className="byot-popup-photo" aria-hidden="true" />
        <button className="byot-popup-close" aria-label="Close RFE BYOT offer" type="button" onClick={() => dialogRef.current?.close()}>
          <X size={21} aria-hidden="true" />
        </button>
        <div className="byot-popup-copy"><ByotPopupOffer onExplore={() => dialogRef.current?.close()} /></div>
      </div>
    </dialog>
  );
}
