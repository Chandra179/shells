import { afterEach, expect, it, vi } from "vitest";
import { loadDemo } from "./client";
import { demo } from "../data/demo";

vi.mock("@env", () => ({ API_BASE_URL: "http://localhost:8080" }));

afterEach(() => {
  vi.unstubAllGlobals();
});

it("loads all eight resources using only GET requests", async () => {
  const responses: Record<string, unknown> = {
    "/api/v1/me": demo.user,
    "/api/v1/account": demo.account,
    "/api/v1/transactions": demo.transactions,
    "/api/v1/pockets": demo.pockets,
    "/api/v1/beneficiaries": demo.beneficiaries,
    "/api/v1/funding-sources": demo.fundingSources,
    "/api/v1/cards": demo.cards,
    "/api/v1/notifications": demo.notifications,
  };
  const fetch = vi.fn(async (url: string) => Response.json(responses[new URL(url).pathname]));
  vi.stubGlobal("fetch", fetch);

  expect(await loadDemo()).toEqual(demo);
  expect(fetch).toHaveBeenCalledTimes(8);
  for (const path of Object.keys(responses)) {
    expect(fetch).toHaveBeenCalledWith("http://localhost:8080" + path);
  }
});

it("rejects a partial load so the app can retry", async () => {
  vi.stubGlobal("fetch", vi.fn(async (url: string) =>
    url.endsWith("/pockets") ? new Response(null, { status: 503 }) : Response.json([])
  ));
  await expect(loadDemo()).rejects.toThrow("GET pockets returned 503");
});
