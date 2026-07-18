import Navbar from "../components/layout/Navbar";
import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";
import HowItWorks from "../components/landing/HowItWorks";
import FutureVision from "../components/landing/FutureVision";
import Footer from "../components/layout/Footer";

/**
 * The DeAIf landing page (Phase 1).
 * Purely presentational — no backend calls, no AI logic. Sections are
 * assembled here in the order they appear on the page; each section
 * is its own component so they can be reordered, reused, or replaced
 * independently as the product grows.
 */
function Home() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <FutureVision />
      </main>
      <Footer />
    </div>
  );
}

export default Home;
