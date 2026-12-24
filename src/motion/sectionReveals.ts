type RevealDirection = 'left' | 'right' | 'up';

const revealed = new WeakSet<HTMLElement>();

/** One entrance per section or marked group; content stays visible without JS. */
export function mountSectionReveals(root: HTMLElement) {
  if (!('IntersectionObserver' in window)) return () => {};

  const sections = new Set<HTMLElement>();
  const targets = new Map<HTMLElement, { direction: RevealDirection; delay: number }>();
  const timers = new Map<HTMLElement, number>();
  let collectionFrame = 0;
  let sectionIndex = 0;
  root.dataset.sectionMotion = 'enabled';

  const finish = (target: HTMLElement) => {
    window.clearTimeout(timers.get(target));
    timers.delete(target);
    target.removeAttribute('data-section-reveal');
    target.style.removeProperty('--section-reveal-delay');
  };

  const hashTarget = () => {
    try {
      return document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    } catch {
      return null;
    }
  };

  const containsDestination = (target: HTMLElement, destination: Element | null) =>
    Boolean(destination && (target.contains(destination)
      || (destination.matches('section, .lp-closing') && destination.contains(target))));

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const target = entry.target as HTMLElement;
      const options = targets.get(target);
      observer.unobserve(target);
      revealed.add(target);
      if (!options || target.contains(document.activeElement) || containsDestination(target, hashTarget())) continue;
      target.style.setProperty('--section-reveal-delay', `${options.delay}ms`);
      target.dataset.sectionReveal = options.direction;
      // Fail open even if the browser suppresses animationend in a background tab.
      timers.set(target, window.setTimeout(() => finish(target), 1500 + options.delay));
    }
  }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

  const collect = () => {
    collectionFrame = 0;
    for (const [target] of targets) {
      if (root.contains(target)) continue;
      observer.unobserve(target);
      finish(target);
      targets.delete(target);
    }
    for (const section of sections) {
      if (root.contains(section)) continue;
      sections.delete(section);
    }

    for (const section of root.querySelectorAll<HTMLElement>('main section, main .lp-closing')) {
      if (sections.has(section) || section.parentElement?.closest('section')) continue;
      sections.add(section);
      const index = sectionIndex++;
      const direction: RevealDirection = index === 0 ? 'up' : index % 2 ? 'left' : 'right';
      const marked = Array.from(section.querySelectorAll<HTMLElement>('[data-scroll-item]'));
      const groups = marked.length ? marked : [section.querySelector<HTMLElement>(':scope > .page-shell') ?? section];
      groups.forEach((target, index) => {
        if (revealed.has(target)) return;
        if (target.getBoundingClientRect().bottom <= 0 || target.contains(document.activeElement) || containsDestination(target, hashTarget())) {
          revealed.add(target);
          return;
        }
        const requested = target.dataset.scrollItem;
        targets.set(target, {
          direction: requested === 'left' || requested === 'right' || requested === 'up' ? requested : direction,
          delay: Math.min(index, 3) * 70,
        });
        observer.observe(target);
      });
    }
  };

  const showDestination = (destination: Element | null) => {
    for (const [target] of targets) {
      if (!containsDestination(target, destination)) continue;
      observer.unobserve(target);
      revealed.add(target);
      finish(target);
    }
  };
  const onFocus = (event: FocusEvent) => showDestination(event.target instanceof Element ? event.target : null);
  const onHash = () => showDestination(hashTarget());
  const onEnd = (event: AnimationEvent) => {
    if (event.animationName === 'section-enter' && event.target instanceof HTMLElement) finish(event.target);
  };
  const mutations = new MutationObserver(() => {
    if (!collectionFrame) collectionFrame = window.requestAnimationFrame(collect);
  });

  collect();
  mutations.observe(root, { childList: true, subtree: true });
  root.addEventListener('focusin', onFocus);
  root.addEventListener('animationend', onEnd);
  window.addEventListener('hashchange', onHash);

  return () => {
    observer.disconnect();
    mutations.disconnect();
    window.cancelAnimationFrame(collectionFrame);
    root.removeEventListener('focusin', onFocus);
    root.removeEventListener('animationend', onEnd);
    window.removeEventListener('hashchange', onHash);
    for (const [target] of targets) finish(target);
    root.removeAttribute('data-section-motion');
  };
}
