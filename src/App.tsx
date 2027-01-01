import { MotionConfig } from "motion/react";

import Footer from "./components/layout/Footer";
import Nav from "./components/layout/Nav";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import Hero from "./components/sections/Hero";
import Journey from "./components/sections/Journey";
import Marquee from "./components/sections/Marquee";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skills";
import ParticleField from "./components/background/ParticleField";
import CursorGlow from "./components/background/cursorGlow";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative overflow-x-clip bg-ink">
        <ParticleField />
        <CursorGlow />
        <Nav />
        <main className="relative z-10">
          <Hero />
          <Marquee />
          <About />
          <Skills />
          <Projects />
          <Journey />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
