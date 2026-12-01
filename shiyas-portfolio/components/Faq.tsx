import { faqs } from "@/lib/data";

export default function Faq() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section className="wrap section faq" id="faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            <span className="accent">06 /</span> FAQ
          </p>
          <h2>
            Questions,
            <br />
            <span className="muted-heading">answered.</span>
          </h2>
        </div>
        <p>
          Common questions about working with a digital marketer in Kozhikode,
          Kerala.
        </p>
      </div>

      <div className="faq-list">
        {faqs.map((item, index) => (
          <details key={item.q} className="case faq-item">
            <summary>
              <h3 className="faq-q">
                <span className="faq-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.q}
              </h3>
              <span aria-hidden="true">↗</span>
            </summary>
            <div>
              <p>{item.a}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
