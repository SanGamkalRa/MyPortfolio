import Background from "@/components/Background";
import Banner from "@/components/Banner";
import Contact from "@/components/Contact";
import Projects from "@/components/Projects";
import Rail from "@/components/Rail";
import ScrollEffects from "@/components/ScrollEffects";
import Work from "@/components/Work";
import { profile } from "@/lib/content";

export default function Home() {
  return (
    <>
      <ScrollEffects />
      <Banner />

      <div className="shell">
        <Rail />

        <main id="main">
          <Work />
          <Projects />
          <Background />
          <Contact />

          <footer className="footer">
            <p>
              Built with Next.js and TypeScript by {profile.name}. Source on{" "}
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              .
            </p>
          </footer>
        </main>
      </div>
    </>
  );
}