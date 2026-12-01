import { certifications } from "@/lib/data";

export default function Certifications() {
  return (
    <section className="wrap section certifications" id="certifications">
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            <span className="accent">05 /</span> CERTIFICATIONS
          </p>
          <h2>
            Certified by
            <br />
            <span className="muted-heading">the platforms I use.</span>
          </h2>
        </div>
        <p>
          Credentials from Google, LinkedIn Learning and Instagram. Each one
          links to the issuer&apos;s verification page.
        </p>
      </div>

      <ul className="cert-grid">
        {certifications.map((cert) => (
          <li key={cert.name}>
            <a
              className="cert-card"
              href={cert.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${cert.name} by ${cert.issuer}, view credential`}
            >
              <span className="cert-top">
                <span className="eyebrow">{cert.category}</span>
                <span className="cert-year">{cert.year}</span>
              </span>
              <h3>{cert.name}</h3>
              <span className="cert-bottom">
                <span>{cert.issuer}</span>
                <span className="cert-link" aria-hidden="true">
                  Verify ↗
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
