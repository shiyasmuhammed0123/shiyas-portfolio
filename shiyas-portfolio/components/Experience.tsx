import { toolkit, experience, education } from "@/lib/data";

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
        <p className="experience-intro">
          Since 2024 I&apos;ve worked in-house across education, IT and finance
          businesses in Kerala, learning what actually moves leads and sales.
        </p>
        <div className="toolkit">
          {toolkit.map((tool) => (
            <span key={tool.label}>
              <b className="tool-mark">{tool.abbr}</b> {tool.label}
            </span>
          ))}
        </div>

        <div className="education">
          <p className="eyebrow">EDUCATION</p>
          {education.map((item) => (
            <div className="education-item" key={item.title}>
              <span className="education-period">{item.period}</span>
              <h3>{item.title}</h3>
              <p>{item.school}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="jobs">
        {experience.map((job) => (
          <article key={job.period}>
            <span className={`eyebrow${job.current ? " accent" : ""}`}>
              {job.period}
              {job.current && <span className="job-now">CURRENT</span>}
            </span>
            <h3>{job.role}</h3>
            <p className="company">
              {job.company} · {job.location}
            </p>
            <p>{job.description}</p>
            {job.highlights && (
              <ul className="job-highlights">
                {job.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
