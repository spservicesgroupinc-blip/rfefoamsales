import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useInView } from 'motion/react';
import { EQUIPMENT_CATALOG } from '../data/equipment';
import { useMotionPreferences } from '../motion/SiteMotion';
import { ResilientImage } from './ResilientImage';
import './ProductSlideshow.css';

const catalogProducts = EQUIPMENT_CATALOG.filter(item => item.category !== 'hoses').sort((first, second) => Number(Boolean(second.featured)) - Number(Boolean(first.featured)));
const revealDuration = 1900;

interface ProductPhoto {
  id: string;
  name: string;
  image: string;
  imageAlt: string;
}

interface ProductSlideshowProps {
  label: string;
  className: string;
  eager?: boolean;
  suspended?: boolean;
  products?: readonly ProductPhoto[];
  renderCaption: (product: ProductPhoto) => ReactNode;
}

export function ProductSlideshow({ label, className, eager, suspended, products = catalogProducts, renderCaption }: ProductSlideshowProps) {
  const { reduced } = useMotionPreferences();
  const frame = useRef<HTMLElement>(null);
  const inView = useInView(frame, { amount: 0.2 });
  const [active, setActive] = useState(0);
  const [pageVisible, setPageVisible] = useState(true);
  const canAdvance = active < products.length - 1 && !reduced && inView && pageVisible && !suspended;

  useEffect(() => {
    function syncVisibility() {
      setPageVisible(document.visibilityState === 'visible');
    }

    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    return () => document.removeEventListener('visibilitychange', syncVisibility);
  }, []);

  useEffect(() => {
    if (!canAdvance) return;

    // Play once so automatic motion can settle without interrupting the page.
    const timer = window.setTimeout(() => setActive(active + 1), revealDuration);
    return () => window.clearTimeout(timer);
  }, [active, canAdvance]);

  const slides = products.map((product, index) => (
    <div
      key={product.id}
      className="product-slideshow-frame"
      data-product={product.id}
      data-current={index === active}
      aria-hidden={index !== active}
    >
      <ResilientImage
        src={product.image}
        alt={product.imageAlt}
        fallbackTitle={product.name}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager && index === 0 ? 'high' : undefined}
      />
    </div>
  ));

  return (
    <figure
      className={`product-slideshow ${className}`}
      ref={frame}
      aria-label={label}
    >
      <div className="product-slideshow-stage">{slides}</div>
      {renderCaption(products[active])}
    </figure>
  );
}
