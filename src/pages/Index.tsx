import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Differentiators from "@/components/portfolio/Differentiators";
import Projects from "@/components/portfolio/Projects";
import Skills from "@/components/portfolio/Skills";
import Stats from "@/components/portfolio/Stats";
import Experience from "@/components/portfolio/Experience";
import Writing from "@/components/portfolio/Writing";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";
import SkipLink from "@/components/skip-link";
import CursorGlow from "@/components/cursor-glow";

const Index = () => (
  <div className="min-h-screen text-foreground">
    <CursorGlow />
    <div className="cursor-glow-content">
      <SkipLink />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Differentiators />
        <Projects />
        <Skills />
        <Stats />
        <Experience />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </div>
  </div>
);

export default Index;