import { ledger, profile } from "@/lib/content";

export default function Banner() {
  return (
    <section id="top" className="hero">
      <div className="hero__copy">
        <p className="status">
          <span className="status__dot" aria-hidden="true" />
          {profile.location}
        </p>
        <h1 className="hero__title">{profile.name}</h1>
        <p className="hero__role">{profile.role}</p>
        <p className="hero__lede">{profile.intro}</p>
        <div className="hero__actions">
          <a className="btn btn--solid" href="#contact">
            Get in touch
          </a>
          <a className="btn btn--line" href="#projects">
            See my work
          </a>
        </div>
      </div>

      <div className="facts">
        <dl>
          <div className="facts__row">
            <dt>Based in</dt>
            <dd>{profile.location}</dd>
          </div>
          <div className="facts__row">
            <dt>Work rights</dt>
            <dd>{profile.availability}</dd>
          </div>
        </dl>
        <ul className="facts__ledger">
          {ledger.map((l) => (
            <li key={l.label}>
              <span className="facts__num">{l.value}</span>
              <span className="facts__cap">{l.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}