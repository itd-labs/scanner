import { readFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";

import { scanSite } from "../src/scanner.js";
import type { ScannerConfig } from "../src/types.js";

const OUTPUT = `.tmp/scanner-test-${process.pid}`;
const CONFIG: ScannerConfig = {
  name: "ITD",
  target: "https://example.test/",
  output: OUTPUT,
  requestTimeoutMs: 1_000,
  retries: 0,
  maxResources: 10,
  maxResourceBytes: 10_000,
  maxTotalBytes: 50_000,
  userAgent: "itd-scanner-test",
};

afterEach(async () => {
  vi.unstubAllGlobals();
  await rm(OUTPUT, { recursive: true, force: true });
});

describe("scanSite", () => {
  it("shares assets across configured pages without requesting the root", async () => {
    const requests: string[] = [];
    vi.stubGlobal("fetch", async (input: string | URL) => {
      const url = String(input);
      requests.push(new URL(url).pathname);
      const script = url.endsWith(".js");
      const result = new Response(
        script
          ? "export const value = 1;"
          : "<p>text<div>content</div></p><script src='/shared.js'></script>",
        {
          headers: { "content-type": script ? "text/javascript" : "text/html" },
        },
      );
      Object.defineProperty(result, "url", { value: url });
      return result;
    });
    const config = { ...CONFIG, pages: ["/one", "/two"] };
    const options = { configPath: "unused.json", useWakaru: false };
    const first = await scanSite(config, options);
    expect(first.resourceCount).toBe(3);
    expect(requests).toEqual(["/one", "/two", "/shared.js"]);
    for (const page of ["one", "two"]) {
      expect(
        await readFile(join(OUTPUT, "source/site", page + ".html"), "utf8"),
      ).toContain("../entry.js");
    }
    expect((await scanSite(config, options)).changed).toBe(false);
    await expect(
      scanSite({ ...config, pages: ["/one", "//other.test/page"] }, options),
    ).rejects.toThrow("Invalid page origin");
  });

  it("removes cache-busting query parameters from canonical HTML links", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: string | URL | Request) => {
        const url = String(input);
        const result = new Response(
          url === CONFIG.target
            ? "<!doctype html><script src='/app.js?v=build-123'></script>"
            : "export const value = 1;",
          {
            headers: {
              "content-type":
                url === CONFIG.target ? "text/html" : "text/javascript",
            },
          },
        );
        Object.defineProperty(result, "url", { value: url });
        return result;
      }),
    );

    await scanSite(CONFIG, {
      configPath: "unused.json",
      site: "itd",
      useWakaru: false,
    });

    const report = await readFile(join(OUTPUT, "reports/summary.md"), "utf8");
    expect(report.startsWith("# ITD frontend snapshot\n")).toBe(true);
    const html = await readFile(join(OUTPUT, "source/site/index.html"), "utf8");
    expect(html).toContain('src="../entry.js"');
    expect(html).not.toContain("build-123");
    await expect(
      scanSite(
        { ...CONFIG, target: "https://other.test/" },
        {
          configPath: "unused.json",
          useWakaru: false,
        },
      ),
    ).rejects.toThrow("belongs to https://example.test/");
  });
});
