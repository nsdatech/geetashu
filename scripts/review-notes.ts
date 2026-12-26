/**
 * What was found when every clean crop was compared with its catalogue page.
 * Crops shared by two products and products without a crop are found by
 * build-products.ts, so they are not listed here.
 */
import type { BackType } from "@/lib/schemas";
import type { Entry } from "./catalogue";

const label = "The clean image still shows the printed code or name";

const labelled =
  "p008-02 p009-02 p026-02 p028-02 p046-01 p082-00 p082-01 p082-02 p082-03 p082-04 p082-05 p099-04 p100-01 p100-02 p101-01 p101-02 p102-00 p102-01 p102-02 p103-00 p103-02 p103-03 p104-00 p104-01 p104-02 p104-03 p106-00 p106-01 p106-02 p107-02 p107-03 p108-00 p108-01 p108-02 p108-03 p109-00 p109-01 p109-02 p110-00 p110-01 p110-04 p111-00 p111-01 p111-02 p111-03";

/** Problems with a main image, by crop file. */
export const cropProblems = new Map<string, string>([
  ...labelled.split(" ").map((c): [string, string] => [`${c}.jpg`, label]),
  ["p098-05.jpg", `${label} and part of the page tab`],
  ["p103-01.jpg", `${label} and a corner of the neighbouring sofa`],
  ["p059-00.jpg", "The top of the chair is cut off"],
  ["p060-00.jpg", "The top of the headrest is cut off"],
  ["p075-04.jpg", "Part of an inset photo shows in the image"],
]);

/** Insets left out: badly cut, marked, or not certain to be the same chair. */
export const skippedDetails = new Set([
  "p004-00.jpg",
  "p055-00.jpg",
  "p062-05.jpg",
]);

/** Codes copied as printed that look like misprints. */
export const codeQueries: Record<string, string> = {
  "GHD-2001": "Printed with D; the rest of the Platinum series uses P",
  "GMD-2002": "Printed with D; the rest of the Platinum series uses P",
  "GHD-2003": "Printed with D; the rest of the Platinum series uses P",
  "GPMT-6018": "Printed as “G PMT-6018”; the neighbouring codes start with GMT",
};

const nouns: Record<BackType, string> = {
  high: "high back chair",
  mid: "mid back chair",
  low: "low back chair",
  visitor: "visitor chair",
  stool: "stool",
  sofa: "sofa",
  lounge: "lounge chair",
  table: "table",
  desk: "desk",
  storage: "storage unit",
  other: "chair",
};

/** Only the ten seating ranges are called a "Series" in the catalogue. */
export function altFor(
  { code, name }: Pick<Entry, "code" | "name">,
  backType: BackType,
  seatingSeries?: string,
) {
  const item = `${code} ${name ?? nouns[backType]}`;
  return seatingSeries ? `${seatingSeries} Series ${item}` : item;
}
