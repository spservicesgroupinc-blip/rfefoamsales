import { ArrowUp } from 'lucide-react';
import { INSIGHTS_PATH } from '../data/gunCost';
import { BrandLogo } from './BrandLogo';
import './Footer.css';

export function Footer({ awayFromHome = false, byot = false }: { awayFromHome?: boolean; byot?: boolean }) {
  const home = awayFromHome ? '/equipment' : '';
  return (
    <footer className="site-footer">
      <div className="page-shell">
        <div className="footer-content">
          <div className="footer-identity">
            <div className="footer-logo"><BrandLogo /></div>
            <p>We’ll help you choose your equipment and teach you to run it. You can call us for parts and repairs, too.</p>
          </div>
          <nav className="footer-nav" aria-label="Footer">
            <a href={`${home}#equipment`}>Equipment</a>
            <a href={`${home}#compare`}>Compare</a>
            <a href="/byot">Rig packages</a>
            <a href="/launch-partner">Starter rig</a>
            <a href={INSIGHTS_PATH}>Insights</a>
            <a href="/our-story">Our story</a>
            <a href={`${home}#service`}>Service &amp; repair</a>
            <a href={byot ? '#byot-quote' : home + '#quote-form'}>{byot ? 'Apply for a rig' : 'Equipment quote'}</a>
          </nav>
          <a href="#top" className="footer-top">
            Back to top
            <span className="footer-top-icon" aria-hidden="true"><ArrowUp size={16} /></span>
          </a>
        </div>
        <div className="footer-end">
          <p className="footer-identity-line">
            RFE FOAM EQUIPMENT | INNOVATIVE EQUIPMENT SOLUTIONS |{' '}
            <a href="tel:3174266473" className="footer-phone">317-426-6473</a>
          </p>
          <small>© {new Date().getFullYear()} RFE Foam Equipment</small>
        </div>
      </div>
    </footer>
  );
}
