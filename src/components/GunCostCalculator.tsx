import { useState } from 'react';
import { formatPrice } from '../data/comparisons';
import { RFE_SPRAY_GUN_PRICE } from '../data/equipment';
import { calculateGunCosts, formatCents, type GunBudget } from '../utils/gunCost';

const initialBudget: GunBudget = {
  mode: 'keep', otherPrice: '', otherParts: '', rfeParts: '', otherTime: '', rfeTime: '',
};

export function GunCostCalculator() {
  const [budget, setBudget] = useState(initialBudget);
  const keep = budget.mode === 'keep';
  const totals = calculateGunCosts(budget);
  const alternative = keep ? 'Keeping your gun' : 'The other gun';

  function field(key: Exclude<keyof GunBudget, 'mode'>, label: string, optional = false) {
    return (
      <label>{label} ($)
        <input type="number" inputMode="decimal" name={key} min={0} step="0.01" required={!optional}
          placeholder={optional ? '0' : undefined} value={budget[key]}
          onChange={event => setBudget({ ...budget, [key]: event.currentTarget.value })} />
      </label>
    );
  }

  return (
    <section className="gun-calculator" aria-labelledby="gun-calculator-heading">
      <span className="insights-label">Three-year cost comparison · One gun</span>
      <h2 id="gun-calculator-heading">Compare your spray gun costs</h2>
      <p>Use last year’s receipts or estimate your annual costs.</p>
      <div className="insights-split">
        <div className="gun-inputs">
          <label>Which guns would you like to compare?
            <select value={budget.mode} onChange={e => setBudget({ ...budget, mode: e.target.value === 'new' ? 'new' : 'keep' })}>
              <option value="keep">Keep my gun or switch to RFE</option>
              <option value="new">Compare two new guns</option>
            </select>
          </label>
          {!keep && field('otherPrice', 'Other gun purchase price')}
          {field('otherParts', keep ? 'Current gun · annual parts and cartridges' : 'Other gun · annual parts and cartridges')}
          {field('rfeParts', 'RFE · estimated annual wear parts')}
          <p className="insights-note">For replacement part prices, <a href="tel:3174266473">call the shop at 317-426-6473</a>.</p>
          <details>
            <summary>Include labor and downtime costs</summary>
            {field('otherTime', keep ? 'Current gun · annual labor and downtime' : 'Other gun · annual labor and downtime', true)}
            {field('rfeTime', 'RFE · annual labor and downtime', true)}
          </details>
        </div>
        <div className="gun-receipt" aria-live="polite" aria-atomic="true">
          <h3>Estimated three-year cost</h3>
          <dl>
            <div><dt>{keep ? 'Keep my gun' : 'Buy the other gun'}</dt><dd>{totals ? formatCents(totals.other) : '—'}</dd></div>
            <div><dt>Buy the RFE gun</dt><dd>{totals ? formatCents(totals.rfe) : '—'}</dd></div>
          </dl>
          <p className="gun-result">{!totals
            ? (keep ? 'Enter both annual parts budgets to compare.' : 'Enter the purchase price and both annual parts budgets.')
            : totals.difference === 0 ? 'Both cost the same over three years.'
            : `${totals.difference > 0 ? 'RFE' : alternative} costs ${formatCents(Math.abs(totals.difference))} less over three years.`}</p>
          {keep && <p className="insights-note">Switching today costs {formatPrice(RFE_SPRAY_GUN_PRICE)}. To recover that in three years, your annual running costs would need to fall by about {formatCents(RFE_SPRAY_GUN_PRICE * 100 / 3)}.</p>}
        </div>
      </div>
      <p className="insights-note">The total includes any new gun purchase and three years of running costs. Blank labor and downtime fields count as zero. We exclude resale value, tax, freight and upgrades.</p>
    </section>
  );
}
