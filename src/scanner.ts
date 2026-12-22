import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { parse, serialize } from "parse5";
import { format } from "prettier";

import { analyzeJavaScript, createSummaryMarkdown } from "./analyzer.js";
import { normalizeCss } from "./css-normalizer.js";
import { decompileJavaScript, mapConcurrent } from "./decompiler.js";
import { downloadSite } from "./downloader.js";
import { buildFingerprint, sha256 } from "./hash.js";
import { pageReport } from "./page-report.js";
import { projects } from "./projects/index.js";
import {
  buildExportMaps,
  collectCssClassNames,
  normalizeJavaScript,
} from "./js-normalizer.js";
import { assignLogicalNames } from "./naming.js";
import { relativeImport } from "./path-utils.js";
import type {
  LogicalResource,
  ResourceGraph,
  ScanOptions,
  ScanResult,
  ScannerConfig,
  SnapshotManifest,
} from "./types.js";
import { readPreviousManifest, writeMirror, writeSnapshot } from "./writer.js";

const VERSION = "0.1.0";
const NORMALIZATION_VERSION = 4;

async function onlyDynamicChanges(
  graph: ResourceGraph,
  previous: SnapshotManifest,
  output: string,
  site: string,
) {
  const project = projects.get(site);
  if (
    !project ||
    previous.resources.length !== graph.resources.size ||
    JSON.stringify(previous.pageLabels) !== JSON.stringify(graph.pageLabels)
  )
    return false;
  for (const old of previous.resources) {
    const resource = graph.resources.get(old.sourceUrl);
    if (!resource || resource.kind !== old.kind) return false;
    if (resource.sha256 === old.sha256) continue;
    if (resource.text === undefined) return false;
    const current = project.comparisonText(resource, resource.text);
    if (current === undefined) return false;
    const before = await readFile(
      join(output, "raw", resource.originalPath),
      "utf8",
    ).catch((error: NodeJS.ErrnoException) => {
      if (error.code === "ENOENT") return undefined;
      throw error;
    });
    if (
      before === undefined ||
      project.comparisonText(resource, before) !== current
    )
      return false;
  }
  return true;
}

