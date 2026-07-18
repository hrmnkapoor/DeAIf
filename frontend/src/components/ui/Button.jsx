/**
 * Shared button styles so every call-to-action across the page (navbar,
 * hero, footer) looks and behaves identically. Two variants only —
 * this page never needs a third.
 */
const VARIANTS = {
  primary:
    "bg-signal text-white hover:bg-signal/90 shadow-[0_0_0_1px_rgba(91,127,255,0.4)]",
  secondary:
    "bg-transparent text-ink-primary border border-base-border hover:border-ink-secondary",
};

function Button({ variant = "primary", className = "", children, ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5
        text-sm font-medium font-body transition-all duration-200
        hover:scale-[1.03] active:scale-[0.98]
        ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
