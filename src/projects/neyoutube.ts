import type { NodePath } from "@babel/traverse";
import * as t from "@babel/types";

// The feed is embedded as JavaScript data alongside the interface code.
export function isVideoData(path: NodePath): boolean {
  if (!path.isObjectProperty() || path.node.computed) return false;
  const { key } = path.node;
  if (
    !t.isIdentifier(key, { name: "videos" }) &&
    !t.isStringLiteral(key, { value: "videos" })
  )
    return false;
  const assignment = path.parentPath.parent;
  return (
    t.isAssignmentExpression(assignment) &&
    t.matchesPattern(assignment.left, "window.neFresh")
  );
}
