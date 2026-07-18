import { AudioLines } from "lucide-react";

/**
 * DeAIf wordmark + icon, reused in the navbar and footer so the two
 * always stay visually in sync.
 */
function Logo({ className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2 font-display font-semibold tracking-tight ${className}`}>
      <AudioLines className="h-5 w-5 text-voice" strokeWidth={2.25} aria-hidden="true" />
      DeAIf
    </span>
  );
}

export default Logo;
