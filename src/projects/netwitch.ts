import { parse, serialize, type DefaultTreeAdapterMap } from "parse5";

import { eventLabels, eventPages } from "./events.js";
import type { PageSource } from "../types.js";

export function stableChannelHtml(html: string): string {
  const document = parse(html);
  function visit(
    node: DefaultTreeAdapterMap["childNode"],
    index: number,
    siblings: DefaultTreeAdapterMap["childNode"][],
  ) {
    if (!("tagName" in node)) return;
    node.childNodes.forEach(visit);
    const [text] = node.childNodes;
    if (node.childNodes.length !== 1 || !text || !("value" in text)) return;
    const target = node.attrs.find((a) => a.name === "data-a-target")?.value;
    if (
      target === "player-seekbar-duration" ||
      target === "player-seekbar-current-time"
    ) {
      const seconds = node.attrs.find((a) => a.name === "data-a-value");
      if (seconds && /^\d+$/.test(seconds.value)) seconds.value = "0";
      if (/^\s*(?:\d+:)?\d+:\d{2}\s*$/.test(text.value)) text.value = "00:00";
      return;
    }
    if (node.tagName !== "p" && node.tagName !== "span") return;
    const count = text.value.match(
      /^\s*(\d+(?:\s\d{3})*)\s+(фолловер(?:а|ов)?|зрител(?:ь|я|ей))\s*$/iu,
    );
    if (!count) return;
    const previous = siblings[index - 1];
    if (
      previous &&
      "tagName" in previous &&
      previous.tagName === "span" &&
      previous.attrs.some((a) => a.name === "aria-hidden" && a.value === "true")
    ) {
      const [number] = previous.childNodes;
      if (
        number &&
        "value" in number &&
        number.value.trim() === count[1]?.trim()
      )
        number.value = "0";
    }
    text.value = count[2]?.toLowerCase().startsWith("фолловер")
      ? "0 фолловеров"
      : "0 зрителей";
  }
  document.childNodes.forEach(visit);
  return serialize(document);
}

export function netwitch(): PageSource {
  const own = new Set<string>();
  return {
    catalog: {
      path: "/_ne/live/twitch",
      readPages(text) {
        const channels: unknown = JSON.parse(text)?.channels;
        if (
          !channels ||
          typeof channels !== "object" ||
          Array.isArray(channels)
        )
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
    },
    pagesFromScript: eventPages("twitch"),
    includeAsset(url) {
      // Viewer counts and other live data change independently of the frontend.
      return !url.pathname.startsWith("/_ne/live/");
    },
    labels(url, scripts) {
      const labels = eventLabels(url, scripts);
      if (own.has(new URL(url).pathname)) labels.push("own");
      return labels.sort();
    },
  };
}
