import { z } from "zod";

/** Zod schemas for SPEC.md §3. Seed files, queries and form APIs all use these. */

export const seriesCategories = [
  "seating",
  "tables",
  "school",
  "storage",
  "visitor",
] as const;

export const backTypes = [
  "high",
  "mid",
  "low",
  "visitor",
  "stool",
  "sofa",
  "lounge",
  "table",
  "desk",
  "storage",
  "other",
] as const;

export const cataloguePositions = [
  "top-left",
  "top-middle",
  "top-right",
  "middle-left",
  "middle",
  "middle-right",
  "bottom-left",
  "bottom-middle",
  "bottom-right",
] as const;

const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);
const imagePath = z.string().startsWith("/images/");
const page = z.number().int().min(1).max(114);

export const seriesSchema = z.object({
  slug,
  name: z.string().min(1),
  /** 1–10 for the seating series; the other categories are not numbered. */
  number: z.number().int().min(1).max(10).optional(),
  category: z.enum(seriesCategories),
  positioning: z.string().min(1),
  headline: z.string().optional(),
  intro: z.string().optional(),
  codeRange: z.string().optional(),
  heroImage: imagePath.optional(),
  cardImage: imagePath,
  catalogPages: z.tuple([page, page]),
  order: z.number().int(),
  isPublished: z.boolean(),
});

export const productImageSchema = z.object({
  src: imagePath,
  alt: z.string().min(1),
  kind: z.enum(["main", "detail", "lifestyle"]),
});

export const productSchema = z.object({
  /** Exactly as printed in the catalogue. */
  code: z.string().min(1),
  slug,
  /** Printed product name, for the few items that have one. */
  name: z.string().optional(),
  /** Series slug. MongoDB stores an ObjectId; lib/queries maps it back. */
  series: slug,
  backType: z.enum(backTypes),
  seats: z.number().int().positive().optional(),
  images: z.array(productImageSchema),
  catalogPage: page,
  position: z.enum(cataloguePositions).optional(),
  spaces: z.array(slug),
  shortDescription: z.string().optional(),
  specs: z.array(z.object({ label: z.string(), value: z.string() })).optional(),
  colours: z.array(z.string()).optional(),
  featured: z.boolean(),
  /** True until a person has confirmed the code and the image. */
  needsReview: z.boolean(),
  reviewNote: z.string().optional(),
  order: z.number().int(),
  isPublished: z.boolean(),
});

export const spaceSchema = z.object({
  slug,
  name: z.string().min(1),
  line: z.string().min(1),
  image: imagePath,
  /** Series slugs, best match first. */
  recommendedSeries: z.array(slug),
  order: z.number().int(),
  isPublished: z.boolean(),
});

export const settingsSchema = z.object({
  phones: z.array(z.string()).min(1),
  whatsapp: z.string().nullable(),
  /** "TODO_VERIFY" until the client confirms it: never show that value. */
  email: z.union([z.email(), z.literal("TODO_VERIFY")]),
  address: z.object({ lines: z.array(z.string()).min(1) }),
  mapUrl: z.url().nullable(),
  hours: z.string().nullable(),
  instagram: z.string(),
  gemUrl: z.url().nullable(),
  catalogueUrl: z.string().nullable(),
  stats: z.array(z.object({ value: z.string(), label: z.string() })),
});

export type Series = z.infer<typeof seriesSchema>;
export type Product = z.infer<typeof productSchema>;
export type Space = z.infer<typeof spaceSchema>;
export type SiteSettings = z.infer<typeof settingsSchema>;
export type BackType = (typeof backTypes)[number];

/* ---------- Enquiries (public forms) ---------- */

export const requirementTypes = [
  "office",
  "institution",
  "government-gem",
  "architect-designer",
  "dealer",
  "home",
] as const;
export const timelines = ["immediate", "1-3-months", "later"] as const;
export const quoteStatuses = [
  "new",
  "contacted",
  "quoted",
  "won",
  "lost",
] as const;
export const messageStatuses = ["new", "contacted", "closed"] as const;

/** Accepts "+91 98765 43210", "098765 43210" or "9876543210"; stores 10 digits. */
export const indianMobile = z
  .string()
  .transform((value) =>
    value.replace(/[\s()-]/g, "").replace(/^(\+?91|0)(?=\d{10}$)/, ""),
  )
  .pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a 10-digit mobile number"));

/** Empty inputs arrive as "", which means "not given". */
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .transform((value) => value || undefined)
    .optional();
const optionalEmail = z
  .union([z.literal(""), z.email("Enter a valid email address")])
  .transform((value) => value || undefined)
  .optional();
const personName = z.string().trim().min(2, "Enter your name").max(80);
const consent = z.literal(true, "Please agree so we can contact you");

export const quoteRequestSchema = z.object({
  name: personName,
  phone: indianMobile,
  email: optionalEmail,
  company: optionalText(120),
  city: z.string().trim().min(2, "Enter your city").max(80),
  requirementType: z.enum(requirementTypes, "Choose a requirement"),
  timeline: z.enum(timelines).optional(),
  items: z
    .array(
      z.object({
        code: z.string().min(1).max(40),
        qty: z.number().int().min(1).max(9999),
      }),
    )
    .max(100),
  message: optionalText(2000),
  consent,
  source: optionalText(200),
  utm: z.record(z.string().max(40), z.string().max(200)).optional(),
});

export const contactMessageSchema = z.object({
  name: personName,
  phone: indianMobile,
  email: optionalEmail,
  message: z.string().trim().min(5, "Tell us what you need").max(2000),
  consent,
});

/** Both fields are optional, but a number may only be kept with consent. */
export const catalogueLeadSchema = z
  .object({
    name: optionalText(80),
    phone: z
      .union([z.literal("").transform(() => undefined), indianMobile])
      .optional(),
    consent: z.boolean().optional(),
  })
  .refine(({ phone, consent }) => !phone || consent, {
    path: ["consent"],
    message: "Please agree, or leave the number empty",
  });

export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;
export type ContactMessageInput = z.infer<typeof contactMessageSchema>;
export type CatalogueLeadInput = z.infer<typeof catalogueLeadSchema>;
