import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { ArrowUpRight, Calculator, X } from 'lucide-react';
import { CALCULATOR_URL } from '../data/calculator';
import './CalculatorPromo.css';

const DISMISSED_KEY = 'rfe-calculator-promo-dismissed';
const QUIET_MS = 30 * 24 * 60 * 60 * 1000;
const EXIT_MS = 260;

function recentlyDismissed() {
  try {
    return Date.now() - Number(localStorage.getItem(DISMISSED_KEY)) < QUIET_MS;
  } catch {
    return false;
  }
}

/** Slides up once the visitor scrolls past `after`. Swipe it sideways or down to dismiss. */
export function CalculatorPromo({ after }: { after: string }) {
  const [state, setState] = useState<'waiting' | 'open' | 'closing' | 'gone'>(() => recentlyDismissed() ? 'gone' : 'waiting');
  const [offset, setOffset] = useState<{ x: number; y: number } | null>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  useEffect(() => {
    const target = state === 'waiting' && document.querySelector(after);
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && entry.boundingClientRect.top < 0) setState('open');
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, [after, state]);

  useEffect(() => {
    if (state !== 'closing') return;
    const timer = window.setTimeout(() => setState('gone'), EXIT_MS);
    return () => window.clearTimeout(timer);
  }, [state]);

  function dismiss(to = { x: 0, y: 220 }) {
    try { localStorage.setItem(DISMISSED_KEY, String(Date.now())); } catch { /* It stays hidden for this visit. */ }
    setOffset(to);
    setState('closing');
  }

  function move(event: PointerEvent<HTMLElement>) {
    if (!start.current) return;
    const x = event.clientX - start.current.x;
    const y = Math.max(0, event.clientY - start.current.y);
    if (!swiped.current && Math.hypot(x, y) < 8) return;
    if (!swiped.current) {
      swiped.current = true;
      // Capturing earlier would redirect an ordinary tap away from the link.
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    setOffset({ x, y });
  }

  function release() {
    if (!start.current) return;
    start.current = null;
    if (!swiped.current || !offset) return;
    if (Math.abs(offset.x) > 80) dismiss({ x: Math.sign(offset.x) * window.innerWidth, y: offset.y });
    else if (offset.y > 50) dismiss();
    else setOffset(null);
  }

  if (state === 'waiting' || state === 'gone') return null;

  return (
    <aside className="calc-promo" aria-label="Free foam calculator" data-dragging={start.current !== null && swiped.current}
      style={offset ? { transform: `translate(${offset.x}px, ${offset.y}px)`, opacity: state === 'closing' ? 0 : 1 } : undefined}
      onPointerDown={event => {
        if (event.button !== 0 || state !== 'open') return;
        swiped.current = false;
        start.current = { x: event.clientX, y: event.clientY };
      }}
      onPointerMove={move} onPointerUp={release} onPointerCancel={release}
      onClickCapture={event => {
        if (swiped.current) { event.preventDefault(); event.stopPropagation(); swiped.current = false; }
      }}>
      <span className="calc-promo-grip" aria-hidden="true" />
      <a href={CALCULATOR_URL} target="_blank" rel="noopener" draggable={false} onClick={() => dismiss()}>
        <span className="calc-promo-icon"><Calculator size={24} aria-hidden="true" /></span>
        <span className="calc-promo-copy">
          <strong>How much foam will it take?</strong>
          <span>Try our free calculator <ArrowUpRight size={15} aria-hidden="true" /></span>
        </span>
      </a>
      <button type="button" aria-label="Dismiss calculator offer" onClick={() => dismiss()}><X size={20} aria-hidden="true" /></button>
    </aside>
  );
}
