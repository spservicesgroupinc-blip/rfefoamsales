import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowUpRight, Home as HomeIcon, Rocket, SlidersHorizontal, Truck } from 'lucide-react';
import type { EquipmentItem } from './data/equipment';
import { EQUIPMENT_CATALOG } from './data/equipment';
import { getComparison } from './data/comparisons';
import { CARTRIDGE_ARTICLE_PATH, INSIGHTS_PATH } from './data/gunCost';
import { ByotIntro } from './components/ByotIntro';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { OurStorySection } from './components/OurStorySection';
import { EquipmentShowcase } from './components/EquipmentShowcase';
import { DurabilitySection } from './components/DurabilitySection';
import { ServiceRequestSection } from './components/ServiceRequestSection';
import { QuoteRequestSection } from './components/QuoteRequestSection';
import { EquipmentSpecModal } from './components/EquipmentSpecModal';
import { CompareSection } from './components/CompareSection';
import { ComparisonPage } from './components/ComparisonPage';
import { ImageLightbox } from './components/ImageLightbox';
import type { LightboxImage } from './components/ImageLightbox';
import { Footer } from './components/Footer';
import { InsightsTeaser } from './components/InsightsTeaser';
import { LaunchPartnerPage } from './components/LaunchPartnerPage';
import { LaunchPartnerCallout } from './components/LaunchPartnerCallout';
import { AppPager } from './components/AppPager';
import type { SwipePane } from './components/AppPager';
import { RigConfigurator } from './components/RigConfigurator';
import { QuoteDrawer } from './swipe/QuoteDrawer';
import { SwipeProvider } from './swipe/SwipeProvider';
import { isPaneRoute, useAppRoute } from './swipe/swipeCore';

const ByotPage = lazy(() => import('./components/Byot'));
const InsightsPage = lazy(() => import('./components/Insights'));

function comparisonFromLocation(): string | null {
  const slug = window.location.pathname.replace(/^\/compare\/?/, '').replace(/\/$/, '');
  return window.location.pathname.startsWith('/compare/') && getComparison(slug) ? slug : null;
}

function LazyPane({ children, fallback }: { children: ReactNode; fallback: ReactNode }) {
  return <Suspense fallback={fallback}>{children}</Suspense>;
}

