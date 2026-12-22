import type { NodePath } from "@babel/traverse";
import type { DownloadedResource, PageSource } from "../types.js";
import { netwitch, stableChannelHtml } from "./netwitch.js";
import { isVideoData, neyoutube, stableFeed } from "./neyoutube.js";

interface Project {
  pageSource?: () => PageSource;
  isContent?: (path: NodePath) => boolean;
  comparisonText(
    resource: DownloadedResource,
    text: string,
  ): string | undefined;
}

export const projects = new Map<string, Project>([
  [
    "netwitch",
    {
      pageSource: netwitch,
      comparisonText: (resource, text) =>
        resource.kind === "html" ? stableChannelHtml(text) : undefined,
    },
  ],
  [
    "neyoutube",
    {
      pageSource: neyoutube,
      isContent: isVideoData,
      comparisonText: (resource, text) =>
        resource.kind === "javascript" &&
        resource.originalPath.startsWith("_ne/api/live/youtube/")
          ? stableFeed(text)
          : undefined,
    },
  ],
]);
