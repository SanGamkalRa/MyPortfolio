import type { CSSProperties } from "react";
import Ledger from "@/components/Ledger";
import { profile } from "@/lib/content";

export default function Banner() {
    const letters = Array.from(profile.name);

    return (
        <section className="banner">
            <div className="banner__inner">
                <p className="banner__eyebrow">
                    <span className="banner__dot" aria-hidden="true" />
                    {profile.availability}
                </p>

                {/* Split into letters so the name types itself in on load.
            aria-label keeps it as one word for screen readers. */}
                <h1 className="banner__name" aria-label={profile.name}>
                    {letters.map((letter, i) => (
                        <span
                            key={`${letter}-${i}`}
                            className="banner__letter"
                            style={{ "--i": i } as CSSProperties}
                            aria-hidden="true"
                        >
                            {letter === " " ? "\u00A0" : letter}
                        </span>
                    ))}
                </h1>

                <h2 className="banner__headline">
                    I build the software businesses run their day on.
                </h2>

                <p className="banner__intro">{profile.intro}</p>

                <div className="banner__actions">
                    <a className="btn btn--gold" href={profile.cv} download>
                        Download CV
                    </a>
                    <a
                        className="btn btn--ghost"
                        href={profile.linkedin}
                        target="_blank"
                        rel="noreferrer"
                    >
                        LinkedIn
                    </a>
                    <a
                        className="btn btn--ghost"
                        href={profile.github}
                        target="_blank"
                        rel="noreferrer"
                    >
                        GitHub
                    </a>
                </div>

                <Ledger />
            </div>

            <span className="banner__scroll" aria-hidden="true">
                <span className="banner__scrollLine" />
            </span>
        </section>
    );
}