import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { formatPrice, getComparison } from '../data/comparisons';
import { RFE_SPRAY_GUN_PRICE } from '../data/equipment';
import { CARTRIDGE_ARTICLE_PATH } from '../data/gunCost';
import { useMotionPreferences } from '../motion/SiteMotion';
import './HeroSlides.css';

interface Slide {
  id: string;
  /** Photos fill the slide. Products sit on a light background. The logo shows whole on its own yellow. */
  look: 'photo' | 'product' | 'logo';
  /** Which part of a wide photo to keep on a narrow phone. */
  focus?: string;
  images: { src: string; alt: string; label?: string; price?: string }[];
  title: ReactNode;
  text: string;
  link: { href: string; label: string };
}

/** `note` says what the two prices cover, so it has to stay on the slide beside them. */
function versus(slug: string, names: [string, string], note: string): Slide {
  const comparison = getComparison(slug);
  if (comparison?.savings == null || comparison.rfe.price == null || comparison.competitor.price == null) throw new Error('Missing price comparison ' + slug);
  const { rfe, competitor, savings } = comparison;
  return {
    id: slug,
    look: 'product',
    images: [
      { src: rfe.image!, alt: '', label: names[0], price: formatPrice(comparison.rfe.price) },
      { src: competitor.image, alt: '', label: names[1], price: formatPrice(comparison.competitor.price) },
    ],
    title: `${formatPrice(savings)} less.`,
    text: `${note} ${competitor.brand} list price, Dec 7, 2026, before tax, freight and options.`,
    link: { href: `/compare/${slug}`, label: 'Compare them' },
  };
}

const slides: Slide[] = [
  {
    id: 'why',
    look: 'photo',
    focus: '40% 50%',
    images: [{ src: '/assets/russell/jobsite-rig.jpg', alt: 'Russell Spray Foam Insulation truck and trailer at a commercial jobsite' }],
    title: <>Spray foam equipment got too expensive. So we started <b className="brand-end">RFE<i className="brand-dot">.</i></b></>,
    text: 'A family-owned shop with straightforward pricing and no corporate markup.',
    link: { href: '/our-story', label: 'Our story' },
  },
  versus('rh500-vs-graco-reactor-3-h-30-pro', ['RFE RH500', 'Graco H-30 PRO'], 'Machine only.'),
  {
    id: 'experience',
    look: 'photo',
    focus: '18% 50%',
    images: [{ src: '/assets/russell/spraying-barn-wall.jpg', alt: 'Spraying foam on a tall barn wall from a lift' }],
    title: '20 years in spray foam.',
    text: 'We know the work because we do the work.',
    link: { href: '/our-story', label: 'Meet the owner' },
  },
  {
    id: 'gun',
    look: 'photo',
    images: [{ src: '/assets/landing/proforce-workshop.webp', alt: 'RFE air-purge spray foam gun' }],
    title: 'Fancy guns cost more. Ours comes apart.',
    text: `${formatPrice(RFE_SPRAY_GUN_PRICE)}, rebuild parts included.`,
    link: { href: CARTRIDGE_ARTICLE_PATH, label: 'Read the gun story' },
  },
  {
    id: 'partnership',
    look: 'photo',
    images: [{ src: '/assets/russell/finished-barn-walls.jpg', alt: 'Barn walls finished with spray foam' }],
    title: 'Get started for under $20K.',
    text: 'Partnership program. Covers upfront equipment and assembly for a base shore-power rig. Partnership costs are additional.',
    link: { href: '/launch-partner', label: 'See the partnership' },
  },
  versus('rfe-air-machine-vs-graco-a-25', ['RFE Air Machine', 'Graco A-25'], 'Machine only.'),
  {
    id: 'parts',
    look: 'photo',
    images: [{ src: '/assets/landing/trailer-hero-1600.jpg', alt: 'RFE spray foam trailer in the workshop' }],
    title: 'If we don’t have the parts in stock, we don’t sell the machine.',
    text: 'Every machine comes with the parts to rebuild it.',
    link: { href: '/equipment#service', label: 'Parts and service' },
  },
  {
    id: 'russell',
    look: 'logo',
    images: [{ src: '/assets/russell/russell-logo.jpg', alt: 'Russell Spray Foam Insulation logo' }],
    title: 'From the owner of Russell Spray Foam.',
    text: 'Contractors first. Now helping you own your equipment.',
    link: { href: '/our-story', label: 'Our story' },
  },
];
const SLIDE_MS = 8000;
const SWIPE_PX = 45;

