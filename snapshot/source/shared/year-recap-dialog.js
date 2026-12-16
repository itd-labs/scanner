import {
  symbol_047 as imported,
  symbol_035 as imported_2,
  symbol_031 as imported_3,
  symbol_029 as imported_4,
  b as imported_5,
} from "./anniversary-app.js";
import {
  symbol_001 as imported_6,
  symbol_002 as imported_7,
  symbol_004 as imported_8,
} from "./posts-api.js";
import {
  symbol_003 as imported_9,
  symbol_001 as imported_10,
} from "./recap-story.js";
import { symbol_001 as imported_11 } from "./tour-ui.js";
import "./contracts.js";
import "./chunk-3d909e8e2e2e.js";
import "./events-module.js";
import "./post-header-module.js";
import "../components/icon-zoom-in.js";
import "./werewolf.js";
import "./assets.js";
import "./store.js";
import "./subscription-api.js";
function fn_8dcf38f4({
  pending: arg,
  request: arg_2,
  identity: arg_3,
  onClose: arg_4,
  onShare: arg_5,
  initialIndex: arg_6,
  snapshot: arg_7,
  book: arg_8,
  onTour: arg_9,
  onVisible: arg_10,
}) {
  const local = imported(
    (arg) =>
      arg.status === "authenticated" && arg.profile?.id === arg_3.accountId,
  );
  imported_2(() => {
    if (!local) {
      arg_2?.abort();
      arg_4();
    }
  }, [local, arg_2, arg_4]);
  const [local_2, local_3] = imported_3(arg_7 ?? null);
  const [local_4, local_5] = imported_3("loading");
  const [local_6, local_7] = imported_3(0);
  imported_2(() => {
    arg_10(true);
    return () => {
      arg_8.sound.dispose();
      arg_10(false);
    };
  }, [arg_10, arg_8]);
  imported_2(() => {
    if (!local || arg_7) {
      return;
    }
    const local = (!local_6 && arg_2) || new AbortController();
    local_5("loading");
    (!local_6 && arg
      ? arg
      : imported_4.get("/year-recap/me", {
          signal: local.signal,
          skipErrorToast: true,
        })
    )
      .then((arg) => {
        if (!arg) {
          throw new Error("Recap request failed");
        }
        const { data: local } = arg;
        if (!local.signal.aborted) {
          local_3(local);
          if (!local) {
            local_5("empty");
          }
        }
      })
      .catch(() => {
        if (!local.signal.aborted) {
          local_5("error");
        }
      });
    return () => local.abort();
  }, [local, local_6, arg_7, arg_2, arg]);
  if (local) {
    return imported_5(imported_8, {
      immediateFocus: true,
      focusFallback: () =>
        document.querySelector(
          "[data-year-recap-banner] button:not(:disabled)",
        ),
      showHeader: false,
      title: "ИТД 1 год",
      onClose: arg_4,
      size: "wide",
      className: imported_9.modal,
      children: [
        imported_5("header", {
          className: imported_9.header,
          children: imported_5(imported_6, {
            variant: "ghost",
            size: "sm",
            iconOnly: true,
            "data-recap-nav": true,
            "aria-label": "Закрыть итоги",
            onClick: arg_4,
            children: imported_5(imported_7, {
              size: 16,
            }),
          }),
        }),
        local_2
          ? imported_5(imported_10, {
              recap: local_2,
              identity: arg_3,
              onShare: arg_5,
              initialIndex: arg_6,
              book: arg_8,
              onTour: (arg, arg_2, arg_3) =>
                arg_9(arg, arg_2, arg_3, imported_11),
            })
          : imported_5("div", {
              className: imported_9.status,
              role: "status",
              children: [
                local_4 === "loading"
                  ? "Загружаем итоги…"
                  : local_4 === "empty"
                    ? "Итоги пока не готовы"
                    : "Не удалось загрузить итоги",
                local_4 === "error" &&
                  imported_5(imported_6, {
                    variant: "secondary",
                    onClick: () => local_7((arg) => arg + 1),
                    children: "Попробовать снова",
                  }),
              ],
            }),
      ],
    });
  }
  return null;
}
export { fn_8dcf38f4 as default };
