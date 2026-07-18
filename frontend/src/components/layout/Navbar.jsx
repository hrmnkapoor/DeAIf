import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "../ui/Logo";
import Button from "../ui/Button";
import { scrollToSection } from "../../utils/scrollToSection";

// Nav links map a visible label to the section id it scrolls to.
// "About" points at the Future Vision section, and "Contact" points at
// the footer, since this is a single-page layout with no separate
// routes yet.
const NAV_LINKS = [
  { label: "Home", id: "hero" },
  { label: "About", id: "vision" },
  { label: "Features", id: "features" },
  { label: "Contact", id: "footer" },
];

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Toggle a subtle glass background once the user scrolls past the
  // very top of the page, so the navbar doesn't compete with the hero.
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function handleNavClick(id) {
    setIsMobileMenuOpen(false);
    scrollToSection(id);
  }

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-colors duration-300 ${
        isScrolled
          ? "bg-base/80 backdrop-blur-md border-b border-base-border"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <button onClick={() => handleNavClick("hero")} aria-label="Go to top">
          <Logo />
        </button>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => handleNavClick(link.id)}
                className="text-sm text-ink-secondary transition-colors hover:text-ink-primary"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button variant="primary" onClick={() => handleNavClick("hero")}>
            Start Translating
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="text-ink-primary md:hidden"
          onClick={() => setIsMobileMenuOpen((open) => !open)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu panel */}
      {isMobileMenuOpen && (
        <div className="border-t border-base-border bg-base/95 backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-1 px-6 py-4">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleNavClick(link.id)}
                  className="w-full py-2 text-left text-sm text-ink-secondary transition-colors hover:text-ink-primary"
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li className="pt-2">
              <Button
                variant="primary"
                className="w-full"
                onClick={() => handleNavClick("hero")}
              >
                Start Translating
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

export default Navbar;
