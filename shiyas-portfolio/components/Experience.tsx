import { toolkit, experience } from "@/lib/data";

export default function Experience() {
  return (
    <section className="wrap section experience" id="experience">
      <div>
        <p className="eyebrow">
          <span className="accent">04 /</span> EXPERIENCE &amp; TOOLKIT
        </p>
        <h2>
          Hands-on work.
          <br />
          Always learning.
        </h2>
        <div className="toolkit">
          {toolkit.map((tool) => (
            <span key={tool.label}>
              <b className="tool-mark">{tool.abbr}</b> {tool.label}
            </span>
          ))}
        </div>
      </div>

      <div className="jobs">
        {experience.map((job) => (
          <article key={job.role}>
            <span className={`eyebrow${job.periodAccent ? " accent" : ""}`}>
              {job.period}
            </span>
            <h3>{job.role}</h3>
            <p className="company">{job.company}</p>
            <p>{job.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
