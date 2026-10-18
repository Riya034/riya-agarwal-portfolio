import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { CustomCursor } from "./components/CustomCursor";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Journey } from "./components/Journey";
import { LoadingScreen } from "./components/LoadingScreen";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { WhatIDo } from "./components/WhatIDo";
import { useIsDesktop } from "./hooks/useIsDesktop";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";

const LazyTechStack = lazy(() =>
  import("./components/TechStack").then((m) => ({ default: m.TechStack })),
);

function App() {
  const [loaded, setLoaded] = useState(false);
  const desktop = useIsDesktop();
  const reduced = usePrefersReducedMotion();

  const onLoadComplete = useCallback(() => setLoaded(true), []);

  useEffect(() => {
    document.body.classList.toggle("custom-cursor-active", desktop && !reduced);
    return () => document.body.classList.remove("custom-cursor-active");
  }, [desktop, reduced]);

  return (
    <>
      {!loaded && <LoadingScreen onComplete={onLoadComplete} />}
      <div className={`app ${loaded ? "app--ready" : ""}`}>
        {desktop && !reduced && <CustomCursor />}
        <Navbar />
        <main>
          <Hero />
          <About />
          <WhatIDo />
          <Projects />
          <Suspense fallback={<section className="section stack"><div className="container"><p className="section-label">Tech Stack</p></div></section>}>
            <LazyTechStack />
          </Suspense>
          <Journey />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