export function HeroSlides() {
  const { reduced } = useMotionPreferences();
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(() => new Set());
  const [failed, setFailed] = useState<ReadonlySet<string>>(() => new Set());
  const [{ active, leaving }, setShowing] = useState<{ active: string; leaving?: string }>({ active: slides[0].id });
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const show = (id: string) => setShowing(previous => previous.active === id ? previous : { active: id, leaving: previous.active });
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  const usable = slides.filter(({ images }) => !images.some(({ src }) => failed.has(src)));
  const index = usable.findIndex(({ id }) => id === active);
  const at = (step: number) => usable[(Math.max(index, 0) + step + usable.length) % usable.length];
  const isReady = (slide: Slide) => slide.images.every(({ src }) => loaded.has(src));
  const next = usable.length > 1 ? at(1) : undefined;
  const nextId = next?.id;
  const nextReady = Boolean(next && isReady(next));

  useEffect(() => {
    if (reduced || paused || focused || !nextId || !nextReady) return;
    const timer = window.setTimeout(() => show(nextId), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [reduced, paused, focused, nextId, nextReady]);

  const go = (step: number) => { if (usable.length > 1) show(at(step).id); };
  // Fetch one slide ahead instead of all of them, which matters on phone data.
  const mounted = usable.filter(slide => slide.id === active || slide.id === leaving || isReady(slide) || slide.id === nextId);

  return (
    <div
      className="hero-slides"
      role="group"
      aria-roledescription="carousel"
      aria-label="Why RFE"
      onFocus={event => setFocused(event.target.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}
      onTouchStart={({ touches }) => { swipeStart.current = { x: touches[0].clientX, y: touches[0].clientY }; }}
      onTouchEnd={({ changedTouches }) => {
        const start = swipeStart.current;
        swipeStart.current = null;
        if (!start) return;
        const x = changedTouches[0].clientX - start.x;
        const y = changedTouches[0].clientY - start.y;
        if (Math.abs(x) > SWIPE_PX && Math.abs(x) > Math.abs(y) * 1.5) go(x < 0 ? 1 : -1);
      }}
    >
      {mounted.map(slide => {
        const shown = slide.id === active;
        return (
          <div key={slide.id} className="hero-slide" data-look={slide.look} data-state={shown ? 'active' : slide.id === leaving ? 'leaving' : undefined} inert={!shown}>
            <div className="hero-slide-media">
              {slide.images.map(({ src, alt, label, price }) => (
                <div key={src}>
                  <img
                    src={src}
                    alt={alt}
                    draggable={false}
                    style={{ objectPosition: slide.focus }}
                    fetchPriority={slide === slides[0] ? 'high' : 'low'}
                    onLoad={async ({ currentTarget }) => {
                      // Decode before the fade starts so the photo doesn't stutter in.
                      await currentTarget.decode().catch(() => undefined);
                      setLoaded(previous => new Set(previous).add(src));
                    }}
                    onError={() => setFailed(previous => new Set(previous).add(src))}
                  />
                  {label && <p><span>{label}</span> <strong>{price}</strong></p>}
                </div>
              ))}
            </div>
            <div className="hero-slide-copy">
              <p className="hero-slide-title">{slide.title}</p>
              <p className="hero-slide-text">{slide.text}</p>
              <a href={slide.link.href}>{slide.link.label} <ArrowRight size={18} aria-hidden="true" /></a>
            </div>
          </div>
        );
      })}
      {usable.length > 1 && (
        <div className="hero-slides-controls">
          <button type="button" aria-label="Previous slide" onClick={() => go(-1)}><ChevronLeft size={20} aria-hidden="true" /></button>
          {!reduced && (
            <button type="button" aria-label={paused ? 'Play slides' : 'Pause slides'} onClick={() => setPaused(!paused)}>
              {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
            </button>
          )}
          <button type="button" aria-label="Next slide" onClick={() => go(1)}><ChevronRight size={20} aria-hidden="true" /></button>
        </div>
      )}
    </div>
  );
}
