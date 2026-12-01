import { nav, profile } from "@/lib/content";

export default function TopBar() {
  return (
    <header className="top">
      <div className="top__in">
        <a className="top__brand" href="#top">
          {profile.name}
        </a>
        <nav className="top__nav" aria-label="Sections">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--solid btn--sm" href={profile.cv} download>
          Download CV
        </a>
      </div>
    </header>
  );
}