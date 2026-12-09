import { useEffect } from 'react';
import * as m from 'motion/react-m';
import { ArrowUpRight, ChevronLeft, ChevronRight, Minus, Plus, SlidersHorizontal } from 'lucide-react';
import { useMediaQuery, useMotionPreferences } from '../motion/SiteMotion';
import { useSwipe } from '../swipe/SwipeProvider';
import { useSwipeDeck } from '../swipe/useSwipeDeck';
import {
  HOSE_OPTIONS,
  LIVE_PRICES,
  MACHINE_OPTIONS,
  SALES_PHONE_DISPLAY,
  SALES_PHONE_TEL,
  formatUsd,
  hoseAllowedForMachine,
  hosePrice,
  hardwareTotal,
  machineOption,
} from '../swipe/swipeCore';
import './RigConfigurator.css';

/* ============================================================================
   RigConfigurator — NEW pane (/rig-configurator).
   Sticky live trailer preview up top; configuration steps below as a
   swipeable stepper with dots and a ~12% peek of the next card.
   All prices are LIVE published ledger values (see swipeCore.ts).
   ========================================================================== */

const STEP_LABELS = ['Machine', 'Spray guns', 'Heated hose', 'Purchase path'];

/** CSS/SVG "CAD" trailer preview. Reacts to the shared build state. */
function TrailerPreview() {
  const { build } = useSwipe();
  const machine = machineOption(build.machine);
  const hydraulic = build.machine === 'rh500';
  const accent = hydraulic ? 'var(--rc-gold)' : '#8FA3B8';

  return (
    <div className="rc-preview" data-swipe-ignore="true" aria-hidden="true">
      <div className="rc-preview-stage">
        <span className="rc-preview-slant" />
        <svg className="rc-trailer" viewBox="0 0 320 170" role="img" aria-label={`Live trailer preview: ${machine.name}, ${build.gunCount} gun(s), ${build.hoseFt} ft heated hose`}>
          {/* Hitch + tongue */}
          <path d="M10 118 L48 112" stroke="#5A5A5E" strokeWidth="6" strokeLinecap="round" />
          <circle cx="12" cy="119" r="7" fill="none" stroke="#5A5A5E" strokeWidth="4" />
          {/* Trailer box */}
          <rect x="52" y="34" width="246" height="102" rx="6" fill="#141416" stroke="#3A3A3E" strokeWidth="2" />
          <rect x="52" y="34" width="246" height="26" rx="6" fill="#0D0D0F" />
          <text x="66" y="52" className="rc-trailer-label">RFE RIG · 7×16</text>
          {/* Machine block */}
          <rect x="70" y="72" width="74" height="50" rx="3" fill="#1B1B1E" stroke={accent} strokeWidth="2" />
          <rect x="76" y="80" width="28" height="20" rx="2" fill="#0A0A0C" stroke={accent} strokeWidth="1" opacity="0.9" />
          <text x="82" y="94" className="rc-trailer-mono" fill={accent}>{hydraulic ? 'RH500' : 'AIR'}</text>
          <text x="76" y="116" className="rc-trailer-mono" fill="#8A8A8E">{machine.output}</text>
          {/* Hose reel */}
          <circle cx="196" cy="96" r="22" fill="none" stroke="#4A4A4E" strokeWidth="5" />
          <circle cx="196" cy="96" r="9" fill="none" stroke="#4A4A4E" strokeWidth="3" />
          <path d="M172 104 Q 150 116 140 126" stroke="#4A4A4E" strokeWidth="4" fill="none" strokeLinecap="round" />
          <text x="176" y="136" className="rc-trailer-mono" fill="#8A8A8E">{build.hoseFt} FT HT</text>
          {/* Gun rack dots */}
          <g>
            {[0, 1, 2].map((slot) => (
              <rect
                key={slot}
                x={236 + slot * 20}
                y="84"
                width="12"
                height="34"
                rx="2"
                fill={slot < build.gunCount ? accent : '#1B1B1E'}
                stroke={slot < build.gunCount ? accent : '#3A3A3E'}
                strokeWidth="1.5"
              />
            ))}
            <text x="236" y="134" className="rc-trailer-mono" fill="#8A8A8E">GUNS {build.gunCount}/3</text>
          </g>
          {/* Axles */}
          <circle cx="108" cy="140" r="13" fill="#0A0A0C" stroke="#55555A" strokeWidth="5" />
          <circle cx="140" cy="140" r="13" fill="#0A0A0C" stroke="#55555A" strokeWidth="5" />
        </svg>
        <span className="rc-preview-badge">{machine.drive} · {machine.pressure}</span>
      </div>
    </div>
  );
}

function StepShell({
  step,
  title,
  hint,
  children,
}: {
  step: number;
  title: string;
  hint: string;
  children: React.ReactNode;
}) {
  return (
    <article className="rc-card" data-step={step} aria-label={`Step ${step + 1} of 4: ${title}`}>
      <header className="rc-card-head">
        <span className="rc-card-step">STEP {step + 1}/4</span>
        <h3 className="rc-card-title">{title}</h3>
      </header>
      <p className="rc-card-hint">{hint}</p>
      {children}
    </article>
  );
}

