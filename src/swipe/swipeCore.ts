import { useSyncExternalStore } from 'react';

/* ============================================================================
   Shared swipe architecture core: pane routes, the client-side route store,
   gesture tuning constants, and the LIVE-published rig build pricing math.

   Pricing source of truth: rfe-brand-truth ledger + OFFER-FACTS.md
   (owner-confirmed Dec 9, 2026). Never import DIRECT_RETAIL from
   data/equipment.ts here — that object still carries stale 2026-01 values
   ($22,995 RH500 / $10,995 Air) that conflict with the published
   $18,999 / $7,500 hero pricing.
   ========================================================================== */

/** Swipe order of the top-level app deck. Indices must stay in sync. */
export const PANE_ROUTES = ['/', '/rig-configurator', '/launch-partner', '/byot'] as const;
export type PaneRoute = (typeof PANE_ROUTES)[number];

/**
 * Gesture thresholds. Report these values verbatim when asked how the
 * pager decides a swipe "counts".
 *
 * - `edgeBackGutterPx`: drags starting inside the leftmost 28px of the
 *   viewport never start a pager drag, so iOS Safari's swipe-to-go-back
 *   keeps working.
 * - `commitDistancePx` / `commitVelocityPxS`: a pane switch commits when
 *   the drag travels 48px OR flicks at 350 px/s (motion reports velocity
 *   in px/second).
 * - `axisRatio`: |dx| must be >= 1.5 x |dy| at release (plus an 8px
 *   dead zone on dy) before the horizontal intent counts. Vertical
 *   scrolling itself stays fully native via `touch-action: pan-y` on the
 *   drag surfaces — the browser owns the vertical axis and cancels the
 *   pointer stream (pointercancel) whenever a touch turns vertical first.
 */
export const SWIPE_TUNING = {
  edgeBackGutterPx: 28,
  commitDistancePx: 48,
  commitVelocityPxS: 350,
  axisRatio: 1.5,
  axisDeadZonePx: 8,
  dragElastic: 0.14,
  /** 12% next-card peek (spec range 10–15%) for inner step decks. */
  peekRatio: 0.12,
  drawerCommitPx: 48,
  drawerVelocityPxS: 280,
  tabCommitPx: 24,
} as const;

/* --------------------------------- Route store --------------------------- */

const routeListeners = new Set<() => void>();
let currentPath = normalizePath(window.location.pathname);
let currentHash = window.location.hash;

function normalizePath(pathname: string): string {
  if (!pathname) return '/';
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

function notifyRoute() {
  for (const listener of routeListeners) listener();
}

function readLocation() {
  currentPath = normalizePath(window.location.pathname);
  currentHash = window.location.hash;
  notifyRoute();
}

function subscribeRoute(listener: () => void): () => void {
  routeListeners.add(listener);
  return () => routeListeners.delete(listener);
}

/** Client-side pane navigation. Same-origin links are intercepted elsewhere. */
export function pushPaneRoute(target: string): void {
  window.history.pushState({ ...window.history.state }, '', target || '/');
  readLocation();
}

export function currentRoutePath(): string {
  return currentPath;
}

export function currentRouteHash(): string {
  return currentHash;
}

/** Pathname of the current route, re-rendering on push/pop navigation. */
export function useAppRoute(): string {
  return useSyncExternalStore(subscribeRoute, () => currentPath, () => '/');
}

/** Hash of the current route URL (empty string when none). */
export function useAppHash(): string {
  return useSyncExternalStore(subscribeRoute, () => currentHash, () => '');
}

/** Attaches the popstate listener that keeps the store in sync with Back. */
export function initSwipeRouting(): () => void {
  window.addEventListener('popstate', readLocation);
  return () => window.removeEventListener('popstate', readLocation);
}

export function paneIndexFromRoute(path: string): number {
  const normalized = normalizePath(path);
  return (PANE_ROUTES as readonly string[]).indexOf(normalized);
}

export function isPaneRoute(path: string): boolean {
  return paneIndexFromRoute(path) >= 0;
}

/* ------------------------------ LIVE build pricing ----------------------- */

export const LIVE_PRICES = {
  rh500: 18_999,
  airMachine: 7_500,
  sprayGun: 985,
  hose100Ft: 1_950,
  hose200Ft: 3_900,
  hose300Ft: 5_850,
  partnershipUpfront: 24_950,
  byotStarting: 25_995,
} as const;

export const SALES_PHONE_DISPLAY = '260-414-9691';
export const SALES_PHONE_TEL = '+12604149691';

export type MachineId = 'air' | 'rh500';
export type HoseFt = 100 | 200 | 300;
export type PathOption = 'partnership' | 'byot' | 'equipment';

export interface RigBuild {
  machine: MachineId;
  gunCount: number;
  hoseFt: HoseFt;
  path: PathOption;
}

export const DEFAULT_BUILD: RigBuild = {
  machine: 'rh500',
  gunCount: 1,
  hoseFt: 200,
  path: 'equipment',
};

export interface MachineOption {
  id: MachineId;
  name: string;
  shortName: string;
  price: number;
  output: string;
  pressure: string;
  maxHoseFt: 210 | 310;
  drive: string;
  blurb: string;
  quoteOption: string;
}

export const MACHINE_OPTIONS: MachineOption[] = [
  {
    id: 'air',
    name: 'RFE Air Machine',
    shortName: 'RFE Air',
    price: LIVE_PRICES.airMachine,
    output: '25 lb/min',
    pressure: '2,000 PSI',
    maxHoseFt: 210,
    drive: 'Air-driven',
    blurb: 'Field-serviceable analog gauges on a wheeled frame. The simple, proven workhorse.',
    quoteOption: 'RFE Air Machine',
  },
  {
    id: 'rh500',
    name: 'RFE RH500 Hydraulic Proportioner',
    shortName: 'RH500 Hydraulic',
    price: LIVE_PRICES.rh500,
    output: '45 lb/min',
    pressure: '3,000 PSI',
    maxHoseFt: 310,
    drive: 'Hydraulic 1:1',
    blurb: 'High-output hydraulic drive with digital touch display and rapid-access side pumps.',
    quoteOption: 'RH500 Hydraulic Proportioner',
  },
];

export const HOSE_OPTIONS: { ft: HoseFt; price: number }[] = [
  { ft: 100, price: LIVE_PRICES.hose100Ft },
  { ft: 200, price: LIVE_PRICES.hose200Ft },
  { ft: 300, price: LIVE_PRICES.hose300Ft },
];

export function machineOption(id: MachineId): MachineOption {
  return MACHINE_OPTIONS.find((option) => option.id === id) ?? MACHINE_OPTIONS[1];
}

export function hosePrice(ft: HoseFt): number {
  return HOSE_OPTIONS.find((option) => option.ft === ft)?.price ?? LIVE_PRICES.hose200Ft;
}

export function hoseAllowedForMachine(ft: HoseFt, machine: MachineId): boolean {
  return ft <= machineOption(machine).maxHoseFt;
}

/** Direct-retail sum of the selected hardware (LIVE published prices only). */
export function hardwareTotal(build: RigBuild): number {
  return (
    machineOption(build.machine).price +
    build.gunCount * LIVE_PRICES.sprayGun +
    hosePrice(build.hoseFt)
  );
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Clamp helper shared by drag-progress transforms. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
