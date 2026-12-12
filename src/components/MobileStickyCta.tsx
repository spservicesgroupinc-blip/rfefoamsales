import { useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import './MobileStickyCta.css';
import { useSectionVisible } from './useSectionVisible';

export function MobileStickyCta() {
  const [pastHero, setPastHero] = useState(false);
  const inRequest = useSectionVisible('#service, .quote-request-section, .site-footer');
  const visible = pastHero && !inRequest;

  useEffect(() => {
    const cta = document.getElementById('hero-primary-cta');
    if (!cta) return;
    const observer = new IntersectionObserver(([entry]) => {
      setPastHero(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(cta);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle('mobile-cta-visible', visible);
    return () => document.body.classList.remove('mobile-cta-visible');
  }, [visible]);

  return (
    <div className="mobile-cta" data-visible={visible} aria-hidden={!visible}>
      <a className="mobile-cta__call" href="tel:2604149691" tabIndex={visible ? 0 : -1}>
        <Phone size={16} aria-hidden="true" /> Call
      </a>
      <a className="mobile-cta__quote" href="#quote-form" tabIndex={visible ? 0 : -1}>
        Get a written quote
      </a>
    </div>
  );
}