export function RigConfigurator({ active }: { active: boolean }) {
  const swipe = useSwipe();
  const { build, updateBuild } = swipe;
  const { reduced } = useMotionPreferences();
  const desktop = useMediaQuery('(min-width: 64rem)');

  const deck = useSwipeDeck({ count: 4, reduced });

  // Every deck change re-syncs the shared build (e.g. hose clamped by machine).
  useEffect(() => {
    if (!hoseAllowedForMachine(build.hoseFt, build.machine)) {
      updateBuild({ hoseFt: machineOption(build.machine).maxHoseFt === 310 ? 300 : 200 });
    }
  }, [build.hoseFt, build.machine, updateBuild]);

  const machine = machineOption(build.machine);
  const hardwareTotalPrice = hardwareTotal(build);

  const dots = [0, 1, 2, 3];

  return (
    <div className="rc" data-pane-active={active || undefined}>
      <header className="rc-head">
        <p className="rc-kicker">Rig Configurator · Live build</p>
        <h2 className="rc-title">Build your spray rig.</h2>
        <p className="rc-sub">
          Pick the machine, guns, hose, and how you want to buy. Your build follows you into the BUILD drawer
          on every view.
        </p>
      </header>

      {/* Sticky live preview — excluded from all swipe gestures. */}
      <TrailerPreview />

      {/* Swipeable step deck */}
      <section className="rc-deck" aria-label="Configuration steps">
        <div
          className="rc-deck-viewport"
          ref={deck.viewportRef}
          onPointerDown={deck.startDrag}
        >
          <m.div
            className="rc-deck-track"
            ref={deck.trackRef}
            style={{ x: deck.x, touchAction: 'pan-y' }}
            drag="x"
            dragListener={false}
            dragControls={deck.controls}
            dragConstraints={{ left: -3 * Math.max(deck.stride, 1), right: 0 }}
            dragElastic={0.08}
            dragMomentum={false}
            onDragEnd={deck.handleDragEnd}
          >
            <StepShell step={0} title="Machine" hint="Proportioner does the pumping. Pick your output class.">
              <div role="radiogroup" aria-label="Machine" className="rc-options">
                {MACHINE_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={build.machine === option.id}
                    className="rc-option"
                    data-selected={build.machine === option.id || undefined}
                    onClick={() => updateBuild({ machine: option.id })}
                  >
                    <span className="rc-option-name">{option.shortName}</span>
                    <span className="rc-option-price">{formatUsd(option.price)}</span>
                    <span className="rc-option-specs">{option.output} · {option.pressure} · up to {option.maxHoseFt} ft hose</span>
                    <span className="rc-option-blurb">{option.blurb}</span>
                  </button>
                ))}
              </div>
            </StepShell>

            <StepShell step={1} title="Spray guns" hint="RFE Air-Purge gun — billet aluminum, no cartridges. $985 each.">
              <div className="rc-stepper" data-swipe-ignore="true" role="group" aria-label="Number of spray guns">
                <button
                  type="button"
                  onClick={() => updateBuild({ gunCount: Math.max(1, build.gunCount - 1) })}
                  disabled={build.gunCount <= 1}
                  aria-label="One fewer gun"
                >
                  <Minus size={16} aria-hidden="true" />
                </button>
                <output className="rc-stepper-value" aria-live="polite">
                  {build.gunCount} × gun{build.gunCount > 1 ? 's' : ''}
                </output>
                <button
                  type="button"
                  onClick={() => updateBuild({ gunCount: Math.min(3, build.gunCount + 1) })}
                  disabled={build.gunCount >= 3}
                  aria-label="One more gun"
                >
                  <Plus size={16} aria-hidden="true" />
                </button>
              </div>
              <p className="rc-fine">3 guns + 300 ft hose is the common two-rig starter spread.</p>
            </StepShell>

            <StepShell
              step={2}
              title="Heated hose"
              hint={`${machine.shortName} supports up to ${machine.maxHoseFt} ft.`}
            >
              <div role="radiogroup" aria-label="Heated hose length" className="rc-options rc-options--hose">
                {HOSE_OPTIONS.map((option) => {
                  const allowed = hoseAllowedForMachine(option.ft, build.machine);
                  return (
                    <button
                      key={option.ft}
                      type="button"
                      role="radio"
                      aria-checked={build.hoseFt === option.ft}
                      aria-disabled={!allowed || undefined}
                      className="rc-option rc-option--hose"
                      data-selected={build.hoseFt === option.ft || undefined}
                      onClick={() => allowed && updateBuild({ hoseFt: option.ft })}
                    >
                      <span className="rc-option-name">{option.ft} ft</span>
                      <span className="rc-option-price">{formatUsd(option.price)}</span>
                    </button>
                  );
                })}
              </div>
              <p className="rc-fine">Longer lays keep the machine parked closer to the trailer.</p>
            </StepShell>

            <StepShell step={3} title="Purchase path" hint="How you buy changes the cash layout, not the hardware.">
              <div role="radiogroup" aria-label="Purchase path" className="rc-options rc-options--path">
                <button
                  type="button"
                  role="radio"
                  aria-checked={build.path === 'partnership'}
                  className="rc-option"
                  data-selected={build.path === 'partnership' || undefined}
                  onClick={() => updateBuild({ path: 'partnership' })}
                >
                  <span className="rc-option-name">Business Starter</span>
                  <span className="rc-option-price">{formatUsd(LIVE_PRICES.partnershipUpfront)} upfront</span>
                  <span className="rc-option-blurb">Turnkey 7×16 rig + training + 12–48 month coaching. Not a franchise.</span>
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={build.path === 'byot'}
                  className="rc-option"
                  data-selected={build.path === 'byot' || undefined}
                  onClick={() => updateBuild({ path: 'byot' })}
                >
                  <span className="rc-option-name">BYOT / Turnkey rig</span>
                  <span className="rc-option-price">from {formatUsd(LIVE_PRICES.byotStarting)}</span>
                  <span className="rc-option-blurb">Your truck or trailer, our complete installed system — or a drop-in skid.</span>
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={build.path === 'equipment'}
                  className="rc-option"
                  data-selected={build.path === 'equipment' || undefined}
                  onClick={() => updateBuild({ path: 'equipment' })}
                >
                  <span className="rc-option-name">Direct equipment</span>
                  <span className="rc-option-price">{formatUsd(hardwareTotalPrice)} configured</span>
                  <span className="rc-option-blurb">Buy the machine, guns, and hose direct at published prices.</span>
                </button>
              </div>
            </StepShell>
          </m.div>
        </div>

        {/* Dots + chevrons */}
        <div className="rc-deck-controls">
          <button
            type="button"
            className="rc-dot-nav"
            onClick={() => deck.step(-1)}
            disabled={deck.index === 0}
            aria-label="Previous step"
          >
            <ChevronLeft size={15} aria-hidden="true" />
          </button>
          <div className="rc-dots" aria-hidden="true">
            {dots.map((dot) => (
              <span key={dot} className="rc-dot" data-active={deck.index === dot || undefined} />
            ))}
          </div>
          <button
            type="button"
            className="rc-dot-nav"
            onClick={() => deck.step(1)}
            disabled={deck.index === 3}
            aria-label="Next step"
          >
            <ChevronRight size={15} aria-hidden="true" />
          </button>
          <span className="rc-deck-count" aria-live="polite">
            Step {deck.index + 1} of 4 — {STEP_LABELS[deck.index]}
          </span>
        </div>
      </section>

      {/* Summary + CTAs */}
      <aside className="rc-summary" aria-label="Build summary">
        <div className="rc-summary-row">
          <span>Machine</span>
          <strong>{machine.name}</strong>
        </div>
        <div className="rc-summary-row">
          <span>Guns + hose</span>
          <strong>{build.gunCount} × gun · {build.hoseFt} ft</strong>
        </div>
        <div className="rc-summary-row rc-summary-row--price">
          <span>
            {build.path === 'partnership'
              ? 'Partnership entry'
              : build.path === 'byot'
                ? 'Rig package'
                : 'Configured direct'}
          </span>
          <strong>
            {build.path === 'partnership'
              ? `${formatUsd(LIVE_PRICES.partnershipUpfront)} upfront`
              : build.path === 'byot'
                ? `from ${formatUsd(LIVE_PRICES.byotStarting)}`
                : formatUsd(hardwareTotalPrice)}
          </strong>
        </div>
        <div className="rc-summary-actions">
          <button type="button" className="rc-cta rc-cta--drawer" onClick={() => swipe.setDrawerOpen(true)}>
            <SlidersHorizontal size={15} aria-hidden="true" /> Open BUILD drawer
          </button>
          <button
            type="button"
            className="rc-cta rc-cta--quote"
            onClick={() =>
              swipe.requestQuote(
                build.path === 'equipment'
                  ? machine.quoteOption
                  : 'Complete Commercial Spray Rig Package'
              )
            }
          >
            Get a written quote <ArrowUpRight size={15} aria-hidden="true" />
          </button>
          <a className="rc-cta rc-cta--call" href={`tel:${SALES_PHONE_TEL}`}>
            Call {SALES_PHONE_DISPLAY}
          </a>
        </div>
        <p className="rc-fine rc-fine--legal">
          Written quotes control. Prices exclude tax and freight. Partnership terms are structured on your fit call.
        </p>
      </aside>

      {desktop && (
        <div className="rc-desktop-hint" aria-hidden="true">
          <ChevronLeft size={13} /> Drag cards or use the arrows <ChevronRight size={13} />
        </div>
      )}
    </div>
  );
}
