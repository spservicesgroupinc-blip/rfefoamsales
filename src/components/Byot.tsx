import { useEffect, useState } from 'react';
import { ArrowDownRight, Phone } from 'lucide-react';
import { ByotQuote } from './ByotQuote';
import {
  competitorPrices,
  models,
  price,
  rigPrices,
  salesPhone,
  trailerSavings,
  type RigSelection,
} from '../data/byot';
import './Byot.css';

const sharedEquipment = [
  'Generac GP18000EFI generator',
  '30 CFM gas air compressor and air dryer',
  'Dual 2:1 transfer pumps',
  'RFE Air-Purge Gun',
  '200 ft of RFE heated hose plus whip',
  'Clean-floor install or drop-in skid',
];

function Comparison() {
  const columns = [
    {
      title: 'RFE BYOT RH500 (Our Package)',
      values: [
        price(rigPrices.rh500.byot),
        'RFE RH500 hydraulic · 45 lb/min at 3,000 psi',
        '200 ft',
        `Your own truck or trailer. RFE 7x16 turnkey is ${price(rigPrices.rh500.turnkey)} total with dual 5,200 lb axles and 10,400 lb GVWR.`,
        `${price(rigPrices.rh500.byot)} BYOT or ${price(rigPrices.rh500.turnkey)} turnkey`,
      ],
    },
    {
      title: `Typical ${price(competitorPrices.starter)} Air Starter Rig (e.g., SprayEZ 3000)`,
      values: [
        price(competitorPrices.starter),
        'Air-driven · 30 lb/min',
        '150 ft',
        'Uninsulated 7x16 with dual 3,500 lb axles and 7,000 lb GVWR.',
        price(competitorPrices.highOutput),
      ],
    },
  ];
  const labels = [
    'Starting price',
    'Drive and output',
    'Heated hose included',
    'Trailer and axle capacity',
    '45 lb/min hydraulic package',
  ];
  return (
    <section className="byot-compare">
      <div className="page-shell">
        <h2>How RFE BYOT Compares to a {price(competitorPrices.starter)} Starter Rig</h2>
        <div className="byot-vs-cards">
          {columns.map((col) => (
            <article key={col.title}>
              <h3>{col.title}</h3>
              <dl>
                {labels.map((label, i) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{col.values[i]}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
        <table className="byot-vs-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th scope="col" key={col.title}>
                  {col.title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {labels.map((label, i) => (
              <tr key={label}>
                {columns.map((col) => (
                  <td key={col.title}>
                    <small>{label}</small>
                    {col.values[i]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function ByotPage() {
  const [configuration, setConfiguration] = useState<'byot' | 'turnkey'>('byot');
  const [selection, setSelection] = useState<RigSelection>({ machine: 'rh500', configuration: 'byot' });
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
            Complete RFE spray rigs from <strong>{price(rigPrices.air.byot)}</strong>. Installed at our shop
            or shipped on a skid.
          </p>
          <a className="button button--primary" href="#byot-packages">
            See RFE packages <ArrowDownRight size={17} />
          </a>
        </div>
      </section>
      <section className="byot-pricing page-shell" id="byot-packages">
        <h2>Choose your RFE rig.</h2>
        <div className="byot-switch" role="group" aria-label="Trailer configuration">
          <button
            type="button"
            aria-pressed={configuration === 'byot'}
            onClick={() => setConfiguration('byot')}
          >
            Bring Your Own Truck/Trailer (BYOT)
          </button>
          <button
            type="button"
            aria-pressed={configuration === 'turnkey'}
            onClick={() => setConfiguration('turnkey')}
          >
            Include RFE 7x16 Trailer (Turnkey)
          </button>
        </div>
        <p className="byot-mode-note" aria-live="polite">
          {configuration === 'byot'
            ? `Save ${price(trailerSavings)} by bringing your own truck or trailer.`
            : 'Upgraded dual 5,200 lb axles (10,400 lb GVWR)'}
        </p>
        <div className="byot-rigs">
          {models.map((machine) => {
            const rig = rigPrices[machine];
            const hydraulic = machine === 'rh500';
            const title = hydraulic
              ? configuration === 'byot'
                ? 'RFE RH500 Hydraulic Drop-In'
                : 'RFE RH500 7x16 Hydraulic Turnkey'
              : configuration === 'byot'
                ? 'RFE Air Drop-In'
                : 'RFE Air 7x16 Turnkey';
            return (
              <article key={machine} className={hydraulic ? 'byot-rig popular' : 'byot-rig'}>
                <div className="byot-rig-head">
                  <h3>{title}</h3>
                  {hydraulic && <span>Most popular</span>}
                </div>
                <p className="byot-price">{price(rig[configuration])}</p>
                <p>
                  {hydraulic
                    ? 'RH500 hydraulic proportioner · 45 lb/min · 3,000 psi'
                    : 'RFE Air Machine · 25 lb/min'}
                </p>
                <details>
                  <summary>Included equipment and installation</summary>
                  <ul>
                    {sharedEquipment.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </details>
                <button
                  type="button"
                  className="button button--primary"
                  onClick={() => choose({ machine, configuration })}
                >
                  Quote this {hydraulic ? 'RH500' : 'Air'} rig <ArrowDownRight size={16} />
                </button>
              </article>
            );
          })}
        </div>
        <article className="byot-hardware">
          <h3>Already have a generator &amp; compressor?</h3>
          <p>
            RFE Hardware-Only Upgrade · Machine, RFE gun and 200 ft of heated hose for your existing rig.
            Flat-rate installation is additional.
          </p>
          <div>
            {models.map((machine) => (
              <button
                type="button"
                key={machine}
                className="button button--outline"
                onClick={() => choose({ machine, configuration: 'hardware' })}
              >
                {rigPrices[machine].name} · {price(rigPrices[machine].hardware)} <ArrowDownRight size={16} />
              </button>
            ))}
          </div>
        </article>
        <p className="byot-fine">
          Prices exclude sales tax, freight, and optional trailer prep. Commercial financing available.
        </p>
      </section>
      <Comparison />
      <section className="byot-install page-shell">
        <h2>Two ways to install.</h2>
        <div className="byot-methods">
          <article>
            <h3>In-shop custom install</h3>
            <p>
              Drop off your clean, empty truck or trailer. RFE mounts, plumbs, wires, and wet-tests the system
              under full thermal load.
            </p>
          </article>
          <article>
            <h3>Pre-built drop-in skid</h3>
            <p>
              RFE ships a pre-plumbed, wet-tested steel skid nationwide. Unload it with a forklift and bolt it
              into your rig.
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
          <summary>Optional flat-rate trailer prep</summary>
          <p>
            Request separate pricing for spray foam wall and ceiling insulation, interior wall sheeting,
            E-track and drum tie-downs, shore power and an electrical panel, or floor reinforcement.
          </p>
        </details>
      </section>
      <ByotQuote selection={selection} onSelect={setSelection} />
      <div className="byot-dock">
        {salesPhone && (
          <a className="button button--outline-light" href={'tel:' + salesPhone.replace(/[^\d+]/g, '')}>
            <Phone size={16} /> Call RFE
          </a>
        )}
        <a className="button button--primary" href="#byot-quote">
          Get RFE BYOT Quote
        </a>
      </div>
    </div>
  );
}
