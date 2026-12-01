import { roles } from "@/lib/content";

export default function Work() {
  return (
    <section id="work" className="block">
      <div className="wrap split">
        <h2 className="split__title">Experience</h2>
        <div className="split__body">
          {roles.map((r) => (
            <article className="job" key={r.title + r.company}>
              <div className="job__head">
                <div>
                  <h3 className="job__role">
                    {r.title}
                    {r.current && <span className="job__tag">Current</span>}
                  </h3>
                  <p className="job__where">
                    {r.company}, {r.location}
                  </p>
                </div>
                <p className="job__dates">{r.dates}</p>
              </div>
              <ul className="job__points">
                {r.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
