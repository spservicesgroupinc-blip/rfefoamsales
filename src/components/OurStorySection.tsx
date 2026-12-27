import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import './OurStorySection.css';

/** One line on the equipment page. The full story has its own page. */
export function OurStoryTeaser() {
  return (
    <section className="story-section story-teaser" aria-labelledby="story-teaser-title">
      <div className="page-shell">
        <h2 id="story-teaser-title">Why I started RFE</h2>
        <a href="/our-story">Read our story <ArrowRight size={18} aria-hidden="true" /></a>
      </div>
    </section>
  );
}

export function OurStoryPage() {
  useEffect(() => {
    document.title = 'Our Story | RFE Foam Equipment';
  }, []);

  return (
    <section className="story-section section-space" aria-labelledby="story-title">
      <div className="page-shell">
        <div className="story-layout">
          <div className="story-copy">
            <p className="section-kicker">Our story</p>
            <h1 id="story-title" className="section-title">Why I started RFE</h1>
            <p className="section-intro">
              I’ve spent nearly 20 years in spray foam. When a rig went down, I had a crew on the clock
              and a customer waiting. I needed someone who knew the machine and had the right part.
            </p>
            <p className="section-intro">That’s the kind of shop we built at RFE.</p>
            <p className="story-signature">— Ryan Russell <span>(Owner)</span></p>
          </div>
          <img
            className="story-photo"
            src="/assets/turnkey-trailer-daylight.jpg"
            alt="RFE trailer in a brightly lit workshop"
            width={2336}
            height={1752}
          />
        </div>

        <div className="story-people">
          <div>
            <h2>What can we use from your current setup?</h2>
            <p>
              If you’re replacing a machine, give us a call with the model numbers on your compressor
              and heated hose. We can check whether they’ll work with the new machine and price out
              just the equipment you need.
            </p>
          </div>
          <div className="story-next">
            <h2>I want to inspire the next generation.</h2>
            <p>
              I think about the boy who’s always being told to sit still and be quiet in class.
              Give him a broken engine and he’ll spend all afternoon figuring out how it works.
            </p>
            <p>
              I want kids in our community to see where that curiosity can take them. They can learn
              a trade, build a business of their own and someday give another kid a chance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
