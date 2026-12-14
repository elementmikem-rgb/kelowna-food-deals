import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { guardBrowserTask, isPlaywrightInternalError } from "./browser-guard";

const upsert = vi.hoisted(() => ({ logScrapeRun: vi.fn(), getLastContentHash: vi.fn(), markVenueStillCurrent: vi.fn(), hasFreshMenuItems: vi.fn() }));
vi.mock("@/db", () => ({ db: {}, regions: {} }));
vi.mock("./upsert", () => upsert);
vi.mock("./fetch", () => ({
  withScheme: (u: string) => u,
  fetchAndExtractText: vi.fn(async () => ({ ok: true, text: "Happy hour 3 to 5", tokensUsed: 0 })),
  fetchAndExtractTextViaBrowser: vi.fn(),
}));

const chromium = [
  process.env.CHROMIUM_PATH,
  "/usr/bin/chromium-browser",
  "/usr/bin/chromium",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
].find((p) => !!p && existsSync(p));

describe("a Playwright crash on one site", () => {
  // Real browser, real Playwright assertion, own process: see browser-crash.fixture.ts.
  it.skipIf(!chromium)(
    "fails that site only and reads the next one",
    async () => {
      const { code, stdout, stderr } = await new Promise<{ code: number; stdout: string; stderr: string }>((resolve) => {
        execFile(
          process.execPath,
          ["--import", "tsx", "cron/browser-crash.fixture.ts"],
          // A database address that goes nowhere: the fixture must never reach real data.
          { env: { ...process.env, CHROMIUM_PATH: chromium, DATABASE_URL: "postgres://none:none@127.0.0.1:1/none" }, timeout: 90_000 },
          (err, out, errOut) => resolve({ code: err ? Number(err.code ?? -1) : 0, stdout: out, stderr: errOut })
        );
      });
      expect(stderr).toContain("_CRSession._onMessage");
      expect(code).toBe(0);
      expect(stdout).toContain('RESULT /broken {"ok":false,"error":"browser crashed: Assertion error"}');
      expect(stdout).toMatch(/RESULT \/fine \{"ok":true,"text":"Happy hour at \/fine/);
    },
    100_000
  );

  it("does not treat errors thrown by our own code as Playwright's", () => {
    const ours = new Error("boom");
    ours.stack = "Error: boom\n    at run (/app/cron/index.ts:1:1)\n    at x (/app/node_modules/playwright-core/lib/coreBundle.js:1:1)";
    expect(isPlaywrightInternalError(ours)).toBe(false);
    expect(isPlaywrightInternalError("boom")).toBe(false);
  });

  it("gives up on a browser task that never settles", async () => {
    await expect(guardBrowserTask(new Promise(() => {}), 10)).rejects.toThrow("timed out after 10ms");
  });
});

describe("fetchVenueOrSkip", () => {
  const venue = { id: 7, name: "The Black Goose", website: "https://example.com", menuUrl: null, sourceUrls: [], requiresBrowser: false, claimedAt: null };

  it("logs a venue whose fetch throws and returns instead of throwing", async () => {
    const { fetchVenueOrSkip } = await import("./index");
    upsert.getLastContentHash.mockRejectedValueOnce(new Error("kaboom"));
    await expect(fetchVenueOrSkip(venue, 1)).resolves.toEqual({ kind: "logged", tokensUsed: 0, error: "kaboom" });
    expect(upsert.logScrapeRun).toHaveBeenCalledWith(expect.objectContaining({ venueId: 7, contentHash: null, error: "fetch failed: kaboom" }));
  });

  it("still returns when logging the skip fails too", async () => {
    const { fetchVenueOrSkip } = await import("./index");
    upsert.getLastContentHash.mockRejectedValueOnce(new Error("kaboom"));
    upsert.logScrapeRun.mockRejectedValueOnce(new Error("db down"));
    await expect(fetchVenueOrSkip(venue, 1)).resolves.toMatchObject({ kind: "logged", error: "kaboom" });
  });
});
