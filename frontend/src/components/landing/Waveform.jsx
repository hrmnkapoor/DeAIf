/**
 * The page's signature visual: a row of thin bars that idle like an
 * audio waveform. It sits quietly behind the hero headline as a nod
 * to the product's core idea — silence being converted into voice.
 *
 * Deliberately restrained: low amplitude, slow, and only two colors
 * from the palette (signal blue fading into voice teal across the row).
 */
const BAR_COUNT = 40;

function Waveform({ className = "" }) {
  return (
    <div
      className={`flex items-center justify-center gap-[3px] ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: BAR_COUNT }).map((_, i) => {
        const progress = i / (BAR_COUNT - 1);
        // Interpolate color from signal blue to voice teal across the row.
        const color = progress < 0.5 ? "bg-signal/70" : "bg-voice/70";
        // Stagger the animation delay so bars don't pulse in unison —
        // reads as a gentle ripple rather than a strobe.
        const delay = `${(i % 8) * 0.12}s`;

        return (
          <span
            key={i}
            className={`w-[3px] rounded-full ${color} animate-waveform`}
            style={{
              height: "28px",
              animationDelay: delay,
            }}
          />
        );
      })}
    </div>
  );
}

export default Waveform;
