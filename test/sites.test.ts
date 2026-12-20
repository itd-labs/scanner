import { describe, expect, it, vi } from "vitest";
import { loadConfig, planScans } from "../src/config.js";

vi.mock("node:fs/promises", () => ({
  readFile: async () =>
    JSON.stringify({
      sites: {
        itd: {
          name: "ITD",
          target: "https://main.test/",
          enabled: true,
        },
        event: {
          name: "Summer Fest",
          target: "https://event.test/",
          enabled: true,
          maxResources: 20,
          maxResourceBytes: 200,
          maxTotalBytes: 2000,
        },
        archived: { name: "Old", target: "https://old.test/", enabled: false },
      },
      output: "snapshot",
      userAgent: "test",
      retries: 0,
      requestTimeoutMs: 100,
      maxResources: 1,
      maxResourceBytes: 100,
      maxTotalBytes: 100,
    }),
}));

describe("site selection", () => {
  it("isolates main and side project histories", async () => {
    expect(await planScans(false)).toEqual([
      { id: "itd", name: "ITD", branch: "snapshots" },
    ]);
    expect(await planScans(true)).toEqual([
      {
        id: "event",
        name: "Summer Fest",
        branch: "snapshots-event",
      },
    ]);
    expect(await planScans(true, "archived")).toEqual([]);
    await expect(planScans(true, "itd")).rejects.toThrow("Unknown site");
    expect(await loadConfig("config")).toMatchObject({
      output: "snapshot",
      maxResources: 1,
      maxTotalBytes: 100,
    });
    expect(await loadConfig("config", "event")).toMatchObject({
      output: "snapshot-event",
      maxResources: 20,
      maxResourceBytes: 200,
      maxTotalBytes: 2000,
      name: "Summer Fest",
      target: "https://event.test/",
    });
    await expect(loadConfig("config", "archived")).rejects.toThrow("Disabled");
    await expect(loadConfig("config", "missing")).rejects.toThrow("Unknown");
  });
});
