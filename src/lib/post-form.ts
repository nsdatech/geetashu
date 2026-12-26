import type { FieldValues, Resolver } from "react-hook-form";
import type { z } from "zod";

/** Browser side of the public forms; the server side is lib/form-api. */

type Schemas = typeof import("@/lib/schemas");

/** Zod loads on the first submit, not with the page. */
export function lazyResolver<Input extends FieldValues, Output>(
  pick: (schemas: Schemas) => z.ZodType<Output, Input>,
): Resolver<Input, unknown, Output> {
  return async (values, context, options) => {
    const [{ zodResolver }, schemas] = await Promise.all([
      import("@hookform/resolvers/zod"),
      import("@/lib/schemas"),
    ]);
    return zodResolver(pick(schemas))(values, context, options);
  };
}

/** `busy` is the rate limit; everything else is `failed`. */
export type SendError = "busy" | "failed";

/** Resolves with the saved record's data, or why it was not saved. */
export async function postForm<T>(
  url: string,
  body: object,
): Promise<{ data: T } | { error: SendError }> {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (response.ok) return { data: (await response.json()) as T };
    return { error: response.status === 429 ? "busy" : "failed" };
  } catch {
    return { error: "failed" }; // offline
  }
}
