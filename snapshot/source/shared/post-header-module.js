import {
  b as imported,
  symbol_002 as imported_2,
  symbol_031 as imported_3,
  symbol_035 as imported_4,
} from "./anniversary-app.js";
import { symbol_003 as imported_5 } from "./contracts.js";
const symbol_004 = ({
  filled: arg = false,
  size: arg_2 = 20,
  className: arg_3,
}) =>
  imported(imported_5, {
    name: arg ? "liked" : "like",
    size: arg_2,
    className: arg_3,
  });
const symbol_002 = ({ size: arg = 16 }) =>
  imported("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    fill: "none",
    viewBox: "0 0 16 16",
    children: [
      imported("path", {
        fill: "#0080FF",
        d: "M6.724.821a1.63 1.63 0 0 1 2.858.051l.556 1.042a1.634 1.634 0 0 0 1.672.856l1.155-.166c1.263-.181 2.238 1.108 1.742 2.303L14.253 6a1.69 1.69 0 0 0 .385 1.863l.847.815c.927.891.544 2.47-.685 2.821l-1.122.32a1.663 1.663 0 0 0-1.192 1.468l-.098 1.181c-.108 1.294-1.56 1.974-2.596 1.216l-.946-.693a1.62 1.62 0 0 0-1.872-.033l-.969.658c-1.06.721-2.49-.01-2.552-1.306l-.058-1.184a1.666 1.666 0 0 0-1.141-1.51l-1.11-.36C-.073 10.864-.402 9.272.556 8.413l.874-.783a1.69 1.69 0 0 0 .448-1.849l-.416-1.108c-.454-1.212.565-2.466 1.821-2.24l1.148.207a1.632 1.632 0 0 0 1.7-.796L6.724.82Z",
      }),
      imported("path", {
        stroke: "#fff",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        strokeWidth: "1.333",
        d: "M10.667 6.667 7.11 10.222 5.334 8.444",
      }),
    ],
  });
