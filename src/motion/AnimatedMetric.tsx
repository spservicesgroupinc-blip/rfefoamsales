import { useLayoutEffect, useRef } from 'react';
import { useMotionPreferences } from './SiteMotion';
import { gsap } from './scroll';

const formatNumber = new Intl.NumberFormat('en-US');

export function AnimatedMetric({ value }: { value: string }) {
  const { reduced, desktop } = useMotionPreferences();
  const display = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const element = display.current;
    const parts = value.match(/^([\d,]+)(\s.+)$/);
    if (reduced || !element || !parts) return;

    const [, number, unit] = parts;
    const target = Number(number.replaceAll(',', ''));
    const counter = { value: 0 };
    let tween: gsap.core.Tween | undefined;
    const render = () => {
      const text = `${formatNumber.format(Math.round(counter.value))}${unit}`;
      if (element.textContent !== text) element.textContent = text;
    };

    render();
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      tween = gsap.to(counter, { value: target, duration: desktop ? 1.2 : 0.65, ease: 'power3.out', onUpdate: render });
    }, { threshold: 0.35 });
    observer.observe(element);

    return () => {
      observer.disconnect();
      tween?.kill();
      element.textContent = value;
    };
  }, [desktop, reduced, value]);

  return (
    <span className="animated-metric">
      <span className="animated-metric__value">{value}</span>
      <span ref={display} className="animated-metric__display" aria-hidden="true">{value}</span>
    </span>
  );
}
