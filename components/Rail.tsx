import { nav, profile } from "@/lib/content";

export default function Rail() {
  return (
    <header className="rail">
      <p className="rail__name">{profile.name}</p>
      <p className="rail__role">
        {profile.role}
        <br />
        {profile.location}
      </p>

      <nav className="rail__nav" aria-label="Sections">
        {nav.map((item) => (
          <a key={item.href} href={item.href} data-nav>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="rail__actions">
        <a className="rail__link" href={`mailto:${profile.email}`}>
          Email me
        </a>
        <a className="rail__link" href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a className="rail__link" href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
    </header>
  );
}