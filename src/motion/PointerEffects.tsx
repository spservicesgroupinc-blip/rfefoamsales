import { useEffect, useRef } from 'react';
import type { PointerEvent, ReactNode } from 'react';
import { useInView, useSpring } from 'motion/react';
import type { HTMLMotionProps } from 'motion/react';
import * as m from 'motion/react-m';
import { useMotionPreferences } from './SiteMotion';

const pointerSpring = { stiffness: 235, damping: 29, mass: 0.85 };
const pressSpring = { type: 'spring', stiffness: 420, damping: 33, mass: 0.75 } as const;

export function pointerOffset(event: PointerEvent<HTMLElement>) {
  const bounds = event.currentTarget.getBoundingClientRect();
  const clamp = (value: number) => Math.max(-1, Math.min(1, value));
  return {
    x: clamp((event.clientX - bounds.left) / bounds.width * 2 - 1),
    y: clamp((event.clientY - bounds.top) / bounds.height * 2 - 1),
    width: bounds.width,
    height: bounds.height,
  };
}

function useMagnet(disabled = false) {
  const { desktop } = useMotionPreferences();
  const enabled = desktop && !disabled;
  const x = useSpring(0, pointerSpring);
  const y = useSpring(0, pointerSpring);

  useEffect(() => {
    if (enabled) return;
    x.jump(0);
    y.jump(0);
  }, [enabled, x, y]);

  if (!enabled) return {};
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return {
    style: { x, y },
    transition: pressSpring,
    whileTap: { scale: 0.97 },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType !== 'mouse') return;
      const offset = pointerOffset(event);
      x.set(offset.x * 4);
      y.set(offset.y * 3);
    },
    onPointerLeave: reset,
    onPointerCancel: reset,
    onBlur: reset,
  };
}

export function MagneticLink(props: HTMLMotionProps<'a'>) {
  const effects = useMagnet();
  return <m.a {...props} {...effects} className={effects.style ? `${props.className} magnetic-control` : props.className} />;
}

export function MagneticButton(props: HTMLMotionProps<'button'>) {
  const effects = useMagnet(props.disabled);
  return <m.button {...props} {...effects} className={effects.style ? `${props.className} magnetic-control` : props.className} />;
}

function useTilt(strength: number) {
  const { desktop } = useMotionPreferences();
  const rotateX = useSpring(0, pointerSpring);
  const rotateY = useSpring(0, pointerSpring);
  const lift = useSpring(0, pointerSpring);
  const x = useSpring(0, pointerSpring);
  const y = useSpring(0, pointerSpring);
  const opacity = useSpring(0, { stiffness: 160, damping: 28 });

  useEffect(() => {
    if (desktop) return;
    [rotateX, rotateY, lift, x, y, opacity].forEach((value) => value.jump(0));
  }, [desktop, rotateX, rotateY, lift, x, y, opacity]);

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
    lift.set(0);
    opacity.set(0);
  };

  if (!desktop) return { surface: {}, glare: null };
  return {
    surface: {
      style: { transformPerspective: 1100, rotateX, rotateY, y: lift },
      onPointerMove: (event: PointerEvent<HTMLElement>) => {
        if (event.pointerType !== 'mouse') return;
        const offset = pointerOffset(event);
        rotateX.set(-offset.y * strength);
        rotateY.set(offset.x * strength);
        lift.set(-2);
        x.set(offset.x * offset.width / 2);
        y.set(offset.y * offset.height / 2);
        opacity.set(1);
      },
      onPointerLeave: reset,
      onPointerCancel: reset,
      onBlur: reset,
    },
    glare: (
      <span className="tilt-glare-frame" aria-hidden="true">
        <m.span className="tilt-glare" style={{ x, y, opacity }} />
      </span>
    ),
  };
}

function BorderBeam() {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref);
  return <span ref={ref} className="border-beam" data-visible={visible} aria-hidden="true" />;
}

export function TiltCard({ children, className, featured, ...props }: Omit<HTMLMotionProps<'article'>, 'children'> & { children: ReactNode; featured?: boolean }) {
  const { desktop } = useMotionPreferences();
  const { surface, glare } = useTilt(4.5);
  return (
    <m.article {...props} {...surface} className={`${className} tilt-surface`}>
      {children}
      {glare}
      {desktop && featured && <BorderBeam />}
    </m.article>
  );
}

export function TiltButton({ children, className, ...props }: Omit<HTMLMotionProps<'button'>, 'children'> & { children: ReactNode }) {
  const { surface, glare } = useTilt(3);
  return (
    <m.button {...props} {...surface} className={`${className} tilt-surface`}>
      {children}
      {glare}
    </m.button>
  );
}

export function SelectionIndicator({ id, className }: { id: string; className: string }) {
  const { reduced } = useMotionPreferences();
  if (reduced) return <span className={className} aria-hidden="true" />;
  return (
    <m.span
      aria-hidden="true"
      className={className}
      layoutId={id}
      transition={{ type: 'spring', stiffness: 360, damping: 35, mass: 0.8 }}
    />
  );
}
