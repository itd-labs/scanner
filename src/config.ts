import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

import type { ScannerConfig } from "./types.js";

const REQUIRED_STRING_KEYS = ["target", "output", "userAgent"] as const;
const REQUIRED_NUMBER_KEYS = [
  "requestTimeoutMs",
  "retries",
  "maxResources",
  "maxResourceBytes",
  "maxTotalBytes",
] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

async function readConfig(path: string) {
  const absolutePath = resolve(path);
  const parsed: unknown = JSON.parse(await readFile(absolutePath, "utf8"));

  if (!isRecord(parsed)) {
    throw new Error(`Configuration must be a JSON object: ${absolutePath}`);
  }
  const { sites, target, ...shared } = parsed;
  if (sites === undefined && typeof target === "string") {
    return {
      shared,
      sites: { itd: { target, name: "ITD", enabled: true } },
    };
  }
  if (!isRecord(sites))
    throw new Error("Configuration must contain a sites object");
  return { shared, sites };
}

function getSite(sites: Record<string, unknown>, id: string) {
  const site = sites[id];
  if (
    !/^[a-z0-9][a-z0-9-]*$/.test(id) ||
    !Object.hasOwn(sites, id) ||
    !isRecord(site) ||
    typeof site.enabled !== "boolean" ||
    typeof site.name !== "string" ||
    !site.name.trim() ||
    /[\r\n]/.test(site.name)
  ) {
    throw new Error(`Unknown or invalid site: ${id}`);
  }
  return {
    name: site.name.trim(),
    target: site.target,
    pages: site.pages,
    maxResources: site.maxResources,
    maxResourceBytes: site.maxResourceBytes,
    maxTotalBytes: site.maxTotalBytes,
    enabled: site.enabled,
  };
}

export async function planScans(sideProjects: boolean, requested = "") {
  const { sites } = await readConfig("itd-scanner.config.json");
  const ids = sideProjects
    ? Object.keys(sites).filter((id) => id !== "itd")
    : ["itd"];
  if (requested && !ids.includes(requested))
    throw new Error(`Unknown site: ${requested}`);
  return (requested ? [requested] : ids).flatMap((id) => {
    const { enabled, name } = getSite(sites, id);
    if (!enabled) return [];
    return [
      {
        id,
        name,
        branch: id === "itd" ? "snapshots" : `snapshots-${id}`,
      },
    ];
  });
}

export async function loadConfig(
  path: string,
  id = "itd",
): Promise<ScannerConfig> {
  const { shared, sites } = await readConfig(path);
  const site = getSite(sites, id);
  if (!site.enabled) throw new Error(`Disabled site: ${id}`);
  const { pages } = site;
  if (
    pages !== undefined &&
    (!Array.isArray(pages) ||
      !pages.length ||
      pages.some(
        (page) =>
          typeof page !== "string" ||
          !page.startsWith("/") ||
          page.includes("#"),
      ))
  ) {
    throw new Error(`Expected a non-empty list of page paths for ${id}`);
  }
  const record: Record<string, unknown> = {
    ...shared,
    name: site.name,
    target: site.target,
    maxResources: site.maxResources ?? shared.maxResources,
    maxResourceBytes: site.maxResourceBytes ?? shared.maxResourceBytes,
    maxTotalBytes: site.maxTotalBytes ?? shared.maxTotalBytes,
  };
  for (const key of REQUIRED_STRING_KEYS) {
    if (typeof record[key] !== "string" || record[key].length === 0) {
      throw new Error(
        `Configuration property ${key} must be a non-empty string`,
      );
    }
  }
  for (const key of REQUIRED_NUMBER_KEYS) {
    if (
      typeof record[key] !== "number" ||
      !Number.isFinite(record[key]) ||
      record[key] < 0
    ) {
      throw new Error(
        `Configuration property ${key} must be a positive number`,
      );
    }
  }

  const config = record as unknown as ScannerConfig;
  const target = new URL(config.target);
  if (target.protocol !== "https:") {
    throw new Error("Only HTTPS targets are allowed");
  }
  if (
    config.maxResources < 1 ||
    config.maxResourceBytes < 1 ||
    config.maxTotalBytes < 1
  ) {
    throw new Error("Resource limits must be greater than zero");
  }

  return {
    ...config,
    ...(pages ? { pages } : {}),
    output: id === "itd" ? config.output : `${config.output}-${id}`,
  };
}
