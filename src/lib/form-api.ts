import type { z } from "zod";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/db";
import { isAllowed } from "@/lib/rate-limit";

const MAX_BODY = 32_000;
const UNAVAILABLE = "This form is not available right now.";

const fail = (status: number, error: string, extra?: object) =>
  Response.json({ error, ...extra }, { status });

async function readJson(request: Request): Promise<unknown> {
  if (Number(request.headers.get("content-length")) > MAX_BODY) return null;
  try {
    const text = await request.text();
    return text.length > MAX_BODY ? null : JSON.parse(text);
  } catch {
    return null;
  }
}

/** Errors can quote what the visitor typed, so only their type is logged. */
export function logFailure(what: string, error: unknown) {
  console.error(what, error instanceof Error ? error.name : "unknown error");
}

type FormOptions<S extends z.ZodType> = {
  /** Name for the rate limit and the log. */
  form: string;
  schema: S;
  /** Runs with an open connection; the result is the response body. */
  save: (data: z.output<S>) => Promise<object>;
};

/**
 * Shared path of the public forms: validate, honeypot, rate limit, save.
 * Success is only ever reported once the data is stored.
 */
export async function handleForm<S extends z.ZodType>(
  request: Request,
  { form, schema, save }: FormOptions<S>,
): Promise<Response> {
  const body = await readJson(request);
  if (typeof body !== "object" || body === null)
    return fail(400, "The request could not be read.");

  const parsed = schema.safeParse(body);
  if (!parsed.success)
    return fail(422, "Please check the form.", {
      fields: [
        ...new Set(parsed.error.issues.map((i) => String(i.path[0] ?? ""))),
      ],
    });

  // Not a fake success: browser autofill can fill this in for a real person.
  if ("website" in body && body.website)
    return fail(400, "The request could not be accepted.");

  if (!(await isAllowed(form, request.headers)))
    return Response.json(
      { error: "Too many requests. Please try again in 10 minutes." },
      { status: 429, headers: { "Retry-After": "600" } },
    );

  // TODO(env): needs MONGODB_URI. The forms offer a call or WhatsApp until then.
  if (!isDatabaseConfigured()) return fail(503, UNAVAILABLE);

  try {
    await connectToDatabase();
    return Response.json(await save(parsed.data), { status: 201 });
  } catch (error) {
    logFailure(`${form}: not saved`, error);
    return fail(503, UNAVAILABLE);
  }
}
