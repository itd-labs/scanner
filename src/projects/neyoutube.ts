import type { NodePath } from "@babel/traverse";
import * as t from "@babel/types";

import type { PageSource } from "../types.js";
import { eventLabels, eventPages } from "./events.js";

export function neyoutube(): PageSource {
  return {
    pagesFromScript: eventPages("youtube"),
    labels: eventLabels,
    thumbnailTag: "yt-thumbnail-view-model",
    includeAsset: ({ pathname }) =>
      !pathname.startsWith("/_ne/api/live/youtube/vi/"),
  };
}

const contentFields = new Set([
  "videos",
  "watch",
  "trailer",
  "header",
  "places",
]);

export function stableFeed(text: string): string | undefined {
  const json = text
    .trim()
    .match(/^window\.neFresh\s*=\s*(\{[\s\S]*\});?$/)?.[1];
  if (!json) return;
  try {
    const data = JSON.parse(json);
    for (const field of contentFields) delete data[field];
    return JSON.stringify(data);
  } catch {
    // Only ignore pure data assignments, never additional script logic.
    return undefined;
  }
}

export function isVideoData(path: NodePath): boolean {
  if (path.isObjectExpression() && path.parentPath.isArrayExpression()) {
    const fields = new Set<string>();
    for (const prop of path.node.properties) {
      if (!t.isObjectProperty(prop) || prop.computed) continue;
      if (t.isIdentifier(prop.key)) fields.add(prop.key.name);
      if (t.isStringLiteral(prop.key)) fields.add(prop.key.value);
    }
    return fields.has("title") && fields.has("seconds") && fields.has("views");
  }
  if (!path.isObjectProperty() || path.node.computed) return false;
  const { key } = path.node;
  if (!t.isIdentifier(key) && !t.isStringLiteral(key)) return false;
  if (!contentFields.has(t.isIdentifier(key) ? key.name : key.value))
    return false;
  const assignment = path.parentPath.parent;
  return (
    t.isAssignmentExpression(assignment) &&
    assignment.right === path.parent &&
    t.matchesPattern(assignment.left, "window.neFresh")
  );
}
