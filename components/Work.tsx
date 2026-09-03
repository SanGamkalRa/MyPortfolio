import { roles } from "@/lib/content";
import type { CSSProperties } from "react";

export default function Work() {
  return (
    <section className="section" id="work">
      <h2 className="section__title" data-reveal>
        Work
      </h2>

    {roles.map((role, i) => (
  <article
    className="role"
    key={`${role.company}-${role.dates}`}
    data-reveal
    style={{ "--i": i } as CSSProperties}
  >
          <div className="role__head">
            <div>
              <h3 className="role__title">{role.title}</h3>
              <p className="role__where">
                {role.company}, {role.location}
              </p>
            </div>
            <p
              className={role.current ? "role__dates role__now" : "role__dates"}
            >
              {role.dates}
            </p>
          </div>

          <ul className="role__points">
            {role.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}