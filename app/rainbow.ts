// Rainbow accent text classes, in spectrum order. Full literal strings so
// Tailwind's scanner generates the utilities. Cycle with index % length for a
// subtle splash of colour across lists.
export const RAINBOW_TEXT = [
  "text-red",
  "text-orange",
  "text-yellow",
  "text-green",
  "text-cyan",
  "text-blue",
  "text-magenta",
  "text-pink",
] as const;

export function rainbow(i: number): string {
  return RAINBOW_TEXT[((i % RAINBOW_TEXT.length) + RAINBOW_TEXT.length) % RAINBOW_TEXT.length];
}
