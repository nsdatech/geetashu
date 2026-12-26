import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const db = vi.hoisted(() => ({
  configured: true,
  connect: vi.fn(async () => {}),
  create: vi.fn(async (doc: object) => doc),
  send: vi.fn(async (email: object) => ({ data: email, error: null })),
}));

vi.mock("@/lib/db", () => ({
  isDatabaseConfigured: () => db.configured,
  connectToDatabase: db.connect,
}));
vi.mock("@/models", () => ({
  CounterModel: {
    findOneAndUpdate: () => ({ lean: async () => ({ value: 1 }) }),
  },
  ProductModel: {
    find: () => ({
      lean: async () => [
        { _id: "p1", code: "GHD-1912", seriesName: "Diamond" },
      ],
    }),
  },
  QuoteRequestModel: { create: db.create },
}));
vi.mock("resend", () => ({
  Resend: class {
    emails = { send: db.send };
  },
}));

import { POST } from "./route";

const valid = {
  name: "Asha <b>Verma</b>",
  phone: "+91 98765 43210",
  city: "Meerut",
  requirementType: "office",
  items: [
    { code: "GHD-1912", qty: 10 },
    { code: "OLD-1", qty: 2 },
  ],
  consent: true,
  website: "",
};

let visitor = 0;
const post = (body: unknown, ip = `10.0.0.${++visitor}`) =>
  POST(
    new Request("http://localhost/api/quotes", {
      method: "POST",
      headers: { "x-real-ip": ip },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );

beforeEach(() => {
  db.configured = true;
  vi.clearAllMocks();
  vi.stubEnv("UPSTASH_REDIS_REST_URL", "");
  vi.stubEnv("RESEND_API_KEY", "test");
  vi.stubEnv("QUOTE_NOTIFY_EMAIL", "sales@example.com");
  vi.stubEnv("QUOTE_FROM_EMAIL", "web@example.com");
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("POST /api/quotes", () => {
  it("saves the request, emails sales and returns its number", async () => {
    const response = await post(valid);
    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({ number: 1001 });
    expect(db.create).toHaveBeenCalledWith(
      expect.objectContaining({
        number: 1001,
        phone: "9876543210",
        items: [
          { code: "GHD-1912", qty: 10, product: "p1" },
          { code: "OLD-1", qty: 2, product: undefined },
        ],
      }),
    );
    const email = db.send.mock.calls[0][0] as { html: string };
    expect(email.html).toContain("Asha &lt;b&gt;Verma&lt;/b&gt;");
    expect(email.html).toContain(
      '<td align="left">GHD-1912</td><td align="left">Diamond</td><td align="left">10</td>',
    );
  });

  it("still succeeds when the email fails or is not configured", async () => {
    db.send.mockRejectedValueOnce(new Error("down"));
    expect((await post(valid)).status).toBe(201);
    vi.stubEnv("RESEND_API_KEY", "");
    expect((await post(valid)).status).toBe(201);
    expect(db.send).toHaveBeenCalledTimes(1);
  });

  it("answers 503 without a database, and never leaks its errors", async () => {
    db.configured = false;
    expect((await post(valid)).status).toBe(503);

    db.configured = true;
    db.create.mockRejectedValueOnce(new Error("secret host for Asha"));
    const response = await post(valid);
    expect(response.status).toBe(503);
    expect(await response.text()).not.toContain("secret");
    expect(JSON.stringify(vi.mocked(console.error).mock.calls)).not.toContain(
      "Asha",
    );
  });

  it("rejects bad input, unreadable bodies and bots", async () => {
    const invalid = await post({ ...valid, phone: "123", consent: false });
    expect(invalid.status).toBe(422);
    expect((await invalid.json()).fields).toEqual(["phone", "consent"]);
    expect((await post("not json")).status).toBe(400);
    expect((await post("x".repeat(40_000))).status).toBe(400);
    expect((await post({ ...valid, website: "spam" })).status).toBe(400);
    expect(db.create).not.toHaveBeenCalled();
  });

  it("allows five requests per visitor, then answers 429", async () => {
    vi.useFakeTimers({ now: new Date("2027-01-01T00:01:00Z") });
    const statuses: number[] = [];
    for (let i = 0; i < 6; i++)
      statuses.push((await post(valid, "192.0.2.1")).status);
    expect(statuses).toEqual([201, 201, 201, 201, 201, 429]);
    expect((await post(valid, "192.0.2.2")).status).toBe(201);
    vi.useRealTimers();
  });
});