export async function scanSite(
  config: ScannerConfig,
  options: ScanOptions,
): Promise<ScanResult> {
  const output = options.output ?? config.output;
  const previous = await readPreviousManifest(output);
  if (previous && previous.target !== new URL(config.target).href) {
    throw new Error(`Snapshot in ${output} belongs to ${previous.target}`);
  }
  const site = options.site ?? "itd";
  const project = projects.get(site);
  const graph = await downloadSite(config, project?.pageSource?.());
  const build = buildFingerprint(graph.resources.values());
  const fingerprint = graph.pageLabels
    ? sha256(build + JSON.stringify(graph.pageLabels))
    : build;
  if (options.mirror)
    await writeMirror(graph.resources.values(), options.mirror);
  if (
    previous &&
    previous.generator.normalizationVersion === NORMALIZATION_VERSION &&
    previous.generator.version === VERSION &&
    (previous.buildFingerprint === fingerprint ||
      (await onlyDynamicChanges(graph, previous, output, site)))
  ) {
    return {
      changed: false,
      fingerprint: previous.buildFingerprint,
      resourceCount: graph.resources.size,
      output,
    };
  }

  const resources = assignLogicalNames(graph, previous);
  const javascriptResources = resources.filter(
    (resource): resource is LogicalResource & { text: string } =>
      resource.kind === "javascript" && resource.text !== undefined,
  );
  const decompiled = await mapConcurrent(
    javascriptResources,
    4,
    async (resource) => ({
      resource,
      source: await decompileJavaScript(
        resource.text,
        resource.logicalPath,
        options.useWakaru,
      ),
    }),
  );
  const decompiledByUrl = new Map(
    decompiled.map(({ resource, source }) => [resource.url, source]),
  );
  const decompiledByKnownUrl = new Map(decompiledByUrl);
  for (const [alias, finalUrl] of graph.urlAliases) {
    const source = decompiledByUrl.get(finalUrl);
    if (source !== undefined) decompiledByKnownUrl.set(alias, source);
  }
  const exportMaps = buildExportMaps(decompiledByKnownUrl);
  const cssClassNames = collectCssClassNames(
    decompiledByUrl.values(),
    resources
      .filter(
        (resource) => resource.kind === "css" && resource.text !== undefined,
      )
      .map((resource) => resource.text as string),
  );
  const urlToLogicalPath = new Map(
    resources.map((resource) => [resource.url, resource.logicalPath]),
  );
  for (const [alias, finalUrl] of graph.urlAliases) {
    const logicalPath = urlToLogicalPath.get(finalUrl);
    if (logicalPath !== undefined) urlToLogicalPath.set(alias, logicalPath);
  }
  const canonicalSources = new Map<string, string>();

  for (const { resource, source } of decompiled) {
    canonicalSources.set(
      resource.logicalPath,
      await normalizeJavaScript(source, {
        logicalPath: resource.logicalPath,
        sourceUrl: resource.url,
        urlToLogicalPath,
        exportMaps,
        cssClassNames,
      }),
    );
  }

  for (const resource of resources) {
    if (resource.kind === "css" && resource.text !== undefined) {
      canonicalSources.set(
        resource.logicalPath,
        await normalizeCss(resource.text, cssClassNames),
      );
    } else if (resource.kind === "html" && resource.text !== undefined) {
      canonicalSources.set(
        resource.logicalPath,
        await normalizeHtml(
          resource.text,
          resource,
          resources,
          graph.urlAliases,
        ),
      );
    } else if (resource.kind === "json" && resource.text !== undefined) {
      canonicalSources.set(
        resource.logicalPath,
        `${JSON.stringify(JSON.parse(resource.text), null, 2)}\n`,
      );
    }
  }

  const previousAnalysis =
    previous?.generator.normalizationVersion === NORMALIZATION_VERSION
      ? previous.analysis
      : undefined;
  const analysis = analyzeJavaScript(
    decompiled.map(({ resource, source }) => ({
      id: resource.logicalPath,
      source,
    })),
    previousAnalysis,
    project?.isContent,
  );
  const manifest: SnapshotManifest = {
    schemaVersion: 2,
    generator: {
      name: "itd-scanner",
      version: VERSION,
      normalizationVersion: NORMALIZATION_VERSION,
      wakaruLevel: "minimal",
    },
    target: graph.target,
    ...(graph.pageLabels ? { pageLabels: graph.pageLabels } : {}),
    documentUrl: graph.documentUrl,
    buildFingerprint: fingerprint,
    entrypoints: [...graph.entryScripts, ...graph.entryStyles]
      .map((url) => urlToLogicalPath.get(url))
      .filter((value): value is string => value !== undefined),
    resources: resources.map((resource) => ({
      sourceUrl: resource.url,
      originalPath: resource.originalPath,
      logicalPath: resource.logicalPath,
      kind: resource.kind,
      mediaType: resource.mediaType,
      bytes: resource.bytes.byteLength,
      sha256: resource.sha256,
      shapeHash: resource.shapeHash,
      minhash: resource.minhash,
      ...(resource.etag ? { etag: resource.etag } : {}),
      ...(resource.lastModified ? { lastModified: resource.lastModified } : {}),
    })),
    analysis,
  };
  const pages = graph.pageLabels
    ? pageReport(graph.pageLabels, previous?.pageLabels)
    : undefined;
  const summary = createSummaryMarkdown(analysis, previousAnalysis, {
    name: config.name,
    ...(pages ? { pageChanges: pages.changes } : {}),
    fingerprint,
    resources: resources.length,
    bytes: resources.reduce(
      (total, resource) => total + resource.bytes.byteLength,
      0,
    ),
  });
  await writeSnapshot({
    output,
    resources,
    canonicalSources,
    manifest,
    summary,
    ...(pages ? { pageList: pages.list } : {}),
  });
  return {
    changed: true,
    fingerprint,
    resourceCount: resources.length,
    output,
  };
}

async function normalizeHtml(
  html: string,
  current: LogicalResource,
  resources: LogicalResource[],
  urlAliases: ReadonlyMap<string, string>,
): Promise<string> {
  let normalized = html;
  const replacements = new Map<string, string>();
  for (const resource of resources) {
    if (resource.kind === "html" || resource.url === current.url) continue;
    const relativePath = relativeImport(
      current.logicalPath,
      resource.logicalPath,
    );
    const knownUrls = [
      resource.url,
      ...[...urlAliases]
        .filter(([, finalUrl]) => finalUrl === resource.url)
        .map(([alias]) => alias),
    ];
    for (const value of knownUrls) {
      const source = new URL(value);
      if (source.pathname === "/") continue;
      const pathAndQuery = `${source.pathname}${source.search}`;
      replacements.set(source.href, relativePath);
      replacements.set(pathAndQuery, relativePath);
    }
  }
  for (const [candidate, replacement] of [...replacements].sort(
    ([left], [right]) => right.length - left.length,
  )) {
    normalized = normalized.replaceAll(candidate, replacement);
  }
  const options = { parser: "html", endOfLine: "lf" } as const;
  try {
    return await format(normalized, options);
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    // Recover browser-valid HTML with implied closing tags before formatting.
    const repaired = serialize(parse(normalized));
    try {
      return await format(repaired, options);
    } catch (retryError) {
      if (!(retryError instanceof SyntaxError)) throw retryError;
      return repaired;
    }
  }
}
