import Link from "next/link";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="accent">02 /</span> WHAT I DO
            </p>
            <h2>
              Built to get you
              <br />
              <span className="muted-heading">noticed.</span> And chosen.
            </h2>
          </div>
          <p>
            From getting discovered to getting enquiries, I help businesses in
            Kerala connect the pieces of their digital presence.
          </p>
        </div>

        <div className="service-list">
          {services.map((service) => (
            <details key={service.number}>
              <summary>
                <span className="number">{service.number}</span>
                <span
                  className="service-icon"
                  dangerouslySetInnerHTML={{ __html: service.icon }}
                />
                <h3>{service.title}</h3>
                <span className="service-tags">{service.tags}</span>
                <span className="toggle">+</span>
              </summary>
              <div className="service-body">
                <p>{service.body}</p>
                <Link className="text-link" href={`/services/${service.slug}`}>
                  {service.linkLabel} ↗
                </Link>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
