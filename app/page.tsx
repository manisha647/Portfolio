import GridBackground from "@/components/layout/GridBackground";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import BottomNav from "@/components/layout/BottomNav";

export default function Home() {
  return (
    <>
      <GridBackground />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Services />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <BottomNav />
    </>
  );
}