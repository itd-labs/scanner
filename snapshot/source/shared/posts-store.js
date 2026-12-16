const local_a6d3a4be = (
  arg,
  arg_2 = local_a6d3a4be,
  arg_3 = arg_2.f ||
    (arg_2.f = [
      "assets/unresolved-001.js",
      "assets/anniversary-app.js",
      "assets/anniversary-app.css",
      "assets/postsApi.js",
      "assets/contracts.js",
      "assets/postsApi.css",
      "assets/unresolved-002.css",
      "assets/unresolved-003.js",
      "assets/IconTrash.js",
      "assets/IconZoomIn.js",
      "assets/unresolved-004.css",
      "assets/commentsStore.js",
    ]),
) => arg.map((arg) => arg_3[arg]);
import {
  symbol_031 as imported,
  symbol_002 as imported_2,
  q as imported_3,
  b as imported_4,
  symbol_035 as imported_5,
  symbol_001 as imported_6,
  symbol_017 as imported_7,
  symbol_051 as imported_8,
  symbol_028 as imported_9,
  symbol_005 as imported_10,
  symbol_048 as imported_11,
  symbol_020 as imported_12,
  symbol_029 as imported_13,
  symbol_046 as imported_14,
  symbol_036 as imported_15,
  symbol_050 as imported_16,
  symbol_037 as imported_17,
  symbol_044 as imported_18,
  symbol_033 as imported_19,
  symbol_047 as imported_20,
} from "./anniversary-app.js";
import {
  symbol_002 as imported_21,
  symbol_008 as imported_22,
  r as imported_23,
  symbol_006 as imported_24,
  symbol_011 as imported_25,
  symbol_001 as imported_26,
} from "./contracts.js";
import {
  symbol_002 as imported_27,
  symbol_001 as imported_28,
  symbol_016 as imported_29,
} from "./posts-api.js";
import {
  symbol_008 as imported_30,
  symbol_004 as imported_31,
  symbol_003 as imported_32,
  symbol_021 as imported_33,
  symbol_015 as imported_34,
  symbol_006 as imported_35,
  symbol_022 as imported_36,
  symbol_009 as imported_37,
  symbol_010 as imported_38,
} from "./werewolf.js";
function symbol_009(arg = "", arg_2 = []) {
  const [local, local_2] = imported(arg);
  const [local_3, local_4] = imported(arg_2);
  const local_5 = imported_2(null);
  const local_6 = imported_3((arg, arg_2) => {
    local_2(arg);
    local_4(arg_2);
  }, []);
  const local_7 = imported_3((arg) => {
    local_5.current?.insertText(arg);
  }, []);
  const local_8 = imported_3(() => {
    local_2("");
    local_4([]);
  }, []);
  return {
    text: local,
    spans: local_3,
    editorRef: local_5,
    handleChange: local_6,
    insertText: local_7,
    reset: local_8,
    setText: local_2,
    setSpans: local_4,
  };
}
const local_2266b1ba = ({ size: arg = 18 }) =>
  imported_4("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    children: [
      imported_4("path", {
        d: "M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z",
      }),
      imported_4("path", {
        d: "M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z",
      }),
    ],
  });
const local_f79a8e51 = ({ size: arg = 18 }) =>
  imported_4("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    children: [
      imported_4("polyline", {
        points: "16 18 22 12 16 6",
      }),
      imported_4("polyline", {
        points: "8 6 2 12 8 18",
      }),
    ],
  });
const local_595b56df = ({ size: arg = 18 }) =>
  imported_4("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    children: [
      imported_4("line", {
        x1: "19",
        y1: "4",
        x2: "10",
        y2: "4",
      }),
      imported_4("line", {
        x1: "14",
        y1: "20",
        x2: "5",
        y2: "20",
      }),
      imported_4("line", {
        x1: "15",
        y1: "4",
        x2: "9",
        y2: "20",
      }),
    ],
  });
const symbol_008 = ({ size: arg = 18 }) =>
  imported_4("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    children: [
      imported_4("path", {
        d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71",
      }),
      imported_4("path", {
        d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",
      }),
    ],
  });
const local_bb67df5f = ({ size: arg = 18 }) =>
  imported_4("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "currentColor",
    children: imported_4("path", {
      d: "M10 8c-2.2 0-4 1.8-4 4v6h6v-6H8c0-1.1.9-2 2-2V8zm8 0c-2.2 0-4 1.8-4 4v6h6v-6h-4c0-1.1.9-2 2-2V8z",
    }),
  });
const local_29080f6a = ({ size: arg = 18 }) =>
  imported_4("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    children: [
      imported_4("path", {
        d: "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94",
      }),
      imported_4("path", {
        d: "M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19",
      }),
      imported_4("line", {
        x1: "1",
        y1: "1",
        x2: "23",
        y2: "23",
      }),
      imported_4("path", {
        d: "M14.12 14.12a3 3 0 1 1-4.24-4.24",
      }),
    ],
  });
const local_2c195875 = ({ size: arg = 18 }) =>
  imported_4("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    children: [
      imported_4("path", {
        d: "M16 4H9a3 3 0 0 0-3 3c0 1.66 1.34 3 3 3h6",
      }),
      imported_4("path", {
        d: "M8 20h7a3 3 0 0 0 3-3c0-1.66-1.34-3-3-3H4",
      }),
      imported_4("line", {
        x1: "4",
        y1: "12",
        x2: "20",
        y2: "12",
      }),
    ],
  });
const local_4bedf0ab = ({ size: arg = 18 }) =>
  imported_4("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    children: [
      imported_4("path", {
        d: "M6 3v7a6 6 0 0 0 6 6 6 6 0 0 0 6-6V3",
      }),
      imported_4("line", {
        x1: "4",
        y1: "21",
        x2: "20",
        y2: "21",
      }),
    ],
  });
const local_59d4f3fb = ({ size: arg = 24 }) =>
  imported_4("svg", {
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "currentColor",
    children: imported_4("path", {
      d: "M8 5v14l11-7z",
    }),
  });
const symbol_012 = ({ size: arg = 20 }) =>
  imported_4("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    fill: "none",
    viewBox: "0 0 20 20",
    children: imported_4("path", {
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1.833",
      d: "m17.867 9.208-7.659 7.659a5.003 5.003 0 1 1-7.075-7.075l7.659-7.659a3.335 3.335 0 1 1 4.716 4.717l-7.666 7.658a1.667 1.667 0 1 1-2.359-2.358l7.075-7.067",
    }),
  });
const symbol_011 = ({ size: arg = 24 }) =>
  imported_4("svg", {
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    children: [
      imported_4("rect", {
        x: "3",
        y: "3",
        width: "18",
        height: "18",
        rx: "2",
        ry: "2",
      }),
      imported_4("circle", {
        cx: "8.5",
        cy: "8.5",
        r: "1.5",
      }),
      imported_4("polyline", {
        points: "21 15 16 10 5 21",
      }),
    ],
  });
const symbol_007 = ({ size: arg = 24 }) =>
  imported_4("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    children: imported_4("path", {
      fill: "currentColor",
      d: "M12 3c5 0 9 3.6 9 8a5 5 0 0 1-5 5h-1.8a1.5 1.5 0 0 0-1.5 1.5q0 .6.4 1 .3.4.4 1-.2 1.3-1.5 1.5c-5 0-9-4-9-9s4-9 9-9m-4.7 8a1.3 1.3 0 1 0 0 2.5 1.3 1.3 0 0 0 0-2.5m9-2a1.3 1.3 0 1 0 0 2.5 1.3 1.3 0 0 0 0-2.5m-7-2a1.2 1.2 0 1 0 0 2.5 1.2 1.2 0 0 0 0-2.5m4-1a1.3 1.3 0 1 0 0 2.5 1.3 1.3 0 0 0 0-2.5",
    }),
  });
const symbol_004 = ({ size: arg = 24 }) =>
  imported_4("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    fill: "none",
    viewBox: "0 0 24 24",
    children: imported_4("path", {
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "2",
      d: "M5 12h14M12 5v14",
    }),
  });
const local_4837987e = ({ size: arg = 20 }) =>
  imported_4("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    fill: "none",
    viewBox: "0 0 24 24",
    children: imported_4("path", {
      stroke: "currentColor",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "stroke-width": "2",
      d: "M18 20V10M12 20V4M6 20v-6",
    }),
  });
