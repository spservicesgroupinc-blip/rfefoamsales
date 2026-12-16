import { ArrowUpRight } from 'lucide-react';
import './Byot.css';

export function ByotIntro() {
  return (
    <section className="byot-intro" aria-labelledby="byot-intro-title">
      <div className="page-shell">
        <p className="section-kicker">Bring your own truck or trailer</p>
        <h2 id="byot-intro-title">Start with the vehicle you own.</h2>
        <p>We can install a spray foam system in your truck or trailer, or ship a drop-in skid to you.</p>
        <a className="button button--primary" href="/byot">
          Explore rig packages <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
