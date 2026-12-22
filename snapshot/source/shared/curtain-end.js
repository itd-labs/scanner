import {
  symbol_040 as imported,
  symbol_002 as imported_2,
  symbol_008 as imported_3,
  symbol_042 as imported_4,
  symbol_014 as imported_5,
  symbol_038 as imported_6,
  symbol_028 as imported_7,
} from "./button.js";
const local_e454ea41 = "modulepreload";
const local_c63495f5 = function (arg) {
  return `/${arg}`;
};
const local_603ced16 = {};
export const local_37dda470 = function (arg, arg_2, arg_3) {
  let local = Promise.resolve();
  if (arg_2 && arg_2.length > 0) {
    let local = function (arg) {
      return Promise.all(
        arg.map((arg) =>
          Promise.resolve(arg).then(
            (arg) => ({
              status: "fulfilled",
              value: arg,
            }),
            (arg) => ({
              status: "rejected",
              reason: arg,
            }),
          ),
        ),
      );
    };
    document.getElementsByTagName("link");
    const local_2 = document.querySelector("meta[property=csp-nonce]");
    const local_3 =
      (local_2 == null ? undefined : local_2.nonce) ||
      (local_2 == null ? undefined : local_2.getAttribute("nonce"));
    local = local(
      arg_2.map((arg) => {
        arg = local_c63495f5(arg);
        if (arg in local_603ced16) {
          return;
        }
        local_603ced16[arg] = true;
        const local = arg.endsWith(".css");
        const local_2 = local ? '[rel="stylesheet"]' : "";
        if (document.querySelector(`link[href="${arg}"]${local_2}`)) {
          return;
        }
        const local_3 = document.createElement("link");
        local_3.rel = local ? "stylesheet" : local_e454ea41;
        if (!local) {
          local_3.as = "script";
        }
        local_3.crossOrigin = "";
        local_3.href = arg;
        if (local_3) {
          local_3.setAttribute("nonce", local_3);
        }
        document.head.appendChild(local_3);
        if (local) {
          return new Promise((arg, arg_2) => {
            local_3.addEventListener("load", arg);
            local_3.addEventListener("error", () =>
              arg_2(new Error(`Unable to preload CSS for ${arg}`)),
            );
          });
        }
      }),
    );
  }
  function fn(arg) {
    const local = new Event("vite:preloadError", {
      cancelable: true,
    });
    local.payload = arg;
    window.dispatchEvent(local);
    if (!local.defaultPrevented) {
      throw arg;
    }
  }
  return local.then((arg) => {
    for (const local of arg || []) {
      if (local.status === "rejected") {
        fn(local.reason);
      }
    }
    return arg().catch(fn);
  });
};
function symbol_004(arg, arg_2) {
  const local = document.createElement("a");
  local.href = URL.createObjectURL(arg);
  local.download = arg_2;
  local.click();
  setTimeout(() => URL.revokeObjectURL(local.href), 1000);
}
export const local_27b53de6 = () =>
  typeof navigator !== "undefined" &&
  "share" in navigator &&
  matchMedia("(pointer: coarse)").matches;
