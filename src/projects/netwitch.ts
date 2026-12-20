import { eventLabels, eventPages } from "./events.js";
import type { PageSource } from "../types.js";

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
