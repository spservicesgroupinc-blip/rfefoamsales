import { useEffect, useState } from 'react';
import { useSpring, useTransform } from 'motion/react';
import * as m from 'motion/react-m';
import { CARTRIDGE_GUNS, DEFAULT_CARTRIDGES, DEFAULT_WEAR_PARTS, type CartridgeGun } from '../data/gunCost';
import { bulkCartridgePrice, calculateGunCosts, formatCents, formatDollars } from '../utils/gunCost';
import { useMotionPreferences } from '../motion/SiteMotion';

function CostAmount({ amount }: { amount: number }) {
  const { reduced } = useMotionPreferences();
  const value = useSpring(amount, { stiffness: 315, damping: 35, mass: 0.75 });
  const formatted = useTransform(value, formatDollars);

  useEffect(() => {
    if (reduced) value.jump(amount);
    else value.set(amount);
  }, [amount, reduced, value]);

  if (reduced) return <span>{formatDollars(amount)}</span>;
  return (
    <>
      <span className="sr-only">{formatDollars(amount)}</span>
      <m.span aria-hidden="true">{formatted}</m.span>
    </>
  );
}

export function GunCostCalculator() {
  const [gun, setGun] = useState<CartridgeGun>('pc');
  const [cartridges, setCartridges] = useState(DEFAULT_CARTRIDGES);
  const [rigs, setRigs] = useState(1);
  const [wearParts, setWearParts] = useState(String(DEFAULT_WEAR_PARTS));
  const annualWearParts = wearParts === '' ? DEFAULT_WEAR_PARTS : Number(wearParts);
  const { graco, rfe, savings } = calculateGunCosts(gun, cartridges, rigs, annualWearParts);
  const savingsLabel = savings < 0 ? 'Extra cost with RFE over 3 years' : 'Cash kept over 3 years with RFE';

  return (
    <section className="insights-block" id="calculator" tabIndex={-1} aria-labelledby="gun-calculator-heading">
      <h2 id="gun-calculator-heading">Real Gun Cost Calculator</h2>
      <p>Plug in the cartridges you actually pay to replace. The model uses the five-pack unit price and one gun per rig.</p>
      <div className="gun-calculator">
        <div className="gun-calculator-controls">
          <label htmlFor="calculator-gun">Comparison gun</label>
          <select id="calculator-gun" value={gun} onChange={(event) => setGun(event.target.value as CartridgeGun)}>
            {(Object.entries(CARTRIDGE_GUNS) as [CartridgeGun, typeof CARTRIDGE_GUNS[CartridgeGun]][]).map(([id, model]) => (
              <option key={id} value={id}>{model.name}</option>
            ))}
          </select>
          <p className="gun-calculator-help">{formatDollars(CARTRIDGE_GUNS[gun].price)} upfront · {formatCents(bulkCartridgePrice(gun))} per bulk cartridge</p>

          <div className="gun-calculator-range">
            <label htmlFor="calculator-cartridges">Cartridges per gun, per year</label>
            <span aria-hidden="true">{cartridges}</span>
            <input id="calculator-cartridges" type="range" min={4} max={30} value={cartridges} onChange={(event) => setCartridges(event.target.valueAsNumber)} />
          </div>
          <div className="gun-calculator-range">
            <label htmlFor="calculator-rigs">Rigs / guns</label>
            <span aria-hidden="true">{rigs}</span>
            <input id="calculator-rigs" type="range" min={1} max={5} value={rigs} onChange={(event) => setRigs(event.target.valueAsNumber)} />
          </div>

          <label htmlFor="calculator-wear-parts">Annual RFE wear parts per gun ($)</label>
          <input id="calculator-wear-parts" type="number" min={0} step={1} value={wearParts}
            aria-describedby="calculator-wear-help" onChange={(event) => {
              const { value, valueAsNumber } = event.currentTarget;
              if (!value || (Number.isFinite(valueAsNumber) && valueAsNumber >= 0)) setWearParts(value);
            }} />
          <p className="gun-calculator-help" id="calculator-wear-help">Editable estimate. Start at $400 and adjust for your spray volume.</p>
        </div>

        <div className="gun-calculator-results">
          <table className="insights-table gun-totals">
            <caption className="sr-only">Estimated ownership cost by gun and year</caption>
            <thead><tr><th scope="col">Period</th><th scope="col">{CARTRIDGE_GUNS[gun].name}</th><th scope="col">RFE</th></tr></thead>
            <tbody>
              <tr><th scope="row">Year 1 total</th><td><CostAmount amount={graco.yearOne} /></td><td><CostAmount amount={rfe.yearOne} /></td></tr>
              <tr><th scope="row">3-year total</th><td><CostAmount amount={graco.threeYears} /></td><td><CostAmount amount={rfe.threeYears} /></td></tr>
            </tbody>
          </table>
          <p className="gun-savings" aria-live="polite">
            <span>{savingsLabel}</span>
            <strong><CostAmount amount={Math.abs(savings)} /></strong>
          </p>
        </div>
      </div>
      <p className="insights-note">Totals include the gun and paid replacement cartridges or RFE wear parts. Mix chambers, ClearShot, grease, labor, shipping, tax, and downtime are outside this estimate.</p>
    </section>
  );
}
