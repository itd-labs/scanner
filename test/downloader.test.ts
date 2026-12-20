import { afterEach, describe, expect, it, vi } from "vitest";

import { downloadSite } from "../src/downloader.js";
import { projects } from "../src/projects/index.js";
import { pageReport } from "../src/page-report.js";
import type { ScannerConfig } from "../src/types.js";

const CONFIG: ScannerConfig = {
  name: "Test",
  target: "https://example.test/",
  output: "snapshot",
  requestTimeoutMs: 1_000,
  retries: 0,
  maxResources: 10,
  maxResourceBytes: 10_000,
  maxTotalBytes: 50_000,
  userAgent: "itd-scanner-test",
};

afterEach(() => vi.unstubAllGlobals());

describe("downloadSite", () => {
  it("archives event media and skips only video thumbnails on NeYouTube", async () => {
    const target = CONFIG.target;
    vi.stubGlobal("fetch", async (input: URL) => {
      const url = input.href;
      if (url === target)
        return response(
          url,
          `
        <script src="/app.js"></script>
        <yt-thumbnail-view-model><div><img src="/_ne/assets/poster.jpg"></div></yt-thumbnail-view-model>
        <img src="/_ne/api/live/youtube/vi/abc/cover.jpg">
        <img src="/_ne/assets/avatar.jpg">
        <video src="/background.webm"></video>
        <audio src="/intro.ogg"></audio>
      `,
          "text/html",
        );
      if (input.pathname === "/app.js")
        return response(
          url,
          'const accept=".mp4,.webm,.mov", clip="/events/demo/episode.mp4?v=123", effect="/effect.mov", sound="/chime.mp3?v=45";',
          "text/javascript",
        );
      if (input.pathname.endsWith(".jpg"))
        return response(url, "image", "image/jpeg");
      if (input.pathname.endsWith(".ogg"))
        return response(url, "sound", "audio/ogg");
      if (input.pathname.endsWith(".mp3"))
        return response(url, "sound", "application/octet-stream");
      return response(url, "video", "video/mp4");
    });
    const graph = await downloadSite(
      CONFIG,
      projects.get("neyoutube")?.pageSource?.(),
    );
    const files = [...graph.resources.values()];
    expect(
      files.filter((r) => r.kind === "image").map((r) => r.originalPath),
    ).toEqual(["_ne/assets/avatar.jpg"]);
    expect(
      files.filter((r) => r.kind === "audio").map((r) => r.originalPath),
    ).toEqual(["intro.ogg", expect.stringMatching(/^chime\.query-\w+\.mp3$/)]);
    expect(
      files.filter((r) => r.kind === "video").map((r) => r.originalPath),
    ).toEqual([
      "background.webm",
      expect.stringMatching(/^events\/demo\/episode\.query-\w+\.mp4$/),
      "effect.mov",
    ]);
  });

  it("follows only listed NeYouTube events from the home page and shares assets", async () => {
    const target = "https://example.test/";
    const requests: string[] = [];
    vi.stubGlobal("fetch", async (input: URL) => {
      requests.push(input.pathname + input.search);
      if (input.pathname === "/events/was-here/event.js")
        return response(
          input.href,
          `
        const pages = [
          {site:"youtube",handle:"home"},
          {site:"youtube",handle:"Test.Channel",tab:"videos"},
          {site:"youtube",video:"123456789ab"},
          {site:"youtube",video:"123456789ab"},
          {site:"youtube",handle:"../bad"},
          {site:"twitch",handle:"other"}
        ];
        const trending="/feed/trending";
      `,
          "text/javascript",
        );
      if (input.pathname.endsWith(".css"))
        return response(input.href, "", "text/css");
      if (input.pathname.endsWith(".jpg"))
        return response(input.href, "cover", "image/jpeg");
      if (input.pathname.endsWith(".woff2"))
        return response(input.href, "font", "font/woff2");
      return response(
        input.href,
        '<script src="/events/was-here/event.js?v=1"></script><link rel="stylesheet" href="/events/demo/event.css"><img src="/_ne/assets/cover.jpg"><link rel="preload" href="/_ne/assets/font.woff2">',
        "text/html",
      );
    });
    const graph = await downloadSite(
      { ...CONFIG, target },
      projects.get("neyoutube")?.pageSource?.(),
    );
    expect(requests).toEqual([
      "/",
      "/events/was-here/event.js?v=1",
      "/events/demo/event.css",
      "/_ne/assets/cover.jpg",
      "/_ne/assets/font.woff2",
      "/@Test.Channel/videos",
      "/feed/trending",
      "/watch?v=123456789ab",
    ]);
    expect(graph.documentUrl).toBe(target);
    expect(Object.keys(graph.pageLabels!)).toHaveLength(4);
  });

  it("finds Netwitch channels, ignores external redirects and reports event changes", async () => {
    const target = "https://www.netwitch.tv/";
    const requests: string[] = [];
    vi.stubGlobal("fetch", async (input: URL) => {
      const url = input.href;
      requests.push(url);
      if (url === target + "_ne/live/twitch")
        return response(
          url,
          JSON.stringify({
            channels: { first: { own: true }, other: {}, outside: {} },
          }),
          "application/json",
        );
      if (url === target + "outside")
        return response(url, "redirect", "text/html", 302, {
          location: "https://www.twitch.tv/outside",
        });
      if (input.pathname === "/events/was-here/event.js")
        return response(
          url,
          'const pages=[{site:"twitch",handle:"first"},{handle:"offline",site:"twitch"},{site:"youtube",handle:"unrelated"}]',
          "text/javascript",
        );
      if (input.pathname.endsWith(".js"))
        return response(url, "export const a=1;", "text/javascript");
      return response(
        url,
        '<script src="/events/was-here/event.js?v=1"></script>' +
          (url.endsWith("other")
            ? '<script src="/events/joke/event.js?v=1"></script>'
            : ""),
        "text/html",
      );
    });
    const graph = await downloadSite(
      { ...CONFIG, target },
      projects.get("netwitch")?.pageSource?.(),
    );
    expect(requests).toHaveLength(7);
    expect(graph.pageLabels).toEqual({
      [target + "first"]: ["own", "was-here"],
      [target + "other"]: ["joke", "was-here"],
      [target + "offline"]: ["was-here"],
    });
    const pages = graph.pageLabels!;
    const report = pageReport(pages);
    expect(report.changes).toContain("first · +own");
    expect(report.changes).toContain("other · +joke");
    expect(report.list).not.toContain("was-here");
    expect(pageReport(pages, pages).changes).toBe("");
    expect(
      pageReport(pages, { ...pages, [target + "first"]: ["was-here"] }).changes,
    ).toContain("first · +own");
  });

  it("rejects HTML returned for a JavaScript entrypoint", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: string | URL | Request) => {
        const url = String(input);
        return response(
          url,
          url.endsWith("app.js")
            ? "<!doctype html><script src='/challenge.js'></script>"
            : "<!doctype html><script src='/app.js'></script>",
          "text/html",
        );
      }),
    );

    await expect(downloadSite(CONFIG)).rejects.toThrow(
      "Expected javascript but received html",
    );
  });

  it("uses the final same-origin URL as the entrypoint after a redirect", async () => {
    const finalUrl = "https://example.test/assets/app-AbCd1234.js";
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: string | URL | Request) => {
        const url = String(input);
        if (url === CONFIG.target) {
          return response(
            url,
            "<!doctype html><script src='/app.js'></script>",
            "text/html",
          );
        }
        if (url.endsWith("/app.js")) {
          return response(url, "", "text/plain", 302, { location: finalUrl });
        }
        return response(url, "export const value = 1", "text/javascript");
      }),
    );

    const graph = await downloadSite(CONFIG);

    expect(graph.entryScripts).toEqual([finalUrl]);
    expect(graph.resources.get(finalUrl)?.requestedUrl).toBe(
      "https://example.test/app.js",
    );
    expect(graph.urlAliases.get("https://example.test/app.js")).toBe(finalUrl);
  });

  it("resolves Vite preload paths separately from relative imports", async () => {
    const entry = "https://example.test/closed-awards-assets/entry.js";
    const lazy = "https://example.test/closed-awards-assets/lazy.js";
    const style = "https://example.test/closed-awards-assets/lazy.css";
    const relativeStyle =
      "https://example.test/closed-awards-assets/relative.css";
    const fetch = vi.fn(async (input: string | URL | Request) => {
      const url = String(input);
      if (url === CONFIG.target) {
        return response(
          url,
          `<script type="module" src="${entry}"></script>`,
          "text/html",
        );
      }
      if (url === entry) {
        return response(
          url,
          `const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = [
            "closed-awards-assets/lazy.css", "./relative.css"
          ]))) => i.map(j => d[j]);
          const component = () => import("./lazy.js");`,
          "text/javascript",
        );
      }
      if (url === lazy)
        return response(url, "export const component = 1;", "text/javascript");
      if (url === style || url === relativeStyle)
        return response(url, "a {}", "text/css");
      return response(url, "missing", "text/plain", 404);
    });
    vi.stubGlobal("fetch", fetch);

    const graph = await downloadSite(CONFIG);

    expect(graph.resources.has(lazy)).toBe(true);
    expect(graph.resources.has(style)).toBe(true);
    expect(graph.resources.has(relativeStyle)).toBe(true);
    expect(fetch.mock.calls.map(([url]) => String(url))).not.toContain(
      "https://example.test/closed-awards-assets/closed-awards-assets/lazy.css",
    );
  });

  it("does not let an earlier optional 404 hide a required import", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: string | URL | Request) => {
        const url = String(input);
        if (url === CONFIG.target) {
          return response(
            url,
            "<!doctype html><script src='/first.js'></script><script src='/second.js'></script>",
            "text/html",
          );
        }
        if (url.endsWith("/first.js")) {
          return response(
            url,
            'const optionalAsset = "/missing.js";',
            "text/javascript",
          );
        }
        if (url.endsWith("/second.js")) {
          return response(url, 'import "/missing.js";', "text/javascript");
        }
        return response(url, "missing", "text/plain", 404);
      }),
    );

    await expect(downloadSite(CONFIG)).rejects.toThrow(
      "HTTP 404 for https://example.test/missing.js",
    );
  });

  it("validates a cached redirect target when it later becomes required", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: string | URL | Request) => {
        const url = String(input);
        if (url === CONFIG.target) {
          return response(
            url,
            "<!doctype html><script src='/first.js'></script><script src='/second.js'></script>",
            "text/html",
          );
        }
        if (url.endsWith("/first.js")) {
          return response(
            url,
            'const optionalAsset = "/alias.png";',
            "text/javascript",
          );
        }
        if (url.endsWith("/second.js")) {
          return response(url, 'import "/shared.js";', "text/javascript");
        }
        if (url.endsWith("/alias.png")) {
          return response(url, "", "text/plain", 302, {
            location: "https://example.test/shared.js",
          });
        }
        return response(url, "not really javascript", "image/png");
      }),
    );

    await expect(downloadSite(CONFIG)).rejects.toThrow(
      "Expected javascript but received image",
    );
  });
});

function response(
  url: string,
  body: string,
  contentType: string,
  status = 200,
  headers: Record<string, string> = {},
): Response {
  const result = new Response(body, {
    status,
    headers: { "content-type": contentType, ...headers },
  });
  Object.defineProperty(result, "url", { value: url });
  return result;
}
