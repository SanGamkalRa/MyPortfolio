import { projects } from "@/lib/content";
import type { CSSProperties } from "react";

export default function Projects() {
  return (
    <section className="section" id="projects">
      <h2 className="section__title" data-reveal>
        Projects
      </h2>

      <div className="projects">
        {projects.map((project, i) => (
          <article
            className="project"
            key={project.name}
            data-reveal
            style={{ "--i": i % 4 } as CSSProperties}
          >
            <div className="project__head">
              <h3 className="project__name">
                {project.link ? (
                  <a href={project.link} target="_blank" rel="noreferrer">
                    {project.name}
                  </a>
                ) : (
                  project.name
                )}
              </h3>
              <p className="project__platform">{project.platform}</p>
            </div>

            <p className="project__body">{project.summary}</p>
            <p className="project__detail">{project.detail}</p>

            <ul className="project__stack">
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}