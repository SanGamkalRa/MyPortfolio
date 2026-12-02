import { ledger, profile } from "@/lib/content";
import CountUp from "./CountUp";
import DevIllustration from "./DevIllustration";
import Typewriter from "./Typewriter";

const WORDS = [
  "ERP systems",
  "mobile apps",
  "merchant platforms",
  "field service tools",
];

const d = (s: number) => ({ animationDelay: `${s}s` });

export default function Banner() {
  const first = profile.name.split(" ")[0];

  return (
    <section id="top" className="hero">
      <div className="hero__copy">
        <p className="pill rise" style={d(0.05)}>
          <span className="pill__dot" aria-hidden="true" />
          {profile.role} in {profile.location}
        </p>
        <h1 className="hero__title rise" style={d(0.15)}>
          Hi, I’m {first}.
        </h1>
        <p className="hero__line rise" style={d(0.25)}>
          I build <Typewriter words={WORDS} />
        </p>
        <p className="hero__lede rise" style={d(0.35)}>
          {profile.intro}
        </p>
        <div className="hero__actions rise" style={d(0.45)}>
          <a className="btn btn--solid" href="#projects">
            View projects
          </a>
          <a className="btn btn--line" href="#contact">
            Get in touch
          </a>
        </div>

        <ul className="stats rise" style={d(0.55)}>
          {ledger.map((l) => (
            <li key={l.label}>
              <span className="stats__num">
                <CountUp value={l.value} />
              </span>
              <span className="stats__label">{l.label}</span>
            </li>
          ))}
        </ul>
        <p className="hero__note rise" style={d(0.65)}>
          {profile.availability}
        </p>
      </div>

      <div className="hero__art rise" style={d(0.3)}>
        <DevIllustration />
      </div>
    </section>
  );
}
