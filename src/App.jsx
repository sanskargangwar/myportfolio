import { useState, useCallback } from "react";
import IntroAnimation from "./components/IntroAnimation";
import Navbar from "./components/Navbar";
import CustomCursor from "./components/CustomCursor";
import MusicPlayer from "./components/MusicPlayer";
import Home from "./sections/Home";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Education from "./sections/Education";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

const INTRO_KEY = "portfolio-intro-seen";

// Show the intro once per browser session, and never for visitors who prefer reduced motion.
function shouldSkipIntro() {
  try {
    return (
      sessionStorage.getItem(INTRO_KEY) === "1" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  } catch {
    return false;
  }
}

export default function App() {
  const [introDone, setIntroDone] = useState(shouldSkipIntro);

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* storage can be unavailable (private mode); the intro just replays next load */
    }
    setIntroDone(true);
  }, []);

  return (
    <div className="relative bg-black text-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10000] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-black"
      >
        Skip to content
      </a>

      <CustomCursor />
      <Navbar />
      <MusicPlayer />

      {/* Intro stays on top until it finishes (or is skipped) */}
      {!introDone && <IntroAnimation onFinish={finishIntro} />}

      <main id="main">
        <Home introDone={introDone} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
