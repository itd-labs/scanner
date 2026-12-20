import traverse from "@babel/traverse";
import * as t from "@babel/types";
import { parseJavaScript } from "../js-normalizer.js";

export function eventPages(site: "youtube" | "twitch") {
  const indexes = new Set<string>();
  return (url: URL, text: string) => {
    if (url.pathname !== "/events/was-here/event.js" || indexes.has(text))
      return [];
    indexes.add(text);
    const paths = new Set<string>();
    traverse(parseJavaScript(text), {
      StringLiteral({ node }) {
        if (site === "youtube" && node.value === "/feed/trending")
          paths.add(node.value);
      },
      ObjectExpression({ node }) {
        const fields = new Map<string, string>();
        for (const prop of node.properties) {
          if (
            !t.isObjectProperty(prop) ||
            prop.computed ||
            !t.isStringLiteral(prop.value)
          )
            continue;
          if (t.isIdentifier(prop.key))
            fields.set(prop.key.name, prop.value.value);
          if (t.isStringLiteral(prop.key))
            fields.set(prop.key.value, prop.value.value);
        }
        if (fields.get("site") !== site) return;
        const handle = fields.get("handle");
        if (site === "twitch") {
          if (handle && /^[a-z0-9_]+$/i.test(handle)) paths.add("/" + handle);
          return;
        }
        const video = fields.get("video");
        if (video && /^[\w-]{11}$/.test(video)) paths.add("/watch?v=" + video);
        if (!handle || handle === "home" || !/^[\w.-]+$/.test(handle)) return;
        const tab = fields.get("tab");
        paths.add(
          "/@" + handle + (tab && /^[\w-]+$/.test(tab) ? "/" + tab : ""),
        );
      },
    });
    return [...paths].sort();
  };
}

export function eventLabels(url: string, scripts: string[]) {
  const page = new URL(url);
  const events = new Set<string>();
  for (const src of scripts) {
    const script = new URL(src);
    const name = script.pathname.match(/^\/events\/([\w-]+)\/event\.js$/)?.[1];
    if (script.origin === page.origin && name) events.add(name);
  }
  return [...events].sort();
}
