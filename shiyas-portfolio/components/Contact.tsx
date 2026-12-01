"use client";

import { useRef, useState } from "react";
import { profile } from "@/lib/data";
import { track } from "@/lib/analytics";

// Free key from https://web3forms.com, set in Vercel as NEXT_PUBLIC_WEB3FORMS_KEY.
// Web3Forms keys are meant to be public. Without one, the form falls back to
// opening the visitor's email app.
const web3formsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [note, setNote] = useState(
    web3formsKey
      ? "I usually reply within one working day."
      : "Opens your email app with your project details ready to send."
  );

  function openEmailDraft(data: FormData) {
    const subject = "Project enquiry from " + String(data.get("name")).trim();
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
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = formRef.current!;
    const data = new FormData(form);

    if (!web3formsKey) {
      openEmailDraft(data);
      track("generate_lead", { method: "email_draft" });
      setNote(
        "Your email app will open with your draft. If it doesn\u2019t open, use the email or WhatsApp link to get in touch."
      );
      return;
    }

    setStatus("sending");
    setNote("Sending your message\u2026");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3formsKey,
          subject:
            "Portfolio enquiry from " + String(data.get("name")).trim(),
          from_name: "Portfolio website",
          name: data.get("name"),
          email: data.get("email"),
          budget: data.get("budget") || "Not specified",
          message: data.get("message"),
          botcheck: data.get("botcheck") ? true : "",
        }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || !result.success) throw new Error("send failed");
      form.reset();
      setStatus("sent");
      setNote(
        "Thanks! Your message has been sent. I\u2019ll get back to you within one working day."
      );
      track("generate_lead", { method: "contact_form" });
    } catch {
      setStatus("error");
      setNote(
        "Sorry, that didn\u2019t send. Please email or WhatsApp me directly using the links on this page."
      );
    }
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
            {/* Spam trap: hidden from people, bots fill it in. */}
            <input
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ display: "none" }}
            />
            <button
              className="button"
              type="submit"
              disabled={status === "sending"}
            >
              {web3formsKey
                ? status === "sending"
                  ? "Sending\u2026"
                  : "Send message"
                : "Draft an email"}{" "}
              <span>↗</span>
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