const local_b41694e1 = "_name_1v5by_1";
const local_8715de19 = "_link_1v5by_9";
const local_d6aac3f9 = "_url_1v5by_14";
const local_dcdadb2e = "_linkActions_1v5by_28";
const local_0130a1db = "_pictures_1v5by_33";
const local_1f198f03 = "_picture_1v5by_33";
const local_c95a8e38 = "_preview_1v5by_45";
const local_2963f117 = "_story_1v5by_55";
const local_249b4b03 = "_qr_1v5by_64";
const local_c9f58a4e = "_targets_1v5by_71";
const local_b8d7dca3 = "_target_1v5by_71";
const local_5514cc0a = "_caption_1v5by_98";
export const local_d4daf793 = {
  name: local_b41694e1,
  link: local_8715de19,
  url: local_d6aac3f9,
  linkActions: local_dcdadb2e,
  pictures: local_0130a1db,
  picture: local_1f198f03,
  preview: local_c95a8e38,
  story: local_2963f117,
  qr: local_249b4b03,
  targets: local_c9f58a4e,
  target: local_b8d7dca3,
  caption: local_5514cc0a,
};
const local_ce9f9c1f = local_27b53de6();
function symbol_002({ url: arg, title: arg_2, children: arg_3 }) {
  const local = async () => {
    try {
      await navigator.clipboard.writeText(arg);
      imported_6("Ссылка скопирована");
    } catch {
      imported_6(
        "Не получилось скопировать. Выделите ссылку и скопируйте вручную",
        {
          tone: "error",
        },
      );
    }
  };
  return imported(imported_5, {
    children: [
      imported("input", {
        class: local_d4daf793.url,
        value: arg,
        readOnly: true,
        "aria-label": "Ссылка на голосование",
        onFocus: (arg) => arg.currentTarget.select(),
      }),
      imported("div", {
        class: local_d4daf793.linkActions,
        children: [
          imported(imported_2, {
            size: "lg",
            fullWidth: true,
            onClick: local,
            children: [
              imported(imported_3, {
                size: 20,
              }),
              "Скопировать",
            ],
          }),
          local_ce9f9c1f &&
            imported(imported_2, {
              size: "lg",
              variant: "secondary",
              isIcon: true,
              onClick: () =>
                navigator
                  .share({
                    title: arg_2,
                    url: arg,
                  })
                  .catch(() => {}),
              "aria-label": "Поделиться",
              "data-tip": "Поделиться",
              children: imported(imported_4, {
                size: 20,
              }),
            }),
          arg_3,
        ],
      }),
    ],
  });
}
export const local_0cd6f1d4 = imported_7(false);
const symbol_007 = () => local_0cd6f1d4.set(true);
const symbol_005 = () => local_0cd6f1d4.set(false);
const local_f16fc8ad = "../assets/hall-desktop-dmw7-dcs8.webp";
const local_61870aee = "../assets/hall-desktop-1600-bfs-f8elk.webp";
const local_582ed194 = "../assets/hall-mobile-d6-mbw-fi.webp";
const local_7e5db8b3 = "../assets/hall-mobile-860-bfv7-cl7-d.webp";
const local_9f344c54 = "../assets/wordmark-dkfewe-mc.webp";
const local_63b34872 = "../assets/wordmark-1100-abkz-urzr.webp";
export const local_ffa62d2e = "(orientation: portrait)";
const local_7736957f = {
  portrait: "57vh",
  landscape: "max(100vw, 177vh)",
};
const local_ad6d8287 = "(max-width: 640px) 89vw, min(48.5vw, 743px)";
const local_6bd17855 = {
  portrait: {
    srcset: `${local_7e5db8b3} 860w, ${local_582ed194} 1290w`,
    sizes: local_7736957f.portrait,
  },
  landscape: {
    src: local_f16fc8ad,
    srcset: `${local_61870aee} 1600w, ${local_f16fc8ad} 2688w`,
    sizes: local_7736957f.landscape,
  },
};
const symbol_003 = {
  src: local_9f344c54,
  srcset: `${local_63b34872} 1100w, ${local_9f344c54} 1784w`,
  sizes: local_ad6d8287,
};
function symbol_008() {
  for (const { srcset: local, sizes: local_2 } of [
    matchMedia(local_ffa62d2e).matches
      ? local_6bd17855.portrait
      : local_6bd17855.landscape,
    symbol_003,
  ]) {
    const local = new Image();
    local.fetchPriority = "high";
    local.sizes = local_2;
    local.srcset = local;
  }
}
function symbol_001({ class: arg }) {
  return imported("picture", {
    class: arg,
    "aria-hidden": "true",
    children: [
      imported("source", {
        media: local_ffa62d2e,
        srcset: local_6bd17855.portrait.srcset,
        sizes: local_6bd17855.portrait.sizes,
        width: 1290,
        height: 2281,
      }),
      imported("img", {
        src: local_6bd17855.landscape.src,
        srcset: local_6bd17855.landscape.srcset,
        sizes: local_6bd17855.landscape.sizes,
        alt: "",
        width: 2688,
        height: 1520,
        fetchpriority: "high",
        decoding: "async",
      }),
    ],
  });
}
const symbol_006 = "../assets/curtain-end-dari-ikz-k.webp";
export {
  symbol_001,
  symbol_002,
  symbol_003,
  symbol_004,
  symbol_005,
  symbol_006,
  symbol_007,
  symbol_008,
};
