import traverse from "@babel/traverse";
import * as t from "@babel/types";

import { parseJavaScript } from "../js-normalizer.js";
import type { PageSource } from "../types.js";

export function netwitch(): PageSource {
  const own = new Set<string>();
  const indexes = new Set<string>();
  return {
    catalogPath: "/_ne/live/twitch",
    readPages(text) {
      const channels: unknown = JSON.parse(text)?.channels;
      if (!channels || typeof channels !== "object" || Array.isArray(channels))
        throw new Error("Invalid channel catalog");
      const paths: string[] = [];
      for (const [login, channel] of Object.entries(channels)) {
        if (!/^[a-z0-9_]+$/i.test(login)) continue;
        const path = "/" + login;
        paths.push(path);
        if (channel?.own === true) own.add(path);
      }
      return paths.sort();
    },
    pagesFromScript(url, text) {
      if (url.pathname !== "/events/was-here/event.js" || indexes.has(text))
        return [];
      indexes.add(text);
      const paths = new Set<string>();
      traverse(parseJavaScript(text), {
        ObjectExpression({ node }) {
          let site, handle;
          for (const prop of node.properties) {
            if (
              !t.isObjectProperty(prop) ||
              prop.computed ||
              !t.isStringLiteral(prop.value)
            )
              continue;
            const key = t.isIdentifier(prop.key)
              ? prop.key.name
              : t.isStringLiteral(prop.key)
                ? prop.key.value
                : undefined;
            if (key === "site") site = prop.value.value;
            if (key === "handle") handle = prop.value.value;
          }
          if (site === "twitch" && handle && /^[a-z0-9_]+$/i.test(handle))
            paths.add("/" + handle);
        },
      });
      return [...paths].sort();
    },
    includeAsset(url) {
      // Viewer counts and other live data change independently of the frontend.
      return !url.pathname.startsWith("/_ne/live/");
    },
    labels(url, scripts) {
      const page = new URL(url);
      const events = new Set<string>();
      if (own.has(page.pathname)) events.add("own");
      for (const src of scripts) {
        const script = new URL(src);
        const name = script.pathname.match(
          /^\/events\/([\w-]+)\/event\.js$/,
        )?.[1];
        if (script.origin === page.origin && name) events.add(name);
      }
      return [...events].sort();
    },
  };
}
