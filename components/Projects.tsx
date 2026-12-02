import { projects } from "@/lib/content";
import ProjectIcon from "./ProjectIcon";

export default function Projects() {
  return (
    <section id="projects" className="block">
      <div className="wrap">
        <h2 className="block__title" data-reveal>
          Selected projects
        </h2>
        <div className="projs">
          {projects.map((p, i) => (
            <details
              className="proj"
              key={p.name}
              open={i === 0}
              data-reveal
              style={{ "--i": i } as React.CSSProperties}
            >
              <summary className="proj__row">
                <ProjectIcon platform={p.platform} />
                <span className="proj__head">
                  <span className="proj__name">{p.name}</span>
                  <span className="proj__meta">{p.platform}</span>
                </span>
                <span className="proj__chev" aria-hidden="true" />
              </summary>
              <div className="proj__body">
                <p className="proj__summary">{p.summary}</p>
                <p className="proj__detail">{p.detail}</p>
                <ul className="chips">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                {p.link && (
                  <a className="proj__link" href={p.link} target="_blank" rel="noreferrer">
                    View project
                  </a>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
