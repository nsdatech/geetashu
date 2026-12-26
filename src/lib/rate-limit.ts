import { createHash } from "node:crypto";

const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;

/** Fallback counters: one server instance only, cleared when a window ends. */
const memory = { window: 0, hits: new Map<string, number>() };

function countInMemory(key: string, window: number) {
  if (memory.window !== window) {
    memory.window = window;
    memory.hits.clear();
  }
  const hits = (memory.hits.get(key) ?? 0) + 1;
  memory.hits.set(key, hits);
  return hits;
}

/** TODO(env): set UPSTASH_REDIS_REST_URL and _TOKEN to share counts between instances. */
async function countInUpstash(key: string) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  try {
    const response = await fetch(`${url.replace(/\/+$/, "")}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify([
        ["INCR", key],
        ["PEXPIRE", key, WINDOW_MS],
      ]),
      signal: AbortSignal.timeout(1500),
    });
    if (!response.ok) return null;
    const [first] = (await response.json()) as { result?: unknown }[];
    return typeof first?.result === "number" ? first.result : null;
  } catch {
    return null; // unreachable: count in memory instead
  }
}

/** The proxy (Vercel) sets these headers; a client cannot override them there. */
function clientIp(headers: Headers) {
  return (
    headers.get("x-real-ip") ??
    headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    "unknown"
  );
}

/** Counts a request: 5 per 10 minutes for each form and IP. Only a hash of the IP is kept. */
export async function isAllowed(form: string, headers: Headers) {
  const window = Math.floor(Date.now() / WINDOW_MS);
  const ip = createHash("sha256").update(clientIp(headers)).digest("hex");
  const key = `rl:${form}:${ip.slice(0, 32)}:${window}`;
  const hits = (await countInUpstash(key)) ?? countInMemory(key, window);
  return hits <= LIMIT;
}
