export type AccentPart = { text: string; accent: boolean };

/**
 * Splits heading copy into lines and accent runs, so headings can live as plain
 * strings in data: "Ten collections.\nOne standard of *comfort.*"
 */
export function parseAccent(input: string): AccentPart[][] {
  return input.split("\n").map((line) =>
    line
      .split(/(\*[^*]+\*)/)
      .filter(Boolean)
      .map((part) =>
        part.length > 2 && part.startsWith("*") && part.endsWith("*")
          ? { text: part.slice(1, -1), accent: true }
          : { text: part, accent: false },
      ),
  );
}
