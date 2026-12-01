import { profile } from "@/lib/data";

export default function About() {
  return (
    <section className="wrap section about" id="about">
      <div className="about-visual">
        <span className="vertical-label" aria-hidden="true">
          THE PERSON BEHIND THE STRATEGY
        </span>
        <div className="portrait">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.photo}
            alt="Muhammed Shiyas V P"
            width={768}
            height={1024}
            loading="lazy"
          />
          <div className="portrait-caption">
            <span>MUHAMMED SHIYAS V P</span>
            <span>Based in Kerala ↗</span>
          </div>
        </div>
        <div className="about-stamp">
          <span>Strategy.</span>
          <span>Creativity.</span>
          <span className="accent">Consistency.</span>
        </div>
      </div>

      <div className="about-copy">
        <p className="eyebrow">
          <span className="accent">01 /</span> A LITTLE ABOUT ME
        </p>
        <h2>
          Creative thinking.
          <br />
          Measurable impact.
        </h2>
        <p>
          I&apos;m a digital marketer in Kerala who brings strategy, content,
          and performance together. I help businesses show up where their customers
          are searching, scrolling, and making decisions.
        </p>
        <p>
          At Legends Media Mastery in Kozhikode, I work across SEO, AI search
          visibility, and social campaigns. My approach is simple: understand the
          business, do the work, and keep improving.
        </p>
        <div className="approach-line">
          <span>Curious by nature.</span>
          <span>Focused on outcomes.</span>
        </div>
        <a
          className="text-link"
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          More about my journey ↗
        </a>
      </div>
    </section>
  );
}
