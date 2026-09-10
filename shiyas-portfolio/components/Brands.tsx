const logos = [
  { src: "/images/logos/logo-legends.png", alt: "Legends Media Mastery" },
  { src: "/images/logos/logo-tagline.png", alt: "TagLine TAG" },
  { src: "/images/logos/logo-redcomma.png", alt: "Red Comma" },
  { src: "/images/logos/logo-brandlix.png", alt: "Brandlix" },
  { src: "/images/logos/logo-trace.png", alt: "Trace" },
];

function LogoSet() {
  return (
    <>
      {logos.map((logo) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={logo.alt}
          src={logo.src}
          alt={logo.alt}
          className="brand-logo"
          loading="lazy"
          draggable={false}
        />
      ))}
    </>
  );
}

export default function Brands() {
  return (
    <section className="brands">
      <div className="wrap">
        <p className="eyebrow">BRANDS I&apos;VE WORKED WITH</p>
      </div>
      <div className="brand-slider">
        <div className="brand-track">
          <LogoSet />
          <LogoSet />
        </div>
      </div>
    </section>
  );
}
