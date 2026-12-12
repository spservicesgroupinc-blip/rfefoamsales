import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { INSIGHTS_PATH } from '../data/gunCost';
import { MagneticLink, SelectionIndicator } from '../motion/PointerEffects';
import { useMediaQuery } from '../motion/SiteMotion';
import { BrandLogo } from './BrandLogo';

type NavItem = {
  href: string;
  label: string;
  /* Compact wording shown only in the desktop bar so nothing clips;
     the full label stays in the mobile drawer and the footer. */
  shortLabel?: string;
  external?: boolean;
};

const navigation: NavItem[] = [
  { href: '#equipment', label: 'Equipment' },
  { href: '#compare', label: 'Compare' },
  { href: '#service', label: 'Service & repair' },
  { href: '#our-story', label: 'Our story' },
  { href: '#durability', label: 'Durability' },
  { href: '/launch-partner', label: 'Turnkey Partnership', shortLabel: 'Turnkey', external: true },
];

function useActiveNavigation(headerRef: RefObject<HTMLElement | null>) {
  const [active, setActive] = useState<string>();

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const sections = navigation.flatMap(({ href }) => {
      const section = document.getElementById(href.slice(1));
      return section ? [{ href, section }] : [];
    });
    let observer: IntersectionObserver;

    const observe = () => {
      observer?.disconnect();
      const line = Math.min(header.offsetHeight + 72, window.innerHeight - 1);
      const inBand = new Set<Element>();
      observer = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) inBand.add(target);
          else inBand.delete(target);
        }
        setActive(sections.find(({ section }) => inBand.has(section))?.href);
      }, { rootMargin: `-${line}px 0px -${window.innerHeight - line - 1}px 0px` });
      sections.forEach(({ section }) => observer.observe(section));
    };

    observe();
    window.addEventListener('resize', observe);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', observe);
    };
  }, [headerRef]);

  return active;
}

export function Header({ page = 'home', equipmentId }: { equipmentId?: string; page?: 'home' | 'insights' | 'comparison' | 'byot' | 'launch-partner' }) {
  const onHome = page === 'home';
  const quoteHref = page === 'byot' ? '#byot-quote'
    : equipmentId ? '/?equipment=' + equipmentId + '#quote-form'
    : onHome ? '#quote-form' : '/#quote-form';
  const [menuOpen, setMenuOpen] = useState(false);
  const compact = useMediaQuery('(max-width: 72rem)');
  const header = useRef<HTMLElement>(null);
  const active = useActiveNavigation(header);
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstMenuLink = useRef<HTMLAnchorElement>(null);
  const closeMenu = () => setMenuOpen(false);
  const closeAfterNavigation = () => {
    if (menuOpen) requestAnimationFrame(closeMenu);
  };

  useEffect(() => {
    if (!menuOpen) return;
    if (!compact) {
      setMenuOpen(false);
      return;
    }

    firstMenuLink.current?.focus({ preventScroll: true });
    function dismissOutside(event: Event) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setMenuOpen(false);
    }
    function dismissOnFocus(event: FocusEvent) {
      // A touch tap can clear focus before WebKit activates the link.
      if (event.target !== document.body && event.target !== document.documentElement) dismissOutside(event);
    }
    document.addEventListener('pointerdown', dismissOutside);
    document.addEventListener('focusin', dismissOnFocus);
    return () => {
      document.removeEventListener('pointerdown', dismissOutside);
      document.removeEventListener('focusin', dismissOnFocus);
    };
  }, [compact, menuOpen]);

  return (
    <header
      ref={header}
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          closeMenu();
          menuButton.current?.focus();
        }
      }}
    >
      <a className="lp-announcement" href="/launch-partner" aria-label="Business starter rig $24,950 upfront">
        <span className="lp-announcement-label">BUSINESS STARTER RIG</span>
        <span className="lp-announcement-pill">$24,950 upfront</span>
        <span className="lp-announcement-arrow">→</span>
      </a>
      <div className="page-shell header-inner">
        <a className="header-brand" href={onHome ? '#top' : '/#top'} aria-label="RFE Foam Equipment home" onClick={closeMenu}>
          <BrandLogo />
        </a>

        <nav id="primary-navigation" className="header-nav" aria-label="Primary" data-open={compact && menuOpen} inert={compact && !menuOpen}>
          {navigation.map(({ href, label, shortLabel, external }, index) => {
            const current = onHome ? active === href : (page === 'comparison' && href === '#compare') || (page === 'launch-partner' && external);
            const linkHref = external ? href : onHome ? href : `/${href}`;
            return (
              <a key={href} href={linkHref} ref={index === 0 ? firstMenuLink : undefined} onClick={closeAfterNavigation}
                aria-current={current ? 'location' : undefined}>
                {shortLabel ? (
                  <>
                    <span className="header-nav-label--full">{label}</span>
                    <span className="header-nav-label--compact">{shortLabel}</span>
                  </>
                ) : (
                  label
                )}
                {href === '/launch-partner' && (
                  <span className="header-nav-badge" aria-hidden="true">$24,950</span>
                )}
                {current && <SelectionIndicator id="active-navigation" className="header-nav-indicator" />}
              </a>
            );
          })}
          <a href="/byot" aria-current={page === 'byot' ? 'page' : undefined} onClick={closeAfterNavigation}>Rig packages</a>
          <a href={INSIGHTS_PATH} onClick={closeAfterNavigation} aria-current={page === 'insights' ? 'location' : undefined}>
            Insights
            {page === 'insights' && <SelectionIndicator id="active-navigation" className="header-nav-indicator" />}
          </a>
          <a
            className="header-nav-quote"
            href={quoteHref}
            onClick={closeAfterNavigation}
          >
            Request a quote <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </nav>

        <div className="header-actions">
          <a className="header-call" href="tel:2604149691" aria-label="Call RFE Foam Equipment" onClick={closeMenu}>
            <Phone size={19} aria-hidden="true" />
          </a>
          <MagneticLink className="button button--primary header-quote" aria-label="Request a quote" href={quoteHref} onClick={closeMenu}>
            <span className="header-quote-label">Request a quote</span>
            <span className="header-quote-compact-label">Quote</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </MagneticLink>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
            ref={menuButton}
          >
            <span className="menu-toggle-icons" aria-hidden="true">
              <Menu className="menu-icon-open" size={18} />
              <X className="menu-icon-close" size={18} />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
