"use client";

import { useRef, useState } from "react";
import { profile } from "@/lib/data";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [note, setNote] = useState(
    "Opens your email app with your project details ready to send."
  );

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(formRef.current!);
    const subject =
      "Project enquiry from " + String(data.get("name")).trim();
    const body =
      "Hi Shiyas,\n\n" +
      data.get("message") +
      "\n\nName: " +
      data.get("name") +
      "\nEmail: " +
      data.get("email") +
      "\nBudget: " +
      (data.get("budget") || "Not specified");
    window.location.href =
      "mailto:" +
      profile.email +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
    setNote(
      "Your email app will open with your draft. If it doesn\u2019t open, use the email or WhatsApp link to get in touch."
    );
  }

  return (
    <section className="contact section" id="contact">
      <div className="wrap">
        <p className="eyebrow">HAVE A BRAND TO GROW?</p>
        <div className="contact-heading">
          <h2>
            Let&apos;s make
            <br />
            <span>your next move.</span>
          </h2>
          <a
            className="contact-circle"
            href={profile.whatsapp}
            target="_blank"
            rel="noreferrer"
            aria-label="Start a conversation on WhatsApp"
          >
            ↗
          </a>
        </div>
        <div className="contact-grid">
          <div>
            <p>
              Tell me what you&apos;re building.
              <br />
              Let&apos;s find the right way to grow it.
            </p>
            <a className="email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="socials">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
              <a
                href={profile.instagram}
                target="_blank"
                rel="noreferrer"
              >
                Instagram ↗
              </a>
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp ↗
              </a>
            </div>
          </div>

          <form
            id="contact-form"
            ref={formRef}
            onSubmit={handleSubmit}
          >
            <div className="form-row">
              <label>
                Your name
                <input
                  maxLength={120}
                  name="name"
                  autoComplete="name"
                  required
                  placeholder="Name"
                />
              </label>
              <label>
                Email address
                <input
                  maxLength={254}
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@company.com"
                />
              </label>
            </div>
            <label>
              Project budget <span>(optional)</span>
              <input
                maxLength={100}
                name="budget"
                placeholder="Your estimated budget"
              />
            </label>
            <label>
              What are you working on?
              <textarea
                maxLength={5000}
                name="message"
                required
                rows={2}
                placeholder="A little about your project..."
              />
            </label>
            <button className="button" type="submit">
              Draft an email <span>↗</span>
            </button>
            <p className="form-note" id="form-note" role="status">
              {note}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
