import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Logo from "../ui/Logo";

/**
 * A lighter-weight header for in-app pages (currently just /translate).
 * Unlike the marketing Navbar (which scrolls to landing-page sections),
 * this only needs a way back to the landing page — so it stays simple
 * rather than reusing Navbar's section-link logic where it wouldn't apply.
 */
function DashboardHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-base-border bg-base/80 px-6 py-4 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link to="/">
          <Logo />
        </Link>

        <Link
          to="/"
          className="flex items-center gap-2 text-sm text-ink-secondary transition-colors hover:text-ink-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
      </div>
    </header>
  );
}

export default DashboardHeader;