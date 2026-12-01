import { profile } from "@/lib/content";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <h2 className="contact__title">
          Let’s talk about what you need built.
        </h2>
        <a className="contact__email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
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
    </section>
  );
}
