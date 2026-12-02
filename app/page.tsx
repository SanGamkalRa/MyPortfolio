import Background from "@/components/Background";
import Banner from "@/components/Banner";
import Contact from "@/components/Contact";
import Projects from "@/components/Projects";
import Reveals from "@/components/Reveals";
import TopBar from "@/components/TopBar";
import Work from "@/components/Work";
import { profile } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Reveals />
      <TopBar />

      <main id="main">
        <Banner />
        <Work />
        <Projects />
        <Background />
        <Contact />
      </main>

      <footer className="footer">
        <div className="wrap">
          <p>
            Built with Next.js and TypeScript by {profile.name}. Source on{" "}
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            .
          </p>
        </div>
      </footer>
    </>
  );
}
