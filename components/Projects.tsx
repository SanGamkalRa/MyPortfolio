import { projects } from "@/lib/content";

export default function Projects() {
  return (
    <section id="projects" className="block">
      <div className="wrap">
        <h2 className="block__title">Selected projects</h2>
        <div className="works">
          {projects.map((p) => (
            <article className="work" key={p.name}>
              <div>
                <h3 className="work__name">
                  {p.link ? (
                    <a href={p.link} target="_blank" rel="noreferrer">
                      {p.name}
                    </a>
                  ) : (
                    p.name
                  )}
                </h3>
                <p className="work__platform">{p.platform}</p>
              </div>
              <div className="work__text">
                <p className="work__summary">{p.summary}</p>
                <p className="work__detail">{p.detail}</p>
              </div>
              <ul className="work__stack" aria-label="Technologies">
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
