import { useState, useCallback } from "react";
import { Toaster } from "react-hot-toast";
import { HelmetProvider } from "react-helmet-async";
import { ThemeProvider } from "./context/ThemeContext";
import ErrorBoundary from "./components/ErrorBoundary";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";
import Cursor from "./components/Cursor";

import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import Achievements from "./components/Achievements";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [loading, setLoading] = useState(true);

  const handleLoaderComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <ErrorBoundary>
      <HelmetProvider>
        <ThemeProvider>
          {/* SEO Meta - Global */}
          <title>Ranjithkumar R | Full Stack Developer &amp; UI/UX Designer</title>

          {/* Toast notifications */}
          <Toaster position="top-right" />

          {/* Custom cursor (desktop only) */}
          <Cursor />

          {/* Loading screen */}
          {loading && <Loader onComplete={handleLoaderComplete} />}

          {!loading && (
            <div className="relative min-h-screen bg-[#0f172a] text-slate-100">
              {/* Scroll progress bar */}
              <ScrollProgress />

              {/* Navbar */}
              <Navbar />

              {/* Main content */}
              <main id="main-content" tabIndex={-1}>
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Experience />
                <Certifications />
                <Achievements />
                <Resume />
                <Contact />
              </main>

              <Footer />

              {/* Back to top FAB */}
              <BackToTop />
            </div>
          )}
        </ThemeProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
}

export default App;
