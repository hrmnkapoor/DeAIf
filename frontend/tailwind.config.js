/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Base surfaces — a near-black canvas, not pure #000, so text
        // and shadows have somewhere to breathe.
        base: {
          DEFAULT: "#08090C", // page background -> bg-base
          surface: "#12141B", // card / panel background -> bg-base-surface
          elevated: "#181B24", // hovered / elevated panel background -> bg-base-elevated
          border: "#22252E", // hairline borders -> border-base-border
        },
        // Text
        ink: {
          primary: "#F3F4F6",   // text-ink-primary
          secondary: "#9AA0AC", // text-ink-secondary
          muted: "#5B616D",     // text-ink-muted
        },
        // Two brand accents, used deliberately rather than everywhere:
        // "signal" = the AI/vision side, "voice" = the sound/speech side.
        signal: {
          DEFAULT: "#5B7FFF", // bg-signal / text-signal
          dim: "#3A4A99",
        },
        voice: {
          DEFAULT: "#2FE6C4", // bg-voice / text-voice
          dim: "#1F8F7C",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      keyframes: {
        // Gentle idle pulse used only by the hero waveform signature —
        // deliberately slow and low-amplitude so it reads as "ambient",
        // not attention-grabbing.
        waveform: {
          "0%, 100%": { transform: "scaleY(0.4)" },
          "50%": { transform: "scaleY(1)" },
        },
      },
      animation: {
        waveform: "waveform 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};