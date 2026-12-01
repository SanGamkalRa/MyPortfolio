import { education, skills } from "@/lib/content";

export default function Background() {
  return (
    <section id="skills" className="block">
      <div className="wrap split">
        <h2 className="split__title">Skills and study</h2>
        <div className="split__body">
          <div className="toolbox">
            {skills.map((s) => (
              <div key={s.group}>
                <h3 className="toolbox__group">{s.group}</h3>
                <ul className="chips">
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="study">
            {education.map((e) => (
              <div className="study__row" key={e.qualification}>
                <div>
                  <h3 className="study__qual">{e.qualification}</h3>
                  <p className="study__school">
                    {e.institution}, {e.location}
                  </p>
                </div>
                <p className="study__dates">{e.dates}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
