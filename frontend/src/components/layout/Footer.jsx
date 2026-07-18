import { Github, Mail } from "lucide-react";
import Logo from "../ui/Logo";
import { scrollToSection } from "../../utils/scrollToSection";

const FOOTER_LINKS = [
  { label: "Home", id: "hero" },
  { label: "About", id: "vision" },
  { label: "Features", id: "features" },
];

function Footer() {
  return (
    <footer id="footer" className="border-t border-base-border px-6 py-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            Breaking the Silence Through Artificial Intelligence — an
            AI-based Indian Sign Language interpretation system.
          </p>
        </div>

        <div className="flex gap-16">
          <div>
            <h4 className="font-display text-sm font-semibold text-ink-primary">
              Navigate
            </h4>
            <ul className="mt-4 space-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-sm text-ink-secondary transition-colors hover:text-ink-primary"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-ink-primary">
              Contact
            </h4>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href="mailto:hello@deaif.app"
                  className="flex items-center gap-2 text-sm text-ink-secondary transition-colors hover:text-ink-primary"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  hello@deaif.app
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center gap-2 text-sm text-ink-secondary transition-colors hover:text-ink-primary"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  Project repository
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl border-t border-base-border pt-6">
        <p className="text-xs text-ink-muted">
          © {new Date().getFullYear()} DeAIf. Built as an AI-based Deaf interpretation project.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
