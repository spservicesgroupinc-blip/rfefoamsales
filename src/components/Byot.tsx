import { useEffect, useState } from 'react';
import { ArrowDownRight, Phone } from 'lucide-react';
import { ByotQuote } from './ByotQuote';
import { byotStartingPrice, configurations, machineNames, models, modes, salesPhone, type RigSelection } from '../data/byot';
import { useSectionVisible } from './useSectionVisible';
import './Byot.css';

export default function ByotPage() {
  const [selection, setSelection] = useState<RigSelection>({ configuration: 'byot' });
  const { configuration } = selection;
  const hideDock = useSectionVisible('#byot-quote, .site-footer');
  useEffect(() => {
    const previous = document.title;
    document.title = 'RFE BYOT Spray Foam Rigs | RFE Foam Equipment';
    if (window.location.hash === '#byot-quote' || window.location.hash === '#byot-packages') {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    }
    return () => {
      document.title = previous;
    };
  }, []);
  function choose(choice: RigSelection) {
    setSelection(choice);
    const form = document.getElementById('byot-quote');
    form?.focus({ preventScroll: true });
    form?.scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }
  return (
    <div className="byot">
      <section className="byot-mast">
        <div className="page-shell">
          <p className="section-kicker">RFE Foam Equipment · BYOT</p>
          <h1>
            Bring your own
            <br />
            truck or trailer.
          </h1>
          <p>
            We can install a spray foam system in your vehicle or ship it to you on a skid.
          </p>
          <a className="button button--primary" href="#byot-packages">
            See RFE packages <ArrowDownRight size={17} />
          </a>
        </div>
      </section>
      <section className="byot-pricing page-shell" id="byot-packages">
        <h2>Choose a rig or equipment package.</h2>
        <div className="byot-switch" role="group" aria-label="Trailer configuration">
          {modes.map(mode => (
            <button type="button" key={mode} aria-pressed={configuration === mode}
              onClick={() => setSelection({ ...selection, configuration: mode })}>
              {configurations[mode]}
            </button>
          ))}
        </div>
        <p className="byot-mode-note" aria-live="polite">
          {configuration === 'hardware' ? 'Installation is quoted separately.'
            : configuration === 'byot' ? <>From <strong>{byotStartingPrice}</strong> with your vehicle. Tax, freight and optional prep are extra.</>
            : 'We supply the trailer and quote your custom build.'}
        </p>
        <div className="byot-rigs">
          {models.map(machine => (
            <article key={machine} className="byot-rig">
              <h3>{machineNames[machine]}</h3>
              <p>{machine === 'rh500' ? 'Hydraulic · up to 45 lb/min' : 'Air-driven · up to 25 lb/min'}</p>
              <details>
                <summary>{configuration === 'hardware' ? 'Included equipment' : 'Plan your build'}</summary>
                <ul>
                  <li>{machineNames[machine]} proportioner</li>
                  {configuration === 'hardware' ? (
                    <><li>RFE Air-Purge Gun</li><li>200 ft of RFE heated hose</li></>
                  ) : (
                    <>
                      <li>{configuration === 'turnkey' ? 'RFE trailer' : 'Shop installation or drop-in skid for your vehicle'}</li>
                      <li>Discuss site power, air supply, transfer pumps, gun and hose length with the shop.</li>
                      <li>Your written quote confirms the equipment list and price.</li>
                    </>
                  )}
                </ul>
              </details>
              <button type="button" className="button button--primary" onClick={() => choose({ machine, configuration })}>
                Apply for this {machine === 'air' ? 'Air' : 'RH500'} {configuration === 'hardware' ? 'package' : 'rig'} <ArrowDownRight size={16} />
              </button>
            </article>
          ))}
        </div>
      </section>
      {configuration === 'byot' && <section className="byot-install page-shell">
        <h2>Installation options</h2>
        <div className="byot-methods">
          <article>
            <h3>Installation at our shop</h3>
            <p>
              Bring your empty truck or trailer to the shop. We’ll mount the equipment and handle the plumbing and wiring.
            </p>
          </article>
          <article>
            <h3>Pre-built drop-in skid</h3>
            <p>
              We ship the skid with the plumbing in place. You’ll need a forklift to unload it.
            </p>
          </article>
        </div>
        <details>
          <summary>Minimum vehicle and trailer specs</summary>
          <p>
            Minimum 10,000 lb GVWR. Dual 5,200 lb axles or heavier are recommended. Confirm available payload
            for equipment and chemicals. Bring a clean, empty box with a solid 3/4-inch subfloor and verify
            interior dimensions before booking.
          </p>
        </details>
        <details>
          <summary>Optional trailer prep</summary>
          <p>
            Request separate pricing for spray foam wall and ceiling insulation, interior wall sheeting,
            E-track and drum tie-downs, shore power and an electrical panel, or floor reinforcement.
          </p>
        </details>
      </section>}
      <ByotQuote selection={selection} onSelect={setSelection} />
      {!hideDock && <div className="byot-dock">
        {salesPhone && (
          <a className="button button--outline-light" href={'tel:' + salesPhone.replace(/[^\d+]/g, '')}>
            <Phone size={16} /> Call RFE
          </a>
        )}
        <a className="button button--primary" href="#byot-quote">
          Apply to purchase
        </a>
      </div>}
    </div>
  );
}
