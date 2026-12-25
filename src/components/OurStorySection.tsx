import { useLayoutEffect, useRef } from 'react';
import { MessagesSquare, Tag, Wrench } from 'lucide-react';
import { useInView } from 'motion/react';
import { useMotionPreferences } from '../motion/SiteMotion';
import { gsap, ScrollTrigger } from '../motion/scroll';
import './OurStorySection.css';

const shopBenefits = [
  {
    title: 'Get the price in writing',
    description: 'We put the equipment and price in writing, so you can compare the cost before you commit your money.',
    icon: Tag,
  },
  {
    title: 'Talk to a technician',
    description: 'Get help choosing equipment, matching parts, or diagnosing a problem from people who work on spray rigs.',
    icon: MessagesSquare,
  },
  {
    title: 'Get parts and repairs direct',
    description: 'Get stocked wear parts and send your equipment to the same shop for repairs or rebuilds.',
    icon: Wrench,
  },
];

function StoryBenefit({ benefit }: { benefit: typeof shopBenefits[number] }) {
  const { title, description, icon: Icon } = benefit;
  const { desktop, reduced } = useMotionPreferences();
  const ref = useRef<HTMLLIElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.25 });

  return (
    <li ref={ref} className="story-benefit" data-reveal={!desktop && !reduced && !visible}>
      <span className="story-benefit-light" aria-hidden="true" />
      <span className="story-benefit-icon"><Icon size={20} strokeWidth={1.8} aria-hidden="true" /></span>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </li>
  );
}

export function OurStorySection() {
  const { desktop } = useMotionPreferences();
  const showcase = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const panel = showcase.current;
    const header = document.querySelector<HTMLElement>('.site-header');
    if (!desktop || !panel || !header) return;

    let sequence: gsap.Context | undefined;
    const pinInset = () => header.offsetHeight + 24;
    const syncShowcase = () => {
      const fits = panel.offsetHeight + pinInset() + 24 <= window.innerHeight;
      if (fits === Boolean(sequence)) return;
      if (!fits) {
        sequence?.revert();
        sequence = undefined;
      } else {
        sequence = gsap.context(() => {
          const benefits = gsap.utils.toArray<HTMLElement>('.story-benefit-light', panel);
          const timeline = gsap.timeline({
            defaults: { ease: 'sine.inOut' },
            scrollTrigger: {
              id: 'shop-showcase',
              trigger: panel,
              pin: true,
              start: () => `top ${pinInset()}px`,
              end: () => `+=${Math.min(window.innerHeight * 0.72, 680)}`,
              scrub: 0.4,
              anticipatePin: 1,
            },
          });

          benefits.forEach((benefit, index) => {
            timeline.to(benefit, { opacity: 1, duration: 0.5 }, index);
            if (index > 0) timeline.to(benefits[index - 1], { opacity: 0, duration: 0.5 }, index);
          });
        }, panel);
      }
      ScrollTrigger.refresh();
    };

    syncShowcase();
    const sizeObserver = new ResizeObserver(syncShowcase);
    sizeObserver.observe(panel);
    sizeObserver.observe(header);
    window.addEventListener('resize', syncShowcase);

    return () => {
      sizeObserver.disconnect();
      window.removeEventListener('resize', syncShowcase);
      if (sequence) {
        sequence.revert();
        ScrollTrigger.refresh();
      }
    };
  }, [desktop]);

  return (
    <section id="our-story" className="story-section section-space" aria-labelledby="story-title">
      <div className="page-shell" ref={showcase}>
        <div className="story-layout">
          <div className="story-copy">
            <p className="section-kicker">Our story</p>
            <h2 id="story-title" className="section-title">Built by contractors, for independent owners.</h2>
            <p className="section-intro">
              I’ve spent nearly 20 years in spray foam, running my own insulation company and working on
              most major brands of equipment. When a rig went down, I had a crew on the clock and a
              customer waiting. I needed someone who knew the machine and could help me find the right part.
            </p>
            <p className="section-intro">
              That’s the kind of shop we built at RFE. We’ll explain which equipment fits your work,
              teach you how to operate and maintain it, and help you figure out what’s wrong when
              something stops working. You call the same family-owned shop for parts and repairs.
            </p>
            <p className="story-signature">— Ryan Russell <span>(Owner)</span></p>
          </div>

          <img
            className="story-photo"
            src="/assets/turnkey-trailer-daylight.jpg"
            alt="RFE trailer in a brightly lit workshop"
            loading="lazy"
            width={2336}
            height={1752}
          />
        </div>

        <ul className="story-benefits" role="list">
          {shopBenefits.map((benefit) => <StoryBenefit key={benefit.title} benefit={benefit} />)}
        </ul>
      </div>

      <div className="page-shell story-people" id="helping-owners">
        <div>
          <h3>I’ve helped employees start their own businesses. I’d do it again tomorrow.</h3>
          <p>
            Most owners worry about hiring someone who might leave and start their own company.
            I look for those people. I’ve helped employees and friends get their own businesses
            going, and I’m proud of every one of them.
          </p>
          <p>
            It’s the same reason I started RFE. If you want to work for yourself, I want to help
            you get there.
          </p>
        </div>
        <div className="story-next">
          <h3>Next, I want to teach kids.</h3>
          <p>
            Too many of us left school without learning how to price a job, manage money or start
            something of our own. I want to help change that, starting with the kids in our own
            community.
          </p>
          <p className="story-signature">— Ryan Russell <span>(Owner)</span></p>
        </div>
      </div>
    </section>
  );
}
