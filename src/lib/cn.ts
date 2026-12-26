import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge our custom tokens, otherwise `text-h2 text-ink` looks
// like two colours and one of them is dropped.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "display",
        "h2",
        "h3",
        "stat",
        "eyebrow",
        "lead",
        "body",
        "ui",
        "small",
      ],
      radius: ["pill", "input", "thumb", "card", "panel"],
      shadow: ["book"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