export default function App() {
  const [quoteSelection, setQuoteSelection] = useState<{ option: string } | null>(() => {
    const equipmentId = new URLSearchParams(window.location.search).get('equipment');
    const item = EQUIPMENT_CATALOG.find(({ id }) => id === equipmentId);
    return item ? { option: item.quoteOption } : null;
  });
  const [serviceSelection, setServiceSelection] = useState<{ model: string } | null>(null);
  const [inspectedItem, setInspectedItem] = useState<EquipmentItem | null>(null);
  const [comparisonSlug, setComparisonSlug] = useState<string | null>(comparisonFromLocation);
  const [lightbox, setLightbox] = useState<{ image: LightboxImage; equipmentItem?: EquipmentItem } | null>(null);
  const routeFocus = useRef<'comparison-title' | 'compare' | 'quote-form' | `compare-link-${string}` | null>(null);

  // Re-render on pane pushes/pops so route-derived branches stay fresh.
  const route = useAppRoute();

  useEffect(() => {
    function sync() {
      const next = comparisonFromLocation();
      if (comparisonSlug && !next && window.history.state?.comparisonSource === comparisonSlug) {
        routeFocus.current = `compare-link-${comparisonSlug}`;
      }
      setComparisonSlug(next);
    }
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, [comparisonSlug]);

  useLayoutEffect(() => {
    const id = routeFocus.current;
    if (!id) return;
    routeFocus.current = null;
    const target = document.getElementById(id);
    if (id.startsWith('compare-link-')) {
      // Restore the card after the browser handles the returning hash and scroll position.
      const frame = requestAnimationFrame(() => {
        target?.scrollIntoView({ block: 'center', behavior: 'instant' });
        target?.focus({ preventScroll: true });
      });
      return () => cancelAnimationFrame(frame);
    }
    if (id === 'comparison-title') window.scrollTo({ top: 0, behavior: 'instant' });
    else target?.scrollIntoView({ block: 'start', behavior: 'instant' });
    target?.focus({ preventScroll: true });
  }, [comparisonSlug]);

  function openComparison(slug: string) {
    window.history.replaceState({ ...window.history.state, comparisonSource: slug }, '');
    window.history.pushState({}, '', `/compare/${slug}`);
    routeFocus.current = 'comparison-title';
    setComparisonSlug(slug);
  }

  function closeComparison(destination: 'compare' | 'quote-form') {
    window.history.pushState({}, '', `/#${destination}`);
    routeFocus.current = destination;
    setComparisonSlug(null);
  }

  function selectQuoteOption(option: string) {
    setQuoteSelection({ option });
  }

  const activeComparison = comparisonSlug ? getComparison(comparisonSlug) : undefined;
  if (activeComparison) {
    return (
      <>
        <ComparisonPage
          comparison={activeComparison}
          onNavigateHome={() => closeComparison('compare')}
          onRequestQuote={(option) => {
            closeComparison('quote-form');
            selectQuoteOption(option);
          }}
          onInspectImage={(image) => setLightbox({ image })}
        />
        {renderLightbox()}
      </>
    );
  }

  function quoteEquipment(item: EquipmentItem) {
    setInspectedItem(null);
    selectQuoteOption(item.quoteOption);
  }

  function serviceEquipment(item: EquipmentItem) {
    setInspectedItem(null);
    setServiceSelection({ model: `${item.name} (${item.modelCode})` });
  }

  function inspectEquipmentImage(item: EquipmentItem) {
    setLightbox({
      image: {
        src: item.image,
        alt: item.imageAlt,
        title: item.name,
        eyebrow: `${item.categoryLabel} · ${item.modelCode}`,
      },
      equipmentItem: item,
    });
  }

  function renderLightbox() {
    if (!lightbox) return null;
    const item = lightbox.equipmentItem;
    return (
      <ImageLightbox image={lightbox.image} onClose={() => setLightbox(null)}>
        {item && (
          <>
            <button
              type="button"
              className="button button--outline"
              onClick={() => {
                setLightbox(null);
                setInspectedItem(item);
              }}
            >
              View specs
            </button>
            <button
              type="button"
              className="button button--primary"
              onClick={() => {
                setLightbox(null);
                quoteEquipment(item);
              }}
            >
              Get a quote <ArrowUpRight size={17} aria-hidden="true" />
            </button>
          </>
        )}
      </ImageLightbox>
    );
  }

  const path = route.replace(/\/$/, '') || '/';
  const isArticle = path === CARTRIDGE_ARTICLE_PATH;
  const inInsights = isArticle || path === INSIGHTS_PATH;
  const isByot = path === '/byot';
  const isLaunchPartner = path === '/launch-partner';
  const onPaneDeck = isPaneRoute(path) && !inInsights;

  const panes: SwipePane[] = [
    {
      id: 'home',
      label: 'Home',
      shortLabel: 'Home',
      title: 'RFE Foam Equipment | Direct Sales, Parts & Repair',
      icon: HomeIcon,
      render: () => (
        <>
          <HeroSection slideshowSuspended={inspectedItem !== null || lightbox !== null} />
          <ByotIntro />
          <LaunchPartnerCallout />
          <CompareSection onOpenComparison={openComparison} />
          <EquipmentShowcase
            onSelectForQuote={quoteEquipment}
            onRequestBundleQuote={selectQuoteOption}
            onInspectSpecs={setInspectedItem}
            onInspectImage={inspectEquipmentImage}
          />
          <OurStorySection slideshowSuspended={inspectedItem !== null || lightbox !== null} />
          <InsightsTeaser homepage />
          <DurabilitySection />
          <ServiceRequestSection selection={serviceSelection} />
          <QuoteRequestSection selection={quoteSelection} />
        </>
      ),
    },
    {
      id: 'rig-configurator',
      label: 'Rig Configurator',
      shortLabel: 'Build',
      title: 'Rig Configurator — Build Your Spray Rig | RFE Foam Equipment',
      icon: SlidersHorizontal,
      render: (active) => <RigConfigurator active={active} />,
    },
    {
      id: 'launch-partner',
      label: 'Business Starter',
      shortLabel: 'Starter',
      title: 'Turnkey Rig Partnership — $24,950 Upfront | RFE Foam Equipment',
      icon: Rocket,
      render: () => <LaunchPartnerPage />,
    },
    {
      id: 'byot',
      label: 'RFE BYOT',
      shortLabel: 'BYOT',
      title: 'RFE BYOT Spray Foam Rigs | RFE Foam Equipment',
      icon: Truck,
      render: () => (
        <LazyPane fallback={<p className="page-shell section-space" role="status">Loading RFE BYOT packages…</p>}>
          <ByotPage />
        </LazyPane>
      ),
    },
  ];

  const headerPage = isByot ? 'byot' : inInsights ? 'insights' : isLaunchPartner ? 'launch-partner' : 'home';

  function renderMain(): ReactNode {
    if (inInsights) {
      return (
        <LazyPane fallback={<div className="insights"><p className="page-shell section-space" role="status">Loading insights…</p></div>}>
          <InsightsPage article={isArticle} />
        </LazyPane>
      );
    }
    return <AppPager panes={panes} />;
  }

  return (
    <SwipeProvider
      onRequestQuote={selectQuoteOption}
      gesturesEnabled={inspectedItem === null && lightbox === null}
    >
      <div id="top" className={isByot && !onPaneDeck ? 'byot-route' : undefined}>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header page={headerPage} />
        <main id="main-content" tabIndex={-1}>
          {renderMain()}
        </main>
        <Footer awayFromHome={inInsights} />
        {onPaneDeck && <QuoteDrawer />}
        {inspectedItem && (
          <EquipmentSpecModal
            item={inspectedItem}
            onClose={() => setInspectedItem(null)}
            onQuoteItem={quoteEquipment}
            onServiceItem={serviceEquipment}
          />
        )}
        {renderLightbox()}
      </div>
    </SwipeProvider>
  );
}
