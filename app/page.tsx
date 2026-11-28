import { CodingDashboard } from "@/components/coding-dashboard";
import { Header } from "@/components/header";
import { Education, Experience, Footer, Hero, Projects, Skills } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Experience />
        <Projects />
        <CodingDashboard />
        <Skills />
        <Education />
      </main>
      <Footer />
    </>
  );
}
