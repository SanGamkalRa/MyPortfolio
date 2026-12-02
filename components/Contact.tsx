import { profile } from "@/lib/content";
import CopyEmail from "./CopyEmail";

export default function Contact() {
  return (
    <section id="contact" className="block block--last">
      <div className="wrap">
        <div className="contact" data-reveal>
          <div className="contact__copy">
            <h2 className="contact__title">Let’s talk about what you need built.</h2>
            <a className="contact__email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="contact__actions">
              <a className="btn btn--solid" href={`mailto:${profile.email}`}>
                Send an email
              </a>
              <CopyEmail email={profile.email} />
            </div>
            <ul className="contact__links">
              <li>
                <a href={`tel:${profile.phoneHref}`}>{profile.phone}</a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  {profile.linkedinLabel}
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  {profile.githubLabel}
                </a>
              </li>
              <li>
                <a href={profile.cv} download>
                  Download CV
                </a>
              </li>
            </ul>
          </div>

          <svg className="contact__art art-float" viewBox="0 0 120 90" aria-hidden="true">
            <rect x="8" y="14" width="104" height="66" rx="8" fill="#131d33" stroke="#2a3857" strokeWidth="2" />
            <path d="M10 20l50 36 50-36" fill="none" stroke="#5eead4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="100" cy="16" r="9" fill="#f2b705" />
          </svg>
        </div>
      </div>
    </section>
  );
}
