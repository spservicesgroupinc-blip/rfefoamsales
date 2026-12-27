import { useEffect, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { formatPrice, getComparison, type Comparison } from '../data/comparisons';
import { useMotionPreferences } from '../motion/SiteMotion';
import './HeroSlides.css';

type Slide =
  | { id: string; kind: 'photo'; images: string[]; alt: string; fit?: 'contain' }
  | { id: string; kind: 'compare'; images: string[]; comparison: Comparison; names: [string, string]; note: string };

const photo = (src: string, alt: string, fit?: 'contain'): Slide => ({ id: src, kind: 'photo', images: [src], alt, fit });

/** `note` says what the two prices cover, so it has to stay on the slide beside them. */
function versus(slug: string, names: [string, string], note: string): Slide {
  const comparison = getComparison(slug);
  if (!comparison) throw new Error('Missing comparison ' + slug);
  return { id: slug, kind: 'compare', images: [comparison.rfe.image!, comparison.competitor.image], comparison, names, note };
}

const slides: Slide[] = [
  versus('rh500-vs-graco-reactor-3-h-30-pro', ['RFE RH500', 'Graco H-30 PRO'], 'Machine only.'),
  photo('/assets/russell/jobsite-rig.jpg', 'Russell Spray Foam Insulation truck and trailer at a commercial jobsite'),
  versus('rfe-gun-vs-graco-fusion-fx', ['RFE gun', 'Graco Fusion FX'], 'Graco’s includes extra chambers and a cartridge.'),
  photo('/assets/russell/spraying-barn-wall.jpg', 'Spraying foam on a tall barn wall from a lift'),
  versus('rfe-air-machine-vs-graco-a-25', ['RFE Air Machine', 'Graco A-25'], 'Machine only.'),
  photo('/assets/russell/finished-barn-walls.jpg', 'Barn walls finished with spray foam'),
  photo('/assets/russell/russell-logo.jpg', 'Russell Spray Foam Insulation logo', 'contain'),
  photo('/assets/turnkey-trailer-daylight.jpg', 'RFE spray foam trailer in the workshop'),
  photo('/assets/russell/spraying-from-lift.jpg', 'A crew member spraying foam between barn posts'),
];
const SLIDE_MS = 5000;

export function HeroSlides() {
  const { reduced } = useMotionPreferences();
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(() => new Set());
  const [failed, setFailed] = useState<ReadonlySet<string>>(() => new Set());
  const [active, setActive] = useState(slides[0].id);
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const usable = slides.filter(({ images }) => !images.some(src => failed.has(src)));
  const next = usable[(usable.findIndex(({ id }) => id === active) + 1) % usable.length];
  const canPlay = !reduced && usable.length > 1;
  const isReady = (slide: Slide) => slide.images.every(src => loaded.has(src));
  const nextId = next?.id;
  const nextReady = Boolean(next && isReady(next));

  useEffect(() => {
    if (!canPlay || paused || focused || !nextId || !nextReady) return;
    const timer = window.setTimeout(() => setActive(nextId), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [canPlay, paused, focused, nextId, nextReady]);

  // Fetch one slide ahead instead of all of them, which matters on phone data.
  const mounted = usable.filter(slide => slide.id === active || isReady(slide) || (canPlay && slide.id === nextId));
  const track = (src: string, first: boolean) => ({
    src,
    fetchPriority: first ? 'high' as const : 'low' as const,
    onLoad: () => setLoaded(previous => new Set(previous).add(src)),
    onError: () => setFailed(previous => new Set(previous).add(src)),
  });

  return (
    <figure className="lp-hero-photo" aria-label="RFE prices compared, and our work">
      <div className="lp-hero-film" onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}>
        {mounted.map(slide => {
          const shown = slide.id === active;
          const first = slide.id === slides[0].id;
          if (slide.kind === 'photo') {
            return <img key={slide.id} className="lp-hero-image" alt={slide.alt} data-active={shown} data-fit={slide.fit}
              aria-hidden={!shown} {...track(slide.images[0], first)} />;
          }
          const { rfe, competitor, savings, slug } = slide.comparison;
          const prices = [rfe.price == null ? 'Get a quote' : formatPrice(rfe.price), formatPrice(competitor.price)];
          return (
            <a key={slide.id} className="lp-hero-image hero-versus" href={`/compare/${slug}`} data-active={shown} inert={!shown}>
              <span className="hero-versus-sides">
                {slide.names.map((name, side) => (
                  <span key={name} className="hero-versus-side">
                    <img alt="" {...track(slide.images[side], first)} />
                    <span>{name}</span>
                    <strong>{prices[side]}</strong>
                  </span>
                ))}
              </span>
              <span className="hero-versus-result">
                <strong>{savings == null ? 'See them side by side' : `${formatPrice(savings)} less`} <ArrowRight size={18} aria-hidden="true" /></strong>
                <small>{slide.note} {competitor.brand} list price, Dec 7, 2026, before tax, freight and options.</small>
              </span>
            </a>
          );
        })}
      </div>
      {canPlay && (
        <button type="button" className="lp-hero-control" aria-label={paused ? 'Play slides' : 'Pause slides'}
          onClick={() => setPaused(!paused)}>
          {paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
        </button>
      )}
    </figure>
  );
}
