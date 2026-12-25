import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { EQUIPMENT_CATALOG } from '../data/equipment';
import { MagneticLink, SelectionIndicator } from '../motion/PointerEffects';
import { useMediaQuery } from '../motion/SiteMotion';
import { BrandLogo } from './BrandLogo';

const navigation = [
  { href: '/', label: 'Home' },
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/equipment', label: 'Equipment' },
  { href: '/byot', label: 'Rig packages' },
  { href: '/equipment#service', label: 'Service' },
  { href: '/launch-partner', label: 'Starter rig' },
];

function useActiveNavigation(headerRef: RefObject<HTMLElement | null>) {
  const [active, setActive] = useState<string>();

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const sections = navigation.flatMap(({ href }) => {
      const [path, hash] = href.split('#');
      if (!hash || path !== window.location.pathname) return [];
      const section = document.getElementById(hash);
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

export function Header({ page = 'home', equipmentId }: { equipmentId?: string; page?: 'home' | 'insights' | 'comparison' | 'byot' | 'launch-partner' | 'starter' }) {
  const onHome = page === 'home';
  const onLanding = page === 'launch-partner' || page === 'starter';
  const quoteHref = page === 'byot' ? '#byot-quote'
    : equipmentId ? '/equipment?equipment=' + equipmentId + '#quote-form'
    : onHome ? '#quote-form' : '/equipment#quote-form';
  // Rigs and proportioners open an application, so the button has to say so.
  const applies = page === 'byot'
    || EQUIPMENT_CATALOG.some(({ id, category }) => id === equipmentId && category === 'proportioners');
  const quoteLabel = applies ? 'Apply to purchase' : 'Request a quote';
  const [menuOpen, setMenuOpen] = useState(false);
  const compact = useMediaQuery('(max-width: 72rem)');
  const header = useRef<HTMLElement>(null);
  const active = useActiveNavigation(header) ?? (page === 'starter' ? '/' : page === 'launch-partner' ? '/launch-partner'
    : page === 'byot' ? '/byot'
    : onHome || page === 'comparison' ? '/equipment' : undefined);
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
      className={onLanding ? 'site-header partner-header' : 'site-header'}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          closeMenu();
          menuButton.current?.focus();
        }
      }}
    >
      <div className="page-shell header-inner">
        <a className="header-brand" href={page === 'starter' ? '#top' : '/'} aria-label="RFE Foam Equipment home" onClick={closeMenu}>
          <BrandLogo />
        </a>

        <nav id="primary-navigation" className="header-nav" aria-label="Primary" data-open={compact && menuOpen} inert={compact && !menuOpen}>
          {navigation.map(({ href, label }, index) => (
            <a key={href} href={page === 'launch-partner' && href === '/launch-partner' ? '#partner-application' : href} ref={index === 0 ? firstMenuLink : undefined} onClick={closeAfterNavigation}
              aria-current={active === href ? 'location' : undefined}>
              {label}
              {active === href && <SelectionIndicator id="active-navigation" className="header-nav-indicator" />}
            </a>
          ))}
          {!onLanding && <>
            <a
              className="header-nav-quote"
              href={quoteHref}
              onClick={closeAfterNavigation}
            >
              {quoteLabel} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </>}
        </nav>

        <div className="header-actions">
          {onLanding ? (
            <a className="partner-phone" href="tel:3174266473" aria-label="Call RFE at 317-426-6473" onClick={closeMenu}>
              <Phone size={17} aria-hidden="true" /> <span>317-426-6473</span>
            </a>
          ) : <>
            <a className="header-call" href="tel:3174266473" aria-label="Call RFE Foam Equipment" onClick={closeMenu}>
              <Phone size={19} aria-hidden="true" />
            </a>
            <MagneticLink className="button button--primary header-quote" aria-label={quoteLabel} href={quoteHref} onClick={closeMenu}>
              <span className="header-quote-label">{quoteLabel}</span>
              <span className="header-quote-compact-label">{applies ? 'Apply' : 'Quote'}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </MagneticLink>
          </>}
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
