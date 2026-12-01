import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <canvas id="ambient" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <div className="wrap hero-inner">
        <div className="hero-top">
          <p className="eyebrow">DIGITAL MARKETER IN KERALA</p>
          <span className="availability">
            <i /> {profile.availability}
          </span>
        </div>

        <div className="hero-composition">
          <div className="hero-copy">
            <p className="intro-line">
              Hey, I&apos;m Shiyas{" "}
              <span aria-hidden="true">↗</span>
            </p>
            <h1>
              <span className="word">Turning</span>
              <span className="word">attention</span>
              <span className="word final-line">
                into <em>growth.</em>
              </span>
            </h1>
            <p className="hero-description">
              Creative thinking. Clear strategy. I help brands in Kerala get
              discovered, connect with the right people, and turn interest into
              action.
            </p>
            <div className="hero-actions">
              <a className="button" href="#work">
                Explore my work{" "}
                <span aria-hidden="true">↗</span>
              </a>
              <a className="quiet-link" href="#contact">
                Start a conversation{" "}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="hero-proof">
              <span>
                <strong>20+</strong> projects delivered
              </span>
              <span>
                <strong>2+</strong> years of experience
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one" aria-hidden="true" />
            <div className="orbit orbit-two" aria-hidden="true" />
            <div className="hero-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={profile.heroPhoto}
                alt="Muhammed Shiyas, digital marketer in Kerala"
                width={1024}
                height={923}
                fetchPriority="high"
              />
              <span className="image-name">
                MUHAMMED
                <br />
                SHIYAS<span>.</span>
              </span>
            </div>
            <div className="floating-label label-one">
              <span className="label-symbol" aria-hidden="true">
                ↗
              </span>
              <div>
                <strong>Find your audience.</strong>
                <span>SEO &amp; AI search</span>
              </div>
            </div>
            <div className="floating-label label-two">
              <span className="label-symbol" aria-hidden="true">
                ◎
              </span>
              <div>
                <strong>Make an impact.</strong>
                <span>Content &amp; performance</span>
              </div>
            </div>
            <span className="visual-coordinate">
              CREATIVE MIND. STRATEGIC APPROACH.
            </span>
          </div>
        </div>

        <div className="hero-footer">
          <span>BASED IN KERALA. THINKING BEYOND.</span>
          <a href="#about">
            SCROLL TO DISCOVER{" "}
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
