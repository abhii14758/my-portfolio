import { MotionConfig } from "framer-motion";
import { ArrowUp } from "lucide-react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Recognition from "./components/Recognition";
import Contact from "./components/Contact";
import { profile } from "./data/content";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-fg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Recognition />
        <Contact />
      </main>
      <footer className="border-t hairline">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-8 text-sm text-subtle sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}. Built with React, Tailwind and Framer Motion.</p>
          <a href="#top" className="group inline-flex items-center gap-1.5 hover:text-fg">
            Back to top <ArrowUp size={14} className="transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </footer>
    </MotionConfig>
  );
}
