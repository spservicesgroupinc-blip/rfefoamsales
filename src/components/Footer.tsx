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
            <p>Putting spray foam business ownership within reach, one independent contractor at a time.</p>
          </div>
          <nav className="footer-nav" aria-label="Footer">
            <a href={`${home}#equipment`}>Equipment</a>
            <a href={`${home}#compare`}>Compare</a>
            <a href="/byot">Rig packages</a>
            <a href="/#shore-power-rig">Shore power starter rig</a>
            <a href="/#launch-partner">Business financing partnership</a>
            <a href={INSIGHTS_PATH}>Insights</a>
            <a href={`${home}#our-story`}>Our story</a>
            <a href={`${home}#service`}>Service &amp; repair</a>
            <a href={byot ? '#byot-quote' : home + '#quote-form'}>Request a quote</a>
          </nav>
          <a href="#top" className="footer-top">
            Back to top
            <span className="footer-top-icon" aria-hidden="true"><ArrowUp size={16} /></span>
          </a>
        </div>
        <div className="footer-end">
          <p className="footer-identity-line">
            RFE FOAM EQUIPMENT | INNOVATIVE EQUIPMENT SOLUTIONS |{' '}
            <a href="tel:2604149691" className="footer-phone">260-414-9691</a>
          </p>
          <small>© {new Date().getFullYear()} RFE Foam Equipment</small>
          <span className="footer-domain">www.rfefoamequipment.com</span>
        </div>
      </div>
    </footer>
  );
}
