import { roles } from "@/lib/content";

export default function Work() {
  return (
    <section id="work" className="block">
      <div className="wrap split">
        <h2 className="split__title" data-reveal>
          Experience
        </h2>
        <div className="split__body">
          {roles.map((r, i) => (
            <article
              className={`role${r.current ? " role--now" : ""}`}
              key={r.title + r.company}
              data-reveal
              style={{ "--i": i } as React.CSSProperties}
            >
              <div className="role__head">
                <div>
                  <h3 className="role__title">
                    {r.title}
                    {r.current && <span className="tag">Current</span>}
                  </h3>
                  <p className="role__where">
                    {r.company}, {r.location}
                  </p>
                </div>
                <p className="role__dates">{r.dates}</p>
              </div>
              <ul className="role__points">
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
