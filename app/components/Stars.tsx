import type { CSSProperties } from "react";

// Small deterministic PRNG so the star layout is stable across renders.
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const COLORS = [
  "var(--color-red)",
  "var(--color-orange)",
  "var(--color-yellow)",
  "var(--color-green)",
  "var(--color-cyan)",
  "var(--color-blue)",
  "var(--color-magenta)",
  "var(--color-pink)",
];

const rand = mulberry32(20181130);

const STARS = Array.from({ length: 48 }, () => ({
  top: rand() * 100,
  left: rand() * 100,
  size: 8 + rand() * 16,
  color: COLORS[Math.floor(rand() * COLORS.length)],
  dur: 3 + rand() * 5,
  delay: rand() * 6,
}));

// A simple four-point sparkle.
const STAR_PATH = "M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4Z";

export default function Stars() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {STARS.map((s, i) => {
        const style: CSSProperties = {
          position: "absolute",
          top: `${s.top}%`,
          left: `${s.left}%`,
          width: `${s.size}px`,
          height: `${s.size}px`,
          color: s.color,
          animationDuration: `${s.dur}s`,
          animationDelay: `${s.delay}s`,
        };
        return (
          <svg
            key={i}
            className="star"
            viewBox="0 0 24 24"
            fill="currentColor"
            style={style}
          >
            <path d={STAR_PATH} />
          </svg>
        );
      })}
    </div>
  );
}
