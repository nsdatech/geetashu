import type { Product } from "@/lib/schemas";

/**
 * Which "Shop by space" pages a product belongs to, from its series and type.
 * Applied when src/data/products.json is built; the admin can change the result
 * for a single product.
 */
export function spacesFor({
  series,
  backType,
  name = "",
}: Pick<Product, "series" | "backType" | "name">): string[] {
  if (backType === "visitor") return ["meeting-visitor"];

  switch (series) {
    case "diamond":
    case "platinum":
    case "gold":
      return ["executive-cabins"];
    case "silver":
      return ["workstations"];
    case "ergo":
    case "task-ergo":
      return ["workstations", "home-office"];
    case "divinity":
      return ["meeting-visitor"];
    case "training":
      return ["training-education"];
    case "school-furniture":
      return backType === "desk" ? ["training-education"] : [];
    case "bistro":
    case "lounge":
    case "center-tables":
      return ["cafeteria-lounge"];
    case "office-tables":
      if (/teacher|library/i.test(name)) return ["training-education"];
      if (/reception/i.test(name)) return ["meeting-visitor"];
      if (/executive/i.test(name)) return ["executive-cabins"];
      return ["workstations"];
    case "office-almirahs":
      return ["workstations"];
    default:
      return [];
  }
}
