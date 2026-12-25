import { CalendarClock, Gauge, Phone, Wrench } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { SERVICE_CAPABILITIES } from '../data/equipment';
import './RequestSections.css';

const capabilityIcons: Record<string, LucideIcon> = {
  proportioner: Gauge,
  rebuild: Wrench,
  preventive: CalendarClock,
};

// Service requests come in by phone for now. The request form is in Git history.
export function ServiceRequestSection() {
  return (
    <section id="service" className="service-request-section section-space" aria-labelledby="service-section-title">
      <div className="page-shell request-layout">
        <div className="request-intro">
          <p className="section-kicker">Parts, service &amp; repair</p>
          <h2 id="service-section-title" className="section-title">If we don’t have the parts in stock, we don’t sell the machine.</h2>
          <p className="section-intro">
            Every machine, gun and pump we sell comes with the parts to rebuild it. We also stock every
            rebuild part for the equipment we sell, right here at the shop.
          </p>
          <p className="section-intro">
            When something breaks, your crew shouldn’t be sitting around waiting on a part. Call us with
            your model and what it’s doing. We’ll help you find the problem and fix it.
          </p>
          <a className="button button--primary service-call" href="tel:2604149691">
            <Phone size={17} aria-hidden="true" /> Call the shop · 260-414-9691
          </a>
        </div>

        <ul id="service-form" className="service-options service-options--list" aria-label="Service we offer">
          {SERVICE_CAPABILITIES.map(({ id, title, description }) => {
            const Icon = capabilityIcons[id] ?? Wrench;
            return (
              <li key={id} className="service-option">
                <span className="service-option-icon"><Icon size={19} strokeWidth={1.7} aria-hidden="true" /></span>
                <div className="service-option-content">
                  <strong>{title}</strong>
                  <span className="service-option-description">{description}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
