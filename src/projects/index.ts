import type { NodePath } from "@babel/traverse";
import type { PageSource } from "../types.js";
import { netwitch } from "./netwitch.js";
import { isVideoData, neyoutube } from "./neyoutube.js";

interface Project {
  pageSource?: () => PageSource;
  isContent?: (path: NodePath) => boolean;
}

export const projects = new Map<string, Project>([
  ["netwitch", { pageSource: netwitch }],
  ["neyoutube", { pageSource: neyoutube, isContent: isVideoData }],
]);
