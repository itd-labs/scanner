import { describe, expect, it } from "vitest";
import { formatMessage } from "../src/telegram.js";
import type { SnapshotManifest } from "../src/types.js";

const repo = "https://github.com/example/scanner";
const base: SnapshotManifest = {
  schemaVersion: 2,
  generator: {
    name: "itd-scanner",
    version: "1",
    normalizationVersion: 4,
    wakaruLevel: "minimal",
  },
  target: "https://xn--d1ah4a.com/",
  documentUrl: "https://xn--d1ah4a.com/",
  buildFingerprint: "fingerprint",
  entrypoints: [],
  resources: [],
  analysis: {
    routes: [],
    routeDefinitions: [],
    endpoints: [],
    webSockets: [],
    storageKeys: [],
    userVisibleStrings: [],
    sentryReleases: [],
  },
};

describe("Telegram", () => {
  it("introduces a first snapshot without announcing every UI string", () => {
    const text = formatMessage(
      {
        ...base,
        analysis: { ...base.analysis, userVisibleStrings: ["Привет"] },
      },
      undefined,
      repo,
      "abc",
      "ITD & Co",
    );
    expect(text).toContain("Первый снимок");
    expect(text).toContain("ITD &amp; Co");
    expect(text).not.toContain("Привет");
    expect(text).not.toContain("fingerprint");
  });
  it("prioritizes pages and safely formats long text and links", () => {
    const page = base.target + "event";
    const text = formatMessage(
      {
        ...base,
        pageLabels: { [page]: ["vote"] },
        analysis: {
          ...base.analysis,
          userVisibleStrings: [
            "<b> & текст",
            ...Array.from({ length: 100 }, (_, i) => i + "🦊".repeat(90)),
          ],
        },
      },
      { ...base, pageLabels: { [page]: [] } },
      repo,
      "abc",
      "ITD & Co",
    );
    expect(text).toContain(`href="${page}"`);
    expect(text).toContain("+vote");
    expect(text.indexOf("+vote")).toBeLessThan(
      text.indexOf("Тексты интерфейса"),
    );
    expect(text).toContain("&lt;b&gt; &amp; текст");
    expect(text).not.toContain("Маршруты");
    expect(text).toContain(repo + "/blob/abc/snapshot/reports/pages.md");
    expect(text).toContain(repo + "/commit/abc");
    expect(text.length).toBeLessThanOrEqual(4096);
    expect(text.isWellFormed()).toBe(true);
  });
  it("explains file-only updates", () => {
    const text = formatMessage(
      {
        ...base,
        resources: [
          {
            kind: "css",
            logicalPath: "site.css",
            originalPath: "site.css",
            sourceUrl: base.target + "site.css",
            mediaType: "text/css",
            sha256: "abc",
            bytes: 1,
            shapeHash: "test",
            minhash: [],
          },
        ],
      },
      base,
      repo,
      "abc",
      "ITD & Co",
    );
    expect(text).toContain("Обновили стили.");
    expect(text).toContain("добавлено 1");
  });
});
