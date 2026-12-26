import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";
import {
  backTypes,
  cataloguePositions,
  messageStatuses,
  quoteStatuses,
  requirementTypes,
  seriesCategories,
  timelines,
} from "@/lib/schemas";

/** Mongoose models for SPEC.md §3. Shapes mirror the Zod schemas in lib/schemas. */

const text = { type: String, required: true, trim: true } as const;
const unique = { ...text, unique: true } as const;
const content = {
  order: { type: Number, default: 0 },
  isPublished: { type: Boolean, default: true, index: true },
} as const;
const options = { timestamps: true } as const;
const ref = (model: string) =>
  ({ type: Schema.Types.ObjectId, ref: model, required: true }) as const;

const seriesDefinition = new Schema(
  {
    slug: unique,
    name: text,
    number: { type: Number, min: 1, max: 10 },
    category: { type: String, enum: seriesCategories, required: true },
    positioning: text,
    headline: String,
    intro: String,
    codeRange: String,
    heroImage: String,
    cardImage: text,
    catalogPages: { type: [Number], required: true },
    ...content,
  },
  options,
);

const productDefinition = new Schema(
  {
    code: unique,
    slug: unique,
    name: String,
    series: { ...ref("Series"), index: true },
    /** Copy of the series name: a text index cannot follow a reference. */
    seriesName: text,
    backType: { type: String, enum: backTypes, required: true },
    seats: Number,
    images: [
      {
        _id: false,
        src: text,
        alt: text,
        kind: {
          type: String,
          enum: ["main", "detail", "lifestyle"],
          default: "main",
        },
      },
    ],
    catalogPage: { type: Number, required: true },
    position: { type: String, enum: cataloguePositions },
    spaces: { type: [String], index: true },
    shortDescription: String,
    specs: {
      type: [{ _id: false, label: text, value: text }],
      default: undefined,
    },
    colours: { type: [String], default: undefined },
    featured: { type: Boolean, default: false },
    needsReview: { type: Boolean, default: true, index: true },
    reviewNote: String,
    ...content,
  },
  options,
);
productDefinition.index({ code: "text", seriesName: "text", backType: "text" });

const spaceDefinition = new Schema(
  {
    slug: unique,
    name: text,
    line: text,
    image: text,
    recommendedSeries: [{ type: Schema.Types.ObjectId, ref: "Series" }],
    ...content,
  },
  options,
);

const settingsDefinition = new Schema(
  {
    /** Always "site", so there is only ever one document. */
    key: { type: String, default: "site", unique: true },
    phones: { type: [String], required: true },
    whatsapp: { type: String, default: null },
    email: text,
    address: { lines: { type: [String], required: true } },
    mapUrl: { type: String, default: null },
    hours: { type: String, default: null },
    instagram: text,
    gemUrl: { type: String, default: null },
    catalogueUrl: { type: String, default: null },
    stats: [{ _id: false, value: text, label: text }],
  },
  options,
);

/** Running numbers, e.g. the last quote request number. */
const counterDefinition = new Schema({
  _id: { type: String, required: true },
  value: { type: Number, default: 0 },
});

const quoteDefinition = new Schema(
  {
    /** Shown to the customer as "#1001". */
    number: { type: Number, required: true, unique: true },
    name: text,
    phone: text,
    email: String,
    company: String,
    city: text,
    requirementType: { type: String, enum: requirementTypes, required: true },
    timeline: { type: String, enum: timelines },
    items: [
      {
        _id: false,
        /** Missing when a listed model has since left the catalogue. */
        product: { type: Schema.Types.ObjectId, ref: "Product" },
        code: text,
        qty: { type: Number, required: true, min: 1 },
      },
    ],
    message: String,
    consent: { type: Boolean, required: true },
    status: { type: String, enum: quoteStatuses, default: "new", index: true },
    notes: String,
    source: String,
    utm: { type: Map, of: String },
  },
  options,
);

const contactDefinition = new Schema(
  {
    name: text,
    phone: text,
    email: String,
    message: text,
    consent: { type: Boolean, required: true },
    status: { type: String, enum: messageStatuses, default: "new" },
  },
  options,
);

const catalogueLeadDefinition = new Schema(
  {
    name: String,
    phone: String,
    consent: Boolean,
    downloadedAt: { type: Date, default: Date.now },
  },
  options,
);

const adminUserDefinition = new Schema(
  {
    email: { ...unique, lowercase: true },
    passwordHash: { type: String, required: true, select: false },
    name: text,
    role: { type: String, default: "admin" },
  },
  options,
);

/** Reuses the compiled model: dev reloads would otherwise compile it twice. */
function model<S extends Schema>(name: string, definition: S) {
  return (mongoose.models[name] ?? mongoose.model(name, definition)) as Model<
    InferSchemaType<S>
  >;
}

export const SeriesModel = model("Series", seriesDefinition);
export const ProductModel = model("Product", productDefinition);
export const SpaceModel = model("Space", spaceDefinition);
export const SiteSettingsModel = model("SiteSettings", settingsDefinition);
export const CounterModel = model("Counter", counterDefinition);
export const QuoteRequestModel = model("QuoteRequest", quoteDefinition);
export const ContactMessageModel = model("ContactMessage", contactDefinition);
export const CatalogueLeadModel = model(
  "CatalogueLead",
  catalogueLeadDefinition,
);
export const AdminUserModel = model("AdminUser", adminUserDefinition);
