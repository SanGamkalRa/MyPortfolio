import { education, skills } from "@/lib/content";
import type { CSSProperties } from "react";

export default function Background() {
  return (
    <>
      <section className="section" id="skills">
        <h2 className="section__title" data-reveal>
          Skills
        </h2>

        <div className="skills">
          {skills.map((set, i) => (
            <div
              className="skills__set"
              key={set.group}
              data-reveal
              style={{ "--i": i } as CSSProperties}
            >
              <h3 className="skills__group">{set.group}</h3>
              <p className="skills__items">{set.items.join(", ")}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="education">
        <h2 className="section__title" data-reveal>
          Study
        </h2>

        {education.map((entry, i) => (
          <div
            className="study"
            key={entry.qualification}
            data-reveal
            style={{ "--i": i } as CSSProperties}
          >
            <div>
              <h3 className="study__qual">{entry.qualification}</h3>
              <p className="study__where">
                {entry.institution}, {entry.location}
              </p>
            </div>
            <p className="study__dates">{entry.dates}</p>
          </div>
        ))}
      </section>
    </>
  );
}