import Link from "next/link";
import { projects, academyProject, featuredProject } from "@/lib/data";

export default function Projects() {
  return (
    <section className="wrap section" id="work">
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            <span className="accent">03 /</span> SELECTED WORK
          </p>
          <h2>
            Selected <span className="outline-word">work.</span>
          </h2>
        </div>
        <p>
          A closer look at the challenges, the thinking, and the work behind my
          campaigns.
        </p>
      </div>

      <div className="projects">
        {/* Wide featured project with results */}
        <article className="project wide featured">
          <div>
            <p className="eyebrow accent">{featuredProject.eyebrow}</p>
            <h3>
              {featuredProject.title.split("\n").map((line, i) => (
                <span key={i}>
                  {line}
                  {i === 0 && <br />}
                </span>
              ))}
            </h3>
            <p>{featuredProject.description}</p>
            <details className="case" id={featuredProject.id}>
              <summary>
                Explore project <span>↗</span>
              </summary>
              <div>
                <h4>The challenge</h4>
                <p>{featuredProject.challenge}</p>
                <h4>The approach</h4>
                <p>{featuredProject.approach}</p>
                <h4>The outcome</h4>
                <p>{featuredProject.outcome}</p>
                <Link
                  className="case-more"
                  href={`/work/${featuredProject.slug}`}
                >
                  Read the full case study ↗
                </Link>
              </div>
            </details>
          </div>
          <dl className="featured-stats">
            {featuredProject.stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </article>

        {projects.map((project, i) => (
          <article
            className={i === 1 ? "project project-offset" : "project"}
            key={project.id}
          >
            <button
              className="project-cover"
              type="button"
              data-project={project.id}
              aria-expanded="false"
              aria-controls={project.id}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="cover-art"
                src={project.coverImage}
                alt=""
                width={1536}
                height={1024}
                loading="lazy"
              />
              <span className="cover-top">
                <span>{project.coverLabel}</span>
                <span className="cover-arrow" aria-hidden="true">
                  ↗
                </span>
              </span>
              <span className="cover-title">
                {project.coverTitle.split("\n").map((line, i) => (
                  <span key={i}>
                    {line}
                    {i === 0 && <br />}
                  </span>
                ))}
              </span>
              <span className="cover-bottom">
                {project.coverBottom}{" "}
                <span>{project.coverBottomRight}</span>
              </span>
            </button>
            <div className="project-title">
              <h3>{project.title}</h3>
              <span>{project.tag}</span>
            </div>
            <p>{project.description}</p>
            <details className="case" id={project.id}>
              <summary>
                Explore project <span>↗</span>
              </summary>
              <div>
                <h4>The challenge</h4>
                <p>{project.challenge}</p>
                <h4>The approach</h4>
                <p>{project.approach}</p>
                <h4>The outcome</h4>
                <p>{project.outcome}</p>
                <Link className="case-more" href={`/work/${project.slug}`}>
                  Read the full case study ↗
                </Link>
              </div>
            </details>
          </article>
        ))}

        {/* Wide academy project */}
        <article className="project wide">
          <div>
            <p className="eyebrow accent">{academyProject.eyebrow}</p>
            <h3>
              {academyProject.title.split("\n").map((line, i) => (
                <span key={i}>
                  {line}
                  {i === 0 && <br />}
                </span>
              ))}
            </h3>
            <p>{academyProject.description}</p>
            <details className="case" id={academyProject.id}>
              <summary>
                Explore project <span>↗</span>
              </summary>
              <div>
                <h4>The challenge</h4>
                <p>{academyProject.challenge}</p>
                <h4>The approach</h4>
                <p>{academyProject.approach}</p>
                <h4>The outcome</h4>
                <p>{academyProject.outcome}</p>
                <Link
                  className="case-more"
                  href={`/work/${academyProject.slug}`}
                >
                  Read the full case study ↗
                </Link>
              </div>
            </details>
          </div>
          <div className="academy-type" aria-hidden="true">
            <span className="academy-overline">
              A DIFFERENT KIND OF CLASSROOM.
            </span>
            <span>Create.</span>
            <span>Connect.</span>
            <span>Convert.</span>
            <span className="academy-underline">
              THE NEXT GENERATION OF CREATIVES
            </span>
          </div>
        </article>
      </div>
    </section>
  );
}
