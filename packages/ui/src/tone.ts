export type Tone = "up" | "down" | "neutral";

export const TONE_CLASS: Record<Tone, string> = {
  up: "text-up",
  down: "text-down",
  neutral: "text-tertiary",
};
