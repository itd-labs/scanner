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
  it("ignores Netwitch counters but archives the original page when styles change", async () => {
    let count = 1;
    let style = "";
    let own = false;
    const html = () => `<style>${style}</style><script src="/app.js"></script>
      <p>${count}&nbsp;00${count} ${count === 1 ? "фолловер" : "фолловера"}</p>
      <span aria-hidden="true">${count}</span><p>${count} ${count === 1 ? "зритель" : "зрителя"}</p>
      <p data-a-target="player-seekbar-duration" data-a-value="${count}">00:00:0${count}</p>`;
    vi.stubGlobal("fetch", async (url: URL) => {
      const [body, type] =
        url.pathname === "/app.js"
          ? ["export const value = 1;", "text/javascript"]
          : url.pathname === "/channel"
            ? [html(), "text/html"]
            : [
                JSON.stringify({ channels: { channel: { own } } }),
                "application/json",
              ];
      const result = new Response(body, { headers: { "content-type": type } });
      Object.defineProperty(result, "url", { value: url.href });
      return result;
    });
    const scan = () =>
      scanSite(CONFIG, {
        configPath: "unused.json",
        site: "netwitch",
        useWakaru: false,
      });
    const original = html();
    const first = await scan();
    count = 2;
    expect(await scan()).toMatchObject({
      changed: false,
      fingerprint: first.fingerprint,
    });
    const raw = join(OUTPUT, "raw/channel");
    expect(await readFile(raw, "utf8")).toBe(original);
    style = ".persistent-player{visibility:hidden}";
    expect((await scan()).changed).toBe(true);
    expect(await readFile(raw, "utf8")).toBe(html());
    own = true;
    expect((await scan()).changed).toBe(true);
  });

  it("tracks NeYouTube home and reviews independently of the feed", async () => {
    let views = 1;
    let code = "";
    const files: Record<string, string> = {
      "/": '<script src="/_ne/api/live/youtube/home?js"></script><script src="/events/was-here/event.js"></script>',
      "/events/was-here/event.js": 'const reviews = "/feed/trending";',
      "/feed/trending": '<script src="/events/reviews/event.js"></script>',
      "/events/reviews/event.js": 'const label = "Рецензии";',
    };
    vi.stubGlobal("fetch", async (url: URL) => {
      const html = url.pathname === "/" || url.pathname === "/feed/trending";
      const result = new Response(
        files[url.pathname] ??
          `window.neFresh={"page":"home","videos":{"clip":{"views":${views}}}};${code}`,
        { headers: { "content-type": html ? "text/html" : "text/javascript" } },
      );
      Object.defineProperty(result, "url", { value: url.href });
      return result;
    });
    const scan = () =>
      scanSite(CONFIG, {
        configPath: "unused.json",
        site: "neyoutube",
        useWakaru: false,
      });
    expect((await scan()).changed).toBe(true);
    views++;
    expect((await scan()).changed).toBe(false);
    files["/"] += "<nav>Главная</nav>";
    expect((await scan()).changed).toBe(true);
    files["/feed/trending"] += "<h1>Рецензии</h1>";
    expect((await scan()).changed).toBe(true);
    files["/events/reviews/event.js"] += "showReviews();";
    expect((await scan()).changed).toBe(true);
    code = "window.render();";
    expect((await scan()).changed).toBe(true);
  });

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
