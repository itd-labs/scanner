import {
  b as imported,
  symbol_042 as imported_2,
  symbol_002 as imported_3,
  symbol_037 as imported_4,
  symbol_031 as imported_5,
  q as imported_6,
  symbol_025 as imported_7,
  symbol_045 as imported_8,
  symbol_038 as imported_9,
  symbol_033 as imported_10,
  symbol_029 as imported_11,
  symbol_036 as imported_12,
} from "./anniversary-app.js";
import {
  symbol_015 as imported_13,
  symbol_021 as imported_14,
  symbol_002 as imported_15,
  symbol_020 as imported_16,
} from "./contracts.js";
const symbol_002 = ({ size: arg = 24 }) =>
  imported("svg", {
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: [
      imported("path", {
        d: "M18 6L6 18",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
      imported("path", {
        d: "M6 6L18 18",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
    ],
  });
const symbol_006 = ({ size: arg = 24 }) =>
  imported("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "3",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      animation: "spin 1s linear infinite",
    },
    children: imported("path", {
      d: "M19 12a7 7 0 1 1-4.83-6.66",
    }),
  });
const local_3c70d7c7 = "yr26_LW0Q3mjA";
const local_38f646fe = "yr26_imSiB-ei";
const local_a9d574eb = "yr26_iB-x6qPH";
const local_2f296b5b = "yr26_s4HtNyMV";
const local_92e57f49 = "yr26_Kuna0VOb";
const local_80f049b0 = "yr26_sRsWyxwM";
const local_1a35d490 = {
  spinner: local_3c70d7c7,
  spin: local_38f646fe,
  xs: local_a9d574eb,
  sm: local_2f296b5b,
  md: local_92e57f49,
  lg: local_80f049b0,
};
function symbol_005({ size: arg = "md", className: arg_2 }) {
  const local = [local_1a35d490.spinner, local_1a35d490[arg], arg_2]
    .filter(Boolean)
    .join("./posts-api.js");
  return imported("div", {
    className: local,
    children: imported(symbol_006, {}),
  });
}
const local_f291feb3 = "yr26_JnKY9t7O";
const local_0a97aa24 = "yr26_SUJxdc56";
const local_58928d3f = "yr26_c8mg3vw1";
const local_52cf6c64 = "yr26_lAcAcywH";
const local_5b0710d5 = "yr26_Vd98gLby";
const local_ac231243 = "yr26_WLJST-kw";
const local_221692e3 = "yr26_-Dt2d8Nw";
const local_e56ad63b = "yr26_AepTUjK0";
const local_321f0aaa = "yr26_Hm0mmqBs";
const local_520b2f47 = "yr26_3XtoNOeH";
const local_621914a2 = "yr26_R7LNIeMy";
const local_cb0fdd29 = "yr26_C7EyQNJn";
const local_b3884dcc = {
  button: local_f291feb3,
  primary: local_0a97aa24,
  secondary: local_58928d3f,
  ghost: local_52cf6c64,
  accent: local_5b0710d5,
  danger: local_ac231243,
  sm: local_221692e3,
  md: local_e56ad63b,
  lg: local_321f0aaa,
  fullWidth: local_520b2f47,
  iconOnly: local_621914a2,
  loading: local_cb0fdd29,
};
function symbol_001({
  children: arg,
  variant: arg_2 = "primary",
  size: arg_3 = "md",
  fullWidth: arg_4 = false,
  iconOnly: arg_5 = false,
  loading: arg_6 = false,
  className: arg_7,
  type: arg_8 = "button",
  disabled: arg_9,
  ...arg_10
}) {
  const local = [
    local_b3884dcc.button,
    local_b3884dcc[arg_2],
    local_b3884dcc[arg_3],
    arg_4 && local_b3884dcc.fullWidth,
    arg_5 && local_b3884dcc.iconOnly,
    arg_6 && local_b3884dcc.loading,
    arg_7,
  ]
    .filter(Boolean)
    .join("./posts-api.js");
  return imported("button", {
    type: arg_8,
    className: local,
    disabled: arg_9 || arg_6,
    ...arg_10,
    children: arg_6
      ? imported(symbol_005, {
          size: "sm",
        })
      : arg,
  });
}
let local_f06debfc = 0;
function fn_7fce3af6() {
  imported_2(() => {
    const local = document.documentElement;
    if (++local_f06debfc === 1) {
      local.setAttribute("data-itd-scroll-lock", "");
    }
    return () => {
      if (--local_f06debfc === 0) {
        local.removeAttribute("data-itd-scroll-lock");
      }
    };
  }, []);
}
const local_8834a604 = "yr26_-KgGL1Fk";
const local_6c7544d2 = "yr26_PRgbgGfE";
const local_b006334d = "yr26_HlnKqq9Z";
const local_0a4cb466 = "yr26_KaIms5mn";
const local_623a9939 = "yr26_I0F39l32";
const local_c9cc8ce6 = "yr26_31-xQiy4";
const local_cddd8b79 = "yr26_fJAGWoEf";
const local_b9de8691 = "yr26_gAqzQAvr";
const local_33610f76 = "yr26_Ogabhnl7";
const local_b5045852 = "yr26_dIPjwita";
const local_fdcc4324 = "yr26_Ne-4ZYqK";
const local_f544c5c0 = "yr26_WuRvRS46";
const local_a2fde3a4 = "yr26_UmXzmBUp";
const local_5d864332 = "yr26_T3mLcLia";
const local_d71cd58f = {
  overlay: local_8834a604,
  modalWrapper: local_6c7544d2,
  wide: local_b006334d,
  modal: local_0a4cb466,
  frameless: local_623a9939,
  header: local_c9cc8ce6,
  title: local_cddd8b79,
  closeButton: local_b9de8691,
  externalCloseButton: local_33610f76,
  mobileOverlay: local_b5045852,
  closing: local_fdcc4324,
  bottomSheet: local_f544c5c0,
  dragHandle: local_a2fde3a4,
  dragIndicator: local_5d864332,
};
const local_dc634aac = imported_7(null);
const local_f06debfc_2 = 100;
const local_f06debfc_3 = 0.5;
function symbol_004({
  children: arg,
  onClose: arg_2,
  title: arg_3,
  showHeader: arg_4 = true,
  showCloseButton: arg_5 = true,
  frameless: arg_6 = false,
  className: arg_7,
  contentClassName: arg_8,
  size: arg_9 = "default",
  onBeforeClose: arg_10,
  immediateFocus: arg_11 = false,
  focusFallback: arg_12,
}) {
  const local = imported_3(null);
  const local_2 = imported_3(null);
  const local_3 = imported_3(null);
  const local_4 = imported_4();
  fn_7fce3af6();
  const local_5 = imported_3(0);
  const local_6 = imported_3(false);
  const [local_7, local_8] = imported_5(false);
  const local_9 = imported_3(0);
  const local_10 = imported_3(0);
  const local_11 = imported_3(0);
  imported_2(() => {
    const local = (arg) => {
      if (arg.key === "Escape") {
        if (arg.defaultPrevented) {
          return;
        }
        const local = Array.from(
          document.querySelectorAll('[aria-modal="true"]'),
        )
          .filter((arg) => arg.getClientRects().length > 0)
          .at(-1);
        if (
          (local && local !== local_2.current) ||
          (arg.preventDefault(), arg_10 && !arg_10())
        ) {
          return;
        }
        arg_2();
      }
    };
    document.addEventListener("keydown", local);
    return () => {
      document.removeEventListener("keydown", local);
    };
  }, [arg_2, arg_10]);
  const local_12 = imported_3(null);
  imported_2(() => {
    if (arg_11) {
      local_12.current = document.activeElement;
      local_2.current?.focus({
        preventScroll: true,
      });
    }
  }, []);
  imported_2(() => {
    const local = arg_11 ? local_12.current : document.activeElement;
    const local_2 = requestAnimationFrame(() => {
      if (arg_11) {
        return;
      }
      const local = local_2.current;
      (
        local?.querySelector(
          "[autofocus],input:not(:disabled),textarea:not(:disabled)",
        ) ?? local?.querySelector('button:not(:disabled),[tabindex="0"]')
      )?.focus({
        preventScroll: true,
      });
    });
    const local_3 = (arg) => {
      if (arg.key !== "Tab") {
        return;
      }
      const local = [...document.querySelectorAll('[aria-modal="true"]')]
        .filter((arg) => arg.getClientRects().length > 0)
        .at(-1);
      if (local !== local_2.current) {
        return;
      }
      const local_2 = [
        ...local.querySelectorAll(
          'button:not(:disabled),a[href],input:not(:disabled),textarea:not(:disabled),select:not(:disabled),[tabindex="0"]',
        ),
      ].filter((arg) => arg.getClientRects().length > 0);
      const local_3 = local_2[0];
      const local_4 = local_2.at(-1);
      if (!local_3) {
        arg.preventDefault();
        local.focus({
          preventScroll: true,
        });
        return;
      }
      if (
        arg.shiftKey &&
        (!local.contains(document.activeElement) ||
          document.activeElement === local_3)
      ) {
        arg.preventDefault();
        local_4?.focus({
          preventScroll: true,
        });
      } else if (
        !arg.shiftKey &&
        (!local.contains(document.activeElement) ||
          document.activeElement === local_4)
      ) {
        arg.preventDefault();
        local_3.focus({
          preventScroll: true,
        });
      }
    };
    document.addEventListener("keydown", local_3);
    return () => {
      cancelAnimationFrame(local_2);
      document.removeEventListener("keydown", local_3);
      (document.activeElement === document.body ||
        local_2.current?.contains(document.activeElement)) &&
        (local?.isConnected && (!arg_11 || local !== document.body)
          ? local.focus({
              preventScroll: true,
            })
          : arg_11 &&
            arg_12 &&
            requestAnimationFrame(() => {
              ![...document.querySelectorAll('[aria-modal="true"]')].some(
                (arg) => arg.getClientRects().length > 0,
              ) &&
                document.activeElement === document.body &&
                arg_12()?.focus({
                  preventScroll: true,
                });
            }));
    };
  }, []);
  const local_13 = (arg) => {
    local_3.current = arg.target;
  };
  const local_14 = (arg) => {
    if (local_3.current === local.current && arg.target === local.current) {
      if (local_4) {
        local_15();
      } else {
        if (arg_10 && !arg_10()) {
          return;
        }
        arg_2();
      }
    }
    local_3.current = null;
  };
  const local_15 = imported_6(() => {
    if (arg_10 && !arg_10()) {
      local_19(0, "transform 0.2s ease-out");
      local_20(0);
      local_5.current = 0;
      return;
    }
    local_8(true);
    setTimeout(() => {
      arg_2();
    }, 200);
  }, [arg_2, arg_10]);
  const local_16 = imported_3(false);
  const local_17 = imported_3(false);
  const local_18 = (arg) => {
    let local = arg;
    while (local && local !== local_2.current) {
      const local = window.getComputedStyle(local).overflowY;
      if (
        (local === "auto" || local === "scroll") &&
        local.scrollHeight > local.clientHeight
      ) {
        return local;
      }
      local = local.parentElement;
    }
    return null;
  };
  const local_19 = (arg, arg_2) => {
    if (local_2.current) {
      local_2.current.style.transform = arg > 0 ? `translateY(${arg}px)` : "";
      local_2.current.style.transition = arg_2 || "";
    }
  };
  const local_20 = (arg) => {
    if (local.current && arg > 0) {
      local.current.style.backgroundColor = `rgba(0, 0, 0, ${Math.max(0, 0.4 - arg / 500)})`;
    } else if (local.current) {
      local.current.style.backgroundColor = "";
    }
  };
  const local_21 = (arg) => {
    if (!local_4) {
      return;
    }
    local_9.current = arg.touches[0].clientY;
    local_10.current = Date.now();
    local_11.current = arg.touches[0].clientY;
    const local = arg.target;
    if (local.closest(`.${local_d71cd58f.dragHandle}`)) {
      local_16.current = true;
      local_17.current = true;
      local_6.current = true;
      if (local_2.current) {
        local_2.current.style.transition = "none";
      }
      return;
    }
    local_16.current = false;
    if (
      local.closest(
        'button, a, input, textarea, select, video, [role="button"]',
      )
    ) {
      local_17.current = false;
      return;
    }
    if (local.tagName === "CANVAS" || local.closest("canvas")) {
      local_17.current = false;
      return;
    }
    const local_2 = local_18(local);
    local_17.current = !local_2 || local_2.scrollTop === 0;
  };
  const local_22 = (arg) => {
    if (!local_4) {
      return;
    }
    const local = arg.touches[0].clientY;
    const local_2 = local - local_9.current;
    local_11.current = local;
    if (local_16.current) {
      if (local_2 > 0) {
        local_5.current = local_2;
        local_19(local_2);
        local_20(local_2);
        arg.preventDefault();
      }
      return;
    }
    if (local_17.current) {
      if (local_6.current && local_5.current > 0) {
        if (local_2 > 0) {
          local_5.current = local_2;
          local_19(local_2);
          local_20(local_2);
          arg.preventDefault();
        } else {
          local_5.current = 0;
          local_6.current = false;
          local_19(0);
          local_20(0);
        }
        return;
      }
      if (local_2 > 0) {
        if (!local_6.current) {
          local_6.current = true;
          if (local_2.current) {
            local_2.current.style.transition = "none";
          }
        }
        local_5.current = local_2;
        local_19(local_2);
        local_20(local_2);
        arg.preventDefault();
      }
    }
  };
  const local_23 = () => {
    if (!local_4) {
      return;
    }
    const local = local_11.current - local_9.current;
    const local_2 = Date.now() - local_10.current;
    const local_3 = local / local_2;
    if (
      local_6.current &&
      (local > local_f06debfc_2 || local_3 > local_f06debfc_3)
    ) {
      local_15();
    } else if (local_5.current > 0) {
      local_19(0, "transform 0.2s ease-out");
      local_20(0);
      local_5.current = 0;
    }
    local_6.current = false;
    local_16.current = false;
    local_17.current = false;
  };
  const local_24 = (() => {
    if (local_4 && local_7) {
      return {
        transform: "translateY(100%)",
        transition: "transform 0.2s ease-out",
      };
    }
  })();
  const local_25 = {
    onClose: arg_2,
    isMobile: local_4,
    isClosing: local_7,
    handleClose: local_15,
  };
  return imported(local_dc634aac.Provider, {
    value: local_25,
    children: imported("div", {
      ref: local,
      className: `${local_d71cd58f.overlay} ${local_4 ? local_d71cd58f.mobileOverlay : ""} ${local_7 ? local_d71cd58f.closing : ""}`,
      onMouseDown: local_13,
      onMouseUp: local_14,
      children: imported("div", {
        ref: local_2,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": arg_3 || "Диалог",
        tabIndex: -1,
        className: `${local_d71cd58f.modalWrapper} ${arg_9 === "wide" ? local_d71cd58f.wide : ""} ${local_4 ? local_d71cd58f.bottomSheet : ""}`,
        style: local_24,
        onTouchStart: local_21,
        onTouchMove: local_22,
        onTouchEnd: local_23,
        children: [
          arg_6 &&
            !local_4 &&
            imported("button", {
              type: "button",
              className: local_d71cd58f.externalCloseButton,
              "aria-label": "Закрыть",
              onClick: (arg) => {
                arg.stopPropagation();
                arg_2();
              },
              children: imported(symbol_002, {
                size: 24,
              }),
            }),
          local_4 &&
            imported("div", {
              className: local_d71cd58f.dragHandle,
              children: imported("div", {
                className: local_d71cd58f.dragIndicator,
              }),
            }),
          imported("div", {
            className: `${local_d71cd58f.modal} ${arg_6 ? local_d71cd58f.frameless : ""} ${arg_7 || ""} ${arg_8 || ""}`,
            children: [
              !arg_6 &&
                arg_4 &&
                !local_4 &&
                imported("div", {
                  className: local_d71cd58f.header,
                  children: [
                    imported("span", {
                      className: local_d71cd58f.title,
                      children: arg_3,
                    }),
                    arg_5 &&
                      imported("button", {
                        type: "button",
                        className: local_d71cd58f.closeButton,
                        "aria-label": "Закрыть",
                        onClick: (arg) => {
                          arg.stopPropagation();
                          arg_2();
                        },
                        children: imported(symbol_002, {
                          size: 16,
                        }),
                      }),
                  ],
                }),
              arg,
            ],
          }),
        ],
      }),
    }),
  });
}
class symbol_003 {
  cache = new Map();
  maxSize;
  ttl;
  constructor(arg = 100, arg_2 = 300 * 1000) {
    this.maxSize = arg;
    this.ttl = arg_2;
  }
  get(arg) {
    const local = this.cache.get(arg);
    if (local) {
      if (Date.now() - local.timestamp > this.ttl) {
        this.cache.delete(arg);
        return;
      }
      this.cache.delete(arg);
      this.cache.set(arg, local);
      return local.value;
    }
  }
  set(arg, arg_2) {
    if (this.cache.has(arg)) {
      this.cache.delete(arg);
    }
    if (this.cache.size >= this.maxSize) {
      const local = this.cache.keys().next().value;
      if (local) {
        this.cache.delete(local);
      }
    }
    this.cache.set(arg, {
      value: arg_2,
      timestamp: Date.now(),
    });
  }
  has(arg) {
    const local = this.cache.get(arg);
    if (local) {
      if (Date.now() - local.timestamp > this.ttl) {
        return (this.cache.delete(arg), false);
      }
      return true;
    }
    return false;
  }
  delete(arg) {
    return this.cache.delete(arg);
  }
  clear() {
    this.cache.clear();
  }
  getAge(arg) {
    const local = this.cache.get(arg);
    if (local) {
      return Date.now() - local.timestamp;
    }
  }
  isFresh(arg, arg_2 = this.ttl) {
    const local = this.getAge(arg);
    return local !== undefined && local < arg_2;
  }
  get size() {
    return this.cache.size;
  }
  cleanup() {
    const local = Date.now();
    for (const [local, local_2] of this.cache.entries()) {
      if (local - local_2.timestamp > this.ttl) {
        this.cache.delete(local);
      }
    }
  }
}
function fn_ab5b2fb8(arg) {
  if (!arg) {
    return "guest";
  }
  try {
    const local = arg.split(".");
    if (local.length !== 3) {
      throw new Error("Not a JWT");
    }
    const local_2 = local[1]
      .replace(/-/g, "+")
      .replace(/_/g, "../site/index.html");
    const local_3 = JSON.parse(
      atob(local_2.padEnd(Math.ceil(local_2.length / 4) * 4, "=")),
    );
    if (
      typeof local_3.sub !== "string" ||
      !local_3.sub ||
      (local_3.iss !== undefined && typeof local_3.iss !== "string")
    ) {
      throw new Error("No identity");
    }
    return JSON.stringify(["viewer", local_3.iss ?? "", local_3.sub]);
  } catch {
    return `opaque:${arg}`;
  }
}
function fn_98d2f946(arg) {
  let local = fn_ab5b2fb8(arg);
  return (arg) => {
    const local = fn_ab5b2fb8(arg);
    if (local === local) {
      return false;
    }
    return ((local = local), true);
  };
}
function symbol_018(arg) {
  const local = fn_98d2f946(imported_9());
  return imported_8((arg) => {
    if (local(arg)) {
      arg();
    }
  });
}
function fn_ef65276e(arg = () => performance.now()) {
  const local = new WeakMap();
  const local_2 = new Map();
  let local_3 = 0;
  return {
    receive(arg, arg_2) {
      if (!arg_2) {
        const local = local_2.get(arg)?.deref();
        if (local) {
          local.state = null;
          local.received = arg();
        }
        return arg_2;
      }
      if (local.has(arg_2)) {
        return arg_2;
      }
      if (++local_3 % 100 === 0) {
        for (const [local, local_2] of local_2) {
          if (!local_2.deref()) {
            local_2.delete(local);
          }
        }
      }
      const local = local_2.get(arg)?.deref() ?? {
        state: null,
        received: 0,
      };
      local.state = arg_2;
      local.received = arg();
      local.set(arg_2, local);
      local_2.set(arg, new WeakRef(local));
      return arg_2;
    },
    read(arg) {
      if (arg) {
        return local.get(arg);
      }
    },
    replace(arg, arg_2, arg_3 = arg()) {
      const local = local_2.get(arg)?.deref();
      if (local && arg_3 >= local.received) {
        local.state = arg_2;
        local.received = arg_3;
      }
      return (
        local ?? {
          state: arg_2,
          received: arg_3,
        }
      );
    },
    clear() {
      const local = arg();
      for (const local of local_2.values()) {
        const local = local.deref();
        if (local) {
          local.state = null;
          local.received = local;
        }
      }
    },
  };
}
function symbol_010(arg, arg_2, arg_3 = performance.now()) {
  return Date.parse(arg.serverTime) + Math.max(0, arg_3 - arg_2);
}
function fn_9c5ea688(arg) {
  const local = arg.now ?? Date.now;
  const local_2 = new Map();
  let local_3;
  let local_4 = false;
  let local_5 = false;
  let local_6 = -Infinity;
  let local_7 = 0;
  const local_8 = () => {
    if (!arg.hidden()) {
      if (local_4) {
        local_5 = true;
        return;
      }
      if (!local_3) {
        local_3 = setTimeout(
          () => {
            local_3 = undefined;
            local_9();
          },
          Math.max(100, 1000 - (local() - local_6)),
        );
      }
    }
  };
  const local_9 = async () => {
    if (local_4 || arg.hidden()) {
      return;
    }
    const local = arg.ids();
    if (!local.length) {
      return;
    }
    const local_2 = new Set(local);
    for (const local of local_2.keys()) {
      if (!local_2.has(local)) {
        local_2.delete(local);
      }
    }
    const local_3 = local.filter(
      (arg) => local() - (local_2.get(arg) ?? -Infinity) >= 15000,
    );
    local_4 = true;
    local_6 = local();
    const local_4 = local_7;
    try {
      await arg.inventory().catch(() => {});
      for (
        let local = 0;
        local < local_3.length && !(local_4 !== local_7 || arg.hidden());
        local += 100
      ) {
        const local = local_3.slice(local, local + 100);
        await arg.states(local);
        if (local_4 === local_7) {
          for (const local of local) {
            local_2.set(local, local());
          }
        }
      }
    } catch {
    } finally {
      local_4 = false;
      if (local_5) {
        local_5 = false;
        local_8();
      }
    }
  };
  return {
    request: local_8,
    reset() {
      local_7++;
      local_2.clear();
      local_6 = -Infinity;
      if (local_3) {
        clearTimeout(local_3);
      }
      local_3 = undefined;
      local_5 = false;
    },
  };
}
const symbol_009 = fn_ef65276e();
const symbol_007 = imported_10(() => ({
  posts: {},
  received: {},
  inventory: null,
  generation: 0,
}));
const local_a1e12a9e = new Map();
let local_657db3b7;
let local_9a0ab0a6 = -Infinity;
let local_f06debfc_4 = 0;
let local_657db3b7_2;
function symbol_014(arg = true) {
  if (!imported_13() || !imported_9()) {
    symbol_007.setState({
      inventory: null,
    });
    return Promise.resolve();
  }
  if (local_657db3b7_2?.generation === local_f06debfc_4) {
    return local_657db3b7_2.promise;
  }
  if (!arg && Date.now() - local_9a0ab0a6 < 15000) {
    return Promise.resolve();
  }
  const local = local_f06debfc_4;
  const local_2 = Promise.resolve()
    .then(async () => {
      try {
        const local = await imported_11.get("/red-pens/inventory", {
          skipErrorToast: true,
        });
        if (local === local_f06debfc_4) {
          local_9a0ab0a6 = Date.now();
          symbol_007.setState({
            inventory: local.data,
          });
        }
      } catch (error) {
        if (
          local === local_f06debfc_4 &&
          imported_12(error) &&
          error.status > 0 &&
          error.status < 500 &&
          error.status !== 429
        ) {
          symbol_007.setState({
            inventory: null,
          });
        }
        throw error;
      }
    })
    .finally(() => {
      if (local_657db3b7_2?.promise === local_2) {
        local_657db3b7_2 = undefined;
      }
    });
  local_657db3b7_2 = {
    generation: local,
    promise: local_2,
  };
  return local_2;
}
async function symbol_012(arg = [...local_a1e12a9e.keys()]) {
  if (!arg.length || !imported_13()) {
    return;
  }
  const local = local_f06debfc_4;
  const local_2 = performance.now();
  const local_3 = await imported_11.get(
    `/red-pens/state?ids=${arg.join(",")}`,
    {
      skipErrorToast: true,
    },
  );
  if (local !== local_f06debfc_4) {
    return;
  }
  if (
    !local_3?.data ||
    typeof local_3.data !== "object" ||
    Array.isArray(local_3.data)
  ) {
    throw new Error("Invalid event state response");
  }
  const local_4 = arg
    .map((arg) => {
      const local = local_3.data[arg] ?? null;
      return [arg, symbol_009.replace(arg, local, local_2)];
    })
    .filter(([arg]) => local_a1e12a9e.has(arg));
  const local_5 = Object.fromEntries(
    local_4.map(([arg, arg_2]) => [arg, arg_2.state]),
  );
  const local_6 = Object.fromEntries(
    local_4.map(([arg, arg_2]) => [arg, arg_2.received]),
  );
  symbol_007.setState((arg) => ({
    posts: {
      ...arg.posts,
      ...local_5,
    },
    received: {
      ...arg.received,
      ...local_6,
    },
  }));
}
const local_ad75e86a = fn_9c5ea688({
  ids: () => [...local_a1e12a9e.keys()],
  inventory: () => symbol_014(false),
  states: symbol_012,
  hidden: () => document.hidden,
});
const local_2cae01a0 = local_ad75e86a.request;
function symbol_011(arg) {
  local_a1e12a9e.set(arg, (local_a1e12a9e.get(arg) ?? 0) + 1);
  if (!local_657db3b7) {
    local_657db3b7 = setInterval(local_2cae01a0, 15000);
    window.addEventListener("focus", local_2cae01a0);
    document.addEventListener("visibilitychange", local_2cae01a0);
  }
  local_2cae01a0();
  return () => {
    const local = (local_a1e12a9e.get(arg) ?? 1) - 1;
    if (local) {
      local_a1e12a9e.set(arg, local);
    } else {
      local_a1e12a9e.delete(arg);
      symbol_007.setState((arg) => {
        const local = {
          ...arg.posts,
        };
        const local_2 = {
          ...arg.received,
        };
        delete local[arg];
        delete local_2[arg];
        return {
          posts: local,
          received: local_2,
        };
      });
    }
    if (!local_a1e12a9e.size) {
      local_ad75e86a.reset();
      local_9a0ab0a6 = -Infinity;
      clearInterval(local_657db3b7);
      local_657db3b7 = undefined;
      window.removeEventListener("focus", local_2cae01a0);
      document.removeEventListener("visibilitychange", local_2cae01a0);
      symbol_007.setState({
        inventory: null,
      });
    }
  };
}
symbol_018(() => {
  local_f06debfc_4++;
  local_9a0ab0a6 = -Infinity;
  local_ad75e86a.reset();
  symbol_009.clear();
  symbol_007.setState({
    posts: {},
    received: {},
    inventory: null,
    generation: local_f06debfc_4,
  });
  if (local_a1e12a9e.size) {
    local_2cae01a0();
  }
});
imported_14((arg) => {
  if (!arg) {
    local_f06debfc_4++;
    local_9a0ab0a6 = -Infinity;
    local_ad75e86a.reset();
    symbol_009.clear();
    symbol_007.setState({
      posts: {},
      received: {},
      inventory: null,
      generation: local_f06debfc_4,
    });
  }
});
const symbol_008 = fn_ef65276e();
export const local_68b835b6 = imported_10(() => ({
  posts: {},
  received: {},
  inventory: null,
  generation: 0,
}));
const local_a1e12a9e_2 = new Map();
let local_657db3b7_3;
let local_9a0ab0a6_2 = -Infinity;
let local_f06debfc_5 = 0;
let local_657db3b7_4;
function symbol_013(arg = true) {
  if (!imported_13() || !imported_9()) {
    local_68b835b6.setState({
      inventory: null,
    });
    return Promise.resolve();
  }
  if (local_657db3b7_4?.generation === local_f06debfc_5) {
    return local_657db3b7_4.promise;
  }
  if (!arg && Date.now() - local_9a0ab0a6_2 < 15000) {
    return Promise.resolve();
  }
  const local = local_f06debfc_5;
  const local_2 = Promise.resolve()
    .then(async () => {
      try {
        const local = await imported_11.get("/correctors/inventory", {
          skipErrorToast: true,
        });
        if (local === local_f06debfc_5) {
          local_9a0ab0a6_2 = Date.now();
          local_68b835b6.setState({
            inventory: local.data,
          });
        }
      } catch (error) {
        if (
          local === local_f06debfc_5 &&
          imported_12(error) &&
          error.status > 0 &&
          error.status < 500 &&
          error.status !== 429
        ) {
          local_68b835b6.setState({
            inventory: null,
          });
        }
        throw error;
      }
    })
    .finally(() => {
      if (local_657db3b7_4?.promise === local_2) {
        local_657db3b7_4 = undefined;
      }
    });
  local_657db3b7_4 = {
    generation: local,
    promise: local_2,
  };
  return local_2;
}
async function symbol_017(arg = [...local_a1e12a9e_2.keys()]) {
  if (!arg.length || !imported_13()) {
    return;
  }
  const local = local_f06debfc_5;
  const local_2 = performance.now();
  const local_3 = await imported_11.get(
    `/correctors/state?ids=${arg.join(",")}`,
    {
      skipErrorToast: true,
    },
  );
  if (local !== local_f06debfc_5) {
    return;
  }
  if (
    !local_3?.data ||
    typeof local_3.data !== "object" ||
    Array.isArray(local_3.data)
  ) {
    throw new Error("Invalid event state response");
  }
  const local_4 = arg
    .map((arg) => {
      const local = local_3.data[arg] ?? null;
      return [arg, symbol_008.replace(arg, local, local_2)];
    })
    .filter(([arg]) => local_a1e12a9e_2.has(arg));
  const local_5 = Object.fromEntries(
    local_4.map(([arg, arg_2]) => [arg, arg_2.state]),
  );
  const local_6 = Object.fromEntries(
    local_4.map(([arg, arg_2]) => [arg, arg_2.received]),
  );
  local_68b835b6.setState((arg) => ({
    posts: {
      ...arg.posts,
      ...local_5,
    },
    received: {
      ...arg.received,
      ...local_6,
    },
  }));
}
const local_ad75e86a_2 = fn_9c5ea688({
  ids: () => [...local_a1e12a9e_2.keys()],
  inventory: () => symbol_013(false),
  states: symbol_017,
  hidden: () => document.hidden,
});
const local_2cae01a0_2 = local_ad75e86a_2.request;
function symbol_015(arg) {
  local_a1e12a9e_2.set(arg, (local_a1e12a9e_2.get(arg) ?? 0) + 1);
  if (!local_657db3b7_3) {
    local_657db3b7_3 = setInterval(local_2cae01a0_2, 15000);
    window.addEventListener("focus", local_2cae01a0_2);
    document.addEventListener("visibilitychange", local_2cae01a0_2);
  }
  local_2cae01a0_2();
  return () => {
    const local = (local_a1e12a9e_2.get(arg) ?? 1) - 1;
    if (local) {
      local_a1e12a9e_2.set(arg, local);
    } else {
      local_a1e12a9e_2.delete(arg);
      local_68b835b6.setState((arg) => {
        const local = {
          ...arg.posts,
        };
        const local_2 = {
          ...arg.received,
        };
        delete local[arg];
        delete local_2[arg];
        return {
          posts: local,
          received: local_2,
        };
      });
    }
    if (!local_a1e12a9e_2.size) {
      local_ad75e86a_2.reset();
      local_9a0ab0a6_2 = -Infinity;
      clearInterval(local_657db3b7_3);
      local_657db3b7_3 = undefined;
      window.removeEventListener("focus", local_2cae01a0_2);
      document.removeEventListener("visibilitychange", local_2cae01a0_2);
      local_68b835b6.setState({
        inventory: null,
      });
    }
  };
}
symbol_018(() => {
  local_f06debfc_5++;
  local_9a0ab0a6_2 = -Infinity;
  local_ad75e86a_2.reset();
  symbol_008.clear();
  local_68b835b6.setState({
    posts: {},
    received: {},
    inventory: null,
    generation: local_f06debfc_5,
  });
  if (local_a1e12a9e_2.size) {
    local_2cae01a0_2();
  }
});
imported_14((arg) => {
  if (!arg) {
    local_f06debfc_5++;
    local_9a0ab0a6_2 = -Infinity;
    local_ad75e86a_2.reset();
    symbol_008.clear();
    local_68b835b6.setState({
      posts: {},
      received: {},
      inventory: null,
      generation: local_f06debfc_5,
    });
  }
});
function fn_548a27eb(arg) {
  return arg.pagination?.nextCursor ?? arg.cursor ?? null;
}
const local_f50950e4 = new symbol_003(50, 300 * 1000);
const local_aad0de78 = 60 * 1000;
setInterval(() => local_f50950e4.cleanup(), 120 * 1000);
function fn_63ffb8c1(arg) {
  return {
    id: arg.id,
    username: arg.username,
    displayName: arg.displayName,
    avatar: arg.avatar,
    baseAvatar:
      typeof arg.baseAvatar === "string" || arg.baseAvatar === null
        ? arg.baseAvatar
        : undefined,
    isVerified: arg.isVerified ?? arg.verified ?? false,
    hasNuksta: arg.hasNuksta ?? false,
    pin: arg.pin ?? null,
    halloween: imported_16(arg.halloween),
  };
}
function fn_10246063(arg) {
  const local = imported_13();
  const local_2 = (arg.attachments ?? []).map((arg) => {
    if (arg.type === "poll") {
      const local = arg;
      const local_2 = local.options.map((arg) => ({
        id: arg.id,
        text: arg.text,
        votes: arg.votesCount ?? arg.voteCount ?? arg.votes ?? 0,
      }));
      return {
        ...arg,
        options: local_2,
        totalVotes: local.totalVotes ?? 0,
        multipleChoice: local.multipleChoice ?? false,
        myVotes: local.votedOptionIds?.length
          ? local.votedOptionIds
          : arg.viewerStatus?.pollVote
            ? [arg.viewerStatus.pollVote]
            : [],
        myVote: local.votedOptionIds?.[0] ?? arg.viewerStatus?.pollVote ?? null,
      };
    }
    return arg;
  });
  if (arg.poll && !local_2.some((arg) => arg.type === "poll")) {
    const local = arg.poll;
    const local_2 = {
      id: local.id,
      type: "poll",
      question: local.question,
      multipleChoice: local.multipleChoice ?? false,
      options: (local.options ?? []).map((arg) => ({
        id: arg.id,
        text: arg.text,
        votes: arg.votesCount ?? arg.voteCount ?? 0,
      })),
      totalVotes: local.totalVotes ?? 0,
      myVotes: local.votedOptionIds ?? [],
      myVote: local.votedOptionIds?.length > 0 ? local.votedOptionIds[0] : null,
    };
    local_2.push(local_2);
  }
  const local_3 = arg.stats?.reactions ?? arg.likesCount ?? 0;
  const local_4 = arg.stats?.views ?? arg.viewsCount ?? 0;
  const local_5 = arg.stats?.comments ?? arg.commentsCount ?? 0;
  const local_6 = arg.stats?.reposts ?? arg.repostsCount ?? 0;
  const local_7 = arg.viewerStatus?.reaction ?? (arg.isLiked ? "like" : null);
  const local_8 = arg.viewerStatus?.isReposted ?? arg.isReposted ?? false;
  const local_9 = arg.text ?? arg.content ?? "";
  return {
    id: arg.id,
    author: fn_63ffb8c1(arg.author),
    wallOwnerId: arg.wallOwnerId ?? arg.authorId ?? arg.author?.id,
    text: local_9,
    spans: arg.spans ?? [],
    corrector: local ? symbol_008.receive(arg.id, arg.corrector) : undefined,
    redPen: local ? symbol_009.receive(arg.id, arg.redPen) : undefined,
    notebook:
      local &&
      (arg.notebook?.style === "grid" || arg.notebook?.style === "ruled")
        ? {
            style: arg.notebook.style,
          }
        : undefined,
    attachments: local_2,
    reactions: {
      total: local_3,
      myReaction: local_7,
    },
    stats: {
      views: local_4,
      comments: local_5,
      reposts: local_6,
    },
    reposted: local_8,
    originalPost: arg.originalPost ? fn_10246063(arg.originalPost) : null,
    dominantEmoji: arg.dominantEmoji ?? null,
    createdAt: arg.createdAt,
    editedAt: arg.editedAt ?? null,
    vs: typeof arg.vs === "string" ? arg.vs : undefined,
  };
}
const symbol_016 = {
  async getFeed(arg, arg_2 = {}) {
    const local = new URLSearchParams();
    local.set("limit", String(arg_2.limit || 20));
    local.set(
      "tab",
      arg === "global" ? "popular" : arg === "clan" ? "clan" : "following",
    );
    if (arg_2.cursor) {
      local.set("cursor", arg_2.cursor);
    }
    const local_2 = local.toString();
    const local_3 = `${imported_15.posts.list}${local_2 ? `?${local_2}` : ""}`;
    const local_4 = await imported_11.get(local_3);
    return {
      data: local_4.data.posts.map(fn_10246063),
      nextCursor: fn_548a27eb(local_4.data),
    };
  },
  async getPost(arg, arg_2) {
    const local = await imported_11.get(imported_15.posts.single(arg), arg_2);
    return fn_10246063(local.data);
  },
  async getUserWall(arg, arg_2 = {}) {
    if (!arg_2.cursor) {
      const local = arg;
      const local_2 = local_f50950e4.get(local);
      const local_3 =
        local_2 && local_2.pinnedPostId === (arg_2.pinnedPostId ?? null);
      if (local_2 && local_3 && local_f50950e4.isFresh(local, local_aad0de78)) {
        return (
          this._fetchAndCacheWall(arg, arg_2, local).catch(() => {}),
          {
            data: local_2.posts,
            nextCursor: local_2.nextCursor,
          }
        );
      }
      if (local_2 && local_3) {
        return (
          this._fetchAndCacheWall(arg, arg_2, local).catch(() => {}),
          {
            data: local_2.posts,
            nextCursor: local_2.nextCursor,
          }
        );
      }
      return this._fetchAndCacheWall(arg, arg_2, local);
    }
    return this._fetchWall(arg, arg_2);
  },
  getCachedWall(arg, arg_2) {
    const local = local_f50950e4.get(arg);
    if (!local || local.pinnedPostId !== (arg_2 ?? null)) {
      return null;
    }
    return {
      data: local.posts,
      nextCursor: local.nextCursor,
    };
  },
  async _fetchAndCacheWall(arg, arg_2, arg_3) {
    const local = await this._fetchWall(arg, arg_2);
    local_f50950e4.set(arg_3, {
      posts: local.data,
      nextCursor: local.nextCursor,
      pinnedPostId: arg_2.pinnedPostId ?? null,
    });
    return local;
  },
  async _fetchWall(arg, arg_2) {
    const local = new URLSearchParams();
    if (arg_2.limit) {
      local.set("limit", arg_2.limit.toString());
    }
    local.set("sort", "new");
    if (arg_2.cursor) {
      local.set("cursor", arg_2.cursor);
    }
    if (arg_2.pinnedPostId) {
      local.set("pinnedPostId", arg_2.pinnedPostId);
    }
    const local_2 = local.toString();
    const local_3 = `${imported_15.posts.byUser(arg)}${local_2 ? `?${local_2}` : ""}`;
    const local_4 = await imported_11.get(local_3);
    return {
      data: local_4.data.posts.map(fn_10246063),
      nextCursor: fn_548a27eb(local_4.data),
    };
  },
  invalidateWallCache(arg) {
    local_f50950e4.delete(arg);
  },
  invalidateAllWallCaches() {
    local_f50950e4.clear();
  },
  updatePostInWallCache(arg, arg_2, arg_3) {
    const local = local_f50950e4.get(arg);
    if (local) {
      const local = local.posts.map((arg) => {
        if (arg.id === arg_2) {
          return {
            ...arg,
            ...arg_3,
          };
        }
        return arg;
      });
      local_f50950e4.set(arg, {
        ...local,
        posts: local,
      });
    }
  },
  removePostFromWallCache(arg, arg_2) {
    const local = local_f50950e4.get(arg);
    if (local) {
      const local = local.posts.filter((arg) => arg.id !== arg_2);
      local_f50950e4.set(arg, {
        ...local,
        posts: local,
      });
    }
  },
  async likePost(arg) {
    return await imported_11.post(imported_15.posts.like(arg));
  },
  async unlikePost(arg) {
    return await imported_11.delete(imported_15.posts.like(arg));
  },
  async createPost(arg) {
    return await imported_11.post(imported_15.posts.create, {
      content: arg.text,
      spans: arg.spans,
      wallRecipientId: arg.wallOwnerId,
      attachmentIds: arg.attachmentIds,
      poll: arg.poll,
      notebook: arg.notebook,
    });
  },
  async createRepost(arg, arg_2) {
    const local = await imported_11.post(imported_15.posts.repost(arg), {
      content: arg_2,
    });
    return fn_10246063(local);
  },
  async getPostsStats(arg) {
    if (arg.length === 0) {
      return [];
    }
    return (
      (
        await imported_11.post(`${imported_15.posts.list}/stats`, {
          ids: arg,
        })
      ).posts ?? []
    );
  },
  async editPost(arg, arg_2) {
    const local = arg_2.content ?? arg_2.text;
    await imported_11.put(imported_15.posts.update(arg), {
      content: local,
      spans: arg_2.spans,
    });
  },
  async deletePost(arg) {
    await imported_11.delete(imported_15.posts.delete(arg));
  },
  async restorePost(arg) {
    await imported_11.post(imported_15.posts.restore(arg));
  },
  async getUserPosts(arg, arg_2 = {}) {
    const local = new URLSearchParams();
    if (arg_2.limit) {
      local.set("limit", arg_2.limit.toString());
    }
    if (arg_2.cursor) {
      local.set("cursor", arg_2.cursor);
    }
    if (arg_2.sort) {
      local.set("sort", arg_2.sort);
    }
    if (arg_2.pinnedPostId) {
      local.set("pinnedPostId", arg_2.pinnedPostId);
    }
    const local_2 = local.toString();
    const local_3 = `${imported_15.posts.byUser(arg)}${local_2 ? `?${local_2}` : ""}`;
    const local_4 = await imported_11.get(local_3);
    return {
      data: local_4.data.posts.map(fn_10246063),
      nextCursor: fn_548a27eb(local_4.data),
    };
  },
  async getUserLikedPosts(arg, arg_2 = {}) {
    const local = new URLSearchParams();
    if (arg_2.limit) {
      local.set("limit", arg_2.limit.toString());
    }
    if (arg_2.cursor) {
      local.set("cursor", arg_2.cursor);
    }
    const local_2 = local.toString();
    const local_3 = `${imported_15.posts.likedByUser(arg)}${local_2 ? `?${local_2}` : ""}`;
    const local_4 = await imported_11.get(local_3);
    return {
      data: local_4.data.posts.map(fn_10246063),
      nextCursor: fn_548a27eb(local_4.data),
    };
  },
  async pinPost(arg) {
    await imported_11.post(imported_15.posts.pin(arg));
  },
  async unpinPost(arg) {
    await imported_11.delete(imported_15.posts.pin(arg));
  },
  async votePoll(arg, arg_2) {
    const local = await imported_11.post(imported_15.posts.pollVote(arg), {
      optionIds: arg_2,
    });
    return local.data ?? local;
  },
  async unrepost(arg) {
    await imported_11.delete(imported_15.posts.repost(arg));
  },
  async getPostsByHashtag(arg, arg_2 = {}) {
    const local = new URLSearchParams();
    if (arg_2.limit) {
      local.set("limit", arg_2.limit.toString());
    }
    if (arg_2.cursor) {
      local.set("cursor", arg_2.cursor);
    }
    const local_2 = local.toString();
    const local_3 = `${imported_15.hashtags.posts(arg)}${local_2 ? `?${local_2}` : ""}`;
    const local_4 = await imported_11.get(local_3);
    return {
      data: local_4.data.posts.map(fn_10246063),
      nextCursor: fn_548a27eb(local_4.data),
    };
  },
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
  symbol_009,
  symbol_010,
  symbol_011,
  symbol_012,
  symbol_013,
  symbol_014,
  symbol_015,
  symbol_016,
  symbol_017,
  symbol_018,
};
