import type { BackType, Product } from "@/lib/schemas";

/** One product as written in scripts/catalogue.txt. */
export type Entry = {
  series: string;
  page: number;
  code: string;
  /** File name such as "p009-01.jpg", or null when the catalogue crop is missing. */
  crop: string | null;
  details: string[];
  type?: BackType;
  position?: Product["position"];
  name?: string;
  size?: string;
};

const product =
  /([A-Z][A-Z0-9-]*)@(\d\d|-)((?:\+\d\d)*)(?:=([a-z]+))?(?:~([a-z-]+))?(?:\s+"([^"]+)")?(?:\s+\[([^\]]+)\])?/g;

export function parseCatalogue(text: string): Entry[] {
  const entries: Entry[] = [];
  let series = "";

  for (const [i, raw] of text.split("\n").entries()) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    if (line.startsWith("=")) {
      series = line.slice(1).trim();
      continue;
    }
    const [, pageText, rest] = line.match(/^(\d+):\s*(.+)$/) ?? [];
    // Anything the pattern does not consume is a typo, not something to skip.
    const leftover = rest?.replace(product, "").trim();
    if (!rest || !series || leftover) {
      throw new Error(
        `catalogue.txt:${i + 1}: cannot read "${leftover ?? line}"`,
      );
    }
    const page = Number(pageText);
    const file = (nn: string) => `p${String(page).padStart(3, "0")}-${nn}.jpg`;
    for (const m of rest.matchAll(product)) {
      entries.push({
        series,
        page,
        code: m[1],
        crop: m[2] === "-" ? null : file(m[2]),
        details: m[3].split("+").filter(Boolean).map(file),
        type: m[4] as BackType | undefined,
        position: m[5] as Product["position"],
        name: m[6],
        size: m[7],
      });
    }
  }
  return entries;
}

const seriesTypes: Record<string, BackType> = {
  training: "other",
  bistro: "other",
  lounge: "lounge",
  "center-tables": "table",
  "school-furniture": "desk",
  "office-almirahs": "storage",
  "visitor-chairs": "visitor",
  "office-tables": "table",
};
const letters: Record<string, BackType> = {
  H: "high",
  M: "mid",
  L: "low",
  V: "visitor",
};

/** Back type: written out, else fixed by the series, else the letter after G. */
export function backTypeOf({ type, series, code }: Entry): BackType {
  const result = type ?? seriesTypes[series] ?? letters[code[1]];
  if (!result) throw new Error(`${code}: no back type`);
  return result;
}

/** Crop boxes are measured on a 150 dpi page. */
const pageSize = { width: 1240, height: 1753 };

export function positionOf([
  x,
  y,
  width,
  height,
]: number[]): Product["position"] {
  const cx = (x + width / 2) / pageSize.width;
  const cy = (y + height / 2) / pageSize.height;
  const column = cx < 0.4 ? "left" : cx > 0.6 ? "right" : "middle";
  const row = cy < 0.42 ? "top" : cy > 0.62 ? "bottom" : "middle";
  if (row === "middle")
    return column === "middle" ? "middle" : `middle-${column}`;
  return `${row}-${column}`;
}
