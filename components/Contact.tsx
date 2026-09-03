import { profile } from "@/lib/content";

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="contact" data-reveal>
        <h2 className="contact__title">Contact</h2>

        <p className="contact__lede">
          I am in Hamilton and open to full time work across New Zealand, on
          site or remote. Email is the quickest way to reach me.
        </p>

        <div className="contact__list">
          <a href={`mailto:${profile.email}`}>
            <span>Email</span>
            {profile.email}
          </a>
          <a href={`tel:${profile.phoneHref}`}>
            <span>Phone</span>
            {profile.phone}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <span>LinkedIn</span>
            {profile.linkedinLabel}
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            <span>GitHub</span>
            {profile.githubLabel}
          </a>
        </div>
      </div>
    </section>
  );
}