const local_40eb419c = ({ size: arg = 20, color: arg_2 = "currentColor" }) =>
  imported_4("svg", {
    width: arg,
    height: arg,
    viewBox: "0 0 20 20",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: [
      imported_4("path", {
        d: "M10 17.5a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Z",
        stroke: arg_2,
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
      imported_4("path", {
        d: "M7.6 11.908c.585.76 1.445 1.234 2.4 1.234.956 0 1.816-.474 2.4-1.234M7.308 7.504v-.043m-.038-.127a.188.188 0 1 0 .002.374.188.188 0 0 0-.002-.374ZM12.692 7.504v-.043m-.005-.127a.188.188 0 1 0 .002.374.188.188 0 0 0-.002-.374Z",
        stroke: arg_2,
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
    ],
  });
function symbol_016(arg) {
  return (
    !!arg &&
    arg.visible &&
    arg.phase === "active" &&
    arg.actionsEnabled === true
  );
}
const local_5c1ab7ee = "yr26_25PAeqba";
const local_c4da08c6 = "yr26_N4kGzgwB";
const local_72ad6313 = "yr26_4bmh96Fv";
const local_74c564d4 = "yr26_fCRnQwXY";
const local_35a32857 = "yr26_G5Cin67o";
const local_a85abe71 = {
  wrapper: local_5c1ab7ee,
  popup: local_c4da08c6,
  closing: local_72ad6313,
  loading: local_74c564d4,
  tabs: local_35a32857,
};
const local_27d448e3 = imported_8(() =>
  imported_9(
    () => import("./chunk-9435dacdf82f.js"),
    local_a6d3a4be([0, 1, 2, 3, 4, 5, 6]),
  ).then((arg) => ({
    default: arg.EmojiPicker,
  })),
);
const local_f06debfc = 280;
const local_f06debfc_2 = 380;
const local_f06debfc_3 = 8;
const local_f06debfc_4 = 8;
const local_f06debfc_5 = 1173;
const local_f06debfc_6 = 100;
const local_f06debfc_7 = 150;
const local_f06debfc_8 = 150;
function symbol_003({
  onEmojiSelect: arg,
  buttonClassName: arg_2,
  size: arg_3 = 20,
  interaction: arg_4 = "hover",
  canOpen: arg_5,
  mobileAlignToViewportEnd: arg_6 = false,
  native: arg_7 = false,
  recentScope: arg_8,
  containInChat: arg_9 = false,
  secondaryPanel: arg_10,
}) {
  const [local, local_2] = imported("emoji");
  const [local_3, local_4] = imported(false);
  const [local_5, local_6] = imported(false);
  const [local_7, local_8] = imported(null);
  const local_9 = imported_2(null);
  const local_10 = imported_2(null);
  const local_11 = imported_2(null);
  const local_12 = imported_2(null);
  const local_13 = imported_2(null);
  const local_14 = imported_2(null);
  const local_15 = imported_3(() => {
    const local = local_9.current;
    if (!local) {
      return;
    }
    const local_2 = local.getBoundingClientRect();
    const local_3 = window.visualViewport;
    const local_4 = local_3?.offsetTop ?? 0;
    const local_5 = local_3?.offsetLeft ?? 0;
    const local_6 = local_3?.height ?? window.innerHeight;
    const local_7 = local_3?.width ?? window.innerWidth;
    const local_8 = local_4 + local_6;
    const local_9 = local_5 + local_7;
    const local_10 = arg_9 ? local.closest("[data-chat-composer]") : null;
    const local_11 = local_10?.parentElement;
    const local_12 = local_11?.getBoundingClientRect();
    const local_13 = local_11
      ?.querySelector("[data-chat-topbar]")
      ?.getBoundingClientRect();
    const local_14 = Math.max(local_5, local_12?.left ?? local_5);
    const local_15 = Math.min(local_9, local_12?.right ?? local_9);
    const local_16 = Math.max(
      local_4,
      local_13?.bottom ?? local_12?.top ?? local_4,
    );
    const local_17 = Math.min(
      local_8,
      local_10?.getBoundingClientRect().top ?? local_8,
    );
    const local_18 = Math.max(
      0,
      Math.min(local_f06debfc_2, local_17 - local_16 - local_f06debfc_4 * 2),
    );
    const local_19 = local_8 - local_2.bottom;
    const local_20 = local_9 - local_2.left;
    const local_21 = local_2.right - local_5;
    const local_22 = local_19 >= local_18 + local_f06debfc_3 ? "bottom" : "top";
    const local_23 =
      local_20 >= local_f06debfc || local_20 > local_21 ? "left" : "right";
    let local_24;
    let local_25;
    if (local_22 === "top") {
      local_24 = local_2.top - local_18 - local_f06debfc_3;
    } else {
      local_24 = local_2.bottom + local_f06debfc_3;
    }
    if (local_23 === "left") {
      local_25 = local_2.left;
    } else {
      local_25 = local_2.right - local_f06debfc;
    }
    const local_26 = local_14 + local_f06debfc_4;
    const local_27 = Math.max(
      local_26,
      local_15 - local_f06debfc - local_f06debfc_4,
    );
    const local_28 = local_16 + local_f06debfc_4;
    const local_29 = Math.max(local_28, local_17 - local_18 - local_f06debfc_4);
    if (arg_6 && local_7 <= local_f06debfc_5) {
      local_25 = local_27;
    }
    local_25 = Math.min(Math.max(local_25, local_26), local_27);
    local_24 = Math.min(Math.max(local_24, local_28), local_29);
    const local_30 = `${local_22 === "top" ? "bottom" : "top"} ${arg_6 && local_7 <= local_f06debfc_5 ? "right" : local_23 === "left" ? "left" : "right"}`;
    local_8({
      top: local_24,
      left: local_25,
      height: local_18,
      transformOrigin: local_30,
    });
  }, [arg_6, arg_9]);
  const local_16 = imported_3(() => {
    if (!(local_3 || local_5 || (arg_5 && !arg_5()))) {
      local_15();
      local_2("emoji");
      local_4(true);
    }
  }, [local_3, local_5, local_15, arg_5]);
  const local_17 = imported_3(() => {
    if (!(!local_3 || local_5)) {
      local_6(true);
      local_14.current = window.setTimeout(() => {
        local_4(false);
        local_6(false);
      }, local_f06debfc_8);
    }
  }, [local_3, local_5]);
  const local_18 = () => {
    arg_4 === "hover" &&
      (local_13.current &&
        (clearTimeout(local_13.current), (local_13.current = null)),
      local_14.current &&
        (clearTimeout(local_14.current), (local_14.current = null)),
      local_5 && local_6(false),
      !local_3 &&
        (local_12.current = window.setTimeout(() => {
          local_16();
        }, local_f06debfc_6)));
  };
  const local_19 = () => {
    if (arg_4 === "hover") {
      if (local_12.current) {
        clearTimeout(local_12.current);
        local_12.current = null;
      }
      local_13.current = window.setTimeout(() => {
        local_17();
      }, local_f06debfc_7);
    }
  };
  imported_5(
    () => () => {
      if (local_12.current) {
        clearTimeout(local_12.current);
      }
      if (local_13.current) {
        clearTimeout(local_13.current);
      }
      if (local_14.current) {
        clearTimeout(local_14.current);
      }
    },
    [],
  );
  const local_20 = () => {
    if (local_13.current) {
      clearTimeout(local_13.current);
      local_13.current = null;
    }
    if (local_14.current) {
      clearTimeout(local_14.current);
      local_14.current = null;
    }
    if (local_5) {
      local_6(false);
    }
  };
  const local_21 = () => {
    if (arg_4 === "hover") {
      local_13.current = window.setTimeout(() => {
        local_17();
      }, local_f06debfc_7);
    }
  };
  const local_22 = () => {
    arg_4 === "click" && (local_3 ? local_17() : local_16());
  };
  imported_5(() => {
    if (!local_3 || arg_4 !== "click") {
      return;
    }
    const local = (arg) => {
      const local = arg.target;
      if (!(
        local &&
        (local_10.current?.contains(local) || local_11.current?.contains(local))
      )) {
        local_17();
      }
    };
    const local_2 = (arg) => {
      if (arg.key === "Escape") {
        arg.preventDefault();
        arg.stopImmediatePropagation();
        local_17();
      }
    };
    document.addEventListener("pointerdown", local);
    document.addEventListener("keydown", local_2);
    return () => {
      document.removeEventListener("pointerdown", local);
      document.removeEventListener("keydown", local_2);
    };
  }, [local_3, arg_4, local_17]);
  imported_5(() => {
    if (!local_3) {
      return;
    }
    const local = window.visualViewport;
    window.addEventListener("resize", local_15);
    local?.addEventListener("resize", local_15);
    local?.addEventListener("scroll", local_15);
    return () => {
      window.removeEventListener("resize", local_15);
      local?.removeEventListener("resize", local_15);
      local?.removeEventListener("scroll", local_15);
    };
  }, [local_3, local_15]);
  imported_5(() => {
    if (!local_3 || !arg_9 || typeof ResizeObserver === "undefined") {
      return;
    }
    const local = local_9.current?.closest("[data-chat-composer]");
    if (!local) {
      return;
    }
    const local_2 = new ResizeObserver(local_15);
    local_2.observe(local);
    const local_3 = local.parentElement?.querySelector("[data-chat-topbar]");
    if (local_3) {
      local_2.observe(local_3);
    }
    return () => local_2.disconnect();
  }, [local_3, arg_9, local_15]);
  const local_23 = (arg) => {
    if (!(
      arg.target instanceof Element && arg.target.closest("input, textarea")
    )) {
      arg.preventDefault();
    }
  };
  return imported_4("div", {
    ref: local_10,
    className: local_a85abe71.wrapper,
    onMouseEnter: local_18,
    onMouseLeave: local_19,
    onMouseDown: local_23,
    children: [
      imported_4("button", {
        ref: local_9,
        type: "button",
        className: arg_2,
        title: "Добавить эмоджи",
        "aria-label": "Добавить эмодзи",
        "aria-expanded": local_3,
        onClick: local_22,
        children: imported_4(local_40eb419c, {
          size: arg_3,
        }),
      }),
      local_3 &&
        local_7 &&
        imported_6(
          imported_4("div", {
            ref: local_11,
            className: `${local_a85abe71.popup} ${local_5 ? local_a85abe71.closing : ""}`,
            style: {
              position: "fixed",
              top: local_7.top,
              left: local_7.left,
              transformOrigin: local_7.transformOrigin,
            },
            onMouseEnter: local_20,
            onMouseLeave: local_21,
            onMouseDown: local_23,
            children: [
              arg_10 &&
                imported_4("nav", {
                  className: local_a85abe71.tabs,
                  "aria-label": "Эмодзи и стикеры",
                  children: [
                    imported_4("button", {
                      type: "button",
                      "aria-pressed": local === "emoji",
                      onClick: () => local_2("emoji"),
                      children: "Эмодзи",
                    }),
                    imported_4("button", {
                      type: "button",
                      "aria-pressed": local === "secondary",
                      onClick: () => local_2("secondary"),
                      children: arg_10.label,
                    }),
                  ],
                }),
              arg_10 && local === "secondary"
                ? arg_10.render(Math.max(0, local_7.height - 44), local_17)
                : imported_4(imported_7, {
                    fallback: imported_4("div", {
                      className: local_a85abe71.loading,
                      style: {
                        width: local_f06debfc,
                        height: Math.max(0, local_7.height - (arg_10 ? 44 : 0)),
                      },
                      role: "status",
                      children: "Загружаем эмодзи",
                    }),
                    children: imported_4(local_27d448e3, {
                      onEmojiSelect: arg,
                      height: Math.max(0, local_7.height - (arg_10 ? 44 : 0)),
                      native: arg_7,
                      recentScope: arg_8,
                    }),
                  }),
            ],
          }),
          document.body,
        ),
    ],
  });
}
const local_20ccddbd = "yr26_gTREBabW";
const local_10b3bc05 = "yr26_O4FRkx6e";
const local_648fc176 = "yr26_d8K4tlmz";
const local_9e4a2468 = "yr26_wgedT-5K";
const local_255ebfdf = "yr26_gUHdzCDq";
const local_92fe654a = "yr26_xxzGZf-u";
const local_4b7c8760 = "yr26_EehJ4YOx";
const local_4a37180b = "yr26_VGeLAHva";
const local_137eace1 = "yr26_abVdjkJ4";
const local_42f4b680 = "yr26_F26HzlRD";
const local_e506560e = "yr26_Qwro2qx1";
const local_3ef3cb2e = "yr26_z92tNouF";
const local_4c2ad2a8 = "yr26_HHwFZ4j2";
const local_0988547a = "yr26_VGzL5KUO";
const local_ea73800b = "yr26_1cbx9XgQ";
const local_3bcbf2bb = "yr26_hq601ZrH";
const local_31dcd54d = {
  editor: local_20ccddbd,
  empty: local_10b3bc05,
  bold: local_648fc176,
  italic: local_9e4a2468,
  underline: local_255ebfdf,
  strike: local_92fe654a,
  spoiler: local_4b7c8760,
  monospace: local_4a37180b,
  quote: local_137eace1,
  link: local_42f4b680,
  menu: local_e506560e,
  buttons: local_3ef3cb2e,
  button: local_4c2ad2a8,
  linkForm: local_0988547a,
  linkInput: local_ea73800b,
  linkSubmit: local_3bcbf2bb,
};
const local_dbbaf3b2 = {
  bold: local_31dcd54d.bold,
  italic: local_31dcd54d.italic,
  underline: local_31dcd54d.underline,
  strike: local_31dcd54d.strike,
  spoiler: local_31dcd54d.spoiler,
  monospace: local_31dcd54d.monospace,
  quote: local_31dcd54d.quote,
  link: local_31dcd54d.link,
};
function fn_6e13c644(arg) {
  return arg
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\n/g, "<br>");
}
function fn_2a874703(arg) {
  return arg
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
function fn_9d34860e(arg) {
  return arg !== "mention" && arg !== "hashtag";
}
function fn_676f8b02(arg, arg_2) {
  if (arg_2.length === 0) {
    return arg;
  }
  let local = arg;
  for (const local of arg_2) {
    if (!fn_9d34860e(local.type)) {
      continue;
    }
    const local = local_dbbaf3b2[local.type];
    const local_2 =
      local.type === "link" ? ` data-url="${fn_2a874703(local.url)}"` : "";
    local = `<span class="${local}"${local_2}>${local}</span>`;
  }
  return local;
}
function fn_833011fa(arg, arg_2, arg_3) {
  let local = 0;
  const local_2 = document.createTreeWalker(arg, NodeFilter.SHOW_TEXT);
  let local_3 = local_2.nextNode();
  while (local_3) {
    if (local_3 === arg_2) {
      return local + arg_3;
    }
    local += local_3.textContent?.length || 0;
    local_3 = local_2.nextNode();
  }
  return local;
}
function fn_5890bf29(arg, arg_2) {
  return arg
    .map((arg) => {
      const local = arg.offset + arg.length;
      if (arg.offset >= arg_2.length) {
        return null;
      }
      if (local > arg_2.length) {
        return {
          ...arg,
          length: arg_2.length - arg.offset,
        };
      }
      return arg;
    })
    .filter((arg) => arg !== null);
}
function fn_4d178f8b(arg) {
  const local = [];
  const local_2 = (arg, arg_2) => {
    if (arg.nodeType === Node.TEXT_NODE) {
      return arg_2 + (arg.textContent?.length || 0);
    }
    if (arg.nodeType === Node.ELEMENT_NODE) {
      const local = arg;
      if (local.tagName === "BR") {
        return arg_2 + 1;
      }
      let local_2 = null;
      for (const [local, local_2] of Object.entries(local_dbbaf3b2)) {
        if (local.classList.contains(local_2)) {
          local_2 = local;
          break;
        }
      }
      const local_3 = arg_2;
      let local_4 = arg_2;
      for (const local of Array.from(arg.childNodes)) {
        local_4 = local_2(local, local_4);
      }
      if (local_2 && local_4 > local_3) {
        const local =
          local_2 === "link"
            ? {
                type: "link",
                url: local.dataset.url || "",
                offset: local_3,
                length: local_4 - local_3,
              }
            : {
                type: local_2,
                offset: local_3,
                length: local_4 - local_3,
              };
        local.push(local);
      }
      return local_4;
    }
    return arg_2;
  };
  local_2(arg, 0);
  return local;
}
function fn_8ae913df(arg, arg_2) {
  let local = arg;
  while (local && local.nodeType !== Node.DOCUMENT_NODE) {
    if (local.nodeType === Node.ELEMENT_NODE) {
      const local = local;
      if (local.classList.contains(arg_2)) {
        return local;
      }
    }
    local = local.parentNode;
  }
  return null;
}
function fn_fd53a43f(arg) {
  const local = arg.parentNode;
  if (local) {
    while (arg.firstChild) {
      local.insertBefore(arg.firstChild, arg);
    }
    local.removeChild(arg);
  }
}
const local_f05391d9 = [
  {
    type: "bold",
    icon: local_2266b1ba,
    title: "Жирный",
  },
  {
    type: "italic",
    icon: local_595b56df,
    title: "Курсив",
  },
  {
    type: "underline",
    icon: local_4bedf0ab,
    title: "Подчёркнутый",
  },
  {
    type: "strike",
    icon: local_2c195875,
    title: "Зачёркнутый",
  },
  {
    type: "spoiler",
    icon: local_29080f6a,
    title: "Спойлер",
  },
  {
    type: "monospace",
    icon: local_f79a8e51,
    title: "Моноширинный",
  },
  {
    type: "quote",
    icon: local_bb67df5f,
    title: "Цитата",
  },
  {
    type: "link",
    icon: symbol_008,
    title: "Ссылка",
  },
];
const symbol_005 = imported_10(function (
  {
    value: arg,
    spans: arg_2,
    onChange: arg_3,
    placeholder: arg_4 = "Написать...",
    maxLength: arg_5 = 5000,
    autoFocus: arg_6 = false,
    className: arg_7 = "",
    minHeight: arg_8 = 40,
    maxHeight: arg_9 = 400,
    onSubmit: arg_10,
    disableFormatting: arg_11 = false,
    onImagePaste: arg_12,
  },
  arg_13,
) {
  const local = imported_2(null);
  const [local_2, local_3] = imported(false);
  const [local_4, local_5] = imported({
    x: 0,
    y: 0,
  });
  const [local_6, local_7] = imported(false);
  const [local_8, local_9] = imported("");
  const local_10 = imported_2(null);
  const local_11 = imported_2(null);
  const local_12 = imported_2(null);
  const local_13 = imported_2(false);
  const local_14 = imported_2(false);
  const local_15 = imported_2(arg);
  const local_16 = imported_2(arg_2);
  const local_17 = imported_2(arg_3);
  imported_5(() => {
    local_15.current = arg;
    local_16.current = arg_2;
    local_17.current = arg_3;
  }, [arg, arg_2, arg_3]);
  imported_11(
    arg_13,
    () => ({
      insertText: (arg) => {
        const local = local.current;
        if (!local) {
          return;
        }
        local.focus();
        const local_2 = window.getSelection();
        if (!local_2) {
          return;
        }
        let local_3 = 0;
        if (local_2.rangeCount > 0) {
          const local = local_2.getRangeAt(0);
          local_3 = fn_833011fa(local, local.startContainer, local.startOffset);
        }
        const local_4 = local_15.current;
        const local_5 = local_16.current;
        const local_6 =
          local_4.slice(0, local_3) + arg + local_4.slice(local_3);
        const local_7 = local_5.map((arg) => {
          if (arg.offset >= local_3) {
            return {
              ...arg,
              offset: arg.offset + arg.length,
            };
          }
          if (arg.offset + arg.length > local_3) {
            return {
              ...arg,
              length: arg.length + arg.length,
            };
          }
          return arg;
        });
        local_14.current = true;
        local_15.current = local_6;
        local_16.current = local_7;
        const local_8 = document.createTextNode(arg);
        if (local_2.rangeCount > 0) {
          const local = local_2.getRangeAt(0);
          local.deleteContents();
          local.insertNode(local_8);
          local.setStartAfter(local_8);
          local.setEndAfter(local_8);
          local_2.removeAllRanges();
          local_2.addRange(local);
        }
        local_17.current(local_6, local_7);
      },
      focus: () => {
        local.current?.focus();
      },
    }),
    [],
  );
  const local_18 = imported_3(() => {
    if (!arg) {
      return "";
    }
    if (arg_2.length === 0) {
      return fn_6e13c644(arg);
    }
    const local = [...arg_2].sort((arg, arg_2) => arg.offset - arg_2.offset);
    const local_2 = [];
    for (const local of local) {
      local_2.push({
        pos: local.offset,
        type: "start",
        span: local,
      });
      local_2.push({
        pos: local.offset + local.length,
        type: "end",
        span: local,
      });
    }
    local_2.sort((arg, arg_2) => {
      if (arg.pos !== arg_2.pos) {
        return arg.pos - arg_2.pos;
      }
      if (arg.type !== arg_2.type) {
        if (arg.type === "end") {
          return -1;
        }
        return 1;
      }
      return 0;
    });
    let local_3 = "";
    let local_4 = 0;
    const local_5 = [];
    for (const local of local_2) {
      if (local.pos > local_4) {
        const local = arg.substring(local_4, local.pos);
        local_3 += fn_676f8b02(fn_6e13c644(local), local_5);
        local_4 = local.pos;
      }
      if (local.type === "start") {
        local_5.push(local.span);
      } else {
        const local = local_5.indexOf(local.span);
        if (local !== -1) {
          local_5.splice(local, 1);
        }
      }
    }
    if (local_4 < arg.length) {
      const local = arg.substring(local_4);
      local_3 += fn_676f8b02(fn_6e13c644(local), local_5);
    }
    return local_3 || "<br>";
  }, [arg, arg_2]);
  imported_5(() => {
    if (local_14.current) {
      local_14.current = false;
      return;
    }
    const local = local.current;
    if (!local || (document.activeElement === local && arg !== "")) {
      return;
    }
    const local_2 = local_18();
    if (local.innerHTML !== local_2) {
      local.innerHTML = local_2;
    }
  }, [local_18, arg]);
  imported_5(() => {
    if (arg_6 && local.current) {
      const local = local.current;
      local.focus();
      if (local.childNodes.length > 0) {
        const local = window.getSelection();
        if (local) {
          const local = document.createRange();
          local.selectNodeContents(local);
          local.collapse(false);
          local.removeAllRanges();
          local.addRange(local);
        }
      }
    }
  }, [arg_6]);
  imported_5(() => {
    if (local_6 && local_11.current) {
      local_11.current.focus();
    }
  }, [local_6]);
  const local_19 = imported_3(
    (arg) => {
      if (local_13.current) {
        return;
      }
      const local = local.current;
      if (!local) {
        return;
      }
      if (arg?.data === "./posts-store.js") {
        const local = window.getSelection();
        if (local && local.rangeCount > 0) {
          const local = local.getRangeAt(0).startContainer;
          let local_2 = null;
          let local_3 = local;
          while (local_3 && local_3 !== local) {
            if (local_3.nodeType === Node.ELEMENT_NODE) {
              const local = local_3;
              if (local.tagName === "SPAN" && local.className) {
                local_2 = local;
                break;
              }
            }
            local_3 = local_3.parentNode;
          }
          if (local_2) {
            const local = local_2.textContent || "";
            if (local.endsWith("./posts-store.js")) {
              local_2.textContent = local.slice(0, -1);
              const local = document.createTextNode("./posts-store.js");
              local_2.parentNode?.insertBefore(local, local_2.nextSibling);
              const local_2 = document.createRange();
              local_2.setStartAfter(local);
              local_2.setEndAfter(local);
              local.removeAllRanges();
              local.addRange(local_2);
            }
          }
        }
      }
      const local_2 = local.innerText.replace(/\n$/, "");
      if (local_2.length > arg_5) {
        const local = local_2.substring(0, arg_5);
        local_14.current = true;
        arg_3(local, fn_5890bf29(arg_2, local));
        return;
      }
      const local_3 = fn_4d178f8b(local);
      local_14.current = true;
      arg_3(local_2, local_3);
    },
    [arg_5, arg_3, arg_2],
  );
  const local_20 = imported_3(
    (arg) => {
      if (arg_11) {
        return;
      }
      const local = window.getSelection();
      if (!local || local.isCollapsed) {
        return;
      }
      arg.preventDefault();
      local_12.current = local.getRangeAt(0).cloneRange();
      const local_2 = Math.max(
        10,
        Math.min(arg.clientX - 150, window.innerWidth - 310),
      );
      const local_3 = Math.max(10, arg.clientY - 50);
      local_5({
        x: local_2,
        y: local_3,
      });
      local_3(true);
    },
    [arg_11],
  );
  const local_21 = imported_3(
    (arg) => {
      arg.preventDefault();
      if (arg_12 && arg.clipboardData?.files?.length) {
        const local = Array.from(arg.clipboardData.files).filter((arg) =>
          arg.type.startsWith("image/"),
        );
        if (local.length > 0) {
          arg_12(local);
          return;
        }
      }
      const local = arg.clipboardData?.getData("text/plain") || "";
      if (!local) {
        return;
      }
      const local_2 = window.getSelection();
      if (!local_2 || !local_2.rangeCount) {
        return;
      }
      const local_3 = local_2.getRangeAt(0);
      local_3.deleteContents();
      const local_4 = document.createTextNode(local);
      local_3.insertNode(local_4);
      local_3.setStartAfter(local_4);
      local_3.setEndAfter(local_4);
      local_2.removeAllRanges();
      local_2.addRange(local_3);
      local_19();
    },
    [local_19, arg_12],
  );
  const local_22 = imported_3(() => {
    const local = local.current;
    if (local && !local_15.current) {
      const local = window.getSelection();
      if (local) {
        const local = document.createRange();
        local.setStart(local, 0);
        local.collapse(true);
        local.removeAllRanges();
        local.addRange(local);
      }
    }
  }, []);
  const local_23 = imported_3(
    (arg) => {
      if (arg.key === "Enter" && !arg.shiftKey && arg_10) {
        arg.preventDefault();
        arg_10();
        return;
      }
      if (!arg_11 && (arg.ctrlKey || arg.metaKey)) {
        let local = null;
        switch (arg.key.toLowerCase()) {
          case "b":
            local = "bold";
            break;
          case "i":
            local = "italic";
            break;
          case "u":
            local = "underline";
            break;
        }
        if (local) {
          arg.preventDefault();
          local_24(local);
        }
      }
    },
    [arg_10, arg_11],
  );
  const local_24 = imported_3(
    (arg, arg_2) => {
      const local = local.current;
      if (!local) {
        return;
      }
      const local_2 = window.getSelection();
      if (
        !local_2 ||
        (local_12.current &&
          (local_2.removeAllRanges(), local_2.addRange(local_12.current)),
        local_2.isCollapsed)
      ) {
        return;
      }
      const local_3 = local_2.getRangeAt(0);
      const local_4 = document.createElement("span");
      local_4.className = local_dbbaf3b2[arg];
      if (arg === "link" && arg_2) {
        local_4.dataset.url = arg_2;
      }
      const local_5 = fn_8ae913df(
        local_3.commonAncestorContainer,
        local_dbbaf3b2[arg],
      );
      if (local_5) {
        fn_fd53a43f(local_5);
      } else {
        try {
          local_3.surroundContents(local_4);
        } catch {
          const local = local_3.extractContents();
          local_4.appendChild(local);
          local_3.insertNode(local_4);
        }
      }
      local_19();
      local_3(false);
      local_7(false);
      local_9("");
      local_12.current = null;
      local.focus();
    },
    [local_19],
  );
  const local_25 = imported_3(
    (arg) => {
      if (arg === "link") {
        local_7(true);
      } else {
        local_24(arg);
      }
    },
    [local_24],
  );
  const local_26 = imported_3(
    (arg) => {
      arg.preventDefault();
      if (local_8.trim()) {
        local_24("link", local_8.trim());
      }
    },
    [local_24, local_8],
  );
  imported_5(() => {
    if (!local_2) {
      return;
    }
    const local = (arg) => {
      if (local_10.current && !local_10.current.contains(arg.target)) {
        local_3(false);
        local_7(false);
        local_9("");
        local_12.current = null;
      }
    };
    const local_2 = () => {
      local_3(false);
      local_7(false);
      local_9("");
      local_12.current = null;
    };
    document.addEventListener("mousedown", local);
    window.addEventListener("scroll", local_2, true);
    return () => {
      document.removeEventListener("mousedown", local);
      window.removeEventListener("scroll", local_2, true);
    };
  }, [local_2]);
  const local_27 = !arg;
  return imported_4(imported_12, {
    children: [
      imported_4("div", {
        ref: local,
        className: `${local_31dcd54d.editor} ${arg_7} ${local_27 ? local_31dcd54d.empty : ""}`,
        contentEditable: true,
        spellcheck: false,
        "data-placeholder": arg_4,
        onInput: (arg) => local_19(arg),
        onFocus: local_22,
        onPaste: local_21,
        onContextMenu: local_20,
        onKeyDown: local_23,
        onCompositionStart: () => {
          local_13.current = true;
        },
        onCompositionEnd: () => {
          local_13.current = false;
          local_19();
        },
        style: {
          minHeight: arg_8,
          maxHeight: arg_9,
        },
      }),
      local_2 &&
        imported_6(
          imported_4("div", {
            ref: local_10,
            className: local_31dcd54d.menu,
            style: {
              left: local_4.x,
              top: local_4.y,
            },
            children: local_6
              ? imported_4("form", {
                  className: local_31dcd54d.linkForm,
                  onSubmit: local_26,
                  children: [
                    imported_4("input", {
                      ref: local_11,
                      type: "url",
                      className: local_31dcd54d.linkInput,
                      placeholder: "https://...",
                      value: local_8,
                      onInput: (arg) => local_9(arg.target.value),
                    }),
                    imported_4("button", {
                      type: "submit",
                      className: local_31dcd54d.linkSubmit,
                      disabled: !local_8.trim(),
                      children: "OK",
                    }),
                  ],
                })
              : imported_4("div", {
                  className: local_31dcd54d.buttons,
                  children: local_f05391d9.map(
                    ({ type: arg, icon: arg_2, title: arg_3 }) =>
                      imported_4(
                        "button",
                        {
                          type: "button",
                          className: local_31dcd54d.button,
                          onClick: () => local_25(arg),
                          title: arg_3,
                          children: imported_4(arg_2, {
                            size: 16,
                          }),
                        },
                        arg,
                      ),
                  ),
                }),
          }),
          document.body,
        ),
    ],
  });
});
const local_8e25d943 = "yr26_jGlZd0E4";
const local_fad04647 = "yr26_njPDGinr";
const local_1b742d2d = "yr26_hZagNFkK";
const local_c2cb2439 = "yr26_kYLDkQnk";
const local_3f6c792b = "yr26_isFAuJHN";
const local_dfcf2e87 = "yr26_6vBrk19l";
const local_d042f565 = "yr26_jV3qKzCq";
const local_b7b49142 = "yr26_G-Fw8Aob";
const local_deb44a29 = "yr26_SUYO52ga";
const local_7c19c213 = "yr26_4dvu5BXR";
const local_d3ef2c87 = "yr26_D-G4a7y0";
const local_f65ca12a = "yr26_KYLmTzxL";
const local_d82a25a1 = "yr26_faOyYP-c";
const local_06f04165 = "yr26_gSBkg2Ra";
const local_59022120 = "yr26_1Q4NbBon";
const local_b439cfee = "yr26_MDMgoKuK";
const local_a18fed58 = "yr26_glPyBtuR";
const local_034b50a1 = "yr26_dYDWml7d";
const local_4c35e009 = "yr26_Y1K8kWy7";
const local_01e0a875 = "yr26_MYnWaB8E";
const local_654b8d76 = "yr26_QnsAdMXM";
const local_eb7ad10b = "yr26_Ex398EeH";
const local_fb8c66df = "yr26_cEhirk8I";
const local_5e7e6400 = "yr26_Y5saL-jG";
const local_577fa9d3 = "yr26_eOOoHSlk";
const local_2db1bd98 = "yr26_SMfWLc7O";
const local_85a7038d = "yr26_591PLJAx";
const local_dcbb3523 = "yr26_Z0uJc2ow";
const local_91c48eda = "yr26_agqjtsXM";
const local_bce77696 = "yr26_QyBF932N";
const local_1592f59d = "yr26_SK8PN3zx";
const local_9d0ceee4 = "yr26_0fi3k00J";
const local_a46cd5f3 = "yr26_Ik2kwZDR";
const local_cd589be9 = "yr26_caUO9E4B";
const local_2e9a64eb = "yr26_10I8fTZk";
const local_02be1a2a = "yr26_JC5VAijJ";
const local_d131c1c2 = "yr26_Tb7ApOYF";
const local_705dd44f = "yr26_yYebgg7M";
const local_60069924 = "yr26_vWh7HohE";
const local_f41840a6 = "yr26_NSd9idky";
const local_f89171b7 = "yr26_ihXDFh8y";
const local_dd2178ed = "yr26_xIv-8QC5";
const local_45bec1d1 = "yr26_Kys8v4WU";
const local_d331a613 = "yr26_CuHmsxDc";
const local_d1691bdc = "yr26_slxcFZli";
const local_a9d346b7 = "yr26_ZyX2-EOB";
const local_4ff042da = "yr26_oMuR5sh7";
const local_f9584315 = "yr26_CcIT--EE";
const local_5b499bce = "yr26_zjGpFc-1";
const local_940a7f46 = "yr26_9wpDwwVL";
const local_1f1150a5 = "yr26_5sVYBt0j";
const local_09730ac2 = {
  form: local_8e25d943,
  notebookGrid: local_fad04647,
  notebookRuled: local_1b742d2d,
  editor: local_c2cb2439,
  mediaButton: local_3f6c792b,
  dragActive: local_dfcf2e87,
  whatsNew: local_d042f565,
  dragOverlay: local_b7b49142,
  attachments: local_deb44a29,
  attachmentPreview: local_7c19c213,
  uploading: local_d3ef2c87,
  uploadError: local_f65ca12a,
  videoPreviewWrapper: local_d82a25a1,
  videoPlayIcon: local_06f04165,
  uploadOverlay: local_59022120,
  spinner: local_b439cfee,
  errorOverlay: local_a18fed58,
  errorText: local_034b50a1,
  removeAttachment: local_4c35e009,
  actions: local_01e0a875,
  mediaButtons: local_654b8d76,
  submitGroup: local_eb7ad10b,
  charCount: local_fb8c66df,
  error: local_5e7e6400,
  pollContainer: local_577fa9d3,
  pollHeader: local_2db1bd98,
  pollTitle: local_85a7038d,
  pollClose: local_dcbb3523,
  pollQuestion: local_91c48eda,
  pollOptions: local_bce77696,
  pollOptionRow: local_1592f59d,
  pollOption: local_9d0ceee4,
  removeOption: local_a46cd5f3,
  addOption: local_cd589be9,
  pollFooter: local_2e9a64eb,
  pollToggle: local_02be1a2a,
  active: local_d131c1c2,
  notebookLabel: local_705dd44f,
  notebookPicker: local_60069924,
  notebookPickerHeader: local_f41840a6,
  notebookOptions: local_f89171b7,
  notebookOptionRow: local_dd2178ed,
  notebookOption: local_45bec1d1,
  notebookOptionActive: local_d331a613,
  gridSwatch: local_d1691bdc,
  ruledSwatch: local_a9d346b7,
  notebookBuy: local_4ff042da,
  notebookUnavailable: local_f9584315,
  notebookButton: local_5b499bce,
  notebookIcon: local_940a7f46,
  submitError: local_1f1150a5,
};
function fn_12ea3240({ src: arg, type: arg_2 }) {
  if (arg_2 === "video") {
    return imported_4("div", {
      className: local_09730ac2.videoPreviewWrapper,
      children: [
        imported_4("video", {
          src: arg,
          preload: "metadata",
        }),
        imported_4("div", {
          className: local_09730ac2.videoPlayIcon,
          children: imported_4(local_59d4f3fb, {
            size: 24,
          }),
        }),
      ],
    });
  }
  return imported_4("img", {
    src: arg,
    alt: "",
  });
}
function symbol_001({ images: arg, uploadingImages: arg_2, onRemove: arg_3 }) {
  if (arg.length > 0 || arg_2.length > 0) {
    return imported_4("div", {
      className: local_09730ac2.attachments,
      children: [
        arg.map((arg) =>
          imported_4(
            "div",
            {
              className: local_09730ac2.attachmentPreview,
              children: [
                imported_4(fn_12ea3240, {
                  src: arg.previewUrl,
                  type: arg.type,
                }),
                imported_4("button", {
                  className: local_09730ac2.removeAttachment,
                  onClick: () => arg_3(arg.id),
                  children: imported_4(imported_27, {}),
                }),
              ],
            },
            arg.id,
          ),
        ),
        arg_2.map((arg) =>
          imported_4(
            "div",
            {
              className: `${local_09730ac2.attachmentPreview} ${arg.error ? local_09730ac2.uploadError : local_09730ac2.uploading}`,
              children: [
                imported_4(fn_12ea3240, {
                  src: arg.previewUrl,
                  type: arg.type,
                }),
                !arg.error &&
                  imported_4("div", {
                    className: local_09730ac2.uploadOverlay,
                    children: imported_4("div", {
                      className: local_09730ac2.spinner,
                    }),
                  }),
                arg.error &&
                  imported_4("div", {
                    className: local_09730ac2.errorOverlay,
                    children: imported_4("span", {
                      className: local_09730ac2.errorText,
                      children: arg.error,
                    }),
                  }),
                imported_4("button", {
                  className: local_09730ac2.removeAttachment,
                  onClick: () => arg_3(arg.id),
                  children: imported_4(imported_27, {}),
                }),
              ],
            },
            arg.id,
          ),
        ),
      ],
    });
  }
  return null;
}
const local_e3ec6254 = {
  MAX_CHARS: 1000,
  MAX_IMAGES: 10,
  MIN_POLL_OPTIONS: 2,
  MAX_POLL_OPTIONS: 10,
  MAX_POLL_QUESTION_LENGTH: 200,
  MAX_POLL_OPTION_LENGTH: 100,
  MAX_TEXTAREA_HEIGHT: 400,
};
function fn_d781216e({
  poll: arg,
  onQuestionChange: arg_2,
  onOptionChange: arg_3,
  onAddOption: arg_4,
  onRemoveOption: arg_5,
  onMultipleChoiceToggle: arg_6,
  onClose: arg_7,
}) {
  return imported_4("div", {
    className: local_09730ac2.pollContainer,
    children: [
      imported_4("div", {
        className: local_09730ac2.pollHeader,
        children: [
          imported_4("span", {
            className: local_09730ac2.pollTitle,
            children: "Опрос",
          }),
          imported_4("button", {
            className: local_09730ac2.pollClose,
            onClick: arg_7,
            children: imported_4(imported_27, {}),
          }),
        ],
      }),
      imported_4("input", {
        type: "text",
        className: local_09730ac2.pollQuestion,
        placeholder: "Вопрос опроса",
        value: arg.question,
        onInput: (arg) => arg_2(arg.target.value),
      }),
      imported_4("div", {
        className: local_09730ac2.pollOptions,
        children: arg.options.map((arg, arg_2) =>
          imported_4(
            "div",
            {
              className: local_09730ac2.pollOptionRow,
              children: [
                imported_4("input", {
                  type: "text",
                  className: local_09730ac2.pollOption,
                  placeholder: `Вариант ${arg_2 + 1}`,
                  value: arg.text,
                  maxLength: 50,
                  onInput: (arg) => arg_3(arg.id, arg.target.value),
                }),
                arg.options.length > local_e3ec6254.MIN_POLL_OPTIONS &&
                  imported_4("button", {
                    className: local_09730ac2.removeOption,
                    onClick: () => arg_5(arg.id),
                    children: imported_4(imported_27, {}),
                  }),
              ],
            },
            arg.id,
          ),
        ),
      }),
      arg.options.length < local_e3ec6254.MAX_POLL_OPTIONS &&
        imported_4("button", {
          className: local_09730ac2.addOption,
          onClick: arg_4,
          children: [
            imported_4(symbol_004, {}),
            imported_4("span", {
              children: "Добавить вариант",
            }),
          ],
        }),
      imported_4("div", {
        className: local_09730ac2.pollFooter,
        children: imported_4("label", {
          className: local_09730ac2.pollToggle,
          children: [
            imported_4("input", {
              type: "checkbox",
              checked: arg.multipleChoice,
              onChange: arg_6,
            }),
            imported_4("span", {
              children: "Несколько вариантов ответа",
            }),
          ],
        }),
      }),
    ],
  });
}
const local_54b59c52 = {
  question: "",
  options: [
    {
      id: "1",
      text: "",
    },
    {
      id: "2",
      text: "",
    },
  ],
  multipleChoice: false,
};
function fn_79fd0324() {
  const [local, local_2] = imported(false);
  const [local_3, local_4] = imported(local_54b59c52);
  const local_5 = imported_3((arg) => {
    if (arg.length <= local_e3ec6254.MAX_POLL_QUESTION_LENGTH) {
      local_4((arg) => ({
        ...arg,
        question: arg,
      }));
    }
  }, []);
  const local_6 = imported_3((arg, arg_2) => {
    if (arg_2.length <= local_e3ec6254.MAX_POLL_OPTION_LENGTH) {
      local_4((arg) => ({
        ...arg,
        options: arg.options.map((arg) => {
          if (arg.id === arg) {
            return {
              ...arg,
              text: arg_2,
            };
          }
          return arg;
        }),
      }));
    }
  }, []);
  const local_7 = imported_3(() => {
    if (local_3.options.length < local_e3ec6254.MAX_POLL_OPTIONS) {
      local_4((arg) => ({
        ...arg,
        options: [
          ...arg.options,
          {
            id: Date.now().toString(),
            text: "",
          },
        ],
      }));
    }
  }, [local_3.options.length]);
  const local_8 = imported_3(
    (arg) => {
      if (local_3.options.length > local_e3ec6254.MIN_POLL_OPTIONS) {
        local_4((arg) => ({
          ...arg,
          options: arg.options.filter((arg) => arg.id !== arg),
        }));
      }
    },
    [local_3.options.length],
  );
  const local_9 = imported_3(() => {
    local_4((arg) => ({
      ...arg,
      multipleChoice: !arg.multipleChoice,
    }));
  }, []);
  const local_10 = imported_3(() => {
    local_2(false);
    local_4(local_54b59c52);
  }, []);
  const local_11 = imported_3(() => {
    local_2((arg) => !arg);
  }, []);
  const local_12 = imported_3(() => {
    if (!local) {
      return true;
    }
    const local = local_3.question.trim().length > 0;
    const local_2 = local_3.options.filter((arg) => arg.text.trim().length > 0);
    return local && local_2.length >= local_e3ec6254.MIN_POLL_OPTIONS;
  }, [local, local_3]);
  const local_13 = imported_3(() => {
    if (!(!local || !local_12())) {
      return {
        question: local_3.question.trim(),
        options: local_3.options
          .filter((arg) => arg.text.trim().length > 0)
          .map((arg) => ({
            text: arg.text.trim(),
          })),
        multipleChoice: local_3.multipleChoice,
      };
    }
  }, [local, local_12, local_3]);
  const local_14 = imported_3(() => {
    local_2(false);
    local_4(local_54b59c52);
  }, []);
  return {
    isPollOpen: local,
    poll: local_3,
    togglePoll: local_11,
    handlePollQuestionChange: local_5,
    handlePollOptionChange: local_6,
    handleAddPollOption: local_7,
    handleRemovePollOption: local_8,
    handleMultipleChoiceToggle: local_9,
    handleClosePoll: local_10,
    isPollValid: local_12,
    getPollData: local_13,
    resetPoll: local_14,
  };
}
const local_4e0e1df1 = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "image/avif",
  "image/heic",
  "image/heif",
];
const local_865f321e = ["video/mp4", "video/webm", "video/quicktime"];
const symbol_006 = ".jpg,.jpeg,.png,.gif,.webp,.avif,.heic,.heif";
const local_e23ce327 = ".mp4,.webm,.mov";
const symbol_013 = {
  async uploadBannerDrawing(arg) {
    return imported_13.post("/files/banner-drawing", arg);
  },
  async uploadMedia(arg) {
    const local = new FormData();
    local.append("file", arg);
    return await imported_13.uploadFormData(imported_21.files.upload, local, {
      timeout: 300 * 1000,
    });
  },
  async uploadAvatar(arg) {
    const local = new FormData();
    local.append("file", arg);
    return imported_13.uploadFormData(imported_21.files.uploadAvatar, local, {
      timeout: 120 * 1000,
    });
  },
  async deleteFile(arg) {
    await imported_13.delete(imported_21.files.delete(arg));
  },
  isValidImageType(arg) {
    return local_4e0e1df1.includes(arg.type);
  },
  isValidVideoType(arg) {
    return local_865f321e.includes(arg.type);
  },
  isValidMediaType(arg) {
    return this.isValidImageType(arg) || this.isValidVideoType(arg);
  },
};
function symbol_010(arg = 10, arg_2 = false) {
  const [local, local_2] = imported([]);
  const [local_3, local_4] = imported([]);
  const local_5 = imported_2(null);
  const local_6 = imported_2(local);
  const local_7 = imported_2(local_3);
  local_6.current = local;
  local_7.current = local_3;
  imported_5(
    () => () => {
      local_6.current.forEach((arg) => URL.revokeObjectURL(arg.previewUrl));
      local_7.current.forEach((arg) => URL.revokeObjectURL(arg.previewUrl));
    },
    [],
  );
  const local_8 = local_3.length > 0;
  const local_9 =
    local.some((arg) => arg.type === "video") ||
    local_3.some((arg) => arg.type === "video");
  const local_10 =
    local.some((arg) => arg.type === "image") ||
    local_3.some((arg) => arg.type === "image");
  const local_11 = imported_3(() => {
    local_5.current?.click();
  }, []);
  const local_12 = imported_3(
    async (arg) => {
      const local = symbol_013.isValidVideoType(arg);
      const local_2 = symbol_013.isValidImageType(arg);
      if (local && !arg_2) {
        imported_14.error(
          "Загрузка видео доступна только верифицированным пользователям",
        );
        return;
      }
      if (!local_2 && !local) {
        imported_14.error("Неподдерживаемый формат файла");
        return;
      }
      const local_3 = local_6.current;
      const local_4 = local_7.current;
      const local_5 =
        local_3.some((arg) => arg.type === "video") ||
        local_4.some((arg) => arg.type === "video");
      const local_6 =
        local_3.some((arg) => arg.type === "image") ||
        local_4.some((arg) => arg.type === "image");
      if (local && local_6) {
        imported_14.error("Нельзя добавить видео вместе с изображениями");
        return;
      }
      if (local_2 && local_5) {
        imported_14.error("Нельзя добавить изображения вместе с видео");
        return;
      }
      if (local && local_5) {
        imported_14.error("Можно загрузить только 1 видео");
        return;
      }
      const local_7 = `upload-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const local_8 = URL.createObjectURL(arg);
      const local_9 = local ? "video" : "image";
      local_4((arg) => [
        ...arg,
        {
          id: local_7,
          file: arg,
          previewUrl: local_8,
          progress: 0,
          type: local_9,
        },
      ]);
      try {
        const local = await symbol_013.uploadMedia(arg);
        local_4((arg) => arg.filter((arg) => arg.id !== local_7));
        local_2((arg) => [
          ...arg,
          {
            id: `img-${Date.now()}-${Math.random().toString(36).slice(2)}`,
            mediaId: local.id,
            url: local.url,
            width: local.width,
            height: local.height,
            previewUrl: local_8,
            type: local_9,
          },
        ]);
      } catch (error) {
        let local = "Ошибка загрузки";
        if (imported_15(error)) {
          local = imported_16(error.code, error.message);
        } else if (error instanceof Error) {
          local = error.message;
        }
        imported_14.error(local);
        local_4((arg) => arg.filter((arg) => arg.id !== local_7));
        URL.revokeObjectURL(local_8);
      }
    },
    [arg_2],
  );
  const local_13 = imported_3(
    (arg) => {
      const local = arg.target;
      const local_2 = local.files;
      if (!local_2 || local_2.length === 0) {
        return;
      }
      const local_3 = local.length + local_3.length;
      const local_4 = arg - local_3;
      if (local_4 <= 0) {
        return;
      }
      Array.from(local_2).slice(0, local_4).forEach(local_12);
      local.value = "";
    },
    [local.length, local_3.length, arg, local_12],
  );
  const local_14 = imported_3((arg) => {
    local_2((arg) => {
      const local = arg.find((arg) => arg.id === arg);
      if (local) {
        URL.revokeObjectURL(local.previewUrl);
      }
      return arg.filter((arg) => arg.id !== arg);
    });
    local_4((arg) => {
      const local = arg.find((arg) => arg.id === arg);
      if (local) {
        URL.revokeObjectURL(local.previewUrl);
      }
      return arg.filter((arg) => arg.id !== arg);
    });
  }, []);
  const local_15 = imported_3(
    (arg) => {
      const local = arg.filter((arg) => {
        if (arg_2) {
          return symbol_013.isValidMediaType(arg);
        }
        return symbol_013.isValidImageType(arg);
      });
      if (local.length === 0) {
        return;
      }
      const local_2 = local_6.current.length + local_7.current.length;
      const local_3 = arg - local_2;
      if (!(local_3 <= 0)) {
        local.slice(0, local_3).forEach(local_12);
      }
    },
    [arg, local_12, arg_2],
  );
  const local_16 = imported_3(
    async (arg) => {
      const [local, local_2] = arg.split(",");
      const local_3 = local.match(/:(.*?);/)?.[1] || "image/png";
      const local_4 = atob(local_2);
      const local_5 = new Uint8Array(local_4.length);
      for (let local = 0; local < local_4.length; local++) {
        local_5[local] = local_4.charCodeAt(local);
      }
      const local_6 = new Blob([local_5], {
        type: local_3,
      });
      const local_7 = new File([local_6], `drawing-${Date.now()}.png`, {
        type: "image/png",
      });
      local_12(local_7);
    },
    [local_12],
  );
  const local_17 = imported_3(() => {
    local.forEach((arg) => URL.revokeObjectURL(arg.previewUrl));
    local_3.forEach((arg) => URL.revokeObjectURL(arg.previewUrl));
    local_2([]);
    local_4([]);
  }, [local, local_3]);
  return {
    images: local,
    uploadingImages: local_3,
    isUploading: local_8,
    hasVideo: local_9,
    hasImages: local_10,
    openFilePicker: local_11,
    removeImage: local_14,
    addImage: local_16,
    uploadFiles: local_15,
    clearAll: local_17,
    fileInputRef: local_5,
    handleFileChange: local_13,
  };
}
const local_13cf0331 = {
  inventory: async () =>
    (
      await imported_13.get(imported_21.postNotebooks.inventory, {
        skipErrorToast: true,
      })
    ).data,
};
const local_f06debfc_9 = 2000;
function fn_b55ad843() {
  const [local, local_2] = imported(imported_30);
  const local_3 = symbol_010(local_e3ec6254.MAX_IMAGES, false);
  const local_4 = imported_2(null);
  return {
    draft: {
      ...local,
      images: local_3.images.map((arg) => arg.url),
      uploading: local_3.isUploading,
    },
    media: local_3,
    textRef: local_4,
    set: local_2,
    reset() {
      local_2(imported_30);
      local_3.clearAll();
    },
    insert(arg) {
      const local = local_4.current;
      const local_2 = local?.selectionStart ?? local.text.length;
      const local_3 = local?.selectionEnd ?? local_2;
      const local_4 =
        local.text.slice(0, local_2) + arg + local.text.slice(local_3);
      if (local_4.length > local_f06debfc_9) {
        return;
      }
      local_2({
        ...local,
        text: local_4,
      });
      const local_5 = local_2 + arg.length;
      requestAnimationFrame(() => {
        local?.focus();
        local?.setSelectionRange(local_5, local_5);
      });
    },
  };
}
function fn_61493da8({ night: arg, hidden: arg_2 }) {
  const { draft: local, media: local_2 } = arg;
  return imported_4("div", {
    className: imported_31.nightEditor,
    hidden: arg_2,
    children: [
      imported_4("p", {
        className: imported_31.when,
        children: [
          imported_4("span", {
            children: "Ночная версия видна с 00:00 до 09:00",
          }),
          "./posts-store.js",
          imported_4(imported_32, {
            composing: true,
          }),
          "./posts-store.js",
          imported_4("button", {
            type: "button",
            onClick: arg.reset,
            children: "убрать",
          }),
        ],
      }),
      imported_4("textarea", {
        ref: arg.textRef,
        className: imported_31.nightText,
        placeholder: "Что покажется в полночь?",
        "aria-label": "Что покажется в полночь?",
        maxLength: local_f06debfc_9,
        rows: 2,
        value: local.text,
        onInput: (arg) =>
          arg.set({
            ...local,
            text: arg.currentTarget.value,
          }),
        onPaste: (arg) => {
          const local = Array.from(arg.clipboardData?.files ?? []).filter(
            (arg) => arg.type.startsWith("image/"),
          );
          if (local.length) {
            arg.preventDefault();
            local_2.uploadFiles(local);
          }
        },
      }),
      imported_4(symbol_001, {
        images: local_2.images,
        uploadingImages: local_2.uploadingImages,
        onRemove: local_2.removeImage,
      }),
      imported_4("input", {
        ref: local_2.fileInputRef,
        type: "file",
        accept: symbol_006,
        multiple: true,
        onChange: local_2.handleFileChange,
        hidden: true,
      }),
    ],
  });
}
function fn_437a4bca({ value: arg, onChange: arg_2 }) {
  const local = symbol_016(imported_33((arg) => arg.event) ?? undefined);
  const local_2 = imported_2(null);
  if (!local) {
    return null;
  }
  const local_3 = arg.on && arg.night;
  async function fn() {
    const local = local_3
      ? imported_35(arg)
      : {
          ...arg,
          on: true,
          night: true,
        };
    const local_2 =
      local_2.current?.parentElement?.parentElement?.parentElement
        ?.parentElement?.parentElement;
    if (!local_2 || imported_23()) {
      arg_2(local);
      return;
    }
    const local_3 = local_2.animate(
      [
        {
          transform: "perspective(1400px) rotateY(0)",
        },
        {
          transform: "perspective(1400px) rotateY(90deg)",
        },
      ],
      {
        duration: 160,
        easing: "ease-in",
        fill: "forwards",
      },
    );
    await local_3.finished.catch(() => {});
    arg_2(local);
    await new Promise(requestAnimationFrame);
    const local_4 = local_2.animate(
      [
        {
          transform: "perspective(1400px) rotateY(-90deg)",
        },
        {
          transform: "none",
        },
      ],
      {
        duration: 320,
        easing: imported_24,
      },
    );
    local_3.cancel();
    await local_4.finished.catch(() => {});
  }
  return imported_4("span", {
    className: imported_31.moonWrap,
    children: [
      imported_4("button", {
        ref: local_2,
        type: "button",
        className: imported_31.moon,
        onClick: () => {
          fn();
        },
        "aria-pressed": local_3,
        title: imported_34(arg, local_3),
        children: [
          imported_4("img", {
            src: `${imported_22}/moon.webp`,
            alt: "",
          }),
          imported_4("span", {
            className: imported_31.moonLabel,
            children: local_3 ? "День" : "Ночная версия",
          }),
          !local_3 &&
            arg.on &&
            (arg.text.trim() || arg.images.length > 0) &&
            imported_4("i", {
              className: imported_31.dot,
              role: "img",
              "aria-label": "есть ночная версия",
            }),
        ],
      }),
      !local_3 &&
        imported_4(imported_32, {
          composing: true,
        }),
    ],
  });
}
const local_43016046 = imported_8(() =>
  imported_9(
    () => import("./chunk-fa3f325313dc.js"),
    local_a6d3a4be([7, 1, 2, 3, 4, 5, 8, 9, 10]),
  ).then((arg) => ({
    default: arg.DrawingCanvas,
  })),
);
function symbol_002({
  onSubmit: arg,
  initialAttachment: arg_2,
  autoFocus: arg_3 = false,
  placeholder: arg_4 = "Что нового?",
}) {
  const {
    text: local,
    spans: local_2,
    editorRef: local_3,
    handleChange: local_4,
    insertText: local_5,
    reset: local_6,
  } = symbol_009();
  const [local_7, local_8] = imported(false);
  const [local_9, local_10] = imported(false);
  const [local_11, local_12] = imported(false);
  const [local_13, local_14] = imported(null);
  const [local_15, local_16] = imported(null);
  const [local_17, local_18] = imported(false);
  const [local_19, local_20] = imported("");
  const local_21 = fn_b55ad843();
  const local_22 = local_21.draft;
  const local_23 = imported_2(null);
  const local_24 = imported_2(0);
  const local_25 = imported_17();
  const local_26 = imported_18()?.subscription?.isActive ?? false;
  const local_27 = imported_25().status === "allowed";
  imported_5(() => {
    if (!local_27) {
      local_14(null);
      return;
    }
    let local = true;
    let local_2 = false;
    const local_3 = async () => {
      if (!local_2) {
        local_2 = true;
        try {
          const local = await local_13cf0331.inventory();
          if (local) {
            local_14(local);
          }
        } catch {
        } finally {
          local_2 = false;
        }
      }
    };
    local_3();
    const local_4 = local_17
      ? window.setInterval(() => {
          local_3();
        }, 1500)
      : undefined;
    return () => {
      local = false;
      if (local_4 !== undefined) {
        window.clearInterval(local_4);
      }
    };
  }, [local_17, local_27]);
  const {
    images: local_28,
    uploadingImages: local_29,
    isUploading: local_30,
    hasVideo: local_31,
    openFilePicker: local_32,
    removeImage: local_33,
    addImage: local_34,
    uploadFiles: local_35,
    clearAll: local_36,
    fileInputRef: local_37,
    handleFileChange: local_38,
  } = symbol_010(local_e3ec6254.MAX_IMAGES, local_26);
  const local_39 = imported_2(undefined);
  imported_5(() => {
    if (!(!arg_2 || local_39.current === arg_2)) {
      local_39.current = arg_2;
      local_35([arg_2]);
    }
  }, [arg_2, local_35]);
  const {
    isPollOpen: local_40,
    poll: local_41,
    togglePoll: local_42,
    handlePollQuestionChange: local_43,
    handlePollOptionChange: local_44,
    handleAddPollOption: local_45,
    handleRemovePollOption: local_46,
    handleMultipleChoiceToggle: local_47,
    handleClosePoll: local_48,
    isPollValid: local_49,
    getPollData: local_50,
    resetPoll: local_51,
  } = fn_79fd0324();
  const local_52 = local_e3ec6254.MAX_CHARS - local.length;
  const local_53 = local_52 < 0;
  const local_54 = local_40 && local_49();
  const local_55 = local_28.length > 0 || local_29.length > 0;
  const local_56 = local.trim().length > 0 || local_54 || local_55;
  const local_57 = local_22.on && local_22.night;
  const local_58 = local_57
    ? local_21.media
    : {
        openFilePicker: local_32,
        addImage: local_34,
        uploadFiles: local_35,
        hasVideo: local_31,
      };
  const local_59 = local_26 ? `${symbol_006},${local_e23ce327}` : symbol_006;
  const local_60 = imported_3(async () => {
    if (!(
      !local_56 ||
      local_53 ||
      local_30 ||
      local_9 ||
      imported_36(local_22)
    )) {
      local_10(true);
      local_20("");
      try {
        const local = local_28.map((arg) => ({
          mediaId: arg.mediaId,
          url: arg.url,
          width: arg.width,
          height: arg.height,
        }));
        const local_2 =
          local_15 && local_13
            ? {
                eventId: local_13.eventId,
                style: local_15,
                operationId:
                  local_23.current ?? (local_23.current = crypto.randomUUID()),
              }
            : undefined;
        const local_3 = await arg?.(local, local_2, local, local_50(), local_2);
        if (local_22.on && typeof local_3 === "string") {
          imported_37(local_3, local_22);
        }
        local_21.reset();
        local_6();
        local_36();
        local_51();
        if (local_15 && local_13) {
          local_14(
            (arg) =>
              arg && {
                ...arg,
                balance: {
                  ...arg.balance,
                  [local_15]: Math.max(0, arg.balance[local_15] - 1),
                },
              },
          );
        }
        local_16(null);
        local_18(false);
        local_23.current = null;
      } catch (error) {
        local_20(
          imported_15(error)
            ? ({
                NO_POST_NOTEBOOKS:
                  "Такой тетрадки уже нет в рюкзаке. Выберите другое оформление или купите новое",
                POST_NOTEBOOK_EVENT_ENDED:
                  "Ивент уже завершён. Пост сохранён в черновике и не был опубликован",
                POST_NOTEBOOK_PAUSED:
                  "Оформление постов временно недоступно. Пост сохранён в черновике",
                OPERATION_CONFLICT:
                  "Не удалось безопасно повторить публикацию. Обновите страницу и попробуйте снова",
              }[error.code] ??
                error.message ??
                "Не удалось опубликовать пост. Попробуйте ещё раз")
            : "Не удалось опубликовать пост. Попробуйте ещё раз",
        );
      } finally {
        local_10(false);
      }
    }
  }, [
    local_56,
    local_53,
    local_30,
    local_9,
    local,
    local_2,
    local_28,
    local_50,
    arg,
    local_6,
    local_36,
    local_51,
    local_15,
    local_13,
    local_22,
    local_21.reset,
  ]);
  const local_61 = imported_3(
    (arg) => {
      if (!(!local_13?.applicationsEnabled || local_13.balance[arg] < 1)) {
        local_16((arg) => {
          if (arg === arg) {
            return null;
          }
          return arg;
        });
        local_20("");
        local_23.current = null;
      }
    },
    [local_13],
  );
  const local_62 = imported_3((arg) => {
    const local = window.location.pathname;
    imported_26(
      `/event/alice-ai?product=post_notebook&variant=${arg}&returnTo=${encodeURIComponent(local)}`,
    );
  }, []);
  const local_63 = imported_3(
    (arg) => {
      local_58.addImage(arg);
    },
    [local_58.addImage],
  );
  const local_64 = imported_3(
    (arg) => {
      if (local_57) {
        local_21.insert(arg.emoji);
      } else {
        local_5(arg.emoji);
      }
    },
    [local_5, local_57, local_21.insert],
  );
  const local_65 = imported_3((arg) => {
    arg.preventDefault();
    arg.stopPropagation();
    local_24.current++;
    if (arg.dataTransfer?.types.includes("Files")) {
      local_12(true);
    }
  }, []);
  const local_66 = imported_3((arg) => {
    arg.preventDefault();
    arg.stopPropagation();
  }, []);
  const local_67 = imported_3((arg) => {
    arg.preventDefault();
    arg.stopPropagation();
    local_24.current--;
    if (local_24.current === 0) {
      local_12(false);
    }
  }, []);
  const local_68 = imported_3(
    (arg) => {
      arg.preventDefault();
      arg.stopPropagation();
      local_24.current = 0;
      local_12(false);
      const local = arg.dataTransfer?.files;
      if (local && local.length > 0) {
        local_58.uploadFiles(Array.from(local));
      }
    },
    [local_58.uploadFiles],
  );
  return imported_4("div", {
    className: `${local_09730ac2.form} ${local_11 ? local_09730ac2.dragActive : ""} ${local_15 === "grid" ? local_09730ac2.notebookGrid : ""} ${local_15 === "ruled" ? local_09730ac2.notebookRuled : ""} ${local_57 ? imported_38 : ""}`,
    onDragEnter: local_65,
    onDragOver: local_66,
    onDragLeave: local_67,
    onDrop: local_68,
    children: [
      local_11 &&
        imported_4("div", {
          className: local_09730ac2.dragOverlay,
          children: [
            imported_4(symbol_011, {
              size: 32,
            }),
            imported_4("span", {
              children: local_26 ? "Перетащите файл" : "Перетащите изображение",
            }),
          ],
        }),
      local_15 &&
        imported_4("div", {
          className: local_09730ac2.notebookLabel,
          children: [
            "Тетрадка ",
            local_15 === "grid" ? "в клетку" : "в линейку",
          ],
        }),
      imported_4("div", {
        className: local_09730ac2.whatsNew,
        style: local_57
          ? {
              display: "none",
            }
          : undefined,
        children: imported_4(symbol_005, {
          ref: local_3,
          value: local,
          spans: local_2,
          onChange: local_4,
          placeholder: arg_4,
          autoFocus: arg_3,
          className: local_09730ac2.editor,
          minHeight: 40,
          maxHeight: local_e3ec6254.MAX_TEXTAREA_HEIGHT,
          onImagePaste: local_35,
        }),
      }),
      local_22.on &&
        imported_4(fn_61493da8, {
          night: local_21,
          hidden: !local_57,
        }),
      !local_57 &&
        imported_4(symbol_001, {
          images: local_28,
          uploadingImages: local_29,
          onRemove: local_33,
        }),
      imported_4("input", {
        ref: local_37,
        type: "file",
        accept: local_59,
        multiple: !local_31,
        onChange: local_38,
        style: {
          display: "none",
        },
      }),
      local_40 &&
        !local_57 &&
        imported_4(fn_d781216e, {
          poll: local_41,
          onQuestionChange: local_43,
          onOptionChange: local_44,
          onAddOption: local_45,
          onRemoveOption: local_46,
          onMultipleChoiceToggle: local_47,
          onClose: local_48,
        }),
      local_17 &&
        local_13 &&
        !local_57 &&
        imported_4("div", {
          className: local_09730ac2.notebookPicker,
          role: "dialog",
          "aria-label": "Оформление поста",
          children: [
            imported_4("div", {
              className: local_09730ac2.notebookPickerHeader,
              children: [
                imported_4("strong", {
                  children: "Оформление поста",
                }),
                imported_4("button", {
                  type: "button",
                  onClick: () => local_18(false),
                  "aria-label": "Закрыть",
                  children: imported_4(imported_27, {
                    size: 16,
                  }),
                }),
              ],
            }),
            imported_4("p", {
              children: "Одно оформление расходуется после успешной публикации",
            }),
            imported_4("div", {
              className: local_09730ac2.notebookOptions,
              children: ["grid", "ruled"].map((arg) => {
                const local = local_13.balance[arg];
                const local_2 = arg === "grid" ? "В клетку" : "В линейку";
                return imported_4(
                  "div",
                  {
                    className: local_09730ac2.notebookOptionRow,
                    children: [
                      imported_4("button", {
                        type: "button",
                        className: `${local_09730ac2.notebookOption} ${local_15 === arg ? local_09730ac2.notebookOptionActive : ""}`,
                        disabled: !local_13.applicationsEnabled || local < 1,
                        onClick: () => local_61(arg),
                        children: [
                          imported_4("span", {
                            className:
                              arg === "grid"
                                ? local_09730ac2.gridSwatch
                                : local_09730ac2.ruledSwatch,
                            "aria-hidden": "true",
                          }),
                          imported_4("span", {
                            children: [
                              imported_4("strong", {
                                children: local_2,
                              }),
                              imported_4("small", {
                                children: ["В рюкзаке: ", local],
                              }),
                            ],
                          }),
                        ],
                      }),
                      local < 1 &&
                        imported_4("button", {
                          type: "button",
                          className: local_09730ac2.notebookBuy,
                          onClick: () => local_62(arg),
                          children: "Купить",
                        }),
                    ],
                  },
                  arg,
                );
              }),
            }),
            !local_13.applicationsEnabled &&
              imported_4("p", {
                className: local_09730ac2.notebookUnavailable,
                children: "Оформление постов временно недоступно",
              }),
          ],
        }),
      local_19 &&
        imported_4("p", {
          className: local_09730ac2.submitError,
          role: "alert",
          children: local_19,
        }),
      imported_4("div", {
        className: local_09730ac2.actions,
        children: [
          imported_4("div", {
            className: local_09730ac2.mediaButtons,
            children: [
              imported_4("button", {
                className: local_09730ac2.mediaButton,
                onClick: local_58.openFilePicker,
                title:
                  local_26 && !local_57
                    ? "Добавить медиа"
                    : "Добавить изображение",
                children: imported_4(symbol_012, {}),
              }),
              !local_25 &&
                imported_4(symbol_003, {
                  onEmojiSelect: local_64,
                  buttonClassName: local_09730ac2.mediaButton,
                }),
              imported_4("button", {
                className: local_09730ac2.mediaButton,
                onClick: () => local_8(true),
                title: "Нарисовать",
                disabled: local_58.hasVideo,
                children: imported_4(symbol_007, {
                  size: 20,
                }),
              }),
              imported_4("button", {
                className: `${local_09730ac2.mediaButton} ${local_40 && !local_57 ? local_09730ac2.active : ""}`,
                onClick: local_42,
                disabled: local_57,
                title: local_57
                  ? "Опрос — только в дневной версии"
                  : "Добавить опрос",
                children: imported_4(local_4837987e, {}),
              }),
              local_13 &&
                imported_4("button", {
                  type: "button",
                  className: `${local_09730ac2.mediaButton} ${local_09730ac2.notebookButton} ${local_15 ? local_09730ac2.active : ""}`,
                  onClick: () => local_18((arg) => !arg),
                  disabled: local_57,
                  title: local_57
                    ? "Оформление — только в дневной версии"
                    : "Оформление поста",
                  "aria-label": "Оформление поста",
                  "aria-expanded": local_17,
                  children: imported_4("span", {
                    className: local_09730ac2.notebookIcon,
                    "aria-hidden": "true",
                    children: imported_4("svg", {
                      viewBox: "0 0 24 24",
                      focusable: "false",
                      children: imported_4("path", {
                        d: "M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM9 4h2v5l-1-.75L9 9V4zm9 16H6V4h1v9l3-2.25L13 13V4h5v16z",
                      }),
                    }),
                  }),
                }),
              imported_4(fn_437a4bca, {
                value: local_22,
                onChange: local_21.set,
              }),
            ],
          }),
          imported_4("div", {
            className: local_09730ac2.submitGroup,
            children: [
              local_53 &&
                imported_4("span", {
                  className: `${local_09730ac2.charCount} ${local_09730ac2.error}`,
                  children: local_52,
                }),
              imported_4(imported_28, {
                size: "lg",
                disabled:
                  !local_56 ||
                  local_53 ||
                  local_30 ||
                  local_9 ||
                  imported_36(local_22),
                loading: local_9,
                onClick: local_60,
                children: "Опубликовать",
              }),
            ],
          }),
        ],
      }),
      local_7 &&
        imported_4(imported_7, {
          fallback: null,
          children: imported_4(local_43016046, {
            isOpen: local_7,
            onClose: () => local_8(false),
            onSave: local_63,
            mode: "post",
          }),
        }),
    ],
  });
}
function fn_fabc38d9(arg, arg_2, arg_3) {
  const local = arg.originalPost
    ? fn_fabc38d9(arg.originalPost, arg_2, arg_3)
    : null;
  const local_2 =
    arg.author.id === arg_2
      ? {
          ...arg.author,
          halloween: arg_3,
        }
      : arg.author;
  if (local_2 !== arg.author || local !== arg.originalPost) {
    return {
      ...arg,
      author: local_2,
      originalPost: local,
    };
  }
  return arg;
}
function fn_632095dd(arg, arg_2, arg_3) {
  const local = arg.originalPost
    ? fn_632095dd(arg.originalPost, arg_2, arg_3)
    : arg.originalPost;
  const local_2 =
    arg.author.id === arg_2 && arg.author.avatar !== arg_3
      ? {
          ...arg.author,
          avatar: arg_3,
        }
      : arg.author;
  if (local_2 !== arg.author || local !== arg.originalPost) {
    return {
      ...arg,
      author: local_2,
      originalPost: local,
    };
  }
  return arg;
}
const symbol_015 = imported_19((arg, arg_2) => ({
  posts: [],
  activeFeed: "global",
  isLoading: false,
  isLoadingMore: false,
  isRefreshing: false,
  hasMore: true,
  nextCursor: null,
  error: null,
  feedScrollPosition: 0,
  feedMeasuredHeights: new Map(),
  feedCache: {},
  feedRestoreToken: 0,
  profileScrollByUser: {},
  profileMeasuredHeightsByUser: {},
  highlightedPostId: null,
  postStatsCache: {},
  _lastPostEdit: null,
  _lastLikeUpdate: null,
  _lastRepostUpdate: null,
  _lastStatsBatch: null,
  _likePending: {},
  _likeSettledAt: {},
  currentPost: null,
  currentPostLoading: false,
  currentPostError: false,
  setActiveFeed: (arg) => {
    const local = arg_2();
    if (local.activeFeed === arg) {
      return;
    }
    const local_2 = local.feedCache[local.activeFeed];
    const local_3 = {
      ...local.feedCache,
      [local.activeFeed]: {
        posts: local.posts,
        nextCursor: local.nextCursor,
        hasMore: local.hasMore,
        scrollPosition: typeof window !== "undefined" ? window.scrollY : 0,
        measuredHeights: local_2?.measuredHeights ?? local.feedMeasuredHeights,
      },
    };
    const local_4 = local_3[arg];
    if (local_4 && local_4.posts.length > 0) {
      arg({
        activeFeed: arg,
        posts: local_4.posts,
        nextCursor: local_4.nextCursor,
        hasMore: local_4.hasMore,
        isLoading: false,
        isLoadingMore: false,
        error: null,
        feedScrollPosition: local_4.scrollPosition,
        feedMeasuredHeights: local_4.measuredHeights,
        feedCache: local_3,
        feedRestoreToken: local.feedRestoreToken + 1,
      });
    } else {
      arg({
        activeFeed: arg,
        posts: [],
        hasMore: true,
        nextCursor: null,
        isLoading: false,
        error: null,
        feedScrollPosition: 0,
        feedMeasuredHeights: new Map(),
        feedCache: local_3,
        feedRestoreToken: local.feedRestoreToken + 1,
      });
    }
  },
  fetchFeed: async (arg = false) => {
    const {
      activeFeed: local,
      isLoading: local_2,
      isRefreshing: local_3,
    } = arg_2();
    if (!(local_2 || local_3)) {
      arg({
        isLoading: !arg,
        isRefreshing: arg,
        error: null,
      });
      try {
        const local = await imported_29.getFeed(local, {
          limit: 20,
        });
        arg({
          posts: local.data,
          nextCursor: local.nextCursor,
          hasMore: local.nextCursor !== null,
          isLoading: false,
          isRefreshing: false,
        });
      } catch (error) {
        arg({
          isLoading: false,
          isRefreshing: false,
          error: imported_15(error)
            ? imported_16(error.code, error.message)
            : "Не удалось загрузить ленту",
        });
      }
    }
  },
  loadMoreFeed: async () => {
    const {
      activeFeed: local,
      isLoadingMore: local_2,
      hasMore: local_3,
      nextCursor: local_4,
    } = arg_2();
    if (!(local_2 || !local_3)) {
      arg({
        isLoadingMore: true,
      });
      try {
        const local = await imported_29.getFeed(local, {
          limit: 20,
          cursor: local_4 ?? undefined,
        });
        arg((arg) => {
          const local = new Set(arg.posts.map((arg) => arg.id));
          return {
            posts: [
              ...arg.posts,
              ...local.data.filter((arg) => !local.has(arg.id)),
            ],
            nextCursor: local.nextCursor,
            hasMore: local.nextCursor !== null,
            isLoadingMore: false,
          };
        });
      } catch {
        arg({
          isLoadingMore: false,
        });
      }
    }
  },
  createPost: async ({
    wallOwnerId: arg,
    text: arg_2,
    spans: arg_3 = [],
    attachments: arg_4 = [],
    poll: arg_5,
    notebook: arg_6,
  }) => {
    const local = imported_20.getState().profile;
    if (!local) {
      throw new Error("Not authenticated");
    }
    try {
      const local = arg_4.map(({ mediaId: arg }) => arg);
      const { id: local_2 } = await imported_29.createPost({
        wallOwnerId: arg !== local.id ? arg : undefined,
        text: arg_2,
        spans: arg_3.length > 0 ? arg_3 : undefined,
        attachmentIds: local.length > 0 ? local : undefined,
        poll: arg_5
          ? {
              question: arg_5.question,
              options: arg_5.options,
              multipleChoice: arg_5.multipleChoice ?? false,
            }
          : undefined,
        notebook: arg_6,
      });
      const local_3 = arg_4.map(
        ({ url: arg, width: arg_2, height: arg_3 }, arg_4) => ({
          width: arg_2,
          height: arg_3,
          id: `temp-${arg_4}`,
          url: arg,
          type: "image",
        }),
      );
      if (arg_5) {
        local_3.push({
          id: `temp-poll-${Date.now()}`,
          type: "poll",
          question: arg_5.question,
          options: arg_5.options.map((arg, arg_2) => ({
            id: `temp-opt-${arg_2}`,
            text: arg.text,
            votes: 0,
          })),
          totalVotes: 0,
          myVote: null,
        });
      }
      const local_4 = {
        id: local_2,
        author: {
          id: local.id,
          username: local.username,
          displayName: local.displayName,
          avatar: local.avatar,
          isVerified: local.isVerified,
        },
        wallOwnerId: arg,
        text: arg_2,
        spans: arg_3,
        notebook: arg_6
          ? {
              style: arg_6.style,
            }
          : undefined,
        attachments: local_3,
        reactions: {
          total: 0,
          myReaction: null,
        },
        stats: {
          views: 0,
          comments: 0,
          reposts: 0,
        },
        reposted: false,
        originalPost: null,
        dominantEmoji: null,
        createdAt: new Date().toISOString(),
        editedAt: null,
      };
      arg((arg) => ({
        posts: [local_4, ...arg.posts],
        highlightedPostId: local_2,
      }));
      imported_29.invalidateWallCache(arg);
      try {
        const local = await imported_29.getPost(local_2);
        arg((arg) => ({
          posts: arg.posts.map((arg) => {
            if (arg.id === local_2) {
              return local;
            }
            return arg;
          }),
        }));
      } catch {}
      return local_2;
    } catch (error) {
      console.error("Failed to create post:", error);
      throw error;
    }
  },
  clearHighlightedPost: () => {
    arg({
      highlightedPostId: null,
    });
  },
  fetchPost: async (arg) => {
    const local = arg_2().posts.find((arg) => arg.id === arg);
    if (local) {
      arg({
        currentPost: local,
        currentPostLoading: false,
        currentPostError: false,
      });
      return;
    }
    if (arg_2().currentPost?.id !== arg) {
      arg({
        currentPostLoading: true,
        currentPost: null,
        currentPostError: false,
      });
      try {
        const local = await imported_29.getPost(arg);
        arg({
          currentPost: local,
          currentPostLoading: false,
          currentPostError: false,
        });
      } catch {
        arg({
          currentPost: null,
          currentPostLoading: false,
          currentPostError: true,
        });
      }
    }
  },
  setCurrentPost: (arg) => {
    arg({
      currentPost: arg,
      currentPostLoading: false,
      currentPostError: false,
    });
  },
  editPost: async (arg, arg_2, arg_3) => {
    await imported_29.editPost(arg, {
      text: arg_2,
      spans: arg_3,
    });
    const { posts: local, currentPost: local_2 } = arg_2();
    const local_3 = new Date().toISOString();
    const local_4 = local.find((arg) => arg.id === arg);
    arg({
      posts: local.map((arg) => {
        if (arg.id === arg) {
          return {
            ...arg,
            text: arg_2,
            spans: arg_3 ?? arg.spans,
            editedAt: local_3,
          };
        }
        return arg;
      }),
      currentPost:
        local_2?.id === arg
          ? {
              ...local_2,
              text: arg_2,
              spans: arg_3 ?? local_2.spans,
              editedAt: local_3,
            }
          : local_2,
      _lastPostEdit: {
        postId: arg,
        text: arg_2,
        spans: arg_3 ?? [],
        editedAt: local_3,
      },
    });
    if (local_4?.wallOwnerId) {
      imported_29.updatePostInWallCache(local_4.wallOwnerId, arg, {
        text: arg_2,
        spans: arg_3 ?? local_4.spans,
        editedAt: local_3,
      });
    }
  },
  deletePost: async (arg) => {
    const { posts: local, currentPost: local_2 } = arg_2();
    const local_3 = local;
    const local_4 = local.find((arg) => arg.id === arg);
    arg({
      posts: local.filter((arg) => arg.id !== arg),
      currentPost: local_2?.id === arg ? null : local_2,
    });
    try {
      await imported_29.deletePost(arg);
    } catch (error) {
      console.error("Failed to delete post:", error);
      if (local_4) {
        arg({
          posts: local_3,
        });
      }
      throw error;
    }
  },
  removePost: (arg) => {
    const { posts: local, currentPost: local_2, feedCache: local_3 } = arg_2();
    const local_4 =
      local.find((arg) => arg.id === arg) ??
      (local_2?.id === arg ? local_2 : undefined);
    arg({
      posts: local.filter((arg) => arg.id !== arg),
      currentPost: local_2?.id === arg ? null : local_2,
      feedCache: Object.fromEntries(
        Object.entries(local_3).map(([arg, arg_2]) => [
          arg,
          arg_2 && {
            ...arg_2,
            posts: arg_2.posts.filter((arg) => arg.id !== arg),
          },
        ]),
      ),
    });
    if (local_4) {
      imported_29.removePostFromWallCache(
        local_4.author.username ?? local_4.author.id,
        arg,
      );
    }
  },
  updatePostLike: (arg, arg_2, arg_3) => {
    arg((arg) => {
      const local = arg.postStatsCache[arg];
      const local_2 = local
        ? {
            ...arg.postStatsCache,
            [arg]: {
              ...local,
              myReaction: arg_2,
              likesTotal: Math.max(0, local.likesTotal + arg_3),
            },
          }
        : arg.postStatsCache;
      return {
        posts: arg.posts.map((arg) => {
          if (arg.id === arg) {
            return {
              ...arg,
              reactions: {
                ...arg.reactions,
                myReaction: arg_2,
                total: Math.max(0, arg.reactions.total + arg_3),
              },
            };
          }
          return arg;
        }),
        currentPost:
          arg.currentPost?.id === arg
            ? {
                ...arg.currentPost,
                reactions: {
                  ...arg.currentPost.reactions,
                  myReaction: arg_2,
                  total: Math.max(0, arg.currentPost.reactions.total + arg_3),
                },
              }
            : arg.currentPost,
        postStatsCache: local_2,
        _lastLikeUpdate: {
          postId: arg,
          myReaction: arg_2,
          totalDelta: arg_3,
        },
      };
    });
  },
  updatePostReposted: (arg, arg_2, arg_3) => {
    arg((arg) => {
      const local = arg.postStatsCache[arg];
      const local_2 = local
        ? {
            ...arg.postStatsCache,
            [arg]: {
              ...local,
              reposted: arg_2,
              repostsCount: Math.max(0, local.repostsCount + arg_3),
            },
          }
        : arg.postStatsCache;
      return {
        posts: arg.posts.map((arg) => {
          if (arg.id === arg) {
            return {
              ...arg,
              reposted: arg_2,
              stats: {
                ...arg.stats,
                reposts: Math.max(0, arg.stats.reposts + arg_3),
              },
            };
          }
          return arg;
        }),
        currentPost:
          arg.currentPost?.id === arg
            ? {
                ...arg.currentPost,
                reposted: arg_2,
                stats: {
                  ...arg.currentPost.stats,
                  reposts: Math.max(0, arg.currentPost.stats.reposts + arg_3),
                },
              }
            : arg.currentPost,
        postStatsCache: local_2,
        _lastRepostUpdate: {
          postId: arg,
          reposted: arg_2,
          countDelta: arg_3,
        },
      };
    });
  },
  prependPost: (arg) => {
    arg((arg) => ({
      posts: arg.posts.some((arg) => arg.id === arg.id)
        ? arg.posts
        : [arg, ...arg.posts],
      highlightedPostId: arg.id,
    }));
    arg_2().seedPostStats(arg);
  },
  seedPostStats: (arg) => {
    arg((arg) => {
      const local = arg.postStatsCache;
      const local_2 = {};
      const local_3 = (arg) => {
        if (!local[arg.id] && !local_2[arg.id]) {
          local_2[arg.id] = {
            likesTotal: arg.reactions.total,
            myReaction: arg.reactions.myReaction,
            commentsCount: arg.stats.comments,
            repostsCount: arg.stats.reposts,
            viewsCount: arg.stats.views,
            dominantEmoji: arg.dominantEmoji,
            reposted: arg.reposted,
          };
        }
        if (arg.originalPost) {
          local_3(arg.originalPost);
        }
      };
      local_3(arg);
      if (Object.keys(local_2).length === 0) {
        return arg;
      }
      return {
        postStatsCache: {
          ...local,
          ...local_2,
        },
      };
    });
  },
  beginLikeMutation: (arg) => {
    arg((arg) => ({
      _likePending: {
        ...arg._likePending,
        [arg]: (arg._likePending[arg] ?? 0) + 1,
      },
    }));
  },
  endLikeMutation: (arg, arg_2) => {
    arg((arg) => {
      const local = (arg._likePending[arg] ?? 1) - 1;
      const local_2 = {
        ...arg._likePending,
      };
      if (local > 0) {
        local_2[arg] = local;
      } else {
        delete local_2[arg];
      }
      const local_3 = arg.postStatsCache[arg];
      const local_4 = local === 0 && arg_2 !== undefined && local_3;
      return {
        _likePending: local_2,
        _likeSettledAt: {
          ...arg._likeSettledAt,
          [arg]: Date.now(),
        },
        postStatsCache: local_4
          ? {
              ...arg.postStatsCache,
              [arg]: {
                ...local_3,
                likesTotal: arg_2,
              },
            }
          : arg.postStatsCache,
        posts: local_4
          ? arg.posts.map((arg) => {
              if (arg.id === arg) {
                return {
                  ...arg,
                  reactions: {
                    ...arg.reactions,
                    total: arg_2,
                  },
                };
              }
              return arg;
            })
          : arg.posts,
      };
    });
  },
  applyStatsUpdates: (arg, arg_2 = Date.now()) => {
    if (arg.length === 0) {
      return;
    }
    const { _likePending: local, _likeSettledAt: local_2 } = arg_2();
    const local_3 = (arg) =>
      (local[arg] ?? 0) > 0 || (local_2[arg] ?? 0) > arg_2;
    const local_4 = new Map(arg.map((arg) => [arg.id, arg]));
    const local_5 = (arg) => {
      const local = local_4.get(arg.id);
      const local_2 = arg.originalPost
        ? local_5(arg.originalPost)
        : arg.originalPost;
      if (!local && local_2 === arg.originalPost) {
        return arg;
      }
      return {
        ...arg,
        ...(local && {
          reactions: {
            ...arg.reactions,
            total: local_3(arg.id) ? arg.reactions.total : local.likesCount,
          },
          stats: {
            ...arg.stats,
            views: local.viewsCount,
            comments: local.commentsCount,
            reposts: local.repostsCount,
          },
          dominantEmoji: local.dominantEmoji,
        }),
        originalPost: local_2,
      };
    };
    arg((arg) => {
      const local = {
        ...arg.postStatsCache,
      };
      for (const local of arg) {
        const local = local[local.id];
        if (local) {
          local[local.id] = {
            ...local,
            likesTotal: local_3(local.id) ? local.likesTotal : local.likesCount,
            commentsCount: local.commentsCount,
            repostsCount: local.repostsCount,
            viewsCount: local.viewsCount,
            dominantEmoji: local.dominantEmoji,
          };
        }
      }
      return {
        posts: arg.posts.map(local_5),
        currentPost: arg.currentPost
          ? local_5(arg.currentPost)
          : arg.currentPost,
        postStatsCache: local,
        _lastStatsBatch: arg.map((arg) => {
          if (local_3(arg.id)) {
            return {
              ...arg,
              likesCount: local[arg.id]?.likesTotal ?? arg.likesCount,
            };
          }
          return arg;
        }),
      };
    });
  },
  updatePollVote: (arg, arg_2, arg_3) => {
    const local = (arg) => {
      const local = arg.attachments.findIndex((arg) => arg.type === "poll");
      if (local === -1) {
        return arg;
      }
      const local_2 = arg.attachments[local];
      const local_3 = local_2.options.map((arg) => {
        if (arg.id === arg_2) {
          return {
            ...arg,
            votes: (arg.votes ?? 0) + 1,
          };
        }
        if (arg.id === arg_3) {
          return {
            ...arg,
            votes: Math.max(0, (arg.votes ?? 0) - 1),
          };
        }
        return arg;
      });
      const local_4 = arg_3 ? 0 : 1;
      const local_5 = {
        ...local_2,
        options: local_3,
        totalVotes: (local_2.totalVotes ?? 0) + local_4,
        myVote: arg_2,
      };
      const local_6 = [...arg.attachments];
      local_6[local] = local_5;
      return {
        ...arg,
        attachments: local_6,
      };
    };
    arg((arg) => {
      const local = arg.posts.map((arg) => {
        if (arg.id === arg) {
          return local(arg);
        }
        return arg;
      });
      const local_2 =
        arg.currentPost?.id === arg ? local(arg.currentPost) : arg.currentPost;
      return {
        posts: local,
        currentPost: local_2,
      };
    });
  },
  updatePollData: (arg, arg_2) => {
    const local = (arg) => {
      const local = arg.attachments.findIndex((arg) => arg.type === "poll");
      if (local === -1) {
        return arg;
      }
      const local_2 = {
        ...arg.attachments[local],
        options: (arg_2.options ?? []).map((arg) => ({
          id: arg.id,
          text: arg.text,
          votes: arg.votesCount ?? arg.voteCount ?? 0,
        })),
        totalVotes: arg_2.totalVotes ?? 0,
        myVote:
          (arg_2.votedOptionIds?.length ?? 0) > 0
            ? arg_2.votedOptionIds[0]
            : null,
      };
      const local_3 = [...arg.attachments];
      local_3[local] = local_2;
      return {
        ...arg,
        attachments: local_3,
      };
    };
    arg((arg) => {
      const local = arg.posts.map((arg) => {
        if (arg.id === arg) {
          return local(arg);
        }
        return arg;
      });
      const local_2 =
        arg.currentPost?.id === arg ? local(arg.currentPost) : arg.currentPost;
      return {
        posts: local,
        currentPost: local_2,
      };
    });
  },
  setFeedScrollPosition: (arg) => {
    arg({
      feedScrollPosition: arg,
    });
  },
  setFeedMeasuredHeights: (arg) => {
    arg({
      feedMeasuredHeights: arg,
    });
  },
  cacheFeedHeights: (arg, arg_2) => {
    arg((arg) => {
      const local = arg.feedCache[arg];
      return {
        feedCache: {
          ...arg.feedCache,
          [arg]: {
            posts: local?.posts ?? [],
            nextCursor: local?.nextCursor ?? null,
            hasMore: local?.hasMore ?? true,
            scrollPosition: local?.scrollPosition ?? 0,
            measuredHeights: arg_2,
          },
        },
        ...(arg.activeFeed === arg
          ? {
              feedMeasuredHeights: arg_2,
            }
          : {}),
      };
    });
  },
  setProfileScrollPosition: (arg, arg_2) => {
    arg((arg) => ({
      profileScrollByUser: {
        ...arg.profileScrollByUser,
        [arg]: arg_2,
      },
    }));
  },
  setProfileMeasuredHeights: (arg, arg_2) => {
    arg((arg) => ({
      profileMeasuredHeightsByUser: {
        ...arg.profileMeasuredHeightsByUser,
        [arg]: arg_2,
      },
    }));
  },
  replaceAuthorAvatar: (arg, arg_2) => {
    imported_29.invalidateAllWallCaches();
    arg((arg) => {
      const local = Object.fromEntries(
        Object.entries(arg.feedCache).map(([arg, arg_2]) => [
          arg,
          arg_2 && {
            ...arg_2,
            posts: arg_2.posts.map((arg) => fn_632095dd(arg, arg, arg_2)),
          },
        ]),
      );
      return {
        posts: arg.posts.map((arg) => fn_632095dd(arg, arg, arg_2)),
        currentPost: arg.currentPost
          ? fn_632095dd(arg.currentPost, arg, arg_2)
          : null,
        feedCache: local,
      };
    });
  },
  replaceAuthorHalloween: (arg, arg_2) => {
    imported_29.invalidateAllWallCaches();
    arg((arg) => ({
      posts: arg.posts.map((arg) => fn_fabc38d9(arg, arg, arg_2)),
      currentPost: arg.currentPost
        ? fn_fabc38d9(arg.currentPost, arg, arg_2)
        : null,
      feedCache: Object.fromEntries(
        Object.entries(arg.feedCache).map(([arg, arg_2]) => [
          arg,
          arg_2 && {
            ...arg_2,
            posts: arg_2.posts.map((arg) => fn_fabc38d9(arg, arg, arg_2)),
          },
        ]),
      ),
    }));
  },
  reset: () => {
    arg_2().feedMeasuredHeights.clear();
    imported_9(
      async () => {
        const { useCommentsStore: local } =
          await import("./comments-store.js").then((arg) => arg.b);
        return {
          useCommentsStore: local,
        };
      },
      local_a6d3a4be([11, 1, 2, 4]),
    ).then(({ useCommentsStore: arg }) => {
      arg.getState().reset();
    });
    arg({
      posts: [],
      isLoading: false,
      isLoadingMore: false,
      isRefreshing: false,
      hasMore: true,
      nextCursor: null,
      error: null,
      feedScrollPosition: 0,
      feedCache: {},
      feedRestoreToken: 0,
      profileScrollByUser: {},
      profileMeasuredHeightsByUser: {},
      highlightedPostId: null,
      _lastPostEdit: null,
      _lastLikeUpdate: null,
      _lastRepostUpdate: null,
      _lastStatsBatch: null,
      _likePending: {},
      _likeSettledAt: {},
      postStatsCache: {},
      currentPost: null,
      currentPostLoading: false,
      currentPostError: false,
    });
  },
}));
const symbol_014 = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      usePostsStore: symbol_015,
    },
    Symbol.toStringTag,
    {
      value: "Module",
    },
  ),
);
export {
  symbol_001,
  symbol_002,
  symbol_003,
  symbol_004,
  symbol_005,
  symbol_006,
  symbol_007,
  symbol_008,
  symbol_009,
  symbol_010,
  symbol_011,
  symbol_012,
  symbol_013,
  symbol_014,
  symbol_015,
  symbol_016,
};