const symbol_007 = "../assets/icon2-44-dv1-bi-ws-o-2.svg";
const symbol_005 = "../assets/icon-37-wraw5-p7-h-2.svg";
const local_517891e9 = "yr26_FyqqASyf";
const local_a94b881f = "yr26_zT4l6V2w";
const local_d3960df6 = "yr26_CQmjZBlA";
const local_35ade7cf = "yr26_kiAzAtUs";
const local_297ff31d = "yr26_KFr1JdHw";
const local_dbd14a65 = "yr26_uE-csXIh";
const local_4c0d8161 = "yr26_f1ZmfxDl";
const local_f71ecdab = "yr26_--tWYTjc";
const local_d4e40b8b = "yr26_91AzUHGi";
const local_1a530cb2 = "yr26_PbddXbM6";
const local_c7f1e841 = "yr26_oaDxMFon";
const local_ec9ca210 = "yr26_wUfpSrly";
const local_c27006c0 = "yr26_ud85v3xc";
const local_37af36bd = "yr26_WNJTwy9U";
const local_46c22186 = "yr26_l5oofT4C";
const local_3f486720 = "yr26_eqKzK-w2";
const local_eccd9cb4 = "yr26_BtRP5Bw7";
const local_1996202f = "yr26_gIEvUg5Z";
const local_9eaaf8f4 = "yr26_CJEKZeU4";
const symbol_006 = {
  actions: local_517891e9,
  compact: local_a94b881f,
  action: local_d3960df6,
  views: local_35ade7cf,
  flush: local_297ff31d,
  actionsLeft: local_dbd14a65,
  disabled: local_4c0d8161,
  liked: local_f71ecdab,
  unliked: local_d4e40b8b,
  reposted: local_1a530cb2,
  noAnimation: local_c7f1e841,
  reactionWrapper: local_ec9ca210,
  batAnchor: local_c27006c0,
  actionsRight: local_37af36bd,
  captured: local_46c22186,
  capturedEmoji: local_3f486720,
  capturedText: local_eccd9cb4,
  capturedMobile: local_1996202f,
  capturedSolo: local_9eaaf8f4,
};
const local_2799d7d5 = "yr26_6dacSx8b";
const local_8c159607 = "yr26_iK0IIxbJ";
const local_005ab20c = "yr26_qVCtjjEk";
const local_e04cea9e = "yr26_hZty0CdY";
const local_e2624359 = "yr26_THJAUE2U";
const local_f6e57314 = "yr26_cqUJ8Di6";
const local_61655b7c = "yr26_wtyzR5ip";
const local_28704e24 = {
  counter: local_2799d7d5,
  digit: local_8c159607,
  prev: local_005ab20c,
  current: local_e04cea9e,
  animating: local_e2624359,
  up: local_f6e57314,
  down: local_61655b7c,
};
function fn_521198b9(arg) {
  if (arg >= 1000000) {
    const local = arg / 1000000;
    if (local % 1 === 0) {
      return `${local}M`;
    }
    return `${local.toFixed(1)}M`;
  }
  if (arg >= 1000) {
    const local = arg / 1000;
    if (local % 1 === 0) {
      return `${local}K`;
    }
    return `${local.toFixed(1)}K`;
  }
  return arg.toString();
}
function symbol_001({ value: arg }) {
  const local = fn_521198b9(arg);
  const local_2 = imported_2(arg);
  const local_3 = imported_2(local.length);
  const local_4 = imported_2(Date.now());
  const [local_5, local_6] = imported_3(() =>
    local.split("").map((arg, arg_2) => ({
      char: arg,
      prevChar: arg,
      isAnimating: false,
      key: arg_2,
    })),
  );
  const [local_7, local_8] = imported_3(null);
  imported_4(() => {
    if (Date.now() - local_4.current < 100) {
      local_2.current = arg;
      return;
    }
    if (arg === local_2.current) {
      return;
    }
    const local = arg > local_2.current ? "up" : "down";
    local_8(local);
    local_2.current = arg;
    const local_2 = local.split("");
    const local_3 = local_5.map((arg) => arg.char);
    const local_4 = Math.max(local_2.length, local_3.length);
    const local_5 = local_3
      .join("")
      .padStart(local_4, "./post-header-module.js")
      .split("");
    const local_6 = local_2
      .join("")
      .padStart(local_4, "./post-header-module.js")
      .split("")
      .map((arg, arg_2) => {
        const local = local_5[arg_2] || "./post-header-module.js";
        const local_2 = local_5[arg_2 - (local_4 - local_5.length)];
        if (arg !== local) {
          return (
            local_3.current++,
            {
              char: arg,
              prevChar: local,
              isAnimating: true,
              key: local_3.current,
            }
          );
        }
        return {
          char: arg,
          prevChar: arg,
          isAnimating: false,
          key: local_2?.key ?? arg_2,
        };
      })
      .filter(
        (arg) => arg.char !== "./post-header-module.js" || arg.isAnimating,
      );
    local_6(local_6);
    const local_7 = setTimeout(() => {
      local_6((arg) =>
        arg.map((arg) => ({
          ...arg,
          isAnimating: false,
        })),
      );
      local_8(null);
    }, 300);
    return () => clearTimeout(local_7);
  }, [arg]);
  if (!local_5.some((arg) => arg.isAnimating)) {
    return imported("span", {
      children: local,
    });
  }
  const local_9 =
    local_7 === "up"
      ? local_28704e24.up
      : local_7 === "down"
        ? local_28704e24.down
        : "";
  return imported("span", {
    className: local_28704e24.counter,
    children: local_5.map((arg) => {
      if (arg.isAnimating) {
        return imported(
          "span",
          {
            className: `${local_28704e24.digit} ${local_28704e24.animating} ${local_9}`,
            children: [
              imported("span", {
                className: local_28704e24.prev,
                children: arg.prevChar,
              }),
              imported("span", {
                className: local_28704e24.current,
                children: arg.char,
              }),
            ],
          },
          arg.key,
        );
      }
      return imported(
        "span",
        {
          children: arg.char,
        },
        arg.key,
      );
    }),
  });
}
const local_d8c2e90b = "yr26_sTrudpgV";
const local_f0d031c5 = "yr26_wTJ0NkF1";
const local_c29a33fa = "yr26_JuE4fRbY";
const local_f16012c3 = "yr26_zS84-B0D";
const local_2098dc5c = "yr26_-MaaT6rf";
const local_9435c683 = "yr26_sLPoNxYU";
const local_7d93e043 = "yr26_KTchdRas";
const local_52f22860 = "yr26_CuBf5bF6";
const local_f5d48edd = "yr26_yoWTbpKm";
const local_d10d641e = "yr26_Nf4I2kUa";
const local_42990e9f = "yr26_My87VsLm";
const local_3a4ec11b = "yr26_FUQVvEl3";
const local_c6fc680b = "yr26_eByiEJZP";
const local_a9817e28 = "yr26_t4NQuPCP";
const local_cb06c990 = "yr26_OeqdnvBX";
const local_4e184ba5 = "yr26_MUoDCuqI";
const local_677c4537 = "yr26_5cVBbUy3";
const local_ca236f20 = "yr26_-ri0Lbgs";
const local_21a1f11c = "yr26_znFl1swU";
const local_5de8a693 = "yr26_b2ZNOWVw";
const local_2ec9f928 = "yr26_RgDThFjQ";
const symbol_003 = {
  post: local_d8c2e90b,
  notebookPost: local_f0d031c5,
  originalNotebook: local_c29a33fa,
  text: local_f16012c3,
  notebookGrid: local_2098dc5c,
  notebookRuled: local_9435c683,
  notebookLabel: local_7d93e043,
  postInner: local_52f22860,
  isFeed: local_f5d48edd,
  postBody: local_d10d641e,
  avatarLink: local_42990e9f,
  postContent: local_3a4ec11b,
  textWrapper: local_c6fc680b,
  collapsed: local_a9817e28,
  expandButton: local_cb06c990,
  originalPost: local_4e184ba5,
  originalPostText: local_677c4537,
  originalPostHeader: local_ca236f20,
  originalPostTime: local_21a1f11c,
  originalPostMedia: local_5de8a693,
  haunted: local_2ec9f928,
};
const local_d6edaa97 = "yr26_680ywFGO";
const local_fb0d91fe = "yr26_iZUEMa2w";
const local_2ad21f22 = "yr26_HWlY3QVi";
const local_90253a75 = "yr26_-PFUOak-";
const local_0e84ab76 = "yr26_KuNvor-o";
const local_c6392dce = "yr26_S35XQ4xM";
const local_6cc36ab5 = "yr26_tpA7nARJ";
const local_3c4c05c5 = "yr26_0eBHHXR1";
const local_235bd4e4 = "yr26_DLV2GV87";
const local_33161c7a = "yr26_jdynCahX";
const symbol_008 = {
  header: local_d6edaa97,
  headerMain: local_fb0d91fe,
  headerAccessory: local_2ad21f22,
  hasAccessory: local_90253a75,
  authorInfo: local_0e84ab76,
  moreDropdown: local_c6392dce,
  pinnedBadge: local_6cc36ab5,
  authorLink: local_3c4c05c5,
  time: local_235bd4e4,
  edited: local_33161c7a,
};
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
