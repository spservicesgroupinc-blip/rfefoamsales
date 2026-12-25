import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import './OurStorySection.css';

/** One line on the equipment page. The full story has its own page. */
export function OurStoryTeaser() {
  return (
    <section className="story-section story-teaser" aria-labelledby="story-teaser-title">
      <div className="page-shell">
        <h2 id="story-teaser-title">Family-owned, with nearly 20 years in spray foam.</h2>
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
            <h1 id="story-title" className="section-title">Built by contractors, for independent owners.</h1>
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
            <h2>I’ve helped employees start their own businesses. I’d do it again tomorrow.</h2>
            <p>
              Most owners worry about hiring someone who might leave and start their own company.
              I look for those people. If you want to work for yourself, I want to help you get there.
            </p>
          </div>
          <div className="story-next">
            <h2>Next, I want to teach kids.</h2>
            <p>
              Too many of us left school without learning how to price a job or manage money. I want to
              help change that, starting with the kids in our own community.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
