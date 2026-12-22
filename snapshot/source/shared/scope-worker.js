(function () {
  "use strict";

  let local;
  function fn() {
    let local;
    try {
      const local = new OffscreenCanvas(1, 1).getContext("webgl");
      if (!local) {
        return "";
      }
      const local_2 = local.getExtension("WEBGL_debug_renderer_info");
      const local_3 = String(
        local.getParameter(
          local_2 ? local_2.UNMASKED_RENDERER_WEBGL : local.RENDERER,
        ) ?? "",
      );
      if (!((local = local.getExtension("WEBGL_lose_context")) == null)) {
        local.loseContext();
      }
      return local_3;
    } catch {
      return "";
    }
  }
  postMessage({
    ua: navigator.userAgent,
    platform: navigator.platform,
    tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
    gpu: typeof OffscreenCanvas === "undefined" ? "" : fn(),
    cores: navigator.hardwareConcurrency ?? 0,
    languages:
      ((local = navigator.languages) == null ? undefined : local.join(",")) ??
      "",
  });
})();
