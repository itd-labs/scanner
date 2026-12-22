import type { NodePath } from "@babel/traverse";
import * as t from "@babel/types";
import { parseFragment, type DefaultTreeAdapterMap } from "parse5";

const textAttributes = new Set(["aria-label", "placeholder", "title", "alt"]);
const selectorMethods = new Set([
  "querySelector",
  "querySelectorAll",
  "closest",
  "matches",
  "getElementsByClassName",
]);
const styleKeys = new Set([
  "class",
  "className",
  "cssText",
  "font",
  "transformOrigin",
  "backgroundPosition",
]);
const words = /(?:[А-Яа-яЁё]{2}|[A-Za-z]{2}\s+[A-Za-z]{2})/u;
const markup = /<\/?[a-z][\w:-]*(?:\s|\/?>)/i;
const shader =
  /(?:^#version\s+\d+|\bvoid\s+main\s*\(|\bgl_(?:Position|FragCoord|FragColor)\b)/;
// Keep interpolations apart while parsing the surrounding HTML as one fragment.
const hole = "\uFFFC";
const diagnostics = [
  /\b\w+\(\)|\b(?:argument (?:must be|is required|not passed|was passed|passed)|invalid (?:second )?argument|non-iterable|derived constructors|super expression)\b/iu,
  /\boperator (?:must be preceded|can only be used inside|in an)|unknown operator:|\b(?:group context|instruction tree|match result|pattern parse|for parsing must be a string)\b/iu,
  /\b(?:maskPattern|typeNumber|code length overflow|dup key|illegal char at)\b|illegal char\s*:|(?:set|in a) pattern:/iu,
];

function key(node: t.Node) {
  return t.isIdentifier(node)
    ? node.name
    : t.isStringLiteral(node)
      ? node.value
      : "";
}

function technicalContext(
  path: NodePath<t.StringLiteral | t.TemplateLiteral>,
  text: string,
) {
  let expression: NodePath = path;
  while (expression.parentPath?.isBinaryExpression({ operator: "+" }))
    expression = expression.parentPath;
  if (
    expression.parentPath?.isMemberExpression() &&
    key(expression.parentPath.node.property) === "concat" &&
    expression.parentPath.parentPath?.isCallExpression()
  )
    expression = expression.parentPath.parentPath;
  const parent = expression.parent;
  const callee =
    (t.isNewExpression(parent) || t.isCallExpression(parent)) &&
    t.isIdentifier(parent.callee)
      ? parent.callee.name
      : "";
  if (callee === "RegExp") return true;
  if (
    t.isThrowStatement(parent) ||
    /^(?:Type|Range|Reference|Syntax)?Error$/.test(callee)
  )
    return diagnostics.some((pattern) => pattern.test(text));
  if (t.isCallExpression(parent) && t.isMemberExpression(parent.callee)) {
    const method = key(parent.callee.property);
    if (
      selectorMethods.has(method) ||
      (method === "setAttribute" &&
        t.isStringLiteral(parent.arguments[0], { value: "class" }))
    )
      return true;
  }
  if (t.isObjectProperty(parent) && styleKeys.has(key(parent.key))) return true;
  if (
    t.isAssignmentExpression(parent) &&
    t.isMemberExpression(parent.left) &&
    styleKeys.has(key(parent.left.property))
  )
    return true;
  return false;
}

function addText(value: string, result: Set<string>) {
  const text = value.trim().replaceAll(hole, "{…}");
  if (text.length > 500 && value.includes(hole)) {
    for (const part of value.split(hole)) addText(part, result);
    return;
  }
  if (text.length < 3 || text.length > 500 || !words.test(text)) return;
  if (text === "[native code]" || /^\^?\(\?:.*\|.*\)\$?$/su.test(text)) return;
  // Keyboard layout maps contain the entire alphabet in a single string.
  if (/^[а-яё]{33}$/iu.test(text) && new Set(text.toLowerCase()).size === 33)
    return;
  if (/^(?:https?:|wss?:|data:|[.#][A-Za-z0-9_-]+$)/iu.test(text)) return;
  if (
    /^\d+\s+(?:секунд[уы]?|минут[уы]?|час(?:а|ов)?|день|дня|дней|недел[юиь]|месяц(?:а|ев)?|год|года|лет)\s+назад$/iu.test(
      text,
    )
  )
    return;
  if (/^(?:\{…\}\s+)?[.#][\w-]+\s+[\w.#\[]/u.test(text)) return;
  if (/^(?:,\s*)?[a-z][\w-]*-[\w-]+\s+(?:[#.]|[\w-]+[-\[:.])/u.test(text))
    return;
  if (/^(?:bold\s+|\d{3}\s+)?\d+px\s+[A-Za-z]/u.test(text)) return;
  result.add(text);
}

function collectHtml(html: string, result: Set<string>) {
  function visit(node: DefaultTreeAdapterMap["childNode"]) {
    if ("value" in node) {
      addText(node.value, result);
    } else if ("tagName" in node) {
      if (["style", "script", "svg", "template"].includes(node.tagName)) return;
      for (const attr of node.attrs)
        if (textAttributes.has(attr.name)) addText(attr.value, result);
      node.childNodes.forEach(visit);
    }
  }
  parseFragment(html).childNodes.forEach(visit);
}

export function collectInterfaceText(
  path: NodePath<t.StringLiteral | t.TemplateLiteral>,
  result: Set<string>,
  isContent?: (path: NodePath) => boolean,
) {
  const node = path.node;
  const parts = t.isStringLiteral(node)
    ? [node.value]
    : node.quasis.map((q) => q.value.cooked ?? q.value.raw);
  const text = parts.join(hole);
  const html = markup.test(text);
  if (
    shader.test(text) ||
    (!html && !words.test(text)) ||
    technicalContext(path, text) ||
    (isContent && path.findParent(isContent))
  )
    return;
  if (html) collectHtml(text, result);
  else addText(text, result);
}
