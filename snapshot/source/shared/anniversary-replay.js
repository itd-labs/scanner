const local_db761d81 = (
  arg,
  arg_2 = local_db761d81,
  arg_3 = arg_2.f ||
    (arg_2.f = [
      "assets/messengerMediaApi.js",
      "assets/anniversary-app.js",
      "assets/anniversary-app.css",
      "assets/contracts.js",
      "assets/unresolved-001.js",
      "assets/unresolved-002.css",
      "assets/postsApi.js",
      "assets/postsApi.css",
      "assets/PostHeader.module.js",
      "assets/PostHeader.css",
      "assets/assets.js",
      "assets/werewolf.js",
      "assets/werewolf.css",
      "assets/assets.css",
      "assets/IconTrash.js",
      "assets/postsStore.js",
      "assets/postsStore.css",
      "assets/commentsStore.js",
      "assets/unresolved-003.js",
      "assets/unresolved-004.js",
      "assets/subscriptionApi.js",
      "assets/unresolved-005.css",
      "assets/unresolved-006.css",
      "assets/unresolved-007.js",
      "assets/unresolved-008.js",
      "assets/unresolved-009.css",
      "assets/store.js",
      "assets/unresolved-010.css",
      "assets/PostMediaVideo.js",
      "assets/PostMediaVideo.css",
      "assets/VoiceInput.js",
      "assets/IconPlay.js",
      "assets/VoiceInput.css",
      "assets/unresolved-011.js",
      "assets/unresolved-012.css",
      "assets/unresolved-013.js",
      "assets/unresolved-014.css",
      "assets/unresolved-015.js",
      "assets/unresolved-016.css",
    ]),
) => arg.map((arg) => arg_3[arg]);
import {
  symbol_031 as imported,
  symbol_035 as imported_2,
  b as imported_3,
  symbol_029 as imported_4,
  symbol_033 as imported_5,
  q as imported_6,
  symbol_040 as imported_7,
  symbol_047 as imported_8,
  a4 as imported_9,
  symbol_038 as imported_10,
  symbol_045 as imported_11,
  symbol_014 as imported_12,
  symbol_003 as imported_13,
  symbol_046 as imported_14,
  symbol_028 as imported_15,
  symbol_036 as imported_16,
  symbol_050 as imported_17,
  symbol_025 as imported_18,
  symbol_049 as imported_19,
  symbol_039 as imported_20,
  symbol_002 as imported_21,
  symbol_001 as imported_22,
  symbol_020 as imported_23,
  symbol_042 as imported_24,
  a5 as imported_25,
  symbol_017 as imported_26,
  symbol_030 as imported_27,
  symbol_021 as imported_28,
  symbol_037 as imported_29,
  symbol_051 as imported_30,
  a6 as imported_31,
  symbol_015 as imported_32,
  symbol_044 as imported_33,
} from "./anniversary-app.js";
import {
  symbol_002 as imported_34,
  symbol_020 as imported_35,
  symbol_001 as imported_36,
  symbol_014 as imported_37,
  symbol_015 as imported_38,
  symbol_021 as imported_39,
  symbol_008 as imported_40,
  symbol_023 as imported_41,
  symbol_016 as imported_42,
  symbol_017 as imported_43,
  symbol_011 as imported_44,
  symbol_005 as imported_45,
  symbol_009 as imported_46,
  symbol_010 as imported_47,
} from "./contracts.js";
import {
  symbol_001 as imported_48,
  symbol_003 as imported_49,
} from "./chunk-3d909e8e2e2e.js";
import {
  symbol_003 as imported_50,
  symbol_001 as imported_51,
  symbol_004 as imported_52,
  symbol_018 as imported_53,
  u as imported_54,
  symbol_008 as imported_55,
  symbol_010 as imported_56,
  symbol_015 as imported_57,
  symbol_017 as imported_58,
  symbol_007 as imported_59,
  symbol_009 as imported_60,
  symbol_011 as imported_61,
  symbol_012 as imported_62,
  symbol_002 as imported_63,
  symbol_013 as imported_64,
  symbol_014 as imported_65,
  symbol_005 as imported_66,
  symbol_016 as imported_67,
} from "./posts-api.js";
import {
  symbol_002 as imported_68,
  symbol_005 as imported_69,
  symbol_007 as imported_70,
  symbol_008 as imported_71,
  symbol_006 as imported_72,
  symbol_004 as imported_73,
  symbol_001 as imported_74,
  symbol_003 as imported_75,
} from "./post-header-module.js";
import {
  symbol_014 as imported_76,
  symbol_007 as imported_77,
  symbol_008 as imported_78,
  symbol_009 as imported_79,
  symbol_003 as imported_80,
  symbol_010 as imported_81,
  symbol_013 as imported_82,
  symbol_011 as imported_83,
  symbol_001 as imported_84,
  symbol_017 as imported_85,
  symbol_012 as imported_86,
  symbol_005 as imported_87,
  symbol_004 as imported_88,
  symbol_002 as imported_89,
} from "./assets.js";
import {
  i as imported_90,
  symbol_021 as imported_91,
  symbol_013 as imported_92,
  symbol_014 as imported_93,
  symbol_016 as imported_94,
  symbol_017 as imported_95,
  symbol_018 as imported_96,
} from "./werewolf.js";
import { I as imported_97 } from "../components/icon-trash.js";
import {
  symbol_015 as imported_98,
  symbol_008 as imported_99,
  symbol_016 as imported_100,
  symbol_005 as imported_101,
  symbol_009 as imported_102,
  symbol_010 as imported_103,
  symbol_011 as imported_104,
  symbol_001 as imported_105,
  symbol_012 as imported_106,
  symbol_006 as imported_107,
  symbol_003 as imported_108,
  symbol_013 as imported_109,
} from "./posts-store.js";
import { a as imported_110, u as imported_111 } from "./comments-store.js";
const local_a1e12a9e = new Set();
let local_0a9fda83 = null;
const local_f06debfc = 30000;
function fn_b21bc410() {
  if (local_0a9fda83 === null) {
    local_0a9fda83 = window.setInterval(() => {
      local_a1e12a9e.forEach((arg) => arg());
    }, local_f06debfc);
  }
}
function fn_c8c9465e() {
  if (local_0a9fda83 !== null) {
    clearInterval(local_0a9fda83);
    local_0a9fda83 = null;
  }
}
function fn_5ff99dd6(arg) {
  local_a1e12a9e.add(arg);
  if (local_a1e12a9e.size === 1) {
    fn_b21bc410();
  }
}
function fn_f48ad526(arg) {
  local_a1e12a9e.delete(arg);
  if (local_a1e12a9e.size === 0) {
    fn_c8c9465e();
  }
}
function fn_5cd4a629(arg) {
  const local = Date.now();
  const local_2 = Math.floor((local - arg.getTime()) / 1000);
  if (local_2 < 60) {
    return "сейчас";
  }
  if (local_2 < 3600) {
    return `${Math.floor(local_2 / 60)} мин.`;
  }
  if (local_2 < 86400) {
    return `${Math.floor(local_2 / 3600)} ч.`;
  }
  if (local_2 < 604800) {
    return `${Math.floor(local_2 / 86400)} дн.`;
  }
  if (local_2 < 2419200) {
    return `${Math.floor(local_2 / 604800)} нед.`;
  }
  return arg.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "short",
  });
}
function fn_b5e97943(arg) {
  const local = new Date(arg).getTime();
  const local_2 = !isNaN(local);
  const local_3 = local_2 ? local : 0;
  const [local_4, local_5] = imported(() => {
    if (local_2) {
      return fn_5cd4a629(new Date(local_3));
    }
    return "";
  });
  imported_2(() => {
    if (!local_2) {
      local_5("");
      return;
    }
    const local = new Date(local_3);
    local_5(fn_5cd4a629(local));
    const local_2 = () => {
      local_5(fn_5cd4a629(local));
    };
    fn_5ff99dd6(local_2);
    return () => fn_f48ad526(local_2);
  }, [local_3, local_2]);
  return local_4;
}
function fn_c6e473a2({
  sentinelRef: arg,
  hasMore: arg_2,
  isLoading: arg_3,
  onLoadMore: arg_4,
  rootMargin: arg_5 = "100px",
}) {
  imported_2(() => {
    if (!arg_2 || arg_3) {
      return;
    }
    const local = arg.current;
    if (!local) {
      return;
    }
    const local_2 = new IntersectionObserver(
      (arg) => {
        if (arg[0].isIntersecting) {
          arg_4();
        }
      },
      {
        rootMargin: arg_5,
      },
    );
    local_2.observe(local);
    return () => local_2.disconnect();
  }, [arg_2, arg_3, arg_4, arg_5, arg]);
}
const local_c518db66 = ({ size: arg = 18 }) =>
  imported_3("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    fill: "none",
    viewBox: "0 0 18 18",
    children: imported_3("g", {
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "2",
      children: [
        imported_3("path", {
          d: "M9 2c-.53 0-1.04.219-1.414.608C7.21 2.998 7 3.526 7 4.077v4.846c0 .55.21 1.08.586 1.469.375.39.884.608 1.414.608.53 0 1.04-.219 1.414-.608.375-.39.586-.918.586-1.469V4.077c0-.55-.21-1.08-.586-1.469A1.963 1.963 0 0 0 9 2Z",
        }),
        imported_3("path", {
          d: "M14 8v1.333c0 1.238-.527 2.425-1.464 3.3C11.598 13.508 10.326 14 9 14s-2.598-.492-3.536-1.367C4.527 11.758 4 10.571 4 9.333V8M9 14v2",
        }),
      ],
    }),
  });
const symbol_004 = ({ size: arg = 24 }) =>
  imported_3("svg", {
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: [
      imported_3("path", {
        d: "M5 12L12 5L19 12",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
      imported_3("path", {
        d: "M12 19V5",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
    ],
  });
const local_ba611ac5 = ({ size: arg = 18 }) =>
  imported_3("svg", {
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
      imported_3("path", {
        d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7",
      }),
      imported_3("path", {
        d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z",
      }),
    ],
  });
const local_5bc17b74 = ({ size: arg = 18 }) =>
  imported_3("svg", {
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: imported_3("path", {
      fillRule: "evenodd",
      clipRule: "evenodd",
      d: "M17.0463 8.361L19.6973 3.35C19.8203 3.118 19.8133 2.839 19.6773 2.613C19.5413 2.387 19.2973 2.25 19.0343 2.25H4.96533C4.55133 2.25 4.21533 2.586 4.21533 3V21C4.21533 21.414 4.55133 21.75 4.96533 21.75C5.37933 21.75 5.71533 21.414 5.71533 21V14.544L19.0443 14.365C19.3073 14.361 19.5483 14.221 19.6813 13.995C19.8143 13.768 19.8183 13.489 19.6943 13.258L17.0463 8.361Z",
      fill: "currentColor",
    }),
  });
const local_7ad188d1 = ({ size: arg = 18 }) =>
  imported_3("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    fill: "none",
    viewBox: "0 0 18 18",
    children: imported_3("path", {
      fill: "currentColor",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "2",
      d: "M9 9.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM14.25 9.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM3.75 9.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z",
    }),
  });
const local_c88205fb = ({ size: arg = 18 }) =>
  imported_3("svg", {
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: imported_3("path", {
      fillRule: "evenodd",
      clipRule: "evenodd",
      d: "M20.0397 9.25349L14.7397 3.95349C13.9837 3.19649 12.6657 3.19649 11.9097 3.95349L11.3187 4.54549C10.7487 5.11449 10.5767 5.96749 10.8957 6.75249C11.0497 7.12649 10.9647 7.55249 10.6797 7.83949L9.34373 9.17449C9.22773 9.28849 9.08673 9.37449 8.93473 9.42249L5.77073 10.4125C5.46773 10.5085 5.18573 10.6795 4.95673 10.9065C4.57773 11.2855 4.36973 11.7875 4.36973 12.3225C4.36973 12.8575 4.57873 13.3585 4.95673 13.7355L7.07573 15.8545L3.59573 19.3345C3.30273 19.6275 3.30273 20.1025 3.59573 20.3955C3.74173 20.5415 3.93373 20.6145 4.12573 20.6145C4.31773 20.6145 4.50973 20.5415 4.65573 20.3955L8.13573 16.9145L10.2577 19.0365C10.6467 19.4255 11.1587 19.6195 11.6707 19.6195C12.1837 19.6195 12.6957 19.4245 13.0867 19.0355C13.3147 18.8055 13.4847 18.5235 13.5797 18.2205L14.5687 15.0605C14.6187 14.9045 14.7037 14.7635 14.8167 14.6505L16.1537 13.3125C16.4387 13.0265 16.8627 12.9415 17.2737 13.1085C18.0197 13.4155 18.8747 13.2465 19.4477 12.6745L20.0397 12.0815C20.8187 11.3015 20.8187 10.0325 20.0397 9.25349Z",
      fill: "currentColor",
    }),
  });
const local_e33d719c = ({ size: arg = 24 }) =>
  imported_3("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    children: imported_3("path", {
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "3",
      d: "m19.5 19.5-3-3M11 4.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13Z",
    }),
  });
const local_f06debfc_2 = 0.5;
const local_f06debfc_3 = 250;
const local_f06debfc_4 = 1000;
const local_f06debfc_5 = 50;
const local_10344d9a = [0, local_f06debfc_2, 1];
const local_a1e12a9e_2 = new Set();
const local_a1e12a9e_3 = new WeakMap();
const local_a1e12a9e_4 = new Map();
const local_a1e12a9e_5 = new Map();
const local_a1e12a9e_6 = new Set();
const local_a1e12a9e_7 = new Set();
let local_0a9fda83_2 = null;
let local_0a9fda83_3 = null;
function fn_fb58d97c(arg) {
  if (local_a1e12a9e_6.size !== 0) {
    local_a1e12a9e_7.add(arg);
    if (local_0a9fda83_2 === null) {
      local_0a9fda83_2 = setTimeout(() => {
        local_0a9fda83_2 = null;
        if (local_a1e12a9e_7.size === 0) {
          return;
        }
        const local = Array.from(local_a1e12a9e_7);
        local_a1e12a9e_7.clear();
        const local_2 = local.length > 20 ? local.slice(0, 20) : local;
        for (const local of local_a1e12a9e_6) {
          local(local_2);
        }
      }, local_f06debfc_5);
    }
  }
}
function fn_7552a852() {
  return (
    local_0a9fda83_3 ||
    (typeof IntersectionObserver === "undefined"
      ? null
      : ((local_0a9fda83_3 = new IntersectionObserver(
          (arg) => {
            for (const local of arg) {
              const local = local_a1e12a9e_3.get(local.target);
              if (!local || local.length === 0) {
                continue;
              }
              const local_2 = local.intersectionRatio >= local_f06debfc_2;
              for (const local of local) {
                if (local_2) {
                  const local = local_a1e12a9e_5.get(local);
                  if (local !== undefined) {
                    clearTimeout(local);
                    local_a1e12a9e_5.delete(local);
                    continue;
                  }
                  if (
                    local_a1e12a9e_2.has(local) ||
                    local_a1e12a9e_4.has(local)
                  ) {
                    continue;
                  }
                  const local_2 = setTimeout(() => {
                    local_a1e12a9e_4.delete(local);
                    local_a1e12a9e_2.add(local);
                    fn_fb58d97c(local);
                  }, local_f06debfc_3);
                  local_a1e12a9e_4.set(local, local_2);
                } else {
                  const local = local_a1e12a9e_4.get(local);
                  if (local !== undefined) {
                    clearTimeout(local);
                    local_a1e12a9e_4.delete(local);
                  }
                  if (
                    !local_a1e12a9e_2.has(local) ||
                    local_a1e12a9e_5.has(local)
                  ) {
                    continue;
                  }
                  const local_2 = setTimeout(() => {
                    local_a1e12a9e_5.delete(local);
                    local_a1e12a9e_2.delete(local);
                  }, local_f06debfc_4);
                  local_a1e12a9e_5.set(local, local_2);
                }
              }
            }
          },
          {
            threshold: local_10344d9a,
          },
        )),
        local_0a9fda83_3))
  );
}
const local_89524df6 = {
  observe(arg, arg_2) {
    const local = fn_7552a852();
    if (!local) {
      return;
    }
    const local_2 = Array.isArray(arg_2) ? arg_2.filter(Boolean) : [arg_2];
    if (local_2.length !== 0) {
      local_a1e12a9e_3.set(arg, local_2);
      local.observe(arg);
    }
  },
  unobserve(arg) {
    if (!local_0a9fda83_3) {
      return;
    }
    const local = local_a1e12a9e_3.get(arg);
    local_0a9fda83_3.unobserve(arg);
    local_a1e12a9e_3.delete(arg);
    if (local) {
      for (const local of local) {
        const local = local_a1e12a9e_4.get(local);
        if (local !== undefined) {
          clearTimeout(local);
          local_a1e12a9e_4.delete(local);
        }
        const local_2 = local_a1e12a9e_5.get(local);
        if (local_2 !== undefined) {
          clearTimeout(local_2);
          local_a1e12a9e_5.delete(local);
        }
        local_a1e12a9e_2.delete(local);
      }
    }
  },
  getSnapshot() {
    return Array.from(local_a1e12a9e_2);
  },
  size() {
    return local_a1e12a9e_2.size;
  },
  onAppear(arg) {
    local_a1e12a9e_6.add(arg);
    return () => {
      local_a1e12a9e_6.delete(arg);
    };
  },
};
const local_2c7e8deb = {
  feed_global: 1,
  feed_following: 2,
  feed_clan: 3,
  profile: 4,
  hashtag: 5,
  post_page: 6,
  link: 7,
  search: 8,
};
const local_f06debfc_6 = 0;
const local_f06debfc_7 = 1;
const local_f06debfc_8 = 2;
const local_f06debfc_9 = 3;
const local_f06debfc_10 = 4;
const local_f06debfc_11 = 5;
const local_f06debfc_12 = 250;
const local_f06debfc_13 = 0.5;
const local_f06debfc_14 = 30000;
const local_f06debfc_15 = 2000;
const local_f06debfc_16 = 20;
const local_5d1a826f = "dwell_sid";
const local_c07705b3 = [
  0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65,
  0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 1,
];
function fn_67c4b2b3() {
  try {
    let local = sessionStorage.getItem(local_5d1a826f);
    if (!local) {
      local = crypto.randomUUID();
      sessionStorage.setItem(local_5d1a826f, local);
    }
    return local;
  } catch {
    return crypto.randomUUID();
  }
}
function fn_c7a41549(arg) {
  if (!arg.isIntersecting) {
    return false;
  }
  const local = arg.boundingClientRect;
  if (!local || local.height === 0) {
    return false;
  }
  const local_2 = arg.intersectionRect;
  const local_3 = arg.rootBounds;
  return (
    (local_2 ? local_2.height / local.height : 0) >= local_f06debfc_13 ||
    (local_3 ? local_2.height >= local_3.height / 2 : false) ||
    arg.intersectionRatio > 0.95
  );
}
class clazz_eb8a223e {
  observer = null;
  elementToPostId = new WeakMap();
  posts = new Map();
  buffer = [];
  seenPostIds = new Set();
  recentEvents = [];
  lastActivityAt = Date.now();
  sessionId = "";
  bound = false;
  init() {
    if (this.bound || typeof window === "undefined") {
      return;
    }
    this.bound = true;
    this.sessionId = fn_67c4b2b3();
    this.observer = new IntersectionObserver(
      (arg) => {
        for (const local of arg) {
          const local = this.elementToPostId.get(local.target);
          if (!local) {
            continue;
          }
          const local_2 = this.posts.get(local);
          if (local_2) {
            local_2.lastEntry = local;
            this.evaluate(local_2, null);
          }
        }
      },
      {
        threshold: local_c07705b3,
      },
    );
    const local = () => {
      this.lastActivityAt = Date.now();
    };
    const local_2 = ["mousemove", "scroll", "keydown", "touchstart", "wheel"];
    for (const local of local_2) {
      window.addEventListener(local, local, {
        passive: true,
      });
    }
    document.addEventListener("visibilitychange", () => {
      const local = document.hidden ? local_f06debfc_8 : null;
      this.evaluateAll(local);
      if (document.hidden) {
        this.flushBeacon();
      }
    });
    window.addEventListener("blur", () => {
      setTimeout(() => {
        if (!document.hidden) {
          this.evaluateAll(local_f06debfc_7);
        }
      }, 50);
    });
    window.addEventListener("focus", () => this.evaluateAll(null));
    setInterval(() => this.evaluateAll(null), 5000);
    window.addEventListener("pagehide", () => {
      this.evaluateAll(local_f06debfc_9);
      this.flushBeacon();
    });
    setInterval(() => this.flush(), local_f06debfc_15);
  }
  observe(arg, arg_2, arg_3, arg_4, arg_5) {
    if (!this.observer) {
      this.init();
    }
    if (!this.observer) {
      return;
    }
    const local = this.elementToPostId.get(arg);
    if (local && local !== arg_2) {
      const local = this.posts.get(local);
      if (local && local.element === arg) {
        this.evaluate(local, local_f06debfc_10);
        this.posts.delete(local);
      }
    }
    this.elementToPostId.set(arg, arg_2);
    this.posts.set(arg_2, {
      postId: arg_2,
      source: arg_3,
      sourceContext: arg_4,
      vs: arg_5,
      element: arg,
      visibleSince: null,
      lastEntry: null,
    });
    this.observer.observe(arg);
  }
  getActivePosts() {
    return [];
  }
  getRecentEvents() {
    return [];
  }
  unobserve(arg) {
    if (!this.observer) {
      return;
    }
    const local = this.elementToPostId.get(arg);
    this.observer.unobserve(arg);
    this.elementToPostId.delete(arg);
    if (!local) {
      return;
    }
    const local_2 = this.posts.get(local);
    if (local_2) {
      this.evaluate(local_2, local_f06debfc_10);
      this.posts.delete(local);
    }
  }
  isUserActive() {
    return (
      Date.now() - this.lastActivityAt < local_f06debfc_14 && !document.hidden
    );
  }
  evaluateAll(arg) {
    for (const local of this.posts.values()) {
      this.evaluate(local, arg);
    }
  }
  evaluate(arg, arg_2) {
    const local = arg.lastEntry;
    const local_2 = !!local && fn_c7a41549(local);
    const local_3 = local_2 && this.isUserActive() && arg_2 === null;
    const local_4 = arg.visibleSince !== null;
    const local_5 = Date.now();
    if (!local_4 && local_3) {
      arg.visibleSince = local_5;
      return;
    }
    if (local_4 && !local_3) {
      const local = arg.visibleSince;
      const local_2 = local_5 - local;
      arg.visibleSince = null;
      if (local_2 < local_f06debfc_12) {
        return;
      }
      const local_3 = arg_2 ?? (local_2 ? local_f06debfc_11 : local_f06debfc_6);
      const local_4 = this.seenPostIds.has(arg.postId);
      this.seenPostIds.add(arg.postId);
      const local_5 = arg.source === "post_page" || arg.source === "link";
      const local_6 = {
        md: local_2,
        et: local,
        xt: local_5,
        r: local_3,
        v: arg.vs,
      };
      if (arg.sourceContext) {
        local_6.sc = arg.sourceContext;
      }
      if (local_5) {
        local_6.s = local_2c7e8deb[arg.source];
      }
      if (local_4) {
        local_6.b = 1;
      }
      this.enqueue(local_6, arg.postId, local_2c7e8deb[arg.source]);
    }
  }
  enqueue(arg, arg_2, arg_3) {
    this.buffer.push(arg);
    if (this.buffer.length >= local_f06debfc_16) {
      this.flush();
    }
  }
  async maybeCompress(arg) {
    const local = {
      "Content-Type": "application/json",
    };
    if (typeof CompressionStream === "undefined" || arg.length < 512) {
      return {
        body: new TextEncoder().encode(arg),
        headers: local,
      };
    }
    try {
      const local = new Blob([arg])
        .stream()
        .pipeThrough(new CompressionStream("deflate"));
      const local_2 = await new Response(local).arrayBuffer();
      if (local_2.byteLength < arg.length) {
        return {
          body: local_2,
          headers: {
            ...local,
            "Content-Encoding": "deflate",
          },
        };
      }
    } catch {}
    return {
      body: new TextEncoder().encode(arg),
      headers: local,
    };
  }
  async flush() {
    if (this.buffer.length === 0) {
      return;
    }
    const local = this.buffer;
    this.buffer = [];
    const local_2 = JSON.stringify({
      sid: this.sessionId,
      e: local,
    });
    const { body: local_3, headers: local_4 } =
      await this.maybeCompress(local_2);
    imported_4
      .post(imported_34.posts.dwellLog, local_3, {
        headers: local_4,
      })
      .catch(() => {});
  }
  flushBeacon() {
    if (this.buffer.length === 0) {
      return;
    }
    const local = this.buffer;
    this.buffer = [];
    imported_4
      .post(
        imported_34.posts.dwellLog,
        {
          sid: this.sessionId,
          e: local,
        },
        {
          keepalive: true,
        },
      )
      .catch(() => {});
  }
}
const local_a1e12a9e_8 = new clazz_eb8a223e();
function fn_2df383fe(arg, arg_2, arg_3, arg_4 = "", arg_5 = undefined) {
  imported_2(() => {
    const local = arg_2.current;
    if (!(!local || !arg_5)) {
      local_a1e12a9e_8.observe(local, arg, arg_3, arg_4, arg_5);
      return () => {
        local_a1e12a9e_8.unobserve(local);
      };
    }
  }, [arg, arg_2, arg_3, arg_4, arg_5]);
}
function fn_61d7292b(arg) {
  const local = imported_98((arg) => arg.postStatsCache[arg.id]);
  return (
    local || {
      likesTotal: arg.reactions.total,
      myReaction: arg.reactions.myReaction,
      commentsCount: arg.stats.comments,
      repostsCount: arg.stats.reposts,
      viewsCount: arg.stats.views,
      dominantEmoji: arg.dominantEmoji,
      reposted: arg.reposted,
    }
  );
}
let local_a1f22b9b = true;
let local_f06debfc_17 = 0;
const local_a1e12a9e_9 = new Set();
const symbol_016 = () => local_a1f22b9b;
const symbol_017 = () => local_f06debfc_17;
function symbol_023(arg) {
  local_a1e12a9e_9.add(arg);
  return () => {
    local_a1e12a9e_9.delete(arg);
  };
}
function symbol_015(arg) {
  if (local_a1f22b9b !== arg) {
    local_a1f22b9b = arg;
    local_f06debfc_17++;
    for (const local of local_a1e12a9e_9) {
      local();
    }
  }
}
function symbol_019(arg, arg_2 = local_a1f22b9b) {
  if (arg_2) {
    return arg;
  }
  const local = arg.lastSeen;
  return {
    ...arg,
    online: false,
    lastSeen:
      local && ["just_now", "minutes", "hours"].includes(local.unit)
        ? {
            unit: "recently",
          }
        : (local ?? null),
  };
}
function symbol_027() {
  local_a1f22b9b = true;
  local_f06debfc_17++;
  for (const local of local_a1e12a9e_9) {
    local();
  }
}
const local_a1e12a9e_10 = new Map();
let local_f06debfc_18 = 0;
const symbol_018 = () => local_f06debfc_18;
const symbol_021 = (arg) => local_a1e12a9e_10.get(arg)?.revision ?? 0;
const local_a1e12a9e_11 = new Set();
function symbol_022(arg) {
  local_a1e12a9e_11.add(arg);
  return () => {
    local_a1e12a9e_11.delete(arg);
  };
}
function fn_7f89d931(arg, arg_2) {
  const local = local_a1e12a9e_10.get(arg);
  const local_2 =
    arg_2 === undefined
      ? undefined
      : {
          online: arg_2,
          previousOnline: local?.online,
        };
  local_a1e12a9e_10.set(arg, {
    revision: ++local_f06debfc_18,
    online: arg_2,
  });
  for (const local of local_a1e12a9e_11) {
    local(arg, local_2);
  }
}
function fn_cc8e1252() {
  local_a1e12a9e_10.clear();
  for (const local of local_a1e12a9e_11) {
    local("");
  }
}
async function fn_544a1e5a(arg, arg_2, arg_3) {
  const local = local_f06debfc_17;
  const local_2 = new Map(
    arg.map((arg) => [arg, local_a1e12a9e_10.get(arg)?.revision ?? 0]),
  );
  const local_3 = new Map();
  for (let local = 0; local < arg.length && arg_3(); local += 256) {
    const local = arg.slice(local, local + 256);
    const local_2 = await arg_2(local);
    if (!arg_3()) {
      break;
    }
    for (const local of local) {
      if (typeof local_2?.[local] !== "boolean") {
        continue;
      }
      const local = {
        online: local_a1f22b9b && local_2[local],
        privacyRevision: local,
        revision: local_2.get(local) ?? 0,
      };
      if (fn_b5bc0cac(local, local)) {
        local_3.set(local, local);
      }
    }
  }
  return local_3;
}
function fn_b5bc0cac(arg, arg_2) {
  return (
    (local_a1e12a9e_10.get(arg)?.revision ?? 0) === arg_2.revision &&
    arg_2.privacyRevision === local_f06debfc_17
  );
}
async function fn_8af6aa04(arg, arg_2, arg_3, arg_4 = 4) {
  const local = local_f06debfc_17;
  const local_2 = new Map(
    arg.map((arg) => [arg, local_a1e12a9e_10.get(arg)?.revision ?? 0]),
  );
  const local_3 = new Map();
  let local_4 = 0;
  const local_5 = async () => {
    while (arg_3() && local_4 < arg.length) {
      const local = arg[local_4++];
      try {
        const local = await arg_2(local);
        const local_2 = {
          online: local_a1f22b9b && local.online,
          privacyRevision: local,
          revision: local_2.get(local) ?? 0,
        };
        if (arg_3() && fn_b5bc0cac(local, local_2)) {
          local_3.set(local, local_2);
        }
      } catch {}
    }
  };
  await Promise.all(
    Array.from(
      {
        length: Math.min(arg_4, arg.length),
      },
      local_5,
    ),
  );
  return local_3;
}
const local_f39b23f4 = "itd:messenger-cache-namespaces";
const local_a1e12a9e_12 = new Set();
const local_72f4ef11 = (arg) =>
  typeof arg === "string" &&
  /^[A-Za-z0-9%_.-]{1,128}:[0-9a-f-]{36}$/i.test(arg);
function fn_6bc685cd() {
  try {
    const local = JSON.parse(localStorage.getItem(local_f39b23f4) ?? "[]");
    if (Array.isArray(local)) {
      return local.filter(local_72f4ef11);
    }
    return [];
  } catch {
    return [];
  }
}
function fn_194aa786(arg) {
  if (!(!local_72f4ef11(arg) || local_a1e12a9e_12.has(arg))) {
    for (const local of fn_6bc685cd()) {
      local_a1e12a9e_12.add(local);
    }
    local_a1e12a9e_12.add(arg);
    try {
      localStorage.setItem(
        local_f39b23f4,
        JSON.stringify([...local_a1e12a9e_12]),
      );
    } catch {}
  }
}
const local_a1e12a9e_13 = new Map();
const local_72f9af15 = (arg) => `itd:chat-cache-session:${arg}`;
function fn_649a0b66(arg) {
  let local = local_a1e12a9e_13.get(arg) ?? null;
  try {
    local = sessionStorage.getItem(local_72f9af15(arg)) ?? local;
  } catch {}
  if (!local || !/^[0-9a-f-]{36}$/.test(local)) {
    local = crypto.randomUUID();
  }
  local_a1e12a9e_13.set(arg, local);
  try {
    sessionStorage.setItem(local_72f9af15(arg), local);
  } catch {}
  const local_2 = `${encodeURIComponent(arg)}:${local}`;
  fn_194aa786(local_2);
  return local_2;
}
function fn_3db71bd0(arg) {
  local_a1e12a9e_13.delete(arg);
  try {
    sessionStorage.removeItem(local_72f9af15(arg));
  } catch {}
}
let local_f06debfc_19 = 0;
const local_a1e12a9e_14 = new Set();
function symbol_025(arg) {
  local_a1e12a9e_14.add(arg);
}
function symbol_013() {
  return local_f06debfc_19;
}
function symbol_010(arg) {
  return arg === local_f06debfc_19;
}
function fn_5deea6dc() {
  local_f06debfc_19 += 1;
}
function fn_cc118060(arg) {
  const local = arg.user ?? arg;
  const local_2 = local.id ?? arg.id;
  return {
    id: arg.id,
    userId: local_2,
    displayName: local.displayName ?? "",
    username: local.username ?? null,
    avatar: local.avatar ?? "",
    isVerified: local.isVerified ?? local.verified ?? false,
    isPrivate: local.isPrivate ?? false,
    halloween: imported_35(local.halloween),
    interaction: arg.interaction ?? {
      isFollowing: arg.isFollowing ?? false,
      isFollowedBy: arg.isFollowedBy ?? false,
      hasOutgoingRequest: arg.hasOutgoingRequest ?? false,
      hasIncomingRequest: arg.hasIncomingRequest ?? false,
      isBlocking: arg.isBlocking ?? false,
      isBlockedBy: arg.isBlockedBy ?? false,
    },
  };
}
const local_7ef1de1e = imported_5((arg) => ({
  statuses: {},
  setStatuses: (arg) =>
    arg((arg) => ({
      statuses: {
        ...arg.statuses,
        ...arg,
      },
    })),
  setStatus: (arg, arg_2) =>
    arg((arg) => ({
      statuses: {
        ...arg.statuses,
        [arg]: arg_2,
      },
    })),
  clear: () =>
    arg({
      statuses: {},
    }),
}));
const local_f50950e4 = new imported_50(500, 120 * 1000);
setInterval(() => local_f50950e4.cleanup(), 60 * 1000);
const symbol_030 = {
  async followUser(arg) {
    const local = await imported_4.post(imported_34.users.follow(arg), {});
    local_f50950e4.delete(arg);
    local_7ef1de1e.getState().setStatus(arg, true);
    if (local.following) {
      return "following";
    }
    return local.status ?? "following";
  },
  async unfollowUser(arg) {
    await imported_4.delete(imported_34.users.follow(arg));
    local_f50950e4.delete(arg);
    local_7ef1de1e.getState().setStatus(arg, false);
  },
  async getFollowers(arg, arg_2 = {}) {
    const local = new URLSearchParams();
    const local_2 = arg_2.limit ?? 20;
    local.set("limit", local_2.toString());
    const local_3 = arg_2.cursor ? parseInt(arg_2.cursor) : (arg_2.page ?? 1);
    local.set("page", local_3.toString());
    const local_4 = local.toString();
    const local_5 = `${imported_34.users.followers(arg)}${local_4 ? `?${local_4}` : ""}`;
    const local_6 = await imported_4.get(local_5);
    const local_7 = local_6.data ?? local_6;
    const local_8 = local_7.users ?? local_7.followers ?? [];
    const local_9 =
      (local_7.pagination?.hasMore ?? false) ? String(local_3 + 1) : null;
    return {
      data: local_8.map(fn_cc118060),
      nextCursor: local_9,
    };
  },
  async getFollowing(arg, arg_2 = {}) {
    const local = new URLSearchParams();
    const local_2 = arg_2.limit ?? 20;
    local.set("limit", local_2.toString());
    const local_3 = arg_2.cursor ? parseInt(arg_2.cursor) : (arg_2.page ?? 1);
    local.set("page", local_3.toString());
    const local_4 = local.toString();
    const local_5 = `${imported_34.users.following(arg)}${local_4 ? `?${local_4}` : ""}`;
    const local_6 = await imported_4.get(local_5);
    const local_7 = local_6.data ?? local_6;
    const local_8 = local_7.users ?? local_7.following ?? [];
    const local_9 =
      (local_7.pagination?.hasMore ?? false) ? String(local_3 + 1) : null;
    return {
      data: local_8.map(fn_cc118060),
      nextCursor: local_9,
    };
  },
  async blockUser(arg) {
    await imported_4.post(imported_34.users.block(arg), {});
    local_f50950e4.delete(arg);
  },
  async unblockUser(arg) {
    await imported_4.delete(imported_34.users.block(arg));
    local_f50950e4.delete(arg);
  },
  async getBlockedUsers(arg = {}) {
    const local = new URLSearchParams();
    const local_2 = arg.limit ?? 20;
    local.set("limit", local_2.toString());
    const local_3 = arg.cursor ? parseInt(arg.cursor) : (arg.page ?? 1);
    local.set("page", local_3.toString());
    const local_4 = local.toString();
    const local_5 = `${imported_34.users.blocked}${local_4 ? `?${local_4}` : ""}`;
    const local_6 = await imported_4.get(local_5);
    const local_7 = local_6.data ?? local_6;
    let local_8 = [];
    if (Array.isArray(local_7.users)) {
      local_8 = local_7.users;
    } else if (Array.isArray(local_7)) {
      local_8 = local_7;
    }
    const local_9 = local_8.map((arg) => {
      const local = arg.user ?? arg;
      return {
        id: local.id,
        username: local.username ?? null,
        displayName: local.displayName ?? "",
        avatar: local.avatar ?? null,
        isVerified: local.isVerified ?? local.verified ?? false,
        isPrivate: local.isPrivate ?? false,
        isBlocked: true,
      };
    });
    const local_10 = local_7.pagination?.hasMore ?? false;
    const local_11 = local_10 ? String(local_3 + 1) : null;
    return {
      users: local_9,
      nextCursor: local_11,
      hasMore: local_10,
    };
  },
  async batchFollowStatus(arg) {
    if (arg.length === 0) {
      return {};
    }
    return (
      (
        await imported_4.post(imported_34.users.followStatus, {
          userIds: arg,
        })
      ).data ?? {}
    );
  },
  invalidateSocialCache(arg) {
    local_f50950e4.delete(arg);
  },
  clearSocialCache() {
    local_f50950e4.clear();
  },
};
function fn_c8ddca88(arg) {
  const local = local_7ef1de1e((arg) => arg.statuses[arg]);
  const local_2 = imported_6(async () => {
    local_7ef1de1e.getState().setStatus(arg, true);
    try {
      await symbol_030.followUser(arg);
    } catch {
      local_7ef1de1e.getState().setStatus(arg, false);
    }
  }, [arg]);
  const local_3 = imported_6(async () => {
    local_7ef1de1e.getState().setStatus(arg, false);
    try {
      await symbol_030.unfollowUser(arg);
    } catch {
      local_7ef1de1e.getState().setStatus(arg, true);
    }
  }, [arg]);
  return {
    isFollowing: local,
    follow: local_2,
    unfollow: local_3,
  };
}
const local_64845fbd = "yr26_ZSatafeW";
const local_6e8bbf56 = "yr26_VtGZYKJ5";
const local_28683f43 = "yr26_KszOXDZO";
const local_51bb2929 = "yr26_-ofMXE8W";
const local_825c4075 = {
  content: local_64845fbd,
  title: local_6e8bbf56,
  subtitle: local_28683f43,
  actions: local_51bb2929,
};
function fn_e97bc576({ displayName: arg, onConfirm: arg_2, onClose: arg_3 }) {
  return imported_3(imported_52, {
    onClose: arg_3,
    showHeader: false,
    children: imported_3("div", {
      className: local_825c4075.content,
      children: [
        imported_3("h2", {
          className: local_825c4075.title,
          children: "Отписаться?",
        }),
        imported_3("p", {
          className: local_825c4075.subtitle,
          children: [
            "Вы действительно хотите отписаться от ",
            imported_3("strong", {
              children: arg,
            }),
            "?",
          ],
        }),
        imported_3("div", {
          className: local_825c4075.actions,
          children: [
            imported_3(imported_51, {
              variant: "secondary",
              onClick: (arg) => {
                arg.stopPropagation();
                arg_3();
              },
              children: "Отмена",
            }),
            imported_3(imported_51, {
              variant: "danger",
              onClick: (arg) => {
                arg.stopPropagation();
                arg_2();
                arg_3();
              },
              children: "Отписаться",
            }),
          ],
        }),
      ],
    }),
  });
}
const local_a1e12a9e_15 = new Set();
function fn_f5b4f06f(arg) {
  local_a1e12a9e_15.add(arg);
  return () => {
    local_a1e12a9e_15.delete(arg);
  };
}
function fn_bfcff195(arg, arg_2) {
  const local = arg_2;
  if (local?.status !== 403 && local?.status !== 404) {
    return false;
  }
  const local_2 = [local.code, local.message].map((arg) =>
    String(arg ?? "").toLowerCase(),
  );
  if (local.status === 403 && local_2.includes("sender_unverified")) {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("phone-verification-required"));
    }
    return false;
  }
  const local_3 =
    local.status === 404 && local_2.includes("recipient_not_found")
      ? "deleted"
      : local_2.includes("blocked")
        ? "them"
        : local_2.includes("messages_closed")
          ? "privacy"
          : null;
  if (!local_3) {
    return false;
  }
  for (const local of local_a1e12a9e_15) {
    local({
      chatId: arg,
      notice: local_3,
    });
  }
  return true;
}
let local_f06debfc_20 = 0;
const local_a1e12a9e_16 = new Map();
const local_a1e12a9e_17 = new Set();
function fn_5dd79c9c(arg) {
  local_a1e12a9e_17.delete(arg);
  local_a1e12a9e_16.set(arg, ++local_f06debfc_20);
}
function fn_aa67436c(arg, arg_2) {
  if (!(
    local_a1e12a9e_17.has(arg) && (local_a1e12a9e_16.get(arg) ?? 0) > arg_2
  )) {
    fn_5dd79c9c(arg);
  }
}
function fn_769d5393(arg, arg_2) {
  const local = new Map(arg_2.map((arg) => [arg.chat_id, arg]));
  for (const local of arg) {
    if (local.get(local.chat_id) !== local) {
      local_a1e12a9e_16.set(local.chat_id, ++local_f06debfc_20);
    }
    local.delete(local.chat_id);
    local_a1e12a9e_17.delete(local.chat_id);
  }
  for (const local of local.keys()) {
    local_a1e12a9e_16.set(local, ++local_f06debfc_20);
    local_a1e12a9e_17.add(local);
  }
}
function fn_87d9ad30() {
  local_a1e12a9e_16.clear();
  local_a1e12a9e_17.clear();
  local_f06debfc_20++;
}
function fn_53d69dc3(arg, arg_2, arg_3, arg_4, arg_5) {
  const local = new Map(arg.map((arg) => [arg.chat_id, arg]));
  const local_2 = [];
  const local_3 = new Set();
  for (const local of arg_2) {
    if (local_a1e12a9e_17.has(local.chat_id)) {
      continue;
    }
    const local = local.get(local.chat_id);
    const local_2 = (local_a1e12a9e_16.get(local.chat_id) ?? 0) > arg_3;
    local_2.push(local && (arg_5 || local_2) ? local : local);
    local_3.add(local.chat_id);
  }
  for (const local of arg) {
    if (
      !local_3.has(local.chat_id) &&
      (arg_5 || !arg_4 || (local_a1e12a9e_16.get(local.chat_id) ?? 0) > arg_3)
    ) {
      local_2.push(local);
    }
  }
  return local_2;
}
const local_93c4758c = (arg) => {
  if (arg.type === "emoji") {
    return `e:${arg.emoji.normalize("NFC").replace(/\uFE0F/g, "")}`;
  }
  if (arg.type === "custom") {
    return `c:${arg.file_id}`;
  }
  return "";
};
function fn_af5318ae(arg) {
  if (/^(0|[1-9][0-9]{0,14})$/.test(arg ?? "")) {
    return BigInt(arg);
  }
  return 0n;
}
function fn_3fbb0d23(arg, arg_2, arg_3) {
  if (fn_af5318ae(arg_2.reaction_version) < fn_af5318ae(arg.reaction_version)) {
    return arg;
  }
  const local =
    arg_2.my_reactions ?? (arg_2.by === arg_3 ? arg_2.by_reactions : undefined);
  const local_2 = new Set(
    (
      local ??
      (arg.reactions ?? [])
        .filter((arg) => arg.chosen)
        .map((arg) => arg.reaction)
    ).map(local_93c4758c),
  );
  return {
    ...arg,
    reaction_version: arg_2.reaction_version,
    reactions: arg_2.reactions
      .filter(
        (arg) =>
          local_93c4758c(arg.reaction) &&
          Number.isSafeInteger(arg.count) &&
          arg.count > 0,
      )
      .map((arg) => ({
        ...arg,
        chosen: local_2.has(local_93c4758c(arg.reaction)),
      })),
  };
}
function fn_0dbde437(arg, arg_2) {
  const local = new Map(arg_2.map((arg) => [local_93c4758c(arg), arg]));
  const local_2 = arg.map((arg) => ({
    ...arg,
    chosen: local.has(local_93c4758c(arg.reaction)),
    count:
      arg.count +
      Number(local.has(local_93c4758c(arg.reaction))) -
      Number(arg.chosen),
  }));
  for (const [local, local_2] of local) {
    if (!local_2.some((arg) => local_93c4758c(arg.reaction) === local)) {
      local_2.push({
        reaction: local_2,
        count: 1,
        chosen: true,
      });
    }
  }
  return local_2.filter((arg) => arg.count > 0);
}
function fn_adf4d264(arg, arg_2) {
  if (
    arg &&
    fn_af5318ae(arg.reaction_version) > fn_af5318ae(arg_2.reaction_version)
  ) {
    return {
      ...arg_2,
      reactions: arg.reactions,
      reaction_version: arg.reaction_version,
    };
  }
  return arg_2;
}
function fn_9e9059a4(arg, arg_2) {
  const local = fn_adf4d264(arg, arg_2);
  if (arg?.message_id === local.message_id && arg._clientKey) {
    return {
      ...local,
      _clientKey: arg._clientKey,
    };
  }
  return local;
}
function fn_5db620e2(arg) {
  const local = arg.split("-");
  if (
    local.length < 3 ||
    local[0].length !== 8 ||
    local[1].length !== 4 ||
    local[2].length !== 4
  ) {
    return arg;
  }
  const local_2 = local[0];
  const local_3 = local[1];
  return `${local[2].slice(1)}${local_3}${local_2}`;
}
function fn_8b91a9ca(arg, arg_2) {
  return fn_2b267a4d(arg, arg_2) >= 0;
}
function fn_a8bc85f6(arg) {
  const local = fn_5db620e2(arg).toLowerCase();
  if (
    !/^[0-9a-f]{8}-[0-9a-f]{4}-1[0-9a-f]{3}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
      arg,
    )
  ) {
    return local;
  }
  const local_2 = arg.slice(19).replaceAll("-", "").toLowerCase();
  return (
    local +
    local_2.replace(/[0-9a-f]{2}/g, (arg) =>
      (parseInt(arg, 16) ^ 128).toString(16).padStart(2, "0"),
    )
  );
}
function fn_2b267a4d(arg, arg_2) {
  const local = fn_a8bc85f6(arg);
  const local_2 = fn_a8bc85f6(arg_2);
  if (local === local_2) {
    return 0;
  }
  if (local < local_2) {
    return -1;
  }
  return 1;
}
function fn_43f1d5b5(arg, arg_2) {
  return (
    arg.chat_id === arg_2 &&
    [
      "message_edited",
      "message_deleted",
      "messages_deleted",
      "history_cleared",
      "chat_deleted",
    ].includes(arg.type)
  );
}
const local_a1e12a9e_18 = new Map();
function fn_ba681cf0() {
  for (const local of local_a1e12a9e_18.values()) {
    for (const local of local) {
      local();
    }
  }
}
function fn_b46cdaf6(arg) {
  if (!(!arg.chat_id || !fn_43f1d5b5(arg, arg.chat_id))) {
    for (const local of local_a1e12a9e_18.get(arg.chat_id) ?? []) {
      local(arg);
    }
  }
}
const local_a1e12a9e_19 = new Map();
const local_a1e12a9e_20 = new Set();
function fn_f5b4f06f_2(arg) {
  local_a1e12a9e_20.add(arg);
  return () => {
    local_a1e12a9e_20.delete(arg);
  };
}
const local_0c84b6c7 = (arg) => local_a1e12a9e_19.get(arg) ?? 0;
const local_572f2e39 = () => local_a1e12a9e_19.clear();
function fn_45dd5b9c(arg) {
  if (
    arg.chat_id &&
    [
      "message_edited",
      "message_deleted",
      "messages_deleted",
      "history_cleared",
      "chat_deleted",
      "message_reactions",
    ].includes(arg.type)
  ) {
    if (arg.type !== "message_reactions") {
      local_a1e12a9e_19.set(arg.chat_id, local_0c84b6c7(arg.chat_id) + 1);
    }
    for (const local of local_a1e12a9e_20) {
      local(arg);
    }
    fn_b46cdaf6(arg);
  }
}
async function fn_97e1018f(arg, arg_2, arg_3 = () => true) {
  for (let local = 0; local < 3; local++) {
    if (!arg_3()) {
      throw new Error("Message window changed");
    }
    const local = local_0c84b6c7(arg);
    const local_2 = await arg_2();
    if (!arg_3()) {
      throw new Error("Message window changed");
    }
    if (local_0c84b6c7(arg) === local) {
      return local_2;
    }
  }
  throw new Error("Переписка изменилась во время загрузки. Повторите запрос.");
}
function fn_2f920c5b(arg, arg_2, arg_3, arg_4) {
  const local = new Map(arg.map((arg) => [arg.message_id, arg]));
  const local_2 = new Map(arg_2.map((arg) => [arg.message_id, arg]));
  const local_3 = new Map();
  for (const local of arg_3) {
    const local = local.message_id;
    if (local.has(local) && !local_2.has(local)) {
      continue;
    }
    const local_2 = local_2.get(local);
    local_3.set(
      local,
      local_2 && local.get(local) !== local_2
        ? local_2
        : fn_9e9059a4(local_2, local),
    );
  }
  const local_4 = arg_3.at(-1)?.message_id;
  for (const local of arg_2) {
    local_3.has(local.message_id) ||
      ((local._sendStatus ||
        (arg_4 &&
          !local.has(local.message_id) &&
          (!local_4 || fn_8b91a9ca(local.message_id, local_4)))) &&
        local_3.set(local.message_id, local));
  }
  return [...local_3.values()].sort((arg, arg_2) => {
    if (arg.message_id === arg_2.message_id) {
      return 0;
    }
    if (fn_8b91a9ca(arg.message_id, arg_2.message_id)) {
      return -1;
    }
    return 1;
  });
}
const local_b2f38f72 = new Set([
  "bold",
  "italic",
  "underline",
  "strike",
  "code",
  "spoiler",
  "text_link",
]);
function fn_3fe89138(arg, arg_2 = []) {
  const local = [];
  for (const local of arg_2.slice(0, 50)) {
    if (
      local.type === "post" ||
      local.type === "sticker" ||
      !local_b2f38f72.has(local.type)
    ) {
      continue;
    }
    const { offset: local, length: local_2 } = local;
    if (
      !Number.isSafeInteger(local) ||
      !Number.isSafeInteger(local_2) ||
      local < 0 ||
      local_2 <= 0 ||
      local + local_2 > arg.length
    ) {
      if (local.type === "spoiler" && arg.length) {
        return [
          {
            type: "spoiler",
            offset: 0,
            length: arg.length,
          },
        ];
      }
      continue;
    }
    local.push(local);
  }
  return local;
}
function fn_b4101b90(arg, arg_2 = []) {
  const local = fn_3fe89138(arg, arg_2)
    .filter((arg) => arg.type === "spoiler")
    .map((arg) => [arg.offset, arg.offset + arg.length])
    .sort((arg, arg_2) => arg[0] - arg_2[0]);
  const local_2 = [];
  for (const [local, local_2] of local) {
    const local = local_2.at(-1);
    if (local && local <= local[1]) {
      local[1] = Math.max(local[1], local_2);
    } else {
      local_2.push([local, local_2]);
    }
  }
  return local_2;
}
function fn_3ab348c9(arg, arg_2 = []) {
  if (!arg) {
    return arg;
  }
  let local = 0;
  let local_2 = "";
  for (const [local, local_2] of fn_b4101b90(arg, arg_2)) {
    local_2 += `${arg.slice(local, local)}[Скрытый текст]`;
    local = local_2;
  }
  return local_2 + arg.slice(local);
}
function fn_c96daab9(arg, arg_2, arg_3) {
  if (arg === arg_2) {
    return arg_3;
  }
  let local = 0;
  while (
    local < arg.length &&
    local < arg_2.length &&
    arg[local] === arg_2[local]
  ) {
    local++;
  }
  let local_2 = arg.length;
  let local_3 = arg_2.length;
  while (
    local_2 > local &&
    local_3 > local &&
    arg[local_2 - 1] === arg_2[local_3 - 1]
  ) {
    local_2--;
    local_3--;
  }
  const local_4 = arg_2.length - arg.length;
  const local_5 = local_3 - local;
  return arg_3.flatMap((arg) => {
    if (arg.type === "post" || arg.type === "sticker") {
      return [arg];
    }
    const local = arg.offset;
    const local_2 = local + arg.length;
    if (
      !Number.isSafeInteger(local) ||
      !Number.isSafeInteger(local_2) ||
      local < 0 ||
      local_2 > arg.length ||
      local_2 <= local
    ) {
      if (arg.type === "spoiler" && arg_2.length) {
        return [
          {
            type: "spoiler",
            offset: 0,
            length: arg_2.length,
          },
        ];
      }
      return [];
    }
    let local_3;
    let local_4;
    if (local_2 <= local) {
      local_3 = local;
      local_4 = local_2;
    } else if (local >= local_2) {
      local_3 = local + local_4;
      local_4 = local_2 + local_4;
    } else {
      local_3 = local < local ? local : local;
      local_4 = local_2 >= local_2 ? local_2 + local_4 : local + local_5;
    }
    if (local_4 > local_3) {
      return [
        {
          ...arg,
          offset: local_3,
          length: local_4 - local_3,
        },
      ];
    }
    return [];
  });
}
const local_e2c51571 =
  /[\u0000-\u001f\u007f-\u009f\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/g;
function fn_0dcf4a08(arg) {
  const local = arg.replace(local_e2c51571, "").trim() || "Файл";
  if (local.length <= 512) {
    return local;
  }
  return `${local.slice(0, 479).replace(/[\ud800-\udbff]$/, "")}…${local.slice(-32).replace(/^[\udc00-\udfff]/, "")}`;
}
function fn_f25d1261(arg) {
  const local = arg.mime ?? "";
  if (local.startsWith("image/")) {
    return "photo";
  }
  if (local.startsWith("video/")) {
    return "video";
  }
  if (local.startsWith("audio/")) {
    if (arg.waveform) {
      return "voice";
    }
    return "audio";
  }
  return "file";
}
function fn_35ac43b0(arg, arg_2) {
  if (new Set(arg).size > 1) {
    return `Вложения (${arg.length})`;
  }
  const local = arg[0];
  const local_2 = arg.length;
  switch (local) {
    case "photo":
      if (local_2 > 1) {
        return `Фото (${local_2})`;
      }
      return "Фото";
    case "video":
      if (local_2 > 1) {
        return `Видео (${local_2})`;
      }
      return "Видео";
    case "voice":
      return "Голосовое сообщение";
    case "audio":
      if (local_2 > 1) {
        return `Аудио (${local_2})`;
      }
      if (arg_2) {
        return fn_0dcf4a08(arg_2);
      }
      return "Аудио";
    case "file":
      if (local_2 > 1) {
        return `Файлы (${local_2})`;
      }
      if (arg_2) {
        return fn_0dcf4a08(arg_2);
      }
      return "Файл";
  }
}
const local_c85050ce = {
  photo: "📷",
  video: "🎥",
  voice: "🎤",
  audio: "🎵",
  file: "📄",
};
function fn_53bb892c(arg, arg_2) {
  if (arg && arg.length > 0) {
    return arg;
  }
  if (!arg_2 || arg_2.length === 0) {
    return null;
  }
  const local = arg_2.map(fn_f25d1261);
  return `${new Set(local).size > 1 ? "📎" : local_c85050ce[local[0]]} ${fn_35ac43b0(local, arg_2[0]?.filename ?? null)}`;
}
function fn_c7013472(arg, arg_2 = 0, arg_3) {
  if (!arg) {
    return null;
  }
  const local = Math.max(1, arg_2);
  switch (arg) {
    case "photo":
      return `📷 ${local > 1 ? `Фото (${local})` : "Фото"}`;
    case "video":
      return `🎥 ${local > 1 ? `Видео (${local})` : "Видео"}`;
    case "voice":
      return "🎤 Голосовое сообщение";
    case "music":
      return `🎵 ${local > 1 ? `Аудио (${local})` : arg_3 ? fn_0dcf4a08(arg_3) : "Аудио"}`;
    case "file":
      return `📄 ${local > 1 ? `Файлы (${local})` : arg_3 ? fn_0dcf4a08(arg_3) : "Файл"}`;
    case "mixed":
      return `📎 Вложения (${local})`;
  }
}
const local_21fdd15b = "itd-chatcache-key";
const local_65265854 = "keys";
const local_40903269 = "db-key-v1";
const local_a1e12a9e_21 = new TextEncoder();
function fn_3a652a69(arg) {
  return new Promise((arg, arg_2) => {
    arg.onsuccess = () => arg(arg.result);
    arg.onerror = () => arg_2(arg.error);
  });
}
function fn_6b724ba6(arg) {
  return new Promise((arg, arg_2) => {
    arg.oncomplete = () => arg();
    arg.onabort = () => arg_2(arg.error);
    arg.onerror = () => arg_2(arg.error);
  });
}
function fn_7a8708e7(arg, arg_2, arg_3, arg_4 = 5000) {
  return new Promise((arg, arg_2) => {
    const local = indexedDB.open(arg, arg_2);
    let local_2 = false;
    const local_3 = (arg) => {
      if (!local_2) {
        local_2 = true;
        clearTimeout(local_4);
        arg_2(arg);
      }
    };
    const local_4 = setTimeout(
      () => local_3(new Error("idb open timed out")),
      arg_4,
    );
    local.onupgradeneeded = (arg) =>
      arg_3(local.result, arg.oldVersion, local.transaction);
    local.onsuccess = () => {
      if (local_2) {
        local.result.close();
        return;
      }
      local_2 = true;
      clearTimeout(local_4);
      local.result.onversionchange = () => local.result.close();
      arg(local.result);
    };
    local.onerror = () => local_3(local.error);
    local.onblocked = () => local_3(new Error("idb blocked"));
  });
}
async function symbol_012(arg) {
  const local = await fn_7a8708e7(
    arg ? `${local_21fdd15b}:${encodeURIComponent(arg)}` : local_21fdd15b,
    1,
    (arg) => {
      if (!arg.objectStoreNames.contains(local_65265854)) {
        arg.createObjectStore(local_65265854);
      }
    },
  );
  try {
    const local = await fn_3a652a69(
      local
        .transaction(local_65265854, "readonly")
        .objectStore(local_65265854)
        .get(local_40903269),
    );
    if (local) {
      return local;
    }
    const local_2 = await crypto.subtle.generateKey(
      {
        name: "AES-GCM",
        length: 256,
      },
      false,
      ["encrypt", "decrypt"],
    );
    const local_3 = local.transaction(local_65265854, "readwrite");
    const local_4 = local_3
      .objectStore(local_65265854)
      .add(local_2, local_40903269);
    local_4.onerror = (arg) => {
      if (local_4.error?.name === "ConstraintError") {
        arg.preventDefault();
        arg.stopPropagation();
      }
    };
    await fn_6b724ba6(local_3);
    return (
      (await fn_3a652a69(
        local
          .transaction(local_65265854, "readonly")
          .objectStore(local_65265854)
          .get(local_40903269),
      )) ?? local_2
    );
  } finally {
    local.close();
  }
}
async function symbol_024(arg, arg_2, arg_3) {
  const local = crypto.getRandomValues(new Uint8Array(12));
  const local_2 = await crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv: local,
      additionalData: local_a1e12a9e_21.encode(arg_2),
    },
    arg,
    local_a1e12a9e_21.encode(JSON.stringify(arg_3)),
  );
  const local_3 = new Uint8Array(12 + local_2.byteLength);
  local_3.set(local, 0);
  local_3.set(new Uint8Array(local_2), 12);
  return local_3.buffer;
}
async function symbol_020(arg, arg_2, arg_3) {
  try {
    const local = new Uint8Array(arg_3);
    const local_2 = await crypto.subtle.decrypt(
      {
        name: "AES-GCM",
        iv: local.slice(0, 12),
        additionalData: local_a1e12a9e_21.encode(arg_2),
      },
      arg,
      local.slice(12),
    );
    return JSON.parse(new TextDecoder().decode(local_2));
  } catch {
    return null;
  }
}
async function fn_866ba44e(arg) {
  const local = await fn_7a8708e7(
    arg ? `${local_21fdd15b}:${encodeURIComponent(arg)}` : local_21fdd15b,
    1,
    (arg) => {
      if (!arg.objectStoreNames.contains(local_65265854)) {
        arg.createObjectStore(local_65265854);
      }
    },
  );
  try {
    const local = local.transaction(local_65265854, "readwrite");
    local.objectStore(local_65265854).delete(local_40903269);
    await fn_6b724ba6(local);
  } finally {
    local.close();
  }
}
const local_f4842160 = "pending_sends";
const local_1fa4ad36 = "pending_chunks";
const local_aad0de78 = 1024 * 1024;
const local_4cc8ec46 = 512 * 1024 * 1024;
const local_f06debfc_21 = 100;
const local_b0ba5b5c = (arg) => `pending|${arg}`;
const local_40c742ba = (arg, arg_2, arg_3) =>
  `pending|${arg}|${arg_2}|${arg_3}`;
const local_dda24cad = (arg) =>
  IDBKeyRange.bound(
    [arg, 0, 0],
    [arg, Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  );
function fn_dc34338d(arg) {
  if (!arg.current()) {
    throw new DOMException("Messenger session ended", "AbortError");
  }
}
async function fn_fc4d4e93(arg, arg_2, arg_3) {
  const local = crypto.getRandomValues(new Uint8Array(12));
  const local_2 = await crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv: local,
      additionalData: new TextEncoder().encode(arg_2),
    },
    arg,
    arg_3,
  );
  const local_3 = new Uint8Array(12 + local_2.byteLength);
  local_3.set(local);
  local_3.set(new Uint8Array(local_2), 12);
  return local_3.buffer;
}
async function fn_a73890b7(arg, arg_2, arg_3) {
  return new Uint8Array(
    await crypto.subtle.decrypt(
      {
        name: "AES-GCM",
        iv: arg_3.slice(0, 12),
        additionalData: new TextEncoder().encode(arg_2),
      },
      arg,
      arg_3.slice(12),
    ),
  );
}
function fn_e72fb157(arg) {
  const local = arg.kind === "files" ? arg.files : [arg.blob];
  return {
    payload:
      arg.kind === "files"
        ? {
            kind: "files",
            text: arg.text,
            entities: arg.entities,
          }
        : {
            kind: "voice",
            durationSec: arg.durationSec,
            waveformBase64: arg.waveformBase64,
          },
    blobs: local,
    files: local.map((arg) => ({
      name: arg instanceof File ? arg.name : "voice",
      type: arg.type,
      size: arg.size,
      lastModified: arg instanceof File ? arg.lastModified : 0,
    })),
  };
}
async function fn_dbb6f4dd(arg, arg_2) {
  fn_dc34338d(arg);
  const local = arg.db.transaction(
    [local_f4842160, local_1fa4ad36],
    "readwrite",
  );
  const local_2 = fn_6b724ba6(local);
  local.objectStore(local_f4842160).delete(arg_2);
  local.objectStore(local_1fa4ad36).delete(local_dda24cad(arg_2));
  await local_2;
}
async function fn_45746eba(arg, arg_2) {
  const local = await symbol_024(arg.key, local_b0ba5b5c(arg_2.id), arg_2);
  fn_dc34338d(arg);
  const local_2 = arg.db.transaction(local_f4842160, "readwrite");
  const local_3 = fn_6b724ba6(local_2);
  local_2.objectStore(local_f4842160).put(
    {
      c: local,
    },
    arg_2.id,
  );
  await local_3;
}
async function fn_85118735(arg, arg_2, arg_3, arg_4) {
  const local = () => {
    fn_dc34338d(arg);
    if (arg_4?.aborted) {
      throw new DOMException("Send cancelled", "AbortError");
    }
  };
  local();
  const local_2 = await fn_3a652a69(
    arg.db
      .transaction(local_f4842160)
      .objectStore(local_f4842160)
      .get(arg_2.id),
  );
  if (local_2) {
    const local = await symbol_020(
      arg.key,
      local_b0ba5b5c(arg_2.id),
      local_2.c,
    );
    if (!local) {
      throw Error("Pending send is unreadable");
    }
    arg_2 = {
      ...arg_2,
      filesSaved: local.filesSaved,
      allocatedBytes: local.allocatedBytes ?? 0,
    };
  } else {
    const local = await fn_adcf793e(arg);
    if (local.length >= local_f06debfc_21) {
      throw Error("Pending send storage is full");
    }
    const local_2 = local.reduce(
      (arg, arg_2) => arg + (arg_2.allocatedBytes ?? 0),
      0,
    );
    const local_3 = arg_3.reduce((arg, arg_2) => arg + arg_2.size, 0);
    arg_2 = {
      ...arg_2,
      filesSaved: local_2 + local_3 <= local_4cc8ec46,
      allocatedBytes: local_2 + local_3 <= local_4cc8ec46 ? local_3 : 0,
    };
    await fn_dbb6f4dd(arg, arg_2.id);
    await fn_45746eba(arg, {
      ...arg_2,
      filesSaved: false,
    });
    try {
      for (let local = 0; arg_2.filesSaved && local < arg_3.length; local++) {
        for (
          let local = 0;
          local * local_aad0de78 < arg_3[local].size;
          local++
        ) {
          local();
          const local = await arg_3[local]
            .slice(local * local_aad0de78, (local + 1) * local_aad0de78)
            .arrayBuffer();
          const local_2 = await fn_fc4d4e93(
            arg.key,
            local_40c742ba(arg_2.id, local, local),
            local,
          );
          local();
          const local_3 = arg.db.transaction(local_1fa4ad36, "readwrite");
          const local_4 = fn_6b724ba6(local_3);
          local_3
            .objectStore(local_1fa4ad36)
            .put(local_2, [arg_2.id, local, local]);
          await local_4;
        }
      }
    } catch (error) {
      local();
      if (
        !(error instanceof DOMException) ||
        error.name !== "QuotaExceededError"
      ) {
        throw error;
      }
      await fn_dbb6f4dd(arg, arg_2.id);
      arg_2 = {
        ...arg_2,
        filesSaved: false,
        allocatedBytes: 0,
      };
    }
  }
  local();
  await fn_45746eba(arg, arg_2);
  return arg_2.filesSaved || arg_2.files.length === 0;
}
async function fn_adcf793e(arg) {
  fn_dc34338d(arg);
  const local = arg.db.transaction(local_f4842160);
  const local_2 = local.objectStore(local_f4842160);
  const [local_3, local_4] = await Promise.all([
    fn_3a652a69(local_2.getAllKeys()),
    fn_3a652a69(local_2.getAll()),
  ]);
  const local_5 = [];
  for (let local = 0; local < local_4.length; local++) {
    fn_dc34338d(arg);
    if (!local_4[local]?.c) {
      continue;
    }
    const local = await symbol_020(
      arg.key,
      local_b0ba5b5c(String(local_3[local])),
      local_4[local].c,
    );
    if (!(
      !local ||
      local.id !== local_3[local] ||
      !Array.isArray(local.files) ||
      local.files.length > 10 ||
      !local.files.every(
        (arg) =>
          typeof arg.name === "string" &&
          typeof arg.type === "string" &&
          Number.isSafeInteger(arg.size) &&
          arg.size >= 0 &&
          arg.size <= 2 * 1024 ** 3,
      ) ||
      !Array.isArray(local.partialUploads) ||
      !local.target ||
      !["chat", "draft"].includes(local.target.kind) ||
      (local.target.kind === "chat"
        ? typeof local.target.chatId !== "string"
        : typeof local.target.userId !== "string") ||
      !local.payload ||
      !["files", "voice"].includes(local.payload.kind) ||
      (local.payload.kind === "files"
        ? typeof local.payload.text !== "string"
        : typeof local.payload.waveformBase64 !== "string") ||
      !local.message ||
      typeof local.message.message_id !== "string" ||
      !Array.isArray(local.message.attachments)
    )) {
      local_5.push(local);
    }
  }
  return local_5;
}
async function fn_91821307(arg, arg_2) {
  const local =
    arg_2.attachmentIds?.length === arg_2.files.length &&
    arg_2.files.length > 0;
  const local_2 = new Map(arg_2.partialUploads);
  if (
    !arg_2.filesSaved &&
    arg_2.files.some((arg, arg_2) => !local && !local_2.has(arg_2))
  ) {
    throw Error("Выберите вложения заново. Текст сообщения сохранён");
  }
  const local_3 = [];
  for (let local = 0; local < arg_2.files.length; local++) {
    const local = arg_2.files[local];
    if (local || local_2.has(local)) {
      local_3.push(
        new File([], local.name, {
          type: local.type,
          lastModified: local.lastModified,
        }),
      );
      continue;
    }
    let local_2 = 0;
    const local_3 = new ReadableStream({
      async pull(arg) {
        try {
          fn_dc34338d(arg);
          if (local_2 >= local.size) {
            arg.close();
            return;
          }
          const local = Math.floor(local_2 / local_aad0de78);
          const local_2 = await fn_3a652a69(
            arg.db
              .transaction(local_1fa4ad36)
              .objectStore(local_1fa4ad36)
              .get([arg_2.id, local, local]),
          );
          if (!local_2) {
            throw Error("Pending attachment is unavailable");
          }
          const local_3 = await fn_a73890b7(
            arg.key,
            local_40c742ba(arg_2.id, local, local),
            local_2,
          );
          if (
            local_3.byteLength !==
            Math.min(local_aad0de78, local.size - local_2)
          ) {
            throw Error("Pending attachment is incomplete");
          }
          fn_dc34338d(arg);
          local_2 += local_3.byteLength;
          arg.enqueue(local_3);
        } catch (error) {
          arg.error(error);
        }
      },
    });
    const local_4 = await new Response(local_3).blob();
    fn_dc34338d(arg);
    local_3.push(
      new File([local_4], local.name, {
        type: local.type,
        lastModified: local.lastModified,
      }),
    );
  }
  if (arg_2.payload.kind === "files") {
    return {
      ...arg_2.payload,
      files: local_3,
    };
  }
  return {
    ...arg_2.payload,
    blob: local_3[0],
  };
}
function fn_c293088e(arg, arg_2) {
  return arg
    .filter((arg) => !arg_2.has(arg.message_id))
    .map((arg) => {
      const local = arg.reply_to;
      if (local && arg_2.has(local.message_id)) {
        return {
          ...arg,
          reply_to: {
            ...local,
            sender_id: "",
            sender_name: null,
            text: null,
            unavailable: true,
          },
        };
      }
      return arg;
    });
}
let local_0a9fda83_4 = null;
const symbol_006 = (arg) => `itd-filebox:${arg.namespace}`;
const symbol_008 = () => local_0a9fda83_4;
const symbol_011 = (arg) =>
  arg !== null && arg === local_0a9fda83_4 && symbol_010(arg.epoch);
function fn_50480c9d() {
  typeof navigator !== "undefined" &&
    navigator.serviceWorker?.controller?.postMessage({
      type: "itd-filebox-scope",
      namespace: local_0a9fda83_4?.namespace ?? null,
    });
}
typeof navigator !== "undefined" &&
  navigator.serviceWorker?.addEventListener("controllerchange", fn_50480c9d);
typeof navigator !== "undefined" &&
  navigator.serviceWorker?.addEventListener("message", (arg) => {
    if (
      arg.source === navigator.serviceWorker.controller &&
      arg.data?.type === "itd-filebox-scope-request"
    ) {
      fn_50480c9d();
    }
  });
function fn_f61d43ab(arg) {
  const local = fn_649a0b66(arg);
  if (local_0a9fda83_4?.namespace !== local || !symbol_011(local_0a9fda83_4)) {
    local_0a9fda83_4 = {
      namespace: local,
      epoch: symbol_013(),
    };
    fn_50480c9d();
  }
}
async function fn_66f8e179() {
  const local = local_0a9fda83_4;
  local_0a9fda83_4 = null;
  fn_50480c9d();
  await Promise.allSettled([
    local ? fn_866ba44e(local.namespace) : Promise.resolve(),
    local && typeof caches !== "undefined"
      ? caches.delete(symbol_006(local))
      : Promise.resolve(),
    fn_866ba44e(),
    typeof caches !== "undefined"
      ? caches.delete("itd-filebox-v2")
      : Promise.resolve(),
  ]);
}
symbol_025(fn_66f8e179);
const local_daaf323e = {
  bytes: 32 * 1024 * 1024,
  messages: 10000,
  ageMs: 30 * 86400000,
};
function fn_e52bf047(arg, arg_2, arg_3 = local_daaf323e) {
  let local = arg.reduce((arg, arg_2) => arg + arg_2.bytes, 0);
  let local_2 = arg.reduce((arg, arg_2) => arg + arg_2.count, 0);
  const local_3 = new Set();
  const local_4 = (arg) => {
    local_3.add(arg.chatId);
    local -= arg.bytes;
    local_2 -= arg.count;
  };
  for (const local of arg) {
    if (
      !Number.isFinite(local.oldestWrite) ||
      local.oldestWrite <= 0 ||
      arg_2 - local.oldestWrite >= arg_3.ageMs ||
      local.oldestWrite > arg_2 + 86400000
    ) {
      local_4(local);
    }
  }
  for (const local of [...arg].sort(
    (arg, arg_2) =>
      arg.latestWrite - arg_2.latestWrite ||
      arg.chatId.localeCompare(arg_2.chatId),
  )) {
    if (local <= arg_3.bytes && local_2 <= arg_3.messages) {
      break;
    }
    if (!local_3.has(local.chatId)) {
      local_4(local);
    }
  }
  return [...local_3];
}
const local_71651b57 = (arg) =>
  !!arg && typeof arg === "object" && !Array.isArray(arg);
const local_e07ff89c = (arg) =>
  typeof arg === "string" &&
  /^[A-Za-z0-9_-]{1,128}$/.test(arg) &&
  !["__proto__", "constructor", "prototype"].includes(arg);
const local_46f290c8 = (arg) => arg == null || typeof arg === "string";
const local_b29703bb = (arg) =>
  arg == null || (typeof arg === "number" && Number.isFinite(arg) && arg >= 0);
const local_580b83ef = (arg) => arg === undefined || typeof arg === "boolean";
const local_5c2b9b1e = (arg) =>
  typeof arg === "string" && Number.isFinite(Date.parse(arg));
const local_b2f38f72_2 = new Set([
  "bold",
  "italic",
  "underline",
  "strike",
  "code",
  "spoiler",
  "text_link",
]);
function fn_774db968(arg, arg_2) {
  if (!local_71651b57(arg) || typeof arg.type !== "string") {
    return false;
  }
  if (arg.type === "post") {
    return typeof arg.post_id === "string";
  }
  if (arg.type === "sticker") {
    return typeof arg.sticker_id === "string" && arg.sticker_id.length <= 64;
  }
  if (local_b2f38f72_2.has(arg.type)) {
    return (
      typeof arg_2 === "string" &&
      typeof arg.offset === "number" &&
      Number.isSafeInteger(arg.offset) &&
      arg.offset >= 0 &&
      typeof arg.length === "number" &&
      Number.isSafeInteger(arg.length) &&
      arg.length > 0 &&
      arg.offset + arg.length <= arg_2.length &&
      (arg.type !== "text_link" || typeof arg.url === "string")
    );
  }
  return true;
}
function fn_bd65a287(arg) {
  return (
    arg === undefined ||
    (Array.isArray(arg) &&
      arg.every((arg) => {
        if (
          !local_71651b57(arg) ||
          !local_71651b57(arg.reaction) ||
          typeof arg.reaction.type !== "string"
        ) {
          return false;
        }
        const local = arg.reaction;
        return (
          (local.type !== "emoji" ||
            (typeof local.emoji === "string" && local.emoji.length > 0)) &&
          (local.type !== "custom" || local_e07ff89c(local.file_id)) &&
          typeof arg.count === "number" &&
          Number.isSafeInteger(arg.count) &&
          arg.count >= 0 &&
          local_580b83ef(arg.chosen)
        );
      }))
  );
}
function fn_a41e023e(arg) {
  return (
    local_71651b57(arg) &&
    local_e07ff89c(arg.fileId) &&
    typeof arg.url === "string" &&
    local_46f290c8(arg.filename) &&
    local_46f290c8(arg.mime) &&
    local_46f290c8(arg.thumbUrl) &&
    local_46f290c8(arg.thumbhash) &&
    local_46f290c8(arg.waveform) &&
    [
      "sizePlain",
      "width",
      "height",
      "durationMs",
      "expiresIn",
      "thumbWidth",
      "thumbHeight",
    ].every((arg) => local_b29703bb(arg[arg]))
  );
}
function fn_577652a3(arg) {
  if (
    !local_71651b57(arg) ||
    !local_e07ff89c(arg.message_id) ||
    !local_e07ff89c(arg.sender_id) ||
    !local_5c2b9b1e(arg.created_at) ||
    !local_46f290c8(arg.text) ||
    (arg.attachments !== undefined &&
      (!Array.isArray(arg.attachments) ||
        !arg.attachments.every(fn_a41e023e))) ||
    !fn_bd65a287(arg.reactions) ||
    !local_46f290c8(arg.reaction_version) ||
    (arg.reply_to != null &&
      (!local_71651b57(arg.reply_to) ||
        !local_e07ff89c(arg.reply_to.message_id) ||
        typeof arg.reply_to.sender_id !== "string" ||
        !local_46f290c8(arg.reply_to.text) ||
        !local_46f290c8(arg.reply_to.sender_name))) ||
    (arg.entities != null &&
      (!Array.isArray(arg.entities) ||
        arg.entities.length > 50 ||
        !arg.entities.every((arg) => fn_774db968(arg, arg.text))))
  ) {
    return false;
  }
  return (
    local_580b83ef(arg.is_deleted) &&
    local_580b83ef(arg.unavailable) &&
    [
      "forwarded_from_chat",
      "forwarded_from_msg",
      "forwarded_from_sender_id",
      "forwarded_from_name",
      "edited_at",
    ].every((arg) => local_46f290c8(arg[arg]))
  );
}
function fn_a7c2ebaa(arg) {
  if (
    (local_71651b57(arg) &&
      arg.other_user_deleted !== undefined &&
      typeof arg.other_user_deleted !== "boolean") ||
    !local_71651b57(arg) ||
    !local_e07ff89c(arg.chat_id) ||
    typeof arg.chat_type !== "number" ||
    !Number.isSafeInteger(arg.chat_type) ||
    !["title", "avatar", "other_user_id", "other_read_message_id"].every(
      (arg) => local_46f290c8(arg[arg]),
    ) ||
    typeof arg.unread_count !== "number" ||
    !Number.isSafeInteger(arg.unread_count) ||
    arg.unread_count < 0 ||
    !local_580b83ef(arg.marked_unread) ||
    !local_580b83ef(arg.is_request) ||
    !local_580b83ef(arg.is_pinned) ||
    !local_580b83ef(arg.is_muted)
  ) {
    return false;
  }
  const local = arg.last_message;
  return (
    local == null ||
    (local_71651b57(local) &&
      local_e07ff89c(local.id) &&
      local_46f290c8(local.text) &&
      local_46f290c8(local.sender_id) &&
      (local.at == null || local_5c2b9b1e(local.at)) &&
      local_46f290c8(local.attachment_kind) &&
      local_46f290c8(local.attachment_filename) &&
      local_b29703bb(local.attachment_count))
  );
}
function fn_9777a389() {
  throw new Error("Не удалось прочитать ответ мессенджера. Попробуйте ещё раз");
}
const local_e57de6a4 = (arg) =>
  local_71651b57(arg) &&
  local_e07ff89c(arg.message_id) &&
  local_46f290c8(arg.timestamp);
function fn_1ca230fc(arg) {
  if (
    !local_71651b57(arg) ||
    !Array.isArray(arg.messages) ||
    !arg.messages.every(fn_577652a3)
  ) {
    return false;
  }
  return (
    (arg.read_cursors === undefined ||
      (local_71651b57(arg.read_cursors) &&
        Object.entries(arg.read_cursors).every(
          ([arg, arg_2]) => local_e07ff89c(arg) && local_e57de6a4(arg_2),
        ))) &&
    (arg.my_last_read == null || local_e57de6a4(arg.my_last_read)) &&
    local_580b83ef(arg.has_older) &&
    local_580b83ef(arg.has_newer) &&
    local_b29703bb(arg.event_seq)
  );
}
function fn_6f9bae8e(arg) {
  if (fn_1ca230fc(arg)) {
    return {
      ...arg,
      read_cursors: arg.read_cursors ?? {},
      my_last_read: arg.my_last_read ?? null,
    };
  }
  return fn_9777a389();
}
function fn_33cfc528(arg) {
  return fn_6f9bae8e(arg);
}
function fn_1ec52cf7(arg) {
  if (
    !local_71651b57(arg) ||
    !Array.isArray(arg.chats) ||
    !arg.chats.every(fn_a7c2ebaa) ||
    !local_46f290c8(arg.next_before) ||
    !local_b29703bb(arg.event_seq)
  ) {
    return fn_9777a389();
  }
  return arg;
}
const local_e586b775 = "itd-chatcache";
const local_f06debfc_22 = 4;
const local_f23173ba = "meta";
const local_4c3d8a62 = "chats";
const local_245f8cce = "messages";
const local_c81ef7ec = "holes";
const local_ea3c3149 = "read_cursors";
const local_f1d32a45 = "drafts";
const local_f06debfc_23 = 1;
function fn_508d1ebc(arg) {
  return (
    !!arg &&
    typeof arg === "object" &&
    (!("v" in arg) || arg.v === local_f06debfc_23)
  );
}
const local_c5eaa041 = "";
const local_a4412ae1 = "g";
const local_acf50017 = "￿";
const local_7ab6b1ba = (arg) =>
  IDBKeyRange.bound(`reply_gone:${arg}:`, `reply_gone:${arg}:￿`);
function fn_956adb8d(arg, arg_2) {
  const local = fn_a8bc85f6(arg);
  if (
    /^[0-9a-f]{8}-[0-9a-f]{4}-1[0-9a-f]{3}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(arg)
  ) {
    return local;
  }
  return `z${arg_2 ?? ""}#${arg}`;
}
function fn_4c1a5168(arg) {
  if (!fn_577652a3(arg) || arg._sendStatus || arg._tempId) {
    return null;
  }
  const {
    _sendStatus: local,
    _tempId: local_2,
    _clientKey: local_3,
    _canCancelSend: local_4,
    ...local_5
  } = arg;
  return {
    ...local_5,
    attachments: (arg.attachments ?? []).map((arg) => {
      const { _uploadProgress: local, ...local_2 } = arg;
      if (local_2.url.startsWith("blob:")) {
        return {
          ...local_2,
          url: "",
        };
      }
      return local_2;
    }),
  };
}
function fn_dbe70409(arg) {
  return (arg.attachments ?? []).some((arg) =>
    arg?.fileId?.startsWith("local_"),
  );
}
function fn_a88a8a3e(arg) {
  return `chat|${arg}`;
}
function fn_48c9d53a(arg, arg_2) {
  return `msg|${arg}|${arg_2}`;
}
function fn_31ab690a(arg) {
  return `draft|${arg}`;
}
class clazz_3daf443b {
  activation = null;
  owner = null;
  queue = Promise.resolve();
  pendingQueue = Promise.resolve();
  async start(arg) {
    const local = symbol_013();
    fn_f61d43ab(arg);
    if (!this.activation || this.owner !== arg) {
      this.owner = arg;
      this.activation = this.open(arg);
    }
    const local_2 = await this.activation;
    if (!local_2 || !symbol_010(local) || this.owner !== arg) {
      return null;
    }
    try {
      return await this.hydrate(local_2);
    } catch {
      return null;
    }
  }
  async open(arg) {
    try {
      if (typeof indexedDB === "undefined" || !globalThis.crypto?.subtle) {
        return null;
      }
      const local = fn_649a0b66(arg);
      const local_2 = await fn_7a8708e7(
        `${local_e586b775}:${local}`,
        local_f06debfc_22,
        (arg, arg_2, arg_3) => {
          for (const local of [
            local_f23173ba,
            local_4c3d8a62,
            local_245f8cce,
            local_c81ef7ec,
            local_ea3c3149,
            local_f1d32a45,
            local_f4842160,
            local_1fa4ad36,
          ]) {
            if (!arg.objectStoreNames.contains(local)) {
              arg.createObjectStore(local);
            }
          }
          if (arg_2 > 0 && arg_2 < 3) {
            for (const local of [
              local_4c3d8a62,
              local_245f8cce,
              local_c81ef7ec,
              local_ea3c3149,
            ]) {
              arg_3.objectStore(local).clear();
            }
            const local = arg_3.objectStore(local_f23173ba).openCursor();
            local.onsuccess = () => {
              const local = local.result;
              if (!local) {
                return;
              }
              const local_2 = String(local.key);
              if (
                local_2 === "last_event_seq" ||
                local_2.startsWith("holes_init:") ||
                local_2.startsWith("head_known:")
              ) {
                local.delete();
              }
              local.continue();
            };
          }
        },
      );
      let local_3 = await symbol_012(local);
      const local_4 = {
        db: local_2,
        key: local_3,
        owner: arg,
        namespace: local,
        durableHealthy: true,
        maintainedAt: 0,
        writesSinceMaintenance: 0,
      };
      const local_5 = await this.metaGet(local_4, "owner");
      if (local_5 && local_5 !== arg) {
        await this.wipeStores(local_4);
        await fn_866ba44e(local);
        local_3 = await symbol_012(local);
        local_4.key = local_3;
      }
      await this.metaPut(local_4, "owner", arg);
      await this.maintain(local_4);
      return local_4;
    } catch {
      return null;
    }
  }
  withCtx(arg) {
    const local = this.activation;
    const local_2 = symbol_013();
    if (local) {
      return local.then(async (arg) => {
        if (!arg || !arg.durableHealthy || !symbol_010(local_2)) {
          return null;
        }
        const local = await arg(arg).catch(() => null);
        if (arg.durableHealthy && symbol_010(local_2)) {
          return local;
        }
        return null;
      });
    }
    return Promise.resolve(null);
  }
  enqueue(arg) {
    const local = this.activation;
    const local_2 = symbol_013();
    const local_3 = this.queue.then(async () => {
      const local = await local;
      if (!local || !symbol_010(local_2)) {
        return null;
      }
      try {
        const local = await arg(local);
        if (
          local.writesSinceMaintenance > 0 &&
          (local.writesSinceMaintenance >= 250 ||
            Date.now() - local.maintainedAt >= 60000)
        ) {
          await this.maintain(local);
        }
        return local;
      } catch {
        local.durableHealthy = false;
        return null;
      }
    });
    this.queue = local_3.catch(() => {});
    return local_3;
  }
  pendingOperation(arg) {
    const local = this.activation;
    const local_2 = symbol_013();
    const local_3 = this.pendingQueue.then(async () => {
      const local = await local;
      if (!local || !symbol_010(local_2)) {
        return null;
      }
      const local_2 = () => symbol_010(local_2) && this.activation === local;
      try {
        return await arg({
          db: local.db,
          key: local.key,
          current: local_2,
        });
      } catch {
        return null;
      }
    });
    this.pendingQueue = local_3.catch(() => {});
    return local_3;
  }
  savePendingSend(arg, arg_2, arg_3) {
    return this.pendingOperation((arg) => fn_85118735(arg, arg, arg_2, arg_3));
  }
  loadPendingSends() {
    return this.pendingOperation((arg) => fn_adcf793e(arg));
  }
  loadPendingPayload(arg) {
    return this.pendingOperation((arg) => fn_91821307(arg, arg));
  }
  deletePendingSend(arg) {
    return this.pendingOperation((arg) => fn_dbb6f4dd(arg, arg));
  }
  metaGet(arg, arg_2) {
    return fn_3a652a69(
      arg.db
        .transaction(local_f23173ba, "readonly")
        .objectStore(local_f23173ba)
        .get(arg_2),
    );
  }
  async metaPut(arg, arg_2, arg_3) {
    const local = arg.db.transaction(local_f23173ba, "readwrite");
    local.objectStore(local_f23173ba).put(arg_3, arg_2);
    await fn_6b724ba6(local);
  }
  async maintain(arg) {
    const local = new Map();
    const local_2 = arg.db.transaction(local_245f8cce, "readonly");
    const local_3 = fn_6b724ba6(local_2);
    const local_4 = new Promise((arg, arg_2) => {
      const local = local_2.objectStore(local_245f8cce).openCursor();
      local.onerror = () => arg_2(local.error);
      local.onsuccess = () => {
        const local = local.result;
        if (!local) {
          arg();
          return;
        }
        const local_2 = String(local.key[0]);
        const local_3 = local.value;
        const local_4 =
          typeof local_3.at === "number" && Number.isFinite(local_3.at)
            ? local_3.at
            : 0;
        const local_5 = local.get(local_2) ?? {
          chatId: local_2,
          bytes: 0,
          count: 0,
          oldestWrite: local_4,
          latestWrite: local_4,
        };
        local_5.bytes += local_3.c?.byteLength ?? 0;
        local_5.count++;
        local_5.oldestWrite = Math.min(local_5.oldestWrite, local_4);
        local_5.latestWrite = Math.max(local_5.latestWrite, local_4);
        local.set(local_2, local_5);
        local.continue();
      };
    });
    await Promise.all([local_4, local_3]);
    const local_5 = Date.now();
    const local_6 = fn_e52bf047([...local.values()], local_5);
    if (local_6.length) {
      const local = arg.db.transaction(
        [local_245f8cce, local_c81ef7ec, local_f23173ba],
        "readwrite",
      );
      for (const local of local_6) {
        const local = IDBKeyRange.bound([local, ""], [local, local_acf50017]);
        local.objectStore(local_245f8cce).delete(local);
        local.objectStore(local_c81ef7ec).delete(local);
        local.objectStore(local_f23173ba).delete(`holes_init:${local}`);
        local.objectStore(local_f23173ba).delete(`head_known:${local}`);
        local.objectStore(local_f23173ba).delete(local_7ab6b1ba(local));
      }
      await fn_6b724ba6(local);
    }
    arg.maintainedAt = local_5;
    arg.writesSinceMaintenance = 0;
  }
  setLastEventSeq(arg, arg_2 = false) {
    return this.enqueue(async (arg) => {
      if (!arg.durableHealthy) {
        return;
      }
      const local = await this.metaGet(arg, "last_event_seq");
      const local_2 =
        arg_2 || typeof local !== "number" ? arg : Math.max(local, arg);
      await this.metaPut(arg, "last_event_seq", local_2);
    });
  }
  replaceChats(arg, arg_2) {
    return this.enqueue(async (arg) => {
      if (!arg.every(fn_a7c2ebaa)) {
        throw Error("Invalid cached chat snapshot");
      }
      const local = await Promise.all(
        arg.map((arg) => symbol_024(arg.key, fn_a88a8a3e(arg.chat_id), arg)),
      );
      const local_2 = arg.db.transaction(local_4c3d8a62, "readwrite");
      const local_3 = local_2.objectStore(local_4c3d8a62);
      if (arg_2) {
        const local = new Set(arg.map((arg) => arg.chat_id));
        const local_2 = await fn_3a652a69(local_3.getAllKeys());
        for (const local of local_2) {
          if (!local.has(String(local))) {
            local_3.delete(local);
          }
        }
      }
      arg.forEach((arg, arg_2) =>
        local_3.put(
          {
            c: local[arg_2],
            v: local_f06debfc_23,
          },
          arg.chat_id,
        ),
      );
      await fn_6b724ba6(local_2);
    });
  }
  upsertChats(arg) {
    if (arg.length === 0) {
      return Promise.resolve(null);
    }
    return this.enqueue(async (arg) => {
      if (!arg.every(fn_a7c2ebaa)) {
        throw Error("Invalid cached chat snapshot");
      }
      const local = await Promise.all(
        arg.map((arg) => symbol_024(arg.key, fn_a88a8a3e(arg.chat_id), arg)),
      );
      const local_2 = arg.db.transaction(local_4c3d8a62, "readwrite");
      arg.forEach((arg, arg_2) =>
        local_2.objectStore(local_4c3d8a62).put(
          {
            c: local[arg_2],
            v: local_f06debfc_23,
          },
          arg.chat_id,
        ),
      );
      await fn_6b724ba6(local_2);
    });
  }
  deleteChat(arg) {
    return this.enqueue(async (arg) => {
      const local = arg.db.transaction(
        [
          local_4c3d8a62,
          local_245f8cce,
          local_c81ef7ec,
          local_ea3c3149,
          local_f1d32a45,
          local_f23173ba,
        ],
        "readwrite",
      );
      local.objectStore(local_4c3d8a62).delete(arg);
      const local_2 = IDBKeyRange.bound([arg, ""], [arg, local_acf50017]);
      local.objectStore(local_245f8cce).delete(local_2);
      local.objectStore(local_c81ef7ec).delete(local_2);
      local.objectStore(local_ea3c3149).delete(local_2);
      local.objectStore(local_f1d32a45).delete(arg);
      local.objectStore(local_f23173ba).delete(`holes_init:${arg}`);
      local.objectStore(local_f23173ba).delete(`head_known:${arg}`);
      local.objectStore(local_f23173ba).delete(local_7ab6b1ba(arg));
      await fn_6b724ba6(local);
    });
  }
  async hydrate(arg) {
    const [local, local_2] = await Promise.all([
      this.metaGet(arg, "last_event_seq"),
      fn_3a652a69(
        arg.db
          .transaction(local_4c3d8a62, "readonly")
          .objectStore(local_4c3d8a62)
          .getAll(),
      ),
    ]);
    const local_3 = await fn_3a652a69(
      arg.db
        .transaction(local_4c3d8a62, "readonly")
        .objectStore(local_4c3d8a62)
        .getAllKeys(),
    );
    const local_4 = (
      await Promise.all(
        local_2.map((arg, arg_2) => {
          if (fn_508d1ebc(arg)) {
            return symbol_020(
              arg.key,
              fn_a88a8a3e(String(local_3[arg_2])),
              arg.c,
            );
          }
          return null;
        }),
      )
    ).filter(fn_a7c2ebaa);
    local_4.sort((arg, arg_2) => {
      if (arg.is_pinned !== arg_2.is_pinned) {
        if (arg.is_pinned) {
          return -1;
        }
        return 1;
      }
      return (arg_2.last_message?.at ?? "").localeCompare(
        arg.last_message?.at ?? "",
      );
    });
    return {
      chats: local_4,
      eventSeq:
        local_4.length === local_2.length && typeof local === "number"
          ? local
          : null,
    };
  }
  async holesFor(arg, arg_2) {
    const local = arg.db
      .transaction(local_c81ef7ec, "readonly")
      .objectStore(local_c81ef7ec);
    const local_2 = IDBKeyRange.bound([arg_2, ""], [arg_2, local_acf50017]);
    const [local_3, local_4] = await Promise.all([
      fn_3a652a69(local.getAll(local_2)),
      fn_3a652a69(local.getAllKeys(local_2)),
    ]);
    return local_3.map((arg, arg_2) => ({
      lower: arg.l,
      upper: String(local_4[arg_2][1]),
    }));
  }
  async ensureHolesInit(arg, arg_2, arg_3) {
    const local = `holes_init:${arg_2}`;
    if (await this.metaGet(arg, local)) {
      return;
    }
    const local_2 = arg.db.transaction(
      [local_c81ef7ec, local_f23173ba],
      "readwrite",
    );
    if (arg_3 > local_c5eaa041) {
      local_2.objectStore(local_c81ef7ec).put(
        {
          l: local_c5eaa041,
        },
        [arg_2, arg_3],
      );
    }
    local_2.objectStore(local_f23173ba).put(1, local);
    await fn_6b724ba6(local_2);
  }
  async removeHoleRange(arg, arg_2, arg_3, arg_4) {
    if (arg_3 >= arg_4) {
      return;
    }
    const local = await this.holesFor(arg, arg_2);
    const local_2 = arg.db.transaction(local_c81ef7ec, "readwrite");
    const local_3 = local_2.objectStore(local_c81ef7ec);
    for (const local of local) {
      if (!(local.upper <= arg_3 || local.lower >= arg_4)) {
        local_3.delete([arg_2, local.upper]);
        if (local.lower < arg_3) {
          local_3.put(
            {
              l: local.lower,
            },
            [arg_2, arg_3],
          );
        }
        if (local.upper > arg_4) {
          local_3.put(
            {
              l: arg_4,
            },
            [arg_2, local.upper],
          );
        }
      }
    }
    await fn_6b724ba6(local_2);
  }
  loadDraft(arg) {
    return this.queue.then(() =>
      this.withCtx(async (arg) => {
        const local = await fn_3a652a69(
          arg.db
            .transaction(local_f1d32a45, "readonly")
            .objectStore(local_f1d32a45)
            .get(arg),
        );
        if (!local) {
          return "";
        }
        const local_2 = await symbol_020(arg.key, fn_31ab690a(arg), local.c);
        if (typeof local_2 === "string") {
          return local_2;
        }
        return "";
      }),
    );
  }
  saveDraft(arg, arg_2) {
    return this.enqueue(async (arg) => {
      const local = arg_2
        ? await symbol_024(arg.key, fn_31ab690a(arg), arg_2)
        : null;
      const local_2 = arg.db.transaction(local_f1d32a45, "readwrite");
      const local_3 = local_2.objectStore(local_f1d32a45);
      if (arg_2) {
        local_3.put(
          {
            c: local,
          },
          arg,
        );
      } else {
        local_3.delete(arg);
      }
      await fn_6b724ba6(local_2);
    });
  }
  deleteDraft(arg) {
    return this.saveDraft(arg, "");
  }
  async loadReplyDraft(arg) {
    const local = await this.loadDraft(`reply:${arg}`);
    if (typeof local === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(local)) {
      return local;
    }
    return null;
  }
  saveReplyDraft(arg, arg_2) {
    return this.saveDraft(`reply:${arg}`, arg_2 ?? "");
  }
  moveDraft(arg, arg_2, arg_3) {
    return this.enqueue(async (arg) => {
      const local = arg_3
        ? await symbol_024(arg.key, fn_31ab690a(arg_2), arg_3)
        : null;
      const local_2 = arg.db.transaction(local_f1d32a45, "readwrite");
      const local_3 = local_2.objectStore(local_f1d32a45);
      if (local) {
        local_3.put(
          {
            c: local,
          },
          arg_2,
        );
      } else {
        local_3.delete(arg_2);
      }
      if (arg !== arg_2) {
        local_3.delete(arg);
      }
      await fn_6b724ba6(local_2);
    });
  }
  async addHoleRange(arg, arg_2, arg_3, arg_4) {
    if (arg_3 >= arg_4) {
      return;
    }
    const local = await this.holesFor(arg, arg_2);
    let local_2 = arg_3;
    let local_3 = arg_4;
    const local_4 = arg.db.transaction(local_c81ef7ec, "readwrite");
    const local_5 = local_4.objectStore(local_c81ef7ec);
    for (const local of local) {
      if (!(local.upper < local_2 || local.lower > local_3)) {
        local_5.delete([arg_2, local.upper]);
        local_2 = local_2 < local.lower ? local_2 : local.lower;
        local_3 = local_3 > local.upper ? local_3 : local.upper;
      }
    }
    local_5.put(
      {
        l: local_2,
      },
      [arg_2, local_3],
    );
    await fn_6b724ba6(local_4);
  }
  async putMessages(arg, arg_2, arg_3) {
    if (!arg_3.every(fn_577652a3)) {
      throw Error("Invalid cached message page");
    }
    const local = arg_3.map(fn_4c1a5168).filter((arg) => arg !== null);
    if (local.length === 0) {
      return null;
    }
    const local_2 = local.map((arg) => ({
      key: fn_956adb8d(arg.message_id, arg.created_at),
      msg: arg,
    }));
    const local_3 = await Promise.all(
      local_2.map(async (arg) => {
        const local = await fn_3a652a69(
          arg.db
            .transaction(local_245f8cce, "readonly")
            .objectStore(local_245f8cce)
            .get([arg_2, arg.key]),
        );
        const local_2 = local
          ? await symbol_020(arg.key, fn_48c9d53a(arg_2, arg.key), local.c)
          : null;
        return symbol_024(
          arg.key,
          fn_48c9d53a(arg_2, arg.key),
          fn_adf4d264(fn_577652a3(local_2) ? local_2 : undefined, arg.msg),
        );
      }),
    );
    let local_4 = local_2[0].key;
    for (const local of local_2) {
      if (local.key < local_4) {
        local_4 = local.key;
      }
    }
    await this.ensureHolesInit(arg, arg_2, local_4);
    const local_5 = arg.db.transaction(local_245f8cce, "readwrite");
    local_2.forEach((arg, arg_2) =>
      local_5.objectStore(local_245f8cce).put(
        {
          c: local_3[arg_2],
          at: Date.now(),
          v: local_f06debfc_23,
        },
        [arg_2, arg.key],
      ),
    );
    await fn_6b724ba6(local_5);
    arg.writesSinceMaintenance += local_2.length;
    return local_4;
  }
  upsertMessages(arg, arg_2) {
    if (arg_2.length === 0) {
      return Promise.resolve(null);
    }
    return this.enqueue((arg) => this.putMessages(arg, arg, arg_2));
  }
  noteHeadPage(arg, arg_2, arg_3) {
    return this.enqueue(async (arg) => {
      const local = await this.putMessages(arg, arg, arg_2);
      const local_2 = arg_3 ? local_c5eaa041 : (local ?? local_c5eaa041);
      if (!(!arg_3 && !local)) {
        await this.removeHoleRange(arg, arg, local_2, local_a4412ae1);
        await this.metaPut(arg, `head_known:${arg}`, true);
      }
    });
  }
  persistOlderPage(arg, arg_2, arg_3, arg_4) {
    return this.enqueue(async (arg) => {
      const local = await this.putMessages(arg, arg, arg_2);
      const local_2 = fn_956adb8d(arg_3);
      const local_3 = arg_4 ? (local ?? local_2) : local_c5eaa041;
      await this.removeHoleRange(arg, arg, local_3, local_2);
    });
  }
  persistAroundPage(arg, arg_2, arg_3, arg_4) {
    if (arg_2.length === 0) {
      return Promise.resolve(null);
    }
    return this.enqueue(async (arg) => {
      await this.putMessages(arg, arg, arg_2);
      const local = arg_2
        .map((arg) => fn_956adb8d(arg.message_id, arg.created_at))
        .sort();
      const local_2 = local[0];
      const local_3 = `${local[local.length - 1]}\0`;
      await this.removeHoleRange(
        arg,
        arg,
        arg_3 ? local_2 : local_c5eaa041,
        arg_4 ? local_3 : local_a4412ae1,
      );
      if (arg_3) {
        await this.addHoleRange(arg, arg, local_c5eaa041, local_2);
      }
      if (arg_4) {
        const local = await this.nextRowKeyAtOrAbove(arg, arg, local_3);
        await this.addHoleRange(arg, arg, local_3, local ?? local_a4412ae1);
      }
      if (!arg_4) {
        await this.metaPut(arg, `head_known:${arg}`, true);
      }
    });
  }
  applyReactions(arg, arg_2) {
    return this.enqueue(async (arg) => {
      const local = fn_956adb8d(arg.message_id);
      const local_2 = await fn_3a652a69(
        arg.db
          .transaction(local_245f8cce, "readonly")
          .objectStore(local_245f8cce)
          .get([arg.chat_id, local]),
      );
      if (!local_2) {
        return;
      }
      const local_3 = await symbol_020(
        arg.key,
        fn_48c9d53a(arg.chat_id, local),
        local_2.c,
      );
      if (!fn_577652a3(local_3)) {
        return;
      }
      const local_4 = fn_3fbb0d23(local_3, arg, arg_2);
      const local_5 = await symbol_024(
        arg.key,
        fn_48c9d53a(arg.chat_id, local),
        local_4,
      );
      const local_6 = arg.db.transaction(local_245f8cce, "readwrite");
      local_6.objectStore(local_245f8cce).put(
        {
          c: local_5,
          at: Date.now(),
          v: local_f06debfc_23,
        },
        [arg.chat_id, local],
      );
      arg.writesSinceMaintenance++;
      await fn_6b724ba6(local_6);
    });
  }
  applyEdit(arg, arg_2, arg_3) {
    return this.enqueue(async (arg) => {
      const local = fn_956adb8d(arg_2);
      const local_2 = await fn_3a652a69(
        arg.db
          .transaction(local_245f8cce, "readonly")
          .objectStore(local_245f8cce)
          .get([arg, local]),
      );
      if (!local_2) {
        return;
      }
      const local_3 = await symbol_020(
        arg.key,
        fn_48c9d53a(arg, local),
        local_2.c,
      );
      if (!fn_577652a3(local_3)) {
        return;
      }
      const local_4 = await symbol_024(arg.key, fn_48c9d53a(arg, local), {
        ...local_3,
        text: arg_3.text,
        edited_at: arg_3.edited_at,
        ...(arg_3.entities
          ? {
              entities: arg_3.entities,
            }
          : {}),
      });
      const local_5 = arg.db.transaction(local_245f8cce, "readwrite");
      local_5.objectStore(local_245f8cce).put(
        {
          c: local_4,
          at: Date.now(),
          v: local_f06debfc_23,
        },
        [arg, local],
      );
      arg.writesSinceMaintenance++;
      await fn_6b724ba6(local_5);
    });
  }
  deleteMessages(arg, arg_2) {
    if (arg_2.length === 0) {
      return Promise.resolve(null);
    }
    return this.enqueue(async (arg) => {
      const local = arg.db.transaction(
        [local_245f8cce, local_f23173ba],
        "readwrite",
      );
      for (const local of arg_2) {
        local.objectStore(local_245f8cce).delete([arg, fn_956adb8d(local)]);
        local
          .objectStore(local_f23173ba)
          .put(true, `reply_gone:${arg}:${local}`);
      }
      await fn_6b724ba6(local);
    });
  }
  clearChatMessages(arg) {
    return this.enqueue(async (arg) => {
      const local = arg.db.transaction(
        [local_245f8cce, local_c81ef7ec, local_f23173ba],
        "readwrite",
      );
      const local_2 = IDBKeyRange.bound([arg, ""], [arg, local_acf50017]);
      local.objectStore(local_245f8cce).delete(local_2);
      local.objectStore(local_c81ef7ec).delete(local_2);
      local.objectStore(local_f23173ba).put(1, `holes_init:${arg}`);
      local.objectStore(local_f23173ba).delete(`head_known:${arg}`);
      local.objectStore(local_f23173ba).delete(local_7ab6b1ba(arg));
      await fn_6b724ba6(local);
    });
  }
  clearAllMessages() {
    return this.enqueue((arg) => this.wipeContent(arg, false));
  }
  clearCachedContent() {
    return this.enqueue((arg) => this.wipeContent(arg, true));
  }
  async wipeContent(arg, arg_2) {
    const local = (
      await fn_3a652a69(
        arg.db
          .transaction(local_f23173ba, "readonly")
          .objectStore(local_f23173ba)
          .getAllKeys(),
      )
    ).filter(
      (arg) =>
        String(arg).startsWith("holes_init:") ||
        String(arg).startsWith("head_known:") ||
        String(arg).startsWith("reply_gone:"),
    );
    const local_2 = arg_2
      ? [
          local_245f8cce,
          local_c81ef7ec,
          local_ea3c3149,
          local_4c3d8a62,
          local_f23173ba,
        ]
      : [local_245f8cce, local_c81ef7ec, local_ea3c3149, local_f23173ba];
    const local_3 = arg.db.transaction(local_2, "readwrite");
    for (const local of local_2) {
      if (local !== local_f23173ba) {
        local_3.objectStore(local).clear();
      }
    }
    for (const local of local) {
      local_3.objectStore(local_f23173ba).delete(local);
    }
    await fn_6b724ba6(local_3);
  }
  saveReadCursors(arg, arg_2) {
    const local = Object.entries(arg_2);
    if (local.length === 0) {
      return Promise.resolve(null);
    }
    return this.enqueue(async (arg) => {
      for (const [local, local_2] of local) {
        const local = fn_956adb8d(local_2);
        const local_2 = await fn_3a652a69(
          arg.db
            .transaction(local_ea3c3149, "readonly")
            .objectStore(local_ea3c3149)
            .get([arg, local]),
        );
        if (local_2 && local_2.k >= local) {
          continue;
        }
        const local_3 = arg.db.transaction(local_ea3c3149, "readwrite");
        local_3.objectStore(local_ea3c3149).put(
          {
            m: local_2,
            k: local,
          },
          [arg, local],
        );
        await fn_6b724ba6(local_3);
      }
    });
  }
  loadReadCursors(arg) {
    return this.withCtx(async (arg) => {
      const local = arg.db
        .transaction(local_ea3c3149, "readonly")
        .objectStore(local_ea3c3149);
      const local_2 = IDBKeyRange.bound([arg, ""], [arg, local_acf50017]);
      const [local_3, local_4] = await Promise.all([
        fn_3a652a69(local.getAll(local_2)),
        fn_3a652a69(local.getAllKeys(local_2)),
      ]);
      const local_5 = {};
      local_3.forEach((arg, arg_2) => {
        local_5[String(local_4[arg_2][1])] = arg.m;
      });
      return local_5;
    });
  }
  async readRange(arg, arg_2, arg_3, arg_4) {
    const local = arg.db.transaction(local_245f8cce, "readonly");
    const local_2 = IDBKeyRange.bound([arg_2, ""], [arg_2, arg_3], false, true);
    const local_3 = [];
    let local_4 = null;
    await new Promise((arg, arg_2) => {
      const local = local
        .objectStore(local_245f8cce)
        .openCursor(local_2, "prev");
      local.onerror = () => arg_2(local.error);
      local.onsuccess = () => {
        const local = local.result;
        if (!local || local_3.length >= arg_4) {
          return arg();
        }
        if (!fn_508d1ebc(local.value)) {
          local_4 = String(local.key[1]);
          return arg();
        }
        local_3.push({
          key: String(local.key[1]),
          buf: local.value.c,
        });
        local.continue();
      };
    });
    if (local_4 !== null) {
      const local = arg.db.transaction(local_245f8cce, "readwrite");
      local.objectStore(local_245f8cce).delete([arg_2, local_4]);
      await fn_6b724ba6(local);
      await this.addHoleRange(arg, arg_2, local_4, `${local_4} `);
      return null;
    }
    if (local_3.length === 0) {
      return null;
    }
    const local_5 = await Promise.all(
      local_3.map((arg) =>
        symbol_020(arg.key, fn_48c9d53a(arg_2, arg.key), arg.buf),
      ),
    );
    const local_6 = local_5.filter(
      (arg) => fn_577652a3(arg) && !fn_dbe70409(arg),
    );
    if (local_6.length !== local_3.length) {
      const local = local_3.filter(
        (arg, arg_2) =>
          !fn_577652a3(local_5[arg_2]) || fn_dbe70409(local_5[arg_2]),
      );
      const local_2 = arg.db.transaction(local_245f8cce, "readwrite");
      for (const local of local) {
        local_2.objectStore(local_245f8cce).delete([arg_2, local.key]);
      }
      await fn_6b724ba6(local_2);
      const local_3 = local.map((arg) => arg.key).sort();
      await this.addHoleRange(arg, arg_2, local_3[0], `${local_3.at(-1)} `);
      return null;
    }
    const local_7 = [
      ...new Set(
        local_6.flatMap((arg) => {
          if (arg.reply_to) {
            return [arg.reply_to.message_id];
          }
          return [];
        }),
      ),
    ];
    const local_8 = new Set();
    if (local_7.length) {
      const local = arg.db
        .transaction(local_f23173ba, "readonly")
        .objectStore(local_f23173ba);
      const local_2 = await Promise.all(
        local_7.map((arg) =>
          fn_3a652a69(local.get(`reply_gone:${arg_2}:${arg}`)),
        ),
      );
      local_7.forEach((arg, arg_2) => {
        if (local_2[arg_2] === true) {
          local_8.add(arg);
        }
      });
    }
    return {
      rows: fn_c293088e(local_6, local_8),
      minKey: local_3[local_3.length - 1].key,
    };
  }
  async hasRowsBelow(arg, arg_2, arg_3) {
    const local = arg.db.transaction(local_245f8cce, "readonly");
    const local_2 = IDBKeyRange.bound([arg_2, ""], [arg_2, arg_3], false, true);
    return (
      (await fn_3a652a69(local.objectStore(local_245f8cce).getKey(local_2))) !==
      undefined
    );
  }
  async nextRowKeyAtOrAbove(arg, arg_2, arg_3) {
    const local = arg.db.transaction(local_245f8cce, "readonly");
    const local_2 = IDBKeyRange.bound([arg_2, arg_3], [arg_2, local_acf50017]);
    const local_3 = await fn_3a652a69(
      local.objectStore(local_245f8cce).getKey(local_2),
    );
    if (local_3 === undefined) {
      return null;
    }
    return String(local_3[1]);
  }
  hydrateNewest(arg, arg_2) {
    return this.withCtx(async (arg) => {
      if ((await this.metaGet(arg, `head_known:${arg}`)) !== true) {
        return null;
      }
      const local = await this.readRange(arg, arg, local_acf50017, arg_2);
      if (!local) {
        return null;
      }
      const local_2 = await this.holesFor(arg, arg);
      if (local_2.some((arg) => arg.upper > local.minKey)) {
        return null;
      }
      const local_3 =
        local.rows.length >= arg_2 ||
        local_2.some((arg) => arg.lower < local.minKey) ||
        (await this.hasRowsBelow(arg, arg, local.minKey));
      return {
        rows: local.rows,
        hasMore: local_3,
      };
    });
  }
  loadOlder(arg, arg_2, arg_3) {
    return this.withCtx(async (arg) => {
      const local = fn_956adb8d(arg_2);
      const local_2 = await this.holesFor(arg, arg);
      const local_3 = await this.readRange(arg, arg, local, arg_3);
      if (!local_3) {
        return {
          kind: local_2.some((arg) => arg.lower < local) ? "hole" : "end",
        };
      }
      if (
        local_2.some((arg) => arg.lower < local && arg.upper > local_3.minKey)
      ) {
        return {
          kind: "hole",
        };
      }
      const local_4 =
        local_3.rows.length >= arg_3 ||
        local_2.some((arg) => arg.lower < local_3.minKey) ||
        (await this.hasRowsBelow(arg, arg, local_3.minKey));
      return {
        kind: "rows",
        rows: local_3.rows,
        hasMore: local_4,
      };
    });
  }
  usage() {
    return this.withCtx(async (arg) => {
      const local = async (arg) => {
        const local = await fn_3a652a69(
          arg.db.transaction(arg, "readonly").objectStore(arg).getAll(),
        );
        let local_2 = 0;
        for (const local of local) {
          local_2 += local.c?.byteLength ?? 0;
        }
        return {
          bytes: local_2,
          count: local.length,
        };
      };
      const [local_2, local_3] = await Promise.all([
        local(local_245f8cce),
        local(local_4c3d8a62),
      ]);
      return {
        messagesBytes: local_2.bytes,
        messagesCount: local_2.count,
        chatsBytes: local_3.bytes,
      };
    });
  }
  async wipeStores(arg) {
    const local = arg.db.transaction(
      [
        local_f23173ba,
        local_4c3d8a62,
        local_245f8cce,
        local_c81ef7ec,
        local_ea3c3149,
        local_f1d32a45,
        local_f4842160,
        local_1fa4ad36,
      ],
      "readwrite",
    );
    for (const local of [
      local_f23173ba,
      local_4c3d8a62,
      local_245f8cce,
      local_c81ef7ec,
      local_ea3c3149,
      local_f1d32a45,
      local_f4842160,
      local_1fa4ad36,
    ]) {
      local.objectStore(local).clear();
    }
    await fn_6b724ba6(local);
  }
  clearAll() {
    const local = this.activation;
    if (this.owner) {
      fn_3db71bd0(this.owner);
    }
    this.activation = null;
    this.owner = null;
    const local_2 = Promise.allSettled([this.queue, this.pendingQueue]).then(
      async () => {
        const local = await local;
        if (local) {
          await this.wipeStores(local);
          await fn_866ba44e(local.namespace);
          local.db.close();
        }
      },
    );
    this.queue = local_2.catch(() => {});
    return local_2;
  }
}
const local_a1e12a9e_22 = new clazz_3daf443b();
const local_9e30ea05 = imported_5(() => ({
  total: 0,
}));
let local_f06debfc_24 = 0;
let local_f06debfc_25 = 0;
let local_657db3b7;
let local_657db3b7_2;
let local_f06debfc_26 = 0;
let local_9b12006c = false;
const local_f06debfc_27 = 6;
const local_f06debfc_28 = 5000;
function fn_847ad980(arg, arg_2) {
  if (local_657db3b7?.session === arg && local_657db3b7.revision === arg_2) {
    return local_657db3b7;
  }
  const local = ++local_f06debfc_25;
  const local_2 = imported_7.get("/chats/unread?manual_unread=1", {
    skipErrorToast: true,
  });
  const local_3 = {
    session: arg,
    revision: arg_2,
    request: local,
    promise: local_2,
  };
  local_657db3b7 = local_3;
  local_2
    .finally(() => {
      if (local_657db3b7 === local_3) {
        local_657db3b7 = undefined;
      }
    })
    .catch(() => {});
  return local_3;
}
function fn_f678f8c5(arg) {
  clearTimeout(local_657db3b7_2);
  local_657db3b7_2 = setTimeout(() => {
    local_657db3b7_2 = undefined;
    if (symbol_010(arg)) {
      fn_52ea0275();
    }
  }, local_f06debfc_28);
}
function fn_1ab57d99(arg) {
  local_9b12006c = true;
  if (local_657db3b7_2) {
    return;
  }
  if (local_f06debfc_26 >= local_f06debfc_27) {
    fn_f678f8c5(arg);
    return;
  }
  const local = Math.min(500 * 2 ** local_f06debfc_26++, 15000);
  local_657db3b7_2 = setTimeout(() => {
    local_657db3b7_2 = undefined;
    if (symbol_010(arg)) {
      fn_52ea0275();
    }
  }, local);
}
function fn_9c5dbc0d(arg) {
  if (!Number.isSafeInteger(arg) || arg < 0) {
    throw Error("Invalid unread count");
  }
  local_9b12006c = false;
  local_f06debfc_26 = 0;
  clearTimeout(local_657db3b7_2);
  local_657db3b7_2 = undefined;
  local_9e30ea05.setState({
    total: arg,
  });
}
function fn_70ba4dad(arg) {
  if (!(!Number.isSafeInteger(arg) || arg === 0)) {
    local_f06debfc_24++;
    local_9e30ea05.setState((arg) => ({
      total: Math.max(0, arg.total + arg),
    }));
    if (local_9b12006c && local_f06debfc_26 >= local_f06debfc_27) {
      fn_f678f8c5(symbol_013());
    }
  }
}
async function fn_52ea0275() {
  const local = symbol_013();
  const local_2 = local_f06debfc_24;
  const { request: local_3, promise: local_4 } = fn_847ad980(local, local_2);
  try {
    const local = await local_4;
    if (!symbol_010(local) || local_3 !== local_f06debfc_25) {
      return;
    }
    if (local_2 !== local_f06debfc_24) {
      fn_1ab57d99(local);
      return;
    }
    fn_9c5dbc0d(local.total);
  } catch {}
}
function fn_b10975b4() {
  local_f06debfc_24++;
  local_f06debfc_25++;
  local_657db3b7 = undefined;
  clearTimeout(local_657db3b7_2);
  local_657db3b7_2 = undefined;
  local_9b12006c = false;
  local_f06debfc_26 = 0;
  local_9e30ea05.setState({
    total: 0,
  });
}
let local_f06debfc_29 = 0;
function fn_fbba3325() {
  return ++local_f06debfc_29;
}
const local_f06debfc_30 = 50;
const local_f06debfc_31 = 12;
const local_f06debfc_32 = 40;
function fn_d8537a0c(arg, arg_2) {
  return {
    ...arg,
    last_message: arg_2,
  };
}
function fn_9cf07446(arg) {
  return [...arg].sort((arg, arg_2) => {
    if (arg.is_pinned !== arg_2.is_pinned) {
      if (arg.is_pinned) {
        return -1;
      }
      return 1;
    }
    return (arg_2.last_message?.at ?? "").localeCompare(
      arg.last_message?.at ?? "",
    );
  });
}
function fn_98aefae3(arg) {
  return {
    id: arg.message_id,
    text:
      fn_53bb892c(fn_3ab348c9(arg.text, arg.entities ?? []), arg.attachments) ??
      (arg.entities?.some((arg) => arg.type === "post") ? "🔗 Пост" : arg.text),
    at: arg.created_at,
    sender_id: arg.sender_id,
  };
}
function fn_94c0e6d3(arg, arg_2) {
  if (!(arg_2 in arg)) {
    return arg;
  }
  const local = {
    ...arg,
  };
  delete local[arg_2];
  return local;
}
function fn_0f5a4f81(arg) {
  fn_9614467d(arg);
  fn_70ba4dad(
    -(
      local_3f76ebfb.getState().chats.find((arg) => arg.chat_id === arg)
        ?.unread_count ?? 0
    ),
  );
  const local = local_3f76ebfb;
  const local_2 = local.getState();
  local.setState({
    chats: local_2.chats.filter((arg) => arg.chat_id !== arg),
    messagesByChat: fn_94c0e6d3(local_2.messagesByChat, arg),
    messagesStatus: {
      ...local_2.messagesStatus,
      [arg]: "idle",
    },
    windowEpochByChat: {
      ...local_2.windowEpochByChat,
      [arg]: (local_2.windowEpochByChat[arg] ?? 0) + 1,
    },
    hasNewerByChat: {
      ...local_2.hasNewerByChat,
      [arg]: false,
    },
    isJumpedByChat: {
      ...local_2.isJumpedByChat,
      [arg]: false,
    },
    typingByChat: fn_94c0e6d3(local_2.typingByChat, arg),
  });
  local_a1e12a9e_22.deleteChat(arg);
  if (local_2.activeChatId === arg) {
    imported_36("/chats");
  }
}
function fn_eb3b765e() {
  return imported_8.getState().profile?.id ?? null;
}
async function fn_d31554c2(arg) {
  const local = symbol_013();
  const local_2 = local_3f76ebfb.getState();
  const local_3 = local_2.windowEpochByChat[arg] ?? 0;
  const local_4 = local_0c84b6c7(arg);
  if (
    (local_2.messagesByChat[arg] ?? []).length > 0 ||
    local_2.messagesStatus[arg] === "ready"
  ) {
    return local_2.messagesStatus[arg] === "ready";
  }
  if (local_2.messagesStatus[arg] === "loading") {
    return false;
  }
  const [local_5, local_6] = await Promise.all([
    local_a1e12a9e_22.hydrateNewest(arg, local_f06debfc_30),
    local_a1e12a9e_22.loadReadCursors(arg),
  ]);
  if (!symbol_010(local) || !local_5 || local_5.rows.length === 0) {
    return false;
  }
  const local_7 = local_3f76ebfb.getState();
  if (
    (local_7.windowEpochByChat[arg] ?? 0) !== local_3 ||
    local_0c84b6c7(arg) !== local_4
  ) {
    return false;
  }
  if (
    (local_7.messagesByChat[arg] ?? []).length > 0 ||
    local_7.messagesStatus[arg] === "ready" ||
    local_7.messagesStatus[arg] === "loading"
  ) {
    return local_7.messagesStatus[arg] === "ready";
  }
  const local_8 = fn_eb3b765e();
  local_3f76ebfb.setState((arg) => ({
    messagesByChat: {
      ...arg.messagesByChat,
      [arg]: local_5.rows,
    },
    messagesStatus: {
      ...arg.messagesStatus,
      [arg]: "ready",
    },
    hasMoreByChat: {
      ...arg.hasMoreByChat,
      [arg]: local_5.hasMore,
    },
    windowEpochByChat: {
      ...arg.windowEpochByChat,
      [arg]: (arg.windowEpochByChat[arg] ?? 0) + 1,
    },
    readCursors: local_6
      ? {
          ...arg.readCursors,
          [arg]: {
            ...local_6,
            ...(arg.readCursors[arg] ?? {}),
          },
        }
      : arg.readCursors,
    myLastRead:
      local_8 && local_6?.[local_8]
        ? fn_bc690cfd(arg.myLastRead, arg, local_6[local_8])
        : arg.myLastRead,
  }));
  return true;
}
function fn_0792a947(arg, arg_2) {
  const local = {
    ...(arg ?? {}),
  };
  for (const [local, local_2] of Object.entries(arg_2)) {
    const local = local[local];
    local[local] =
      local && fn_8b91a9ca(local, local_2.message_id)
        ? local
        : local_2.message_id;
  }
  return local;
}
function fn_bc690cfd(arg, arg_2, arg_3) {
  const local = arg[arg_2];
  if (local && fn_8b91a9ca(local, arg_3)) {
    return arg;
  }
  return {
    ...arg,
    [arg_2]: arg_3,
  };
}
async function fn_50ec3aef(arg, arg_2, arg_3) {
  const local = symbol_013();
  const local_2 = local_3f76ebfb
    .getState()
    .chats.find((arg) => arg.chat_id === arg);
  if (!local_2) {
    return;
  }
  const local_3 = !local_2[arg_2];
  local_3f76ebfb.setState((arg) => ({
    chats: arg.chats.map((arg) => {
      if (arg.chat_id === arg) {
        return {
          ...arg,
          [arg_2]: local_3,
        };
      }
      return arg;
    }),
  }));
  try {
    await arg_3(arg, local_3);
  } catch {
    if (!symbol_010(local)) {
      return;
    }
    local_3f76ebfb.setState((arg) => ({
      chats: arg.chats.map((arg) => {
        if (arg.chat_id === arg) {
          return {
            ...arg,
            [arg_2]: !local_3,
          };
        }
        return arg;
      }),
    }));
  }
}
async function fn_372d4f21(arg, arg_2, arg_3, arg_4, arg_5, arg_6, arg_7) {
  const local = arg.my_last_read?.message_id;
  const local_2 = (arg) =>
    arg.sender_id !== arg_3 &&
    !arg.is_deleted &&
    (!local ||
      (arg.message_id !== local && fn_8b91a9ca(arg.message_id, local)));
  const local_3 = (arg, arg_2, arg_3) => ({
    ...arg,
    hasOlder: arg_2,
    hasNewer: arg_3,
    firstUnread: arg_2
      ? [...arg.messages].reverse().find(local_2)?.message_id
      : undefined,
  });
  if (!arg_2 || !arg.messages.length) {
    return local_3(arg, arg.messages.length >= arg_4, false);
  }
  const local_4 = arg.messages.at(-1);
  if (local && fn_8b91a9ca(local, local_4.message_id)) {
    return local_3(arg, arg.messages.length >= arg_4, false);
  }
  if (local) {
    try {
      const local = await arg_6(local);
      if (!arg_7()) {
        throw new Error("session changed");
      }
      if (local.messages.some(local_2)) {
        return local_3(
          local,
          local.has_older ?? false,
          local.has_newer ?? false,
        );
      }
    } catch (error) {
      if (!arg_7() || error.status !== 404) {
        throw error;
      }
    }
  }
  let local_5 = arg;
  let local_6 = [];
  const local_7 = new Set();
  for (let local = 0; local < 100; local++) {
    if (!arg_7()) {
      throw new Error("session changed");
    }
    const local = local_5.messages.at(-1)?.message_id;
    const local_2 = local_5.messages.length < arg_4;
    if (local_2 || (local && local && fn_8b91a9ca(local, local))) {
      const local = {
        ...arg,
        messages: [...local_6, ...local_5.messages],
      };
      return local_3(
        local,
        !local_2,
        local_6[0]?.message_id !== arg.messages[0]?.message_id &&
          local_5 !== arg,
      );
    }
    if (!local || local_7.has(local)) {
      throw new Error("Reading boundary unavailable");
    }
    local_7.add(local);
    local_6 = local_5.messages;
    local_5 = await arg_5(local);
  }
  throw new Error("Reading boundary exceeds paging limit");
}
function fn_4c2acfa0(arg = imported_9.now()) {
  const local =
    arg.toString(16).padStart(12, "0") +
    crypto.randomUUID().replaceAll("-", "").slice(12);
  return `${local.slice(0, 8)}-${local.slice(8, 12)}-7${local.slice(13, 16)}-8${local.slice(17, 20)}-${local.slice(20, 32)}`;
}
const local_515ecdc0 = () => ({
  targets: new Map(),
});
async function fn_84575e3c(arg, arg_2, arg_3, arg_4, arg_5, arg_6) {
  const local = [...new Set(arg_2)];
  return Promise.all(
    arg_3.map(async (arg) => {
      let local = arg_4.targets.get(arg);
      if (!local) {
        local = {
          ids: {},
          completed: new Set(),
        };
        arg_4.targets.set(arg, local);
      }
      const local_2 = local.filter((arg) => !local.completed.has(arg));
      if (!local_2.length) {
        return {
          target: arg,
          complete: true,
          response: null,
        };
      }
      for (const local of local_2) {
        local.ids[local] ??= fn_4c2acfa0();
      }
      try {
        if (!arg_6()) {
          return {
            target: arg,
            complete: false,
            response: null,
          };
        }
        const local = await arg_5(
          arg,
          arg,
          local_2,
          Object.fromEntries(local_2.map((arg) => [arg, local.ids[arg]])),
        );
        if (!arg_6()) {
          return {
            target: arg,
            complete: false,
            response: null,
          };
        }
        if (!Array.isArray(local.ok) || !Array.isArray(local.failed)) {
          throw Error("Invalid forwarding response");
        }
        for (const local of local.ok) {
          if (local_2.includes(local.source_message_id)) {
            local.completed.add(local.source_message_id);
          }
        }
        return {
          target: arg,
          complete: local.every((arg) => local.completed.has(arg)),
          response: local,
        };
      } catch {
        return {
          target: arg,
          complete: false,
          response: null,
        };
      }
    }),
  );
}
const symbol_005 = "6befaf81-e77b-51ac-be16-9d0ceebaff75";
const local_913c7e94 = "../assets/itd.png";
function fn_e27e6d38(arg) {
  return arg?.chat_type === 0 && arg.other_user_id === symbol_005;
}
function fn_0e5d3dcd(arg, arg_2) {
  if (arg.kind === "draft") {
    return arg.userId === symbol_005;
  }
  return fn_e27e6d38(arg_2.find((arg) => arg.chat_id === arg.chatId));
}
const local_71651b57_2 = (arg) =>
  !!arg && typeof arg === "object" && !Array.isArray(arg);
const local_f090a36f = fn_577652a3;
function fn_2dca9dbd(arg) {
  return fn_2dced4b3(JSON.parse(arg));
}
function fn_2dced4b3(arg) {
  if (!local_71651b57_2(arg) || typeof arg.type !== "string") {
    throw Error("Invalid messenger frame");
  }
  for (const local of ["event_seq", "event_seq_count"]) {
    if (
      arg[local] != null &&
      (!Number.isSafeInteger(arg[local]) || Number(arg[local]) < 0)
    ) {
      throw Error("Invalid messenger sequence");
    }
  }
  if (
    [
      "new_message",
      "new_messages",
      "own_messages",
      "message_edited",
      "message_deleted",
      "messages_deleted",
      "messages_read",
      "typing",
      "history_cleared",
      "chat_created",
      "chat_deleted",
      "chat_settings",
      "message_reaction",
    ].includes(arg.type) &&
    (typeof arg.chat_id !== "string" || !arg.chat_id)
  ) {
    throw Error("Invalid messenger chat frame");
  }
  if (
    ["new_messages", "own_messages"].includes(arg.type) &&
    (!Array.isArray(arg.messages) || !arg.messages.every(local_f090a36f))
  ) {
    throw Error("Invalid messenger message batch");
  }
  if (
    ["new_message", "message_edited"].includes(arg.type) &&
    !local_f090a36f(arg.message)
  ) {
    throw Error("Invalid messenger message frame");
  }
  if (
    arg.type === "messages_deleted" &&
    (!Array.isArray(arg.message_ids) ||
      arg.message_ids.some((arg) => typeof arg !== "string"))
  ) {
    throw Error("Invalid messenger delete frame");
  }
  if (
    ["message_deleted", "message_edited"].includes(arg.type) &&
    typeof arg.message_id !== "string"
  ) {
    throw Error("Invalid messenger message ID");
  }
  if (
    arg.type === "messages_read" &&
    (typeof arg.user_id !== "string" ||
      typeof arg.last_read_message !== "string")
  ) {
    throw Error("Invalid messenger read frame");
  }
  if (
    arg.type === "presence" &&
    (typeof arg.user_id !== "string" || typeof arg.online !== "boolean")
  ) {
    throw Error("Invalid messenger presence frame");
  }
  if (arg.type === "typing" && typeof arg.user_id !== "string") {
    throw Error("Invalid messenger typing frame");
  }
  if (
    arg.type === "message_reactions" &&
    (typeof arg.chat_id !== "string" ||
      typeof arg.message_id !== "string" ||
      !fn_bd65a287(arg.reactions))
  ) {
    throw Error("Invalid messenger reactions frame");
  }
  if (
    arg.type === "chat_created" &&
    arg.messages !== undefined &&
    (!Array.isArray(arg.messages) || !arg.messages.every(local_f090a36f))
  ) {
    throw Error("Invalid messenger chat messages");
  }
  if (
    arg.type === "chat_settings" &&
    (!["is_pinned", "is_muted", "marked_unread", "is_request"].some(
      (arg) => arg in arg,
    ) ||
      ("is_pinned" in arg && typeof arg.is_pinned !== "boolean") ||
      ["is_muted", "marked_unread", "is_request"].some(
        (arg) => arg in arg && typeof arg[arg] !== "boolean",
      ))
  ) {
    throw Error("Invalid messenger chat settings");
  }
  return arg;
}
function fn_59b2683d(arg) {
  if (
    !local_71651b57_2(arg) ||
    !Array.isArray(arg.events) ||
    typeof arg.reset_required !== "boolean" ||
    !Number.isSafeInteger(arg.next_event_seq) ||
    Number(arg.next_event_seq) < 0 ||
    (arg.chats !== undefined &&
      (!Array.isArray(arg.chats) || !arg.chats.every(fn_a7c2ebaa)))
  ) {
    throw Error(
      "Не удалось прочитать обновления мессенджера. Попробуйте ещё раз",
    );
  }
  const local = arg.events.map(fn_2dced4b3);
  return {
    ...arg,
    events: local,
  };
}
function fn_351c3d01(arg) {
  const local = new URLSearchParams();
  if (arg?.limit) {
    local.set("limit", String(arg.limit));
  }
  if (arg?.before) {
    local.set("before", arg.before);
  }
  const local_2 = local.toString();
  if (local_2) {
    return `?${local_2}`;
  }
  return "";
}
function fn_79597e35(arg) {
  if (arg?.some((arg) => arg.type === "sticker")) {
    throw new Error("Стикеры пока недоступны");
  }
}
const local_e3e2a477 = {
  async markUnread(arg, arg_2 = true) {
    return imported_7.patch(
      `/chats/${arg}/unread`,
      {
        unread: arg_2,
      },
      {
        skipErrorToast: true,
      },
    );
  },
  async acceptRequest(arg) {
    return imported_7.post(`/chats/${arg}/accept`, undefined, {
      skipErrorToast: true,
    });
  },
  async markVoiceHeard(arg, arg_2) {
    return imported_7.post(`/chats/${arg}/messages/${arg_2}/heard`, undefined, {
      skipErrorToast: true,
    });
  },
  async getHeardMessages(arg, arg_2) {
    return imported_7.post(
      `/chats/${arg}/heard`,
      {
        message_ids: arg_2,
      },
      {
        skipErrorToast: true,
      },
    );
  },
  async getReactionCatalog() {
    return imported_7.get("/reactions/available", {
      skipErrorToast: true,
    });
  },
  async getReactions(arg, arg_2) {
    return imported_7.get(`/chats/${arg}/messages/${arg_2}/reactions`, {
      skipErrorToast: true,
    });
  },
  async setReactions(arg, arg_2, arg_3, arg_4, arg_5) {
    return imported_7.put(
      `/chats/${arg}/messages/${arg_2}/reactions`,
      {
        reactions: arg_3,
        expected_version: arg_4,
        operation_id: arg_5,
      },
      {
        skipErrorToast: true,
      },
    );
  },
  async createDirectChat(arg) {
    const local = await imported_7.post(
      "/chats/dm",
      {
        target_user_id: arg,
      },
      {
        skipErrorToast: true,
      },
    );
    if (
      typeof local.chat_id !== "string" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        local.chat_id,
      )
    ) {
      throw Error("Invalid direct chat response");
    }
    return local;
  },
  async getChats(arg, arg_2 = false) {
    const local = fn_351c3d01(arg);
    return imported_7
      .get(`/chats${local}${local ? "&" : "?"}manual_unread=1`, {
        skipErrorToast: arg_2,
      })
      .then(fn_1ec52cf7);
  },
  async getChat(arg) {
    const local = await imported_7.get(`/chats/${arg}?manual_unread=1`, {
      skipErrorToast: true,
    });
    if (!fn_a7c2ebaa(local) || local.chat_id !== arg) {
      throw Error("Invalid chat summary");
    }
    return local;
  },
  async setPinned(arg, arg_2) {
    await imported_7.patch(`/chats/${arg}/pin`, {
      is_pinned: arg_2,
    });
  },
  async setMuted(arg, arg_2) {
    await imported_7.patch(`/chats/${arg}/mute`, {
      is_muted: arg_2,
    });
  },
  async getMessages(arg, arg_2, arg_3) {
    return imported_7
      .get(
        `/chats/${arg}/messages${fn_351c3d01(arg_2)}`,
        arg_3 || arg_2?.skipErrorToast
          ? {
              ...(arg_3
                ? {
                    signal: arg_3,
                  }
                : {}),
              skipErrorToast: true,
            }
          : undefined,
      )
      .then(fn_6f9bae8e);
  },
  async getMessagesAround(arg, arg_2, arg_3 = 40, arg_4) {
    return imported_7
      .get(`/chats/${arg}/messages/around/${arg_2}?limit=${arg_3}`, arg_4)
      .then(fn_33cfc528);
  },
  async sendMessage(arg, arg_2, arg_3, arg_4, arg_5, arg_6, arg_7) {
    fn_79597e35(arg_5);
    const local = {
      ...(arg_7
        ? {
            client_message_id: arg_7,
          }
        : {}),
      text: arg_2,
      reply_to_id: arg_3 ?? null,
      ...(arg_4 && arg_4.length > 0
        ? {
            attachments: arg_4,
          }
        : {}),
      ...(arg_5 && arg_5.length > 0
        ? {
            entities: arg_5,
          }
        : {}),
    };
    return imported_7.post(`/chats/${arg}/messages`, local, {
      signal: arg_6,
      skipErrorToast: true,
    });
  },
  async sendMessageToUser(arg, arg_2, arg_3, arg_4, arg_5, arg_6) {
    fn_79597e35(arg_4);
    const local = {
      ...(arg_6
        ? {
            client_message_id: arg_6,
          }
        : {}),
      text: arg_2,
      ...(arg_3 && arg_3.length > 0
        ? {
            attachments: arg_3,
          }
        : {}),
      ...(arg_4 && arg_4.length > 0
        ? {
            entities: arg_4,
          }
        : {}),
    };
    return imported_7.post(`/users/${arg}/messages`, local, {
      signal: arg_5,
      skipErrorToast: true,
    });
  },
  async getChatMedia(arg, arg_2, arg_3) {
    const local = new URLSearchParams({
      category: String(arg_2),
    });
    if (arg_3?.before) {
      local.set("before", arg_3.before);
    }
    if (arg_3?.limit) {
      local.set("limit", String(arg_3.limit));
    }
    return imported_7.get(`/chats/${arg}/media?${local.toString()}`, {
      skipErrorToast: true,
    });
  },
  async getFileLinks(arg, arg_2) {
    return imported_7.post(
      `/chats/${arg}/file-links`,
      {
        file_ids: arg_2,
      },
      {
        skipErrorToast: true,
      },
    );
  },
  async editMessage(arg, arg_2, arg_3, arg_4, arg_5) {
    fn_79597e35(arg_5);
    const local = {
      text: arg_3,
    };
    if (arg_4 && arg_4.length > 0) {
      local.attachments = arg_4;
    }
    if (arg_5) {
      local.entities = arg_5;
    }
    return imported_7.patch(`/chats/${arg}/messages/${arg_2}`, local, {
      skipErrorToast: true,
    });
  },
  async deleteForMe(arg, arg_2) {
    const local = {
      message_ids: arg_2,
    };
    return imported_7.post(`/chats/${arg}/messages/delete-for-me`, local, {
      skipErrorToast: true,
    });
  },
  async deleteForAll(arg, arg_2) {
    const local = {
      message_ids: arg_2,
    };
    return imported_7.post(`/chats/${arg}/messages/delete-for-all`, local, {
      skipErrorToast: true,
    });
  },
  async forwardMessages(arg, arg_2, arg_3, arg_4) {
    const local = {
      ...(arg_4
        ? {
            client_message_ids: arg_4,
          }
        : {}),
      source_chat_id: arg_2,
      message_ids: arg_3,
    };
    return imported_7.post(`/chats/${arg}/messages/forward`, local, {
      skipErrorToast: true,
    });
  },
  async clearHistory(arg, arg_2 = false) {
    const local = arg_2
      ? `/chats/${arg}/clear-history-all`
      : `/chats/${arg}/clear-history`;
    return imported_7.post(local, undefined, {
      skipErrorToast: true,
    });
  },
  async markRead(arg, arg_2) {
    const local = {
      last_read_message: arg_2,
    };
    return imported_7.post(`/chats/${arg}/read`, local, {
      skipErrorToast: true,
    });
  },
  async sendTyping(arg, arg_2 = "typing", arg_3) {
    if (!arg || arg.startsWith("draft:")) {
      return;
    }
    const local = {
      type: arg_2,
    };
    if (arg_3 !== undefined && arg_2.startsWith("upload_")) {
      local.progress = Math.min(1, Math.max(0, arg_3));
    }
    await imported_7.post(`/chats/${arg}/action`, local, {
      skipErrorToast: true,
    });
  },
  async deleteChat(arg, arg_2) {
    return imported_7.post(
      `/chats/${arg}/delete`,
      {
        for_everyone: arg_2,
      },
      {
        skipErrorToast: true,
      },
    );
  },
  async getPresence(arg) {
    return imported_7.get(`/presence/${arg}`, {
      skipErrorToast: true,
    });
  },
  async getPresenceMany(arg) {
    return (
      await imported_7.post(
        "/presence",
        {
          user_ids: arg,
        },
        {
          skipErrorToast: true,
        },
      )
    ).presence;
  },
  async getUpdates(arg, arg_2) {
    const local = new URLSearchParams({
      since: String(arg),
    });
    local.set("capabilities", "chat_settings");
    local.set("manual_unread", "1");
    if (arg_2) {
      local.set("limit", String(arg_2));
    }
    return imported_7.get(`/updates?${local.toString()}`).then(fn_59b2683d);
  },
};
const local_b3952574 = imported_5(() => ({
  catalog: null,
  error: null,
}));
const local_a1e12a9e_23 = new Map();
const local_df3abb2a = (arg, arg_2) => `${arg}/${arg_2}`;
function fn_1f3e6437(arg, arg_2, arg_3) {
  local_3f76ebfb.setState((arg) => ({
    messagesByChat: {
      ...arg.messagesByChat,
      [arg]: (arg.messagesByChat[arg] ?? []).map((arg) => {
        if (arg.message_id === arg_2) {
          return arg_3(arg);
        }
        return arg;
      }),
    },
  }));
}
function fn_695ec5ca(arg) {
  const local = fn_eb3b765e();
  const local_2 = local_df3abb2a(arg.chat_id, arg.message_id);
  const local_3 = local_a1e12a9e_23.get(local_2);
  fn_1f3e6437(arg.chat_id, arg.message_id, (arg) => {
    const local = fn_3fbb0d23(local_3?.confirmed ?? arg, arg, local);
    if (local_3) {
      return (
        (local_3.confirmed = local),
        {
          ...arg,
          reaction_version: local.reaction_version,
          reactions: fn_0dbde437(local.reactions ?? [], local_3.desired),
        }
      );
    }
    return local;
  });
  local_a1e12a9e_22.applyReactions(arg, local);
}
function fn_45a55f03() {
  local_a1e12a9e_23.clear();
  local_b3952574.setState({
    catalog: null,
    error: null,
  });
}
const local_a1e12a9e_24 = new Map();
function fn_53be1ce4() {
  local_a1e12a9e_24.clear();
}
symbol_025(fn_53be1ce4);
function fn_15da0087(arg, arg_2, arg_3) {
  if (symbol_010(arg_3)) {
    for (local_a1e12a9e_24.delete(arg); local_a1e12a9e_24.size > 64;) {
      local_a1e12a9e_24.delete(local_a1e12a9e_24.keys().next().value);
    }
  }
}
function fn_4353d25c(arg) {
  const local = local_a1e12a9e_24.get(arg);
  if (local) {
    return {
      ...local,
    };
  }
}
const local_02752290 = imported_5(() => ({
  current: null,
}));
let local_657db3b7_3;
function fn_4e0b3e61() {
  clearTimeout(local_657db3b7_3);
  local_657db3b7_3 = undefined;
  local_02752290.setState({
    current: null,
  });
}
function fn_fade8b8c(arg, arg_2 = imported_9.now()) {
  try {
    const local = arg.split(".")[1];
    if (!local) {
      return false;
    }
    const local_2 = JSON.parse(
      atob(local.replace(/-/g, "+").replace(/_/g, "../site/index.html")),
    );
    return (
      typeof local_2.exp === "number" &&
      Number.isFinite(local_2.exp) &&
      local_2.exp * 1000 <= arg_2
    );
  } catch {
    return false;
  }
}
async function fn_581a057e(arg, arg_2, arg_3) {
  try {
    await arg();
  } catch {}
  if (arg_2()) {
    arg_3();
  }
}
function fn_1d69ca13(arg, arg_2 = Math.random()) {
  return Math.round(Math.min(arg, 30000) * (0.75 + arg_2 * 0.25));
}
class clazz_67519d81 {
  socket = null;
  token = null;
  listeners = new Set();
  stateListeners = new Set();
  pingTimer = null;
  reconnectTimer = null;
  reconnectDelay = 2000;
  manualClose = false;
  suspendedForLogout = false;
  incomingQueue = Promise.resolve();
  authRefresh = null;
  lastHeartbeatAt = 0;
  needsAuthRefresh = false;
  connectionTimer = null;
  lastPingAt = 0;
  constructor() {
    window.addEventListener("offline", () => {
      if (this.socket) {
        try {
          this.socket.close();
        } catch {}
      }
    });
    window.addEventListener("online", () => {
      if (!(!this.token || this.manualClose || this.suspendedForLogout)) {
        this.reconnectDelay = 2000;
        if (this.reconnectTimer) {
          clearTimeout(this.reconnectTimer);
          this.reconnectTimer = null;
        }
        this.connect();
      }
    });
    if (typeof document !== "undefined") {
      document.addEventListener("visibilitychange", () => {
        document.hidden ||
          !this.token ||
          this.manualClose ||
          this.suspendedForLogout ||
          (this.socket?.readyState === WebSocket.OPEN
            ? Date.now() - this.lastHeartbeatAt >= 15000
              ? this.restartConnection()
              : this.ping()
            : this.reconnectTimer || this.connect());
      });
    }
    this.setToken(imported_10());
    imported_11((arg) => this.setToken(arg));
  }
  setToken(arg) {
    const local = this.token !== arg;
    this.token = arg;
    if (!(!local && arg !== null)) {
      if (arg) {
        if (!this.suspendedForLogout) {
          if (this.reconnectTimer) {
            return;
          }
          if (this.socket) {
            this.restartConnection();
          } else {
            this.connect();
          }
        }
      } else {
        this.needsAuthRefresh = false;
        this.reconnectDelay = 2000;
        this.disconnect();
        this.suspendedForLogout = false;
      }
    }
  }
  addEventListener(arg) {
    this.listeners.add(arg);
    return () => {
      this.listeners.delete(arg);
    };
  }
  addStateListener(arg) {
    this.stateListeners.add(arg);
    return () => {
      this.stateListeners.delete(arg);
    };
  }
  get isConnected() {
    return this.socket?.readyState === WebSocket.OPEN;
  }
  connect() {
    if (
      !this.token ||
      this.suspendedForLogout ||
      (this.socket &&
        (this.socket.readyState === WebSocket.OPEN ||
          this.socket.readyState === WebSocket.CONNECTING))
    ) {
      return;
    }
    this.manualClose = false;
    if (fn_fade8b8c(this.token)) {
      this.refreshSocketAuth();
      return;
    }
    const local = `${window.location.protocol === "./anniversary-replay.js" ? "wss:" : "ws:"}//${window.location.host}${imported_12}/ws?capabilities=chat_settings_v2`;
    const local_2 = new WebSocket(local, [
      "itd.messenger.v1",
      `bearer.${this.token}`,
    ]);
    this.socket = local_2;
    this.connectionTimer = setTimeout(() => {
      this.connectionTimer = null;
      if (!(
        this.socket !== local_2 || local_2.readyState !== WebSocket.CONNECTING
      )) {
        this.disconnect();
        this.manualClose = false;
        this.scheduleReconnect();
      }
    }, 10000);
    local_2.addEventListener("open", () => {
      if (this.socket === local_2) {
        this.clearConnectionTimer();
        this.notifyState(true);
        this.lastHeartbeatAt = Date.now();
        this.startPing();
      }
    });
    local_2.addEventListener("message", (arg) => {
      this.incomingQueue = this.incomingQueue
        .then(async () => {
          if (this.socket !== local_2) {
            return;
          }
          const local =
            typeof arg.data === "string"
              ? arg.data
              : arg.data instanceof Blob
                ? await arg.data.text()
                : arg.data instanceof ArrayBuffer
                  ? new TextDecoder().decode(arg.data)
                  : "";
          if (
            !(this.socket !== local_2 || !local) &&
            ((this.lastHeartbeatAt = Date.now()), local !== "pong")
          ) {
            try {
              const local = fn_2dca9dbd(local);
              for (const local of this.listeners) {
                local(local);
              }
              this.reconnectDelay = 2000;
            } catch {
              this.disconnect();
              this.manualClose = false;
              this.scheduleReconnect();
            }
          }
        })
        .catch(() => {});
    });
    local_2.addEventListener("close", (arg) => {
      if (this.socket === local_2) {
        this.clearConnectionTimer();
        this.stopPing();
        this.notifyState(false);
        this.socket = null;
        if (!this.manualClose && this.token) {
          if (arg.code === 4001 || arg.code === 4003) {
            this.needsAuthRefresh = true;
          }
          this.scheduleReconnect();
        }
      }
    });
    local_2.addEventListener("error", () => {});
  }
  disconnect() {
    const local =
      !this.manualClose || this.socket !== null || this.reconnectTimer !== null;
    this.manualClose = true;
    this.stopPing();
    this.clearConnectionTimer();
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.socket) {
      try {
        this.socket.close();
      } catch {}
      this.socket = null;
    }
    if (local) {
      this.notifyState(false);
    }
  }
  restartConnection() {
    const local = this.socket;
    this.socket = null;
    this.stopPing();
    this.clearConnectionTimer();
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (local) {
      try {
        local.close();
      } catch {}
    }
    this.notifyState(false);
    this.connect();
  }
  disconnectForLogout() {
    this.suspendedForLogout = true;
    this.disconnect();
  }
  scheduleReconnect() {
    if (this.reconnectTimer) {
      return;
    }
    const local = Math.min(this.reconnectDelay, 30000);
    const local_2 = fn_1d69ca13(local);
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      this.reconnectDelay = Math.min(local * 2, 30000);
      if (this.needsAuthRefresh) {
        this.needsAuthRefresh = false;
        this.refreshSocketAuth();
      } else {
        this.connect();
      }
    }, local_2);
  }
  refreshSocketAuth() {
    if (
      this.authRefresh ||
      !this.token ||
      this.manualClose ||
      this.suspendedForLogout
    ) {
      return;
    }
    const local = this.token;
    this.authRefresh = fn_581a057e(
      imported_13,
      () =>
        this.token === local && !this.manualClose && !this.suspendedForLogout,
      () => this.scheduleReconnect(),
    ).finally(() => {
      this.authRefresh = null;
    });
  }
  startPing() {
    this.stopPing();
    this.lastPingAt = Date.now();
    this.pingTimer = setInterval(() => {
      if (this.socket?.readyState === WebSocket.OPEN) {
        const local = typeof document !== "undefined" && document.hidden;
        if (Date.now() - this.lastHeartbeatAt >= (local ? 75000 : 15000)) {
          this.disconnect();
          this.manualClose = false;
          this.scheduleReconnect();
          return;
        }
        if (Date.now() - this.lastPingAt >= (local ? 30000 : 5000)) {
          this.ping();
        }
      }
    }, 5000);
  }
  ping() {
    if (this.socket?.readyState === WebSocket.OPEN) {
      try {
        this.socket.send("ping");
        this.lastPingAt = Date.now();
      } catch {
        this.restartConnection();
      }
    }
  }
  clearConnectionTimer() {
    if (this.connectionTimer !== null) {
      clearTimeout(this.connectionTimer);
    }
    this.connectionTimer = null;
  }
  stopPing() {
    if (this.pingTimer) {
      clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
  }
  notifyState(arg) {
    for (const local of this.stateListeners) {
      try {
        local(arg);
      } catch {}
    }
  }
}
const local_a1e12a9e_25 = new clazz_67519d81();
const local_a1e12a9e_26 = new Map();
const local_a1e12a9e_27 = new Map();
function fn_ec17d101(arg, arg_2, arg_3, arg_4) {
  if (!arg || !arg_2 || !arg_3 || arg_3 <= 0) {
    return;
  }
  const local = local_a1e12a9e_26.get(arg);
  const local_2 = Date.now() + arg_3 * 1000;
  local_a1e12a9e_26.set(arg, {
    url: arg_2,
    thumbUrl: arg_4 ?? null,
    expiresAt:
      local?.url === arg_2 && symbol_010(local.session)
        ? Math.min(local.expiresAt, local_2)
        : local_2,
    session: symbol_013(),
  });
}
function fn_c42bf40b(arg) {
  if (arg) {
    for (const local of arg) {
      fn_ec17d101(local.fileId, local.url, local.expiresIn, local.thumbUrl);
    }
  }
}
const local_a1e12a9e_28 = new Map();
function fn_dd361145() {
  local_a1e12a9e_26.clear();
  local_a1e12a9e_27.clear();
  for (const local of local_a1e12a9e_28.values()) {
    if (local.timer !== null) {
      clearTimeout(local.timer);
    }
    local.resolve(new Map());
  }
  local_a1e12a9e_28.clear();
}
const local_a1e12a9e_29 = new Map();
const local_a1e12a9e_30 = new Map();
function fn_0502dfa0() {
  for (const local of local_a1e12a9e_29.values()) {
    URL.revokeObjectURL(local.blobUrl);
  }
  local_a1e12a9e_29.clear();
  for (const local of local_a1e12a9e_30.values()) {
    local.controller.abort();
  }
  local_a1e12a9e_30.clear();
}
const local_5f143b30 = "itd-filebox-v2";
async function fn_7fce17c4() {
  try {
    await caches.delete(local_5f143b30);
  } catch {}
  await new Promise((arg) => {
    try {
      const local = indexedDB.deleteDatabase("itd-filebox");
      local.onsuccess = () => arg();
      local.onerror = () => arg();
      local.onblocked = () => arg();
    } catch {
      arg();
    }
  });
}
class clazz_eb8f064b {
  chats = new Map();
  reserve(arg, arg_2) {
    let local;
    let local_2;
    const local_3 = new Promise((arg, arg_2) => {
      local = arg;
      local_2 = arg_2;
    });
    local_3.catch(() => {});
    const local_4 = this.chats.get(arg) ?? [];
    this.chats.set(arg, local_4);
    let local_5 = false;
    const local_6 = () => {
      if (local_5) {
        return;
      }
      local_5 = true;
      arg_2.removeEventListener("abort", local_7);
      const local = local_4.indexOf(local_8);
      if (local >= 0) {
        local_4.splice(local, 1);
      }
      if (local_4.length) {
        if (local === 0) {
          local_4[0].resolve();
        }
      } else {
        this.chats.delete(arg);
      }
    };
    const local_7 = () => {
      local_2(new DOMException("Send cancelled", "AbortError"));
      if (local_4[0] !== local_8) {
        local_6();
      }
    };
    const local_8 = {
      resolve: local,
      reject: local_2,
      release: local_6,
    };
    local_4.push(local_8);
    arg_2.addEventListener("abort", local_7, {
      once: true,
    });
    if (arg_2.aborted) {
      local_7();
      local_6();
    } else if (local_4[0] === local_8) {
      local();
    }
    return {
      ready: local_3,
      release: local_6,
    };
  }
}
const local_a1e12a9e_31 = new clazz_eb8f064b();
function fn_299c4ad8(arg, arg_2, arg_3 = false) {
  if (arg_2.aborted) {
    return Promise.reject(new DOMException("Send cancelled", "AbortError"));
  }
  return new Promise((arg, arg_2) => {
    const local = () => {
      clearTimeout(local_5);
      arg_2.removeEventListener("abort", local_3);
      if (typeof window !== "undefined") {
        window.removeEventListener("online", local_4);
      }
    };
    const local_2 = () => {
      local();
      arg();
    };
    const local_3 = () => {
      local();
      arg_2(new DOMException("Send cancelled", "AbortError"));
    };
    const local_4 = () => {
      if (arg_3) {
        local_2();
      }
    };
    const local_5 = setTimeout(local_2, arg);
    arg_2.addEventListener("abort", local_3, {
      once: true,
    });
    if (arg_3 && typeof window !== "undefined") {
      window.addEventListener("online", local_4);
    }
  });
}
async function fn_22d5e374(arg, arg_2) {
  let local = 0;
  let local_2 = 0;
  while (true) {
    if (arg_2.aborted) {
      throw new DOMException("Send cancelled", "AbortError");
    }
    try {
      return await arg();
    } catch (error) {
      if (
        arg_2.aborted ||
        (error instanceof Error && error.name === "AbortError")
      ) {
        throw error;
      }
      const local = error;
      const local_2 =
        typeof navigator !== "undefined" && navigator.onLine === false;
      const local_3 =
        local.status === 0 ||
        local.code === "NETWORK_ERROR" ||
        local.code === "TIMEOUT" ||
        error instanceof TypeError;
      if (
        !(
          local.status === 429 ||
          (local.status !== undefined &&
            local.status >= 500 &&
            local.status <= 599) ||
          local_3
        ) ||
        ++local >= 6
      ) {
        throw error;
      }
      if (local_2 && local_3) {
        await fn_299c4ad8(120000, arg_2, true);
        if (typeof navigator !== "undefined" && navigator.onLine === false) {
          throw error;
        }
        continue;
      }
      const local_4 =
        local.status === 429
          ? Math.max(1000, (local.retryAfterSeconds ?? 2) * 1000) + 50
          : Math.min(500 * 2 ** (local - 1), 8000);
      if (!Number.isFinite(local_4) || local_2 + local_4 > 120000) {
        throw error;
      }
      local_2 += local_4;
      await fn_299c4ad8(local_4, arg_2);
    }
  }
}
const local_a1e12a9e_32 = new WeakMap();
function fn_bcc2c9a5(arg) {
  const local = local_a1e12a9e_32.get(arg);
  if (local) {
    return local;
  }
  if (
    !arg.size ||
    !/^(image|video)\//.test(arg.type) ||
    typeof document === "undefined"
  ) {
    return Promise.resolve(null);
  }
  const local_2 = new Promise((arg) => {
    const local = arg.type.startsWith("video/");
    const local_2 = document.createElement(local ? "video" : "img");
    const local_3 = URL.createObjectURL(arg);
    let local_4 = false;
    const local_5 = (arg) => {
      if (!local_4) {
        local_4 = true;
        clearTimeout(local_7);
        local_2.onload = null;
        local_2.onerror = null;
        if (local_2 instanceof HTMLVideoElement) {
          local_2.onloadedmetadata = null;
          local_2.removeAttribute("src");
          local_2.load();
        }
        URL.revokeObjectURL(local_3);
        arg(arg);
      }
    };
    const local_6 = () => {
      const local =
        local_2 instanceof HTMLVideoElement
          ? local_2.videoWidth
          : local_2.naturalWidth;
      const local_2 =
        local_2 instanceof HTMLVideoElement
          ? local_2.videoHeight
          : local_2.naturalHeight;
      local_5(
        local > 0 && local_2 > 0
          ? {
              width: local,
              height: local_2,
            }
          : null,
      );
    };
    const local_7 = setTimeout(() => local_5(null), 3000);
    local_2.onerror = () => local_5(null);
    if (local_2 instanceof HTMLVideoElement) {
      local_2.preload = "metadata";
      local_2.muted = true;
      local_2.playsInline = true;
      local_2.onloadedmetadata = local_6;
    } else {
      local_2.onload = local_6;
    }
    local_2.src = local_3;
  });
  local_a1e12a9e_32.set(arg, local_2);
  return local_2;
}
function fn_61064904(arg) {
  return arg.split(";")[0].trim();
}
async function fn_35a25be9(arg, arg_2, arg_3, arg_4) {
  const local = new AbortController();
  const local_2 = () => local.abort(arg_4.reason);
  if (arg_4.aborted) {
    local_2();
  } else {
    arg_4.addEventListener("abort", local_2, {
      once: true,
    });
  }
  let local_3 = 0;
  let local_4;
  let local_5 = false;
  const local_6 = async () => {
    while (local_3 < arg && !local.signal.aborted) {
      const local = local_3++;
      if (!arg_2.has(local)) {
        try {
          arg_2.set(local, await arg_3(local, local.signal));
        } catch (error) {
          if (!local_5) {
            local_4 = error;
            local_5 = true;
          }
          local.abort();
        }
      }
    }
  };
  try {
    await Promise.allSettled(
      Array.from(
        {
          length: Math.min(2, arg),
        },
        local_6,
      ),
    );
    if (local_5) {
      throw local_4;
    }
    if (arg_4.aborted) {
      throw new DOMException("Upload cancelled", "AbortError");
    }
    return Array.from(
      {
        length: arg,
      },
      (arg, arg_2) => {
        const local = arg_2.get(arg_2);
        if (!local) {
          throw new Error("Incomplete upload batch");
        }
        return local;
      },
    );
  } finally {
    arg_4.removeEventListener("abort", local_2);
  }
}
function fn_3f7fc198(arg, arg_2, arg_3) {
  if (arg > 100 || arg_2 > 100) {
    throw new Error(`${arg}x${arg_2} doesn't fit in 100x100`);
  }
  const {
    PI: local,
    round: local_2,
    max: local_3,
    cos: local_4,
    abs: local_5,
  } = Math;
  let local_6 = 0;
  let local_7 = 0;
  let local_8 = 0;
  let local_9 = 0;
  for (let local = 0, local_2 = 0; local < arg * arg_2; local++, local_2 += 4) {
    const local = arg_3[local_2 + 3] / 255;
    local_6 += (local / 255) * arg_3[local_2];
    local_7 += (local / 255) * arg_3[local_2 + 1];
    local_8 += (local / 255) * arg_3[local_2 + 2];
    local_9 += local;
  }
  if (local_9 > 0) {
    local_6 /= local_9;
    local_7 /= local_9;
    local_8 /= local_9;
  }
  const local_10 = local_9 < arg * arg_2;
  const local_11 = local_10 ? 5 : 7;
  const local_12 = local_3(1, local_2((local_11 * arg) / local_3(arg, arg_2)));
  const local_13 = local_3(
    1,
    local_2((local_11 * arg_2) / local_3(arg, arg_2)),
  );
  const local_14 = [];
  const local_15 = [];
  const local_16 = [];
  const local_17 = [];
  for (let local = 0, local_2 = 0; local < arg * arg_2; local++, local_2 += 4) {
    const local = arg_3[local_2 + 3] / 255;
    const local_2 = local_6 * (1 - local) + (local / 255) * arg_3[local_2];
    const local_3 = local_7 * (1 - local) + (local / 255) * arg_3[local_2 + 1];
    const local_4 = local_8 * (1 - local) + (local / 255) * arg_3[local_2 + 2];
    local_14[local] = (local_2 + local_3 + local_4) / 3;
    local_15[local] = (local_2 + local_3) / 2 - local_4;
    local_16[local] = local_2 - local_3;
    local_17[local] = local;
  }
  const local_18 = (arg, arg_2, arg_3) => {
    let local = 0;
    let local_2 = 0;
    const local_3 = [];
    const local_4 = [];
    for (let local = 0; local < arg_3; local++) {
      for (let local = 0; local * arg_3 < arg_2 * (arg_3 - local); local++) {
        let local = 0;
        for (let local = 0; local < arg; local++) {
          local_4[local] = local_4((local / arg) * local * (local + 0.5));
        }
        for (let local = 0; local < arg_2; local++) {
          for (
            let local = 0,
              local_2 = local_4((local / arg_2) * local * (local + 0.5));
            local < arg;
            local++
          ) {
            local += arg[local + local * arg] * local_4[local] * local_2;
          }
        }
        local /= arg * arg_2;
        if (local || local) {
          local_3.push(local);
          local_2 = local_3(local_2, local_5(local));
        } else {
          local = local;
        }
      }
    }
    if (local_2) {
      for (let local = 0; local < local_3.length; local++) {
        local_3[local] = 0.5 + (0.5 / local_2) * local_3[local];
      }
    }
    return [local, local_3, local_2];
  };
  const [local_19, local_20, local_21] = local_18(
    local_14,
    local_3(3, local_12),
    local_3(3, local_13),
  );
  const [local_22, local_23, local_24] = local_18(local_15, 3, 3);
  const [local_25, local_26, local_27] = local_18(local_16, 3, 3);
  const [local_28, local_29, local_30] = local_10
    ? local_18(local_17, 5, 5)
    : [0, [], 0];
  const local_31 = arg > arg_2;
  const local_32 =
    local_2(63 * local_19) |
    (local_2(31.5 + 31.5 * local_22) << 6) |
    (local_2(31.5 + 31.5 * local_25) << 12) |
    (local_2(31 * local_21) << 18) |
    ((local_10 ? 1 : 0) << 23);
  const local_33 =
    (local_31 ? local_13 : local_12) |
    (local_2(63 * local_24) << 3) |
    (local_2(63 * local_27) << 9) |
    ((local_31 ? 1 : 0) << 15);
  const local_34 = [
    local_32 & 255,
    (local_32 >> 8) & 255,
    local_32 >> 16,
    local_33 & 255,
    local_33 >> 8,
  ];
  const local_35 = local_10 ? 6 : 5;
  let local_36 = 0;
  if (local_10) {
    local_34.push(local_2(15 * local_28) | (local_2(15 * local_30) << 4));
  }
  for (const local of local_10
    ? [local_20, local_23, local_26, local_29]
    : [local_20, local_23, local_26]) {
    for (const local of local) {
      local_34[local_35 + (local_36 >> 1)] =
        local_34[local_35 + (local_36 >> 1)] |
        0 |
        (local_2(15 * local) << ((local_36++ & 1) << 2));
    }
  }
  return new Uint8Array(local_34);
}
class clazz_313ee97d extends Error {
  constructor() {
    super("Браузер не поддерживает это изображение. Прикрепите его как файл");
    this.name = "UnsupportedImageError";
  }
}
const local_f06debfc_33 = 1920;
const local_f06debfc_34 = 0.7;
const local_f06debfc_35 = 320;
const local_f06debfc_36 = 0.7;
const local_f06debfc_37 = 100;
const local_f06debfc_38 = 640;
const local_f06debfc_39 = 8000;
async function fn_fd6bd76d(arg) {
  const local = arg.type;
  if (local.startsWith("image/")) {
    try {
      return await fn_3d084fc1(arg);
    } catch {
      throw new clazz_313ee97d();
    }
  }
  try {
    if (local.startsWith("video/")) {
      return await fn_1be9acce(arg);
    }
    if (local.startsWith("audio/")) {
      return await fn_44e9cf4d(arg);
    }
  } catch {}
  return {
    file: arg,
    mime: local || "application/octet-stream",
  };
}
async function fn_3d084fc1(arg) {
  const local = await fn_73cdc00f(arg);
  const { thumb: local_2, thumbhash: local_3 } = await fn_22bd99f5(
    local.canvas,
  );
  if (arg.type === "image/gif") {
    return {
      file: arg,
      mime: arg.type,
      width: local.width,
      height: local.height,
      thumb: local_2,
      thumbhash: local_3,
    };
  }
  const local_4 = fn_d3e221c4(local.canvas, local_f06debfc_33);
  const local_5 = await fn_bf92a920(local_4, local_f06debfc_34);
  return {
    file: new File([local_5], fn_7d6af14e(arg.name, "jpg"), {
      type: "image/jpeg",
    }),
    mime: "image/jpeg",
    width: local_4.width,
    height: local_4.height,
    thumb: local_2,
    thumbhash: local_3,
  };
}
async function fn_1be9acce(arg) {
  const local = URL.createObjectURL(arg);
  try {
    const local = document.createElement("video");
    local.preload = "auto";
    local.muted = true;
    local.playsInline = true;
    local.src = local;
    await fn_cedc7e36(
      new Promise((arg, arg_2) => {
        local.addEventListener("loadedmetadata", () => arg(), {
          once: true,
        });
        local.addEventListener(
          "error",
          () => arg_2(new Error("video metadata failed")),
          {
            once: true,
          },
        );
      }),
    );
    const local_2 = local.videoWidth || undefined;
    const local_3 = local.videoHeight || undefined;
    const local_4 =
      isFinite(local.duration) && local.duration > 0
        ? Math.round(local.duration * 1000)
        : undefined;
    let local_5;
    let local_6;
    try {
      await fn_cedc7e36(
        new Promise((arg, arg_2) => {
          local.addEventListener("seeked", () => arg(), {
            once: true,
          });
          local.addEventListener(
            "error",
            () => arg_2(new Error("video seek failed")),
            {
              once: true,
            },
          );
          local.currentTime = Math.min(
            0.1,
            Math.max(0, (local.duration || 0) / 2),
          );
        }),
      );
      const local = fn_d3e221c4(local, local_f06debfc_38);
      const local_2 = await fn_22bd99f5(local);
      local_5 = local_2.thumb;
      local_6 = local_2.thumbhash;
    } catch {}
    return {
      file: arg,
      mime: arg.type,
      width: local_2,
      height: local_3,
      durationMs: local_4,
      thumb: local_5,
      thumbhash: local_6,
    };
  } finally {
    URL.revokeObjectURL(local);
  }
}
async function fn_44e9cf4d(arg) {
  const local = URL.createObjectURL(arg);
  try {
    const local = new Audio();
    local.preload = "metadata";
    local.src = local;
    await fn_cedc7e36(
      new Promise((arg, arg_2) => {
        local.addEventListener("loadedmetadata", () => arg(), {
          once: true,
        });
        local.addEventListener(
          "error",
          () => arg_2(new Error("audio metadata failed")),
          {
            once: true,
          },
        );
      }),
    );
    const local_2 =
      isFinite(local.duration) && local.duration > 0
        ? Math.round(local.duration * 1000)
        : undefined;
    return {
      file: arg,
      mime: arg.type,
      durationMs: local_2,
    };
  } finally {
    URL.revokeObjectURL(local);
  }
}
async function fn_73cdc00f(arg) {
  let local;
  try {
    local = await createImageBitmap(arg, {
      imageOrientation: "from-image",
    });
  } catch {
    local = await fn_cedc7e36(
      new Promise((arg, arg_2) => {
        const local = URL.createObjectURL(arg);
        const local_2 = new Image();
        local_2.onload = () => {
          URL.revokeObjectURL(local);
          arg(local_2);
        };
        local_2.onerror = () => {
          URL.revokeObjectURL(local);
          arg_2(new Error("image decode failed"));
        };
        local_2.src = local;
      }),
    );
  }
  const local_2 = fn_d3e221c4(local, Number.POSITIVE_INFINITY);
  if ("close" in local) {
    local.close();
  }
  return {
    canvas: local_2,
    width: local_2.width,
    height: local_2.height,
  };
}
function fn_a38709a3(arg) {
  if (arg instanceof HTMLVideoElement) {
    return {
      w: arg.videoWidth,
      h: arg.videoHeight,
    };
  }
  if (arg instanceof HTMLImageElement) {
    return {
      w: arg.naturalWidth,
      h: arg.naturalHeight,
    };
  }
  return {
    w: arg.width,
    h: arg.height,
  };
}
function fn_d3e221c4(arg, arg_2) {
  const { w: local, h: local_2 } = fn_a38709a3(arg);
  if (local <= 0 || local_2 <= 0) {
    throw new Error("empty media source");
  }
  const local_3 = Math.min(1, arg_2 / Math.max(local, local_2));
  const local_4 = document.createElement("canvas");
  local_4.width = Math.max(1, Math.round(local * local_3));
  local_4.height = Math.max(1, Math.round(local_2 * local_3));
  const local_5 = local_4.getContext("2d");
  if (!local_5) {
    throw new Error("canvas 2d unavailable");
  }
  local_5.fillStyle = "#fff";
  local_5.fillRect(0, 0, local_4.width, local_4.height);
  local_5.drawImage(arg, 0, 0, local_4.width, local_4.height);
  return local_4;
}
async function fn_22bd99f5(arg) {
  try {
    const local = fn_d3e221c4(arg, local_f06debfc_35);
    const local_2 = await fn_bf92a920(local, local_f06debfc_36);
    const local_3 = {
      bytes: await fn_97f5d543(local_2),
      width: local.width,
      height: local.height,
    };
    let local_4;
    try {
      const local = fn_d3e221c4(local, local_f06debfc_37);
      const local_2 = local.getContext("2d", {
        willReadFrequently: true,
      });
      if (local_2) {
        const local = local_2.getImageData(0, 0, local.width, local.height);
        local_4 = fn_93d00661(
          fn_3f7fc198(local.width, local.height, local.data),
        );
      }
    } catch {}
    return {
      thumb: local_3,
      thumbhash: local_4,
    };
  } catch {
    return {};
  }
}
function fn_bf92a920(arg, arg_2) {
  return new Promise((arg, arg_2) => {
    arg.toBlob(
      (arg) => {
        if (arg) {
          return arg(arg);
        }
        return arg_2(new Error("jpeg encode failed"));
      },
      "image/jpeg",
      arg_2,
    );
  });
}
async function fn_97f5d543(arg) {
  return fn_93d00661(new Uint8Array(await arg.arrayBuffer()));
}
function fn_93d00661(arg) {
  let local = "";
  for (let local = 0; local < arg.length; local += 32768) {
    local += String.fromCharCode(...arg.subarray(local, local + 32768));
  }
  return btoa(local);
}
function fn_7d6af14e(arg, arg_2) {
  const local = arg.lastIndexOf(".");
  return `${local > 0 ? arg.slice(0, local) : arg}.${arg_2}`;
}
function fn_cedc7e36(arg, arg_2 = local_f06debfc_39) {
  return new Promise((arg, arg_2) => {
    const local = window.setTimeout(
      () => arg_2(new Error("media prepare timeout")),
      arg_2,
    );
    arg.then(
      (arg) => {
        clearTimeout(local);
        arg(arg);
      },
      (arg) => {
        clearTimeout(local);
        arg_2(arg);
      },
    );
  });
}
const local_a1e12a9e_33 = new Map();
function fn_acf56168(arg, arg_2, arg_3) {
  const local = Date.now();
  if (local - (local_a1e12a9e_33.get(arg) ?? 0) < 1000) {
    return;
  }
  local_a1e12a9e_33.set(arg, local);
  const local_2 = arg_2.startsWith("image/")
    ? "upload_photo"
    : arg_2.startsWith("video/")
      ? "upload_video"
      : arg_2.startsWith("audio/")
        ? "upload_voice"
        : "upload_document";
  local_e3e2a477.sendTyping(arg, local_2, arg_3).catch(() => {});
}
function fn_4726953b(arg, arg_2) {
  const local = arg_2?.status;
  console.error(`[send] ${arg} провалилась`, {
    status: local ?? "(нет — транспорт/сеть)",
    code: arg_2?.code,
    reason: String(arg_2?.message ?? arg_2),
    error: arg_2,
  });
}
function fn_43ec1f7a(arg) {
  if (!imported_16(arg)) {
    return null;
  }
  const local = [arg.code, arg.message].map((arg) =>
    String(arg || "").toLowerCase(),
  );
  if (local.some((arg) => arg === "nuksta_required")) {
    return "nuksta_required";
  }
  if (local.some((arg) => arg === "subscription_unavailable")) {
    return "subscription_unavailable";
  }
  return null;
}
let local_0a9fda83_5 = null;
const local_a1e12a9e_34 = new Set();
function fn_f5b4f06f_3(arg) {
  local_a1e12a9e_34.add(arg);
  return () => {
    local_a1e12a9e_34.delete(arg);
  };
}
function fn_bfdfb097(arg, arg_2) {
  if (!imported_16(arg)) {
    return arg_2;
  }
  const local = imported_17(arg.code, arg.message || arg_2);
  if (/[А-Яа-яЁё]/.test(local)) {
    return local;
  }
  return arg_2;
}
function fn_3a126ebd() {
  return `tmp_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}
function fn_a49ed2e6(arg) {
  return `draft:${arg}`;
}
async function fn_8de2abec(arg, arg_2) {
  const local = await Promise.all(arg_2.map(fn_bcc2c9a5));
  return arg_2.map((arg, arg_2) => ({
    fileId: `local_${arg}_${arg.name}_${arg.size}`,
    url:
      arg.type.startsWith("image/") ||
      arg.type.startsWith("video/") ||
      arg.type.startsWith("audio/")
        ? URL.createObjectURL(arg)
        : "",
    filename: arg.name,
    mime: arg.type || "application/octet-stream",
    sizePlain: arg.size,
    width: local[arg_2]?.width ?? null,
    height: local[arg_2]?.height ?? null,
    durationMs: null,
    thumbhash: null,
    waveform: null,
    _uploadProgress: 0,
  }));
}
function fn_2682f3bd(arg, arg_2) {
  if (arg && !Number.isNaN(new Date(arg).getTime())) {
    return arg;
  }
  return arg_2;
}
function fn_dde311a9(arg, arg_2) {
  return arg.map((arg, arg_2) => ({
    ...arg,
    fileId: arg.fileId.startsWith("local_")
      ? (arg_2?.[arg_2] ?? arg.fileId)
      : arg.fileId,
    url: arg.url.startsWith("blob:") ? "" : arg.url,
    _uploadProgress: undefined,
  }));
}
function fn_b460a123(arg, arg_2, arg_3, arg_4, arg_5) {
  fn_c42bf40b(arg_4.attachments);
  local_3f76ebfb.setState((arg) => {
    const local = (arg.messagesByChat[arg_2] ?? []).find(
      (arg) => arg._tempId === arg_3,
    );
    const local_2 = fn_eb3b765e();
    const local_3 = fn_2682f3bd(
      arg_4.created_at,
      local?.created_at ?? new Date(0).toISOString(),
    );
    const local_4 =
      arg_4.attachments && arg_4.attachments.length > 0
        ? arg_4.attachments
        : (local?.attachments ?? []).map((arg) => ({
            ...arg,
            _uploadProgress: undefined,
          }));
    const local_5 = {
      message_id: arg_4.message_id,
      sender_id: local?.sender_id ?? local_2 ?? "",
      text: local?.text ?? null,
      attachments: local_4,
      reply_to: null,
      forwarded_from_msg: null,
      forwarded_from_chat: null,
      edited_at: null,
      is_deleted: false,
      created_at: local_3,
      client_message_id: local?.client_message_id,
      _clientKey: local?._clientKey ?? arg_3,
    };
    local_a1e12a9e_22.noteHeadPage(
      arg_4.chat_id,
      [
        {
          ...local_5,
          attachments: fn_dde311a9(local_4, arg_5),
        },
      ],
      true,
    );
    const local_6 = {
      ...arg.messagesByChat,
    };
    delete local_6[arg_2];
    let local_7 = arg.messagesStatus;
    const local_8 = local_6[arg_4.chat_id] ?? [];
    local_6[arg_4.chat_id] = [
      local_5,
      ...local_8.filter(
        (arg) => arg.message_id !== arg_4.message_id && arg._tempId !== arg_3,
      ),
    ];
    local_7 = {
      ...arg.messagesStatus,
      [arg_4.chat_id]: "ready",
    };
    const local_9 = arg.chats.some((arg) => arg.chat_id === arg_4.chat_id);
    const local_10 = arg.draftUser;
    const local_11 = local_9
      ? fn_9cf07446(
          arg.chats.map((arg) => {
            if (arg.chat_id === arg_4.chat_id) {
              return fn_d8537a0c(arg, fn_98aefae3(local_5));
            }
            return arg;
          }),
        )
      : [
          {
            chat_id: arg_4.chat_id,
            chat_type: 0,
            other_user_id: arg,
            title: local_10?.name ?? null,
            avatar: local_10?.avatar ?? local_10?.avatarEmoji ?? null,
            last_message: fn_98aefae3(local_5),
            other_read_message_id: null,
            unread_count: 0,
            is_pinned: false,
            is_muted: false,
          },
          ...arg.chats,
        ];
    return {
      messagesByChat: local_6,
      messagesStatus: local_7,
      chats: local_11,
      ...(local_10?.id === arg
        ? {
            confirmedDraft: {
              peerId: arg,
              chatId: arg_4.chat_id,
            },
          }
        : {}),
    };
  });
}
function fn_9594df85(arg, arg_2) {
  if (!arg_2) {
    return null;
  }
  const local = (local_3f76ebfb.getState().messagesByChat[arg] ?? []).find(
    (arg) => arg.message_id === arg_2,
  );
  if (local) {
    return {
      message_id: local.message_id,
      sender_id: local.sender_id,
      text: local.text,
    };
  }
  return null;
}
function fn_302b1c5f(arg, arg_2, arg_3, arg_4) {
  fn_c42bf40b(arg_3.attachments);
  local_3f76ebfb.setState((arg) => {
    const local = arg.messagesByChat[arg] ?? [];
    const local_2 = local.find((arg) => arg._tempId === arg_2);
    if (local_2) {
      local_a1e12a9e_22.upsertMessages(arg, [
        {
          ...local_2,
          message_id: arg_3.message_id,
          created_at:
            arg_3.created_at &&
            !Number.isNaN(new Date(arg_3.created_at).getTime())
              ? arg_3.created_at
              : local_2.created_at,
          attachments: fn_dde311a9(local_2.attachments, arg_4),
          _sendStatus: undefined,
          _tempId: undefined,
        },
      ]);
    }
    const local_3 = local.some(
      (arg) => arg._tempId !== arg_2 && arg.message_id === arg_3.message_id,
    )
      ? local.filter((arg) => arg._tempId !== arg_2)
      : local.map((arg) => {
          if (arg._tempId === arg_2) {
            return {
              ...arg,
              message_id: arg_3.message_id,
              created_at:
                arg_3.created_at &&
                !Number.isNaN(new Date(arg_3.created_at).getTime())
                  ? arg_3.created_at
                  : arg.created_at,
              _sendStatus: undefined,
              _tempId: undefined,
              attachments: arg.attachments.map((arg, arg_2) => {
                const local = arg_4?.[arg_2] ?? arg.fileId;
                const local_2 = arg_3.attachments?.find(
                  (arg) => arg.fileId === local,
                );
                return {
                  ...arg,
                  ...local_2,
                  fileId: local,
                  url: arg.url.startsWith("blob:")
                    ? arg.url
                    : (local_2?.url ?? arg.url),
                  _uploadProgress: undefined,
                };
              }),
            };
          }
          return arg;
        });
    const local_4 = local_3.find((arg) => arg.message_id === arg_3.message_id);
    const local_5 = local_4
      ? fn_9cf07446(
          arg.chats.map((arg) => {
            if (arg.chat_id === arg && arg.last_message?.id === arg_2) {
              return fn_d8537a0c(arg, fn_98aefae3(local_4));
            }
            return arg;
          }),
        )
      : arg.chats;
    const local_6 = local_5.find((arg) => arg.chat_id === arg);
    if (local_6) {
      local_a1e12a9e_22.upsertChats([local_6]);
    }
    return {
      messagesByChat: {
        ...arg.messagesByChat,
        [arg]: local_3,
      },
      chats: local_5,
    };
  });
}
const local_a1e12a9e_35 = new Map();
const local_a1e12a9e_36 = new Map();
const local_a1e12a9e_37 = new Set();
const local_a1e12a9e_38 = new Map();
function fn_56409e44(arg, arg_2, arg_3) {
  const local = fn_a49ed2e6(arg);
  for (const [local, local_2] of local_a1e12a9e_36) {
    if (!(
      local === arg_3 ||
      local_2.target.kind !== "draft" ||
      local_2.target.userId !== arg
    )) {
      local_2.target = {
        kind: "chat",
        chatId: arg_2,
      };
      local_a1e12a9e_38.set(local, arg_2);
    }
  }
  local_3f76ebfb.setState((arg) => {
    const local = (arg.messagesByChat[local] ?? []).filter(
      (arg) => arg._tempId !== arg_3,
    );
    if (!local.length) {
      return arg;
    }
    const local_2 = (arg.messagesByChat[local] ?? []).filter(
      (arg) => arg._tempId === arg_3,
    );
    const local_3 = {
      ...arg.messagesByChat,
      [arg_2]: [...local, ...(arg.messagesByChat[arg_2] ?? [])],
    };
    if (local_2.length) {
      local_3[local] = local_2;
    } else {
      delete local_3[local];
    }
    return {
      messagesByChat: local_3,
    };
  });
}
function fn_e035e20a() {
  for (const local of local_a1e12a9e_35.values()) {
    local.abort();
  }
  local_a1e12a9e_35.clear();
  local_a1e12a9e_33.clear();
  local_a1e12a9e_36.clear();
  local_a1e12a9e_37.clear();
  local_a1e12a9e_38.clear();
}
function fn_9e30c004(arg, arg_2 = false) {
  const local = local_a1e12a9e_36.get(arg);
  local_a1e12a9e_36.delete(arg);
  if (local && !arg_2) {
    local_a1e12a9e_22.deletePendingSend(
      local.savedRecord?.id ?? local.clientMessageId,
    );
  }
}
function fn_c7bab6c2(arg) {
  const local = local_3f76ebfb
    .getState()
    .chats.find((arg) => arg.chat_id === arg)?.other_user_id;
  return [...local_a1e12a9e_36.values()]
    .filter((arg) => {
      if (arg.target.kind === "chat") {
        return arg.target.chatId === arg;
      }
      return arg.target.userId === local;
    })
    .map((arg) => arg.clientMessageId);
}
function fn_e3ef0196(arg) {
  const local = new Set(arg);
  for (const [local, local_2] of local_a1e12a9e_36) {
    if (local.has(local_2.clientMessageId)) {
      local_a1e12a9e_35.get(local)?.abort();
      fn_9e30c004(local);
    }
  }
}
function fn_349371fc(arg, arg_2) {
  for (const [local, local_2] of local_a1e12a9e_36) {
    if (local_2.clientMessageId === arg) {
      local_a1e12a9e_36.delete(local);
      local_a1e12a9e_22.deletePendingSend(local_2.savedRecord?.id ?? arg);
      if (local_2.target.kind === "draft") {
        const local = local_2.target.userId;
        const local_2 = fn_a49ed2e6(local);
        const local_3 = local_3f76ebfb
          .getState()
          .messagesByChat[local_2]?.find(
            (arg) => arg.client_message_id === arg,
          );
        fn_56409e44(local, arg_2, local);
        local_3f76ebfb.setState((arg) => ({
          confirmedDraft: {
            peerId: local,
            chatId: arg_2,
          },
          messagesByChat: {
            ...arg.messagesByChat,
            [local_2]: (arg.messagesByChat[local_2] ?? []).filter(
              (arg) => arg.client_message_id !== arg,
            ),
          },
        }));
        return local_3?._clientKey ?? local;
      }
      return;
    }
  }
}
async function fn_11e49da6() {
  const local = symbol_013();
  const local_2 = await local_a1e12a9e_22.loadPendingSends();
  if (!local_2 || !symbol_010(local)) {
    return;
  }
  let local_3 = false;
  const local_4 = new Map();
  const local_5 = new Set();
  for (const [local, local_2] of Object.entries(
    local_3f76ebfb.getState().messagesByChat,
  )) {
    for (const local of local_2) {
      local.client_message_id &&
        (local._sendStatus || local._tempId
          ? local_5.add(local.client_message_id)
          : local_4.set(local.client_message_id, local));
    }
  }
  for (const local of local_2) {
    const local = local.clientMessageId ?? local.id;
    const local_2 = local.target.kind === "draft" ? local.target.userId : null;
    const local_3 = local_2
      ? local_3f76ebfb
          .getState()
          .chats.find((arg) => arg.other_user_id === local_2)?.chat_id
      : undefined;
    const local_4 = local_3
      ? {
          kind: "chat",
          chatId: local_3,
        }
      : local.target;
    const local_5 =
      local_4.kind === "chat" ? local_4.chatId : fn_a49ed2e6(local_4.userId);
    const local_6 = local_4.get(local);
    if (local_6) {
      local_a1e12a9e_22.deletePendingSend(local.id);
      if (local.target.kind === "draft") {
        local_3f76ebfb.setState({
          confirmedDraft: {
            peerId: local.target.userId,
            chatId: local_6,
          },
        });
      }
      continue;
    }
    if (local_5.has(local)) {
      continue;
    }
    local_5.add(local);
    const local_7 = local.message._tempId ?? local.message.message_id;
    const local_8 =
      local.payload.kind === "files"
        ? {
            ...local.payload,
            files: [],
          }
        : {
            ...local.payload,
            blob: new Blob(),
          };
    local_a1e12a9e_36.set(local_7, {
      target: local_4,
      payload: local_8,
      attachmentIds: local.attachmentIds,
      partialUploads: new Map(local.partialUploads),
      clientMessageId: local,
      savedRecord: local,
      restartAllowed: local.message._sendCanRestart,
      loadPayload: () => local_a1e12a9e_22.loadPendingPayload(local),
    });
    const local_9 = {
      ...local.message,
      sender_id: fn_eb3b765e() ?? "",
      _sendStatus: "failed",
      _canCancelSend: false,
      attachments: local.message.attachments.map((arg) => ({
        ...arg,
        url: "",
        _uploadProgress: undefined,
      })),
    };
    local_3f76ebfb.setState((arg) => ({
      messagesByChat: {
        ...arg.messagesByChat,
        [local_5]: [local_9, ...(arg.messagesByChat[local_5] ?? [])],
      },
    }));
    local_3 ||=
      !local.filesSaved &&
      local.files.length > 0 &&
      !local.attachmentIds?.length;
  }
  if (local_3) {
    imported_14.error(
      "Неотправленный текст сохранён. Некоторые вложения нужно выбрать заново",
    );
  }
}
function fn_5462d30b(arg, arg_2, arg_3 = false) {
  arg = local_a1e12a9e_38.get(arg_2) ?? arg;
  local_3f76ebfb.setState((arg) => ({
    messagesByChat: {
      ...arg.messagesByChat,
      [arg]: (arg.messagesByChat[arg] ?? []).map((arg) => {
        if (arg._tempId === arg_2) {
          return {
            ...arg,
            _sendStatus: "failed",
            attachments: arg.attachments.map((arg) => ({
              ...arg,
              _uploadProgress: undefined,
            })),
          };
        }
        return arg;
      }),
    },
    ...(arg_3
      ? {
          chats: fn_9cf07446(
            arg.chats.map((arg) => {
              if (arg.chat_id !== arg || arg.last_message?.id !== arg_2) {
                return arg;
              }
              const local = (arg.messagesByChat[arg] ?? []).find(
                (arg) => arg._tempId !== arg_2 && arg._sendStatus !== "failed",
              );
              return fn_d8537a0c(arg, local ? fn_98aefae3(local) : null);
            }),
          ),
        }
      : {}),
  }));
}
function fn_f2305c08(arg, arg_2, arg_3) {
  if (imported_16(arg_3) && arg_3.status === 404) {
    imported_14.error("Пользователь не найден");
    local_3f76ebfb.setState((arg) => {
      const local = {
        ...arg.messagesByChat,
      };
      delete local[arg];
      return {
        messagesByChat: local,
        draftUser: null,
      };
    });
    return;
  }
  fn_5462d30b(arg, arg_2);
}
function fn_0278acec(arg, arg_2, arg_3, arg_4) {
  arg_3.forEach((arg, arg_2) => {
    if (!arg.url || !arg.mime?.startsWith("image/")) {
      return;
    }
    const local = arg.url;
    const local_2 = new Image();
    local_2.onload = () => {
      if (!symbol_010(arg_4)) {
        return;
      }
      const local = local_2.naturalWidth;
      const local_2 = local_2.naturalHeight;
      if (!(local <= 0 || local_2 <= 0)) {
        local_3f76ebfb.setState((arg) => ({
          messagesByChat: {
            ...arg.messagesByChat,
            [arg]: (arg.messagesByChat[arg] ?? []).map((arg) => {
              if (arg._tempId === arg_2) {
                return {
                  ...arg,
                  attachments: arg.attachments.map((arg, arg_2) => {
                    if (arg_2 === arg_2) {
                      return {
                        ...arg,
                        width: local,
                        height: local_2,
                      };
                    }
                    return arg;
                  }),
                };
              }
              return arg;
            }),
          },
        }));
      }
    };
    local_2.src = local;
  });
}
function fn_da3e60eb(arg, arg_2, arg_3, arg_4) {
  arg = local_a1e12a9e_38.get(arg_2) ?? arg;
  local_3f76ebfb.setState((arg) => ({
    messagesByChat: {
      ...arg.messagesByChat,
      [arg]: (arg.messagesByChat[arg] ?? []).map((arg) => {
        if (arg._tempId === arg_2) {
          return {
            ...arg,
            attachments: arg.attachments.map((arg, arg_2) => {
              if (arg_2 === arg_3) {
                return {
                  ...arg,
                  _uploadProgress: arg_4,
                };
              }
              return arg;
            }),
          };
        }
        return arg;
      }),
    },
  }));
}
function fn_050599e8(arg) {
  if (arg.kind === "chat") {
    return {
      kind: "chat",
      chatId: arg.chatId,
      replyToId: arg.replyToId ?? null,
    };
  }
  return {
    kind: "draft",
    userId: arg.userId,
  };
}
function fn_c57675f4(arg) {
  if (arg.kind === "files") {
    return {
      kind: "files",
      text: arg.text,
      files: [...arg.files],
      entities:
        arg.entities?.map((arg) => ({
          ...arg,
        })) ?? arg.entities,
    };
  }
  return {
    ...arg,
  };
}
async function fn_747952d6(arg) {
  const local = local_3f76ebfb.getState();
  let local_2;
  for (const local of Object.values(local.messagesByChat)) {
    local_2 = local.find(
      (arg) => arg.message_id === arg && arg._sendStatus === "failed",
    );
    if (local_2) {
      break;
    }
  }
  const local_3 = local_2?._tempId;
  if (!local_3 || local_a1e12a9e_37.has(local_3)) {
    return null;
  }
  const local_4 = local_a1e12a9e_36.get(local_3);
  if (!local_4) {
    imported_14.error("Не удалось повторить отправку");
    return null;
  }
  const local_5 = symbol_013();
  local_a1e12a9e_37.add(local_3);
  try {
    const local = local_4.loadPayload
      ? await local_4.loadPayload()
      : local_4.payload;
    if (!symbol_010(local_5) || local_a1e12a9e_36.get(local_3) !== local_4) {
      return null;
    }
    if (local) {
      return (
        local.cancelUpload(arg, true),
        await fn_0e7e642a(
          local_4.target,
          local,
          local_4.attachmentIds,
          local_4.partialUploads,
          local_4.restartAllowed ? fn_4c2acfa0() : local_4.clientMessageId,
          local_4.savedRecord,
        )
      );
    }
    return (
      imported_14.error(
        "Не удалось прочитать сохранённые вложения. Выберите их заново, текст сообщения остался в чате",
      ),
      null
    );
  } finally {
    local_a1e12a9e_37.delete(local_3);
  }
}
async function fn_0e7e642a(
  arg,
  arg_2,
  arg_3,
  arg_4 = new Map(),
  arg_5 = fn_4c2acfa0(),
  arg_6,
) {
  if (
    arg_2.kind === "files" &&
    arg_2.entities?.some((arg) => arg.type === "sticker")
  ) {
    imported_14.error("Стикеры пока недоступны");
    return null;
  }
  const local = arg_6?.id ?? arg_5;
  if (fn_0e5d3dcd(arg, local_3f76ebfb.getState().chats)) {
    return null;
  }
  for (const [local, local_2] of local_a1e12a9e_36) {
    if (local_2.clientMessageId !== arg_5) {
      continue;
    }
    const local =
      local_2.target.kind === "chat"
        ? local_2.target.chatId
        : fn_a49ed2e6(local_2.target.userId);
    const local_2 = local_3f76ebfb
      .getState()
      .messagesByChat[local]?.find((arg) => arg._tempId === local);
    if (local_2?._sendStatus === "failed") {
      return fn_747952d6(local_2.message_id);
    }
    return null;
  }
  const local_2 = symbol_013();
  const local_3 = local_f06debfc_20;
  const local_4 = local_3f76ebfb;
  const local_5 = arg.kind === "chat";
  let local_6 = local_5 ? arg.chatId : fn_a49ed2e6(arg.userId);
  let local_7 = "";
  if (arg_2.kind === "files") {
    local_7 = arg_2.text.trim();
    if (
      !local_7 &&
      arg_2.files.length === 0 &&
      !arg_3?.length &&
      !(arg_2.entities && arg_2.entities.length > 0)
    ) {
      return null;
    }
  } else if ((!arg_2.blob || arg_2.blob.size === 0) && !arg_3?.length) {
    return null;
  }
  let local_8 = null;
  if (
    local_5 &&
    ((local_8 = fn_9594df85(arg.chatId, arg.replyToId)),
    local_4.getState().isJumpedByChat[arg.chatId] &&
      (await local_4.getState().exitToLatest(arg.chatId), !symbol_010(local_2)))
  ) {
    return null;
  }
  const local_9 = fn_eb3b765e();
  const local_10 = fn_3a126ebd();
  const local_11 = new AbortController();
  local_a1e12a9e_38.set(local_10, local_6);
  local_a1e12a9e_35.set(local_10, local_11);
  local_a1e12a9e_36.set(local_10, {
    target: fn_050599e8(arg),
    payload: fn_c57675f4(arg_2),
    attachmentIds: arg_3 ? [...arg_3] : undefined,
    partialUploads: arg_4,
    clientMessageId: arg_5,
    savedRecord: arg_6,
  });
  const local_12 =
    arg.kind === "draft"
      ? arg.userId
      : local_4.getState().chats.find((arg) => arg.chat_id === arg.chatId)
          ?.other_user_id;
  const local_13 = local_a1e12a9e_31.reserve(
    `${local_9}:${local_12 ? `peer:${local_12}` : local_6}`,
    local_11.signal,
  );
  try {
    let local = null;
    let local_2;
    if (arg_2.kind === "voice") {
      const local = arg_2.blob.type || "audio/webm";
      const local_2 = fn_61064904(local) || "audio/webm";
      const local_3 = Math.max(0, Math.round(arg_2.durationSec * 1000));
      local = {
        bareMime: local_2,
        durationMs: local_3,
      };
      local_2 = [
        {
          fileId: `local_${local_10}_voice`,
          url: URL.createObjectURL(arg_2.blob),
          filename: null,
          mime: local_2,
          sizePlain: arg_2.blob.size,
          width: null,
          height: null,
          durationMs: local_3,
          thumbhash: null,
          waveform: arg_2.waveformBase64,
          _uploadProgress: 0,
        },
      ];
    } else {
      local_2 = await fn_8de2abec(local_10, arg_2.files);
      if (local_11.signal.aborted || !symbol_010(local_2)) {
        for (const local of local_2) {
          if (local.url.startsWith("blob:")) {
            URL.revokeObjectURL(local.url);
          }
        }
        return null;
      }
    }
    if (arg_6) {
      local_2 = arg_6.message.attachments.map((arg, arg_2) => ({
        ...arg,
        url:
          (arg_2.kind === "files" && arg_2.files[arg_2]?.size > 0) ||
          (arg_2.kind === "voice" && arg_2.blob.size > 0)
            ? (local_2[arg_2]?.url ?? "")
            : "",
        _uploadProgress: 0,
      }));
    }
    const local_3 = {
      message_id: local_10,
      sender_id: local_9 ?? "",
      text: arg_2.kind === "files" ? local_7 : null,
      attachments: local_2,
      entities: arg_2.kind === "files" ? (arg_2.entities ?? null) : null,
      reply_to: local_8,
      forwarded_from_msg: null,
      forwarded_from_chat: null,
      edited_at: null,
      is_deleted: false,
      created_at: fn_2682f3bd(
        arg_6?.message.created_at,
        new Date(imported_9.now()).toISOString(),
      ),
      _sendStatus: "sending",
      _canCancelSend: true,
      _tempId: local_10,
      client_message_id: arg_5,
      _clientKey: local_10,
    };
    local_4.setState((arg) => ({
      messagesByChat: {
        ...arg.messagesByChat,
        [local_6]: [local_3, ...(arg.messagesByChat[local_6] ?? [])],
      },
      ...(local_5
        ? {
            chats: fn_9cf07446(
              arg.chats.map((arg) => {
                if (arg.chat_id === local_6) {
                  return fn_d8537a0c(arg, fn_98aefae3(local_3));
                }
                return arg;
              }),
            ),
            scrollIntent:
              arg.activeChatId === local_6
                ? {
                    chatId: local_6,
                    token: fn_fbba3325(),
                    kind: "bottom",
                    highlight: false,
                    windowReplaced: false,
                  }
                : arg.scrollIntent,
          }
        : {}),
    }));
    if (
      arg_2.kind === "files" &&
      local_2.some((arg) => !arg.width || !arg.height)
    ) {
      fn_0278acec(local_6, local_10, local_2, local_2);
    }
    const local_4 = fn_e72fb157(arg_2);
    let local_5 = null;
    const local_6 = async () => {
      local_6 = local_a1e12a9e_38.get(local_10) ?? local_6;
      const local = (local_4.getState().messagesByChat[local_6] ?? []).find(
        (arg) => arg._tempId === local_10,
      );
      if (!local || local_11.signal.aborted || !symbol_010(local_2)) {
        return;
      }
      const local_2 = local_a1e12a9e_36.get(local_10);
      const local_3 = {
        id: local,
        clientMessageId: arg_5,
        target: fn_050599e8(local_2?.target ?? arg),
        payload: local_4.payload,
        files: arg_6?.files ?? local_4.files,
        filesSaved: true,
        attachmentIds: local_2?.attachmentIds,
        partialUploads: [...arg_4],
        message: {
          ...local,
          attachments: fn_dde311a9(local.attachments, local_2?.attachmentIds),
        },
      };
      local_5 = await local_a1e12a9e_22.savePendingSend(
        local_3,
        local_4.blobs,
        local_11.signal,
      );
      if (local_2) {
        local_2.savedRecord = local_3;
      }
    };
    await local_6();
    if (local_11.signal.aborted || !symbol_010(local_2)) {
      return null;
    }
    if (arg_6 && local !== arg_5 && local_5 !== true) {
      fn_5462d30b(local_6, local_10);
      imported_14.error(
        "Не удалось сохранить новую попытку на устройстве. Не закрывайте вкладку и повторите позже",
      );
      return null;
    }
    const local_7 = (arg) => {
      if (local_5 === true) {
        return arg;
      }
      return `${arg}. Не закрывайте вкладку: ${local_4.files.length ? "вложения могли не сохраниться" : "текст мог не сохраниться"} на устройстве`;
    };
    let local_8 = arg_3 ? [...arg_3] : undefined;
    if (arg_2.kind === "voice" && !local_8) {
      try {
        const { uploadFile: local } = await imported_15(
          async () => {
            const { uploadFile: local } =
              await import("./messenger-media-api.js");
            return {
              uploadFile: local,
            };
          },
          local_db761d81([
            0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
          ]),
        );
        const local_2 =
          local.bareMime === "audio/ogg"
            ? "ogg"
            : local.bareMime === "audio/mp4"
              ? "m4a"
              : "webm";
        const local_3 = new File([arg_2.blob], `voice.${local_2}`, {
          type: local.bareMime,
        });
        const local_4 = await local(local_3, {
          mime: local.bareMime,
          filename: null,
          durationMs: local.durationMs,
          waveform: arg_2.waveformBase64,
          signal: local_11.signal,
          onProgress: (arg, arg_2) => {
            if (!symbol_010(local_2)) {
              return;
            }
            const local = arg_2 > 0 ? arg / arg_2 : 0;
            fn_da3e60eb(local_6, local_10, 0, local);
            if (local_5) {
              fn_acf56168(local_6, "audio/voice", local);
            }
          },
        });
        if (!symbol_010(local_2)) {
          local_a1e12a9e_35.delete(local_10);
          local_a1e12a9e_36.delete(local_10);
          return null;
        }
        local_8 = [local_4.fileId];
        const local_5 = local_a1e12a9e_36.get(local_10);
        if (local_5) {
          local_5.attachmentIds = [...local_8];
        }
        await local_6();
      } catch (error) {
        if (local_11.signal.aborted || !symbol_010(local_2)) {
          return (
            local_a1e12a9e_35.delete(local_10),
            local_a1e12a9e_36.delete(local_10),
            null
          );
        }
        return (
          fn_4726953b("загрузка голосового", error),
          fn_5462d30b(local_6, local_10),
          imported_14.error(
            local_7(
              fn_bfdfb097(
                error,
                "Не удалось загрузить голосовое сообщение. Попробуйте снова",
              ),
            ),
            undefined,
            imported_16(error) && error.status === 0 ? "network" : undefined,
          ),
          local_a1e12a9e_35.delete(local_10),
          null
        );
      }
    } else if (arg_2.kind === "files" && arg_2.files.length > 0 && !local_8) {
      try {
        const { uploadFile: local } = await imported_15(
          async () => {
            const { uploadFile: local } =
              await import("./messenger-media-api.js");
            return {
              uploadFile: local,
            };
          },
          local_db761d81([
            0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
          ]),
        );
        const local_2 = await fn_35a25be9(
          arg_2.files.length,
          arg_4,
          async (arg, arg_2) => {
            const local = arg_2.files[arg];
            const local_2 = await fn_fd6bd76d(local);
            if (arg_2.aborted || !symbol_010(local_2)) {
              throw new DOMException("Upload cancelled", "AbortError");
            }
            const local_3 = await local(local_2.file, {
              mime: local_2.mime,
              filename: local_2.file.name,
              width: local_2.width,
              height: local_2.height,
              durationMs: local_2.durationMs,
              thumb: local_2.thumb,
              thumbhash: local_2.thumbhash,
              signal: arg_2,
              onProgress: (arg, arg_2) => {
                if (!symbol_010(local_2)) {
                  return;
                }
                const local = arg_2 > 0 ? arg / arg_2 : 0;
                fn_da3e60eb(local_6, local_10, arg, local);
                if (local_5) {
                  fn_acf56168(local_6, local_2.mime, local);
                }
              },
            });
            arg_4.set(arg, local_3.fileId);
            await local_6();
            return local_3.fileId;
          },
          local_11.signal,
        );
        if (!symbol_010(local_2)) {
          local_a1e12a9e_35.delete(local_10);
          local_a1e12a9e_36.delete(local_10);
          return null;
        }
        local_8 = local_2;
        const local_3 = local_a1e12a9e_36.get(local_10);
        if (local_3) {
          local_3.attachmentIds = [...local_8];
        }
        await local_6();
      } catch (error) {
        local_a1e12a9e_35.delete(local_10);
        if (local_11.signal.aborted || !symbol_010(local_2)) {
          return (local_a1e12a9e_36.delete(local_10), null);
        }
        return (
          fn_4726953b("загрузка вложений", error),
          fn_5462d30b(local_6, local_10),
          imported_14.error(
            error instanceof clazz_313ee97d
              ? error.message
              : local_7(
                  fn_bfdfb097(
                    error,
                    "Не удалось загрузить файл. Попробуйте снова",
                  ),
                ),
            undefined,
            imported_16(error) && error.status === 0 ? "network" : undefined,
          ),
          null
        );
      }
    }
    try {
      await local_13.ready;
    } catch {
      return null;
    }
    local_6 = local_a1e12a9e_38.get(local_10) ?? local_6;
    if (local_11.signal.aborted || !symbol_010(local_2)) {
      return null;
    }
    local_4.setState((arg) => ({
      messagesByChat: {
        ...arg.messagesByChat,
        [local_6]: (arg.messagesByChat[local_6] ?? []).map((arg) => {
          if (arg._tempId === local_10) {
            return {
              ...arg,
              _canCancelSend: false,
              attachments: arg.attachments.map((arg) => ({
                ...arg,
                _uploadProgress: undefined,
              })),
            };
          }
          return arg;
        }),
      },
    }));
    try {
      if (local_5) {
        const local = await fn_22d5e374(
          () =>
            local_e3e2a477.sendMessage(
              arg.chatId,
              local_7,
              arg.replyToId ?? null,
              local_8,
              arg_2.kind === "files"
                ? (arg_2.entities ?? undefined)
                : undefined,
              local_11.signal,
              arg_5,
            ),
          local_11.signal,
        );
        if (!symbol_010(local_2)) {
          local_a1e12a9e_36.delete(local_10);
          return null;
        }
        await local_a1e12a9e_22.deletePendingSend(local);
        if (!symbol_010(local_2)) {
          return null;
        }
        if (local.replayed) {
          const local = (
            local_4.getState().messagesByChat[arg.chatId] ?? []
          ).find((arg) => arg._tempId === local_10);
          local_4.setState((arg) => ({
            messagesByChat: {
              ...arg.messagesByChat,
              [arg.chatId]: (arg.messagesByChat[arg.chatId] ?? []).filter(
                (arg) => arg._tempId !== local_10,
              ),
            },
          }));
          for (const local of local?.attachments ?? []) {
            if (local.url.startsWith("blob:")) {
              URL.revokeObjectURL(local.url);
            }
          }
          local_a1e12a9e_36.delete(local_10);
          await local_4.getState().loadChats();
          if (symbol_010(local_2)) {
            await local_4.getState().loadMessages(arg.chatId, {
              forceNetwork: true,
            });
          }
          if (symbol_010(local_2)) {
            return arg.chatId;
          }
          return null;
        }
        fn_302b1c5f(arg.chatId, local_10, local, local_8);
        local_a1e12a9e_36.delete(local_10);
        fn_3c16267c(local);
        return arg.chatId;
      }
      const local = await fn_22d5e374(
        () =>
          local_e3e2a477.sendMessageToUser(
            arg.userId,
            local_7,
            local_8,
            arg_2.kind === "files" ? (arg_2.entities ?? undefined) : undefined,
            local_11.signal,
            arg_5,
          ),
        local_11.signal,
      );
      if (!symbol_010(local_2)) {
        local_a1e12a9e_36.delete(local_10);
        return null;
      }
      await local_a1e12a9e_22.deletePendingSend(local);
      if (!symbol_010(local_2)) {
        return null;
      }
      fn_aa67436c(local.chat_id, local_3);
      const local_2 = local_4.getState();
      fn_56409e44(arg.userId, local.chat_id, local_10);
      const local_3 = local_2.chats.some(
        (arg) => arg.chat_id === local.chat_id,
      );
      if (
        (typeof local.event_seq === "number" &&
          local_0a9fda83_6 !== null &&
          local.event_seq <= local_0a9fda83_6) ||
        Object.hasOwn(local_2.messagesByChat, local.chat_id) ||
        (local_2.windowEpochByChat[local.chat_id] ?? 0) > 0
      ) {
        const local = (local_2.messagesByChat[local_6] ?? []).find(
          (arg) => arg._tempId === local_10,
        );
        fn_3c16267c(local, local_3 ? 1 : 2);
        const local_2 = local_2.messagesByChat[local.chat_id]?.some(
          (arg) => arg.message_id === local.message_id,
        );
        if (
          (!local_3 || !local_2) &&
          (await local_4.getState().loadChats(),
          !symbol_010(local_2) ||
            (local_4
              .getState()
              .chats.some((arg) => arg.chat_id === local.chat_id) &&
              (await local_4.getState().loadMessages(local.chat_id, {
                forceNetwork: true,
              }),
              !symbol_010(local_2))))
        ) {
          return null;
        }
        const local_3 = local_4
          .getState()
          .chats.some((arg) => arg.chat_id === local.chat_id);
        local_4.setState((arg) => {
          const local = {
            ...arg.messagesByChat,
          };
          const local_2 = (local[local_6] ?? []).filter(
            (arg) => arg._tempId !== local_10,
          );
          if (local_2.length) {
            local[local_6] = local_2;
          } else {
            delete local[local_6];
          }
          if (local?._clientKey && local[local.chat_id]) {
            local[local.chat_id] = local[local.chat_id].map((arg) => {
              if (arg.message_id === local.message_id) {
                return {
                  ...arg,
                  _clientKey: arg._clientKey ?? local._clientKey,
                };
              }
              return arg;
            });
          }
          return {
            messagesByChat: local,
            ...(local_3 && arg.draftUser?.id === arg.userId
              ? {
                  confirmedDraft: {
                    peerId: arg.userId,
                    chatId: local.chat_id,
                  },
                }
              : {}),
          };
        });
        for (const local of local?.attachments ?? []) {
          if (local.url.startsWith("blob:")) {
            URL.revokeObjectURL(local.url);
          }
        }
        local_a1e12a9e_36.delete(local_10);
        if (local_3) {
          return local.chat_id;
        }
        return null;
      }
      fn_b460a123(arg.userId, local_6, local_10, local, local_8);
      local_a1e12a9e_36.delete(local_10);
      fn_3c16267c(local, local_3 ? 1 : 2);
      return local.chat_id;
    } catch (error) {
      if (!local_11.signal.aborted && symbol_010(local_2)) {
        if (imported_16(error) && error.code === "SEND_CANCELLED") {
          const local = local_a1e12a9e_36.get(local_10);
          if (local) {
            local.restartAllowed = true;
          }
          fn_5462d30b(local_6, local_10);
          local_4.setState((arg) => ({
            messagesByChat: {
              ...arg.messagesByChat,
              [local_6]: (arg.messagesByChat[local_6] ?? []).map((arg) => {
                if (arg._tempId === local_10) {
                  return {
                    ...arg,
                    _sendCanRestart: true,
                  };
                }
                return arg;
              }),
            },
          }));
          await local_6();
          imported_14.error(
            "Предыдущая попытка отменена. Нажмите Отправить заново, чтобы создать новую",
          );
          return null;
        }
        const local = fn_43ec1f7a(error);
        if (local === "nuksta_required") {
          local_a1e12a9e_36.delete(local_10);
          local_4.getState().cancelUpload(local_10);
          const local = [...local_a1e12a9e_34].at(-1) ?? local_0a9fda83_5;
          if (local) {
            local({
              code: local,
              chatId: local_6,
            });
          } else {
            imported_14.error(
              "Для отправки сообщения нужна подписка ИТД НУКСТА",
            );
          }
          return null;
        }
        fn_4726953b("отправка сообщения", error);
        const local_2 = fn_bfcff195(local_6, error);
        if (local_5) {
          fn_5462d30b(local_6, local_10, local_2);
        } else {
          fn_f2305c08(local_6, local_10, error);
          if (imported_16(error) && error.status === 404) {
            local_a1e12a9e_36.delete(local_10);
          }
        }
        if (local_5 || !imported_16(error) || error.status !== 404) {
          imported_14.error(
            local_7(
              fn_bfdfb097(
                error,
                "Не удалось отправить сообщение. Попробуйте снова",
              ),
            ),
            undefined,
            imported_16(error) && error.status === 0 ? "network" : undefined,
          );
        }
      } else {
        local_a1e12a9e_36.delete(local_10);
      }
      return null;
    } finally {
      if (local_a1e12a9e_35.get(local_10) === local_11) {
        local_a1e12a9e_35.delete(local_10);
      }
    }
  } finally {
    local_13.release();
    local_a1e12a9e_38.delete(local_10);
    if (local_a1e12a9e_35.get(local_10) === local_11) {
      local_a1e12a9e_35.delete(local_10);
    }
  }
}
let local_ce9f9c1f = symbol_013();
const local_a1e12a9e_39 = new Set();
function fn_918e216a(arg, arg_2) {
  const local = symbol_013();
  if (local !== local_ce9f9c1f) {
    local_a1e12a9e_39.clear();
    local_ce9f9c1f = local;
  }
  const local_2 = `${arg}:${arg_2}`;
  if (local_a1e12a9e_39.has(local_2)) {
    return false;
  }
  return (
    local_a1e12a9e_39.add(local_2),
    local_a1e12a9e_39.size > 2000 &&
      local_a1e12a9e_39.delete(local_a1e12a9e_39.values().next().value),
    true
  );
}
const local_111e3dce = new Set([
  "typing",
  "record_voice",
  "record_video",
  "upload_photo",
  "upload_video",
  "upload_voice",
  "upload_document",
]);
function fn_b1707d9e(arg) {
  const local = local_3f76ebfb
    .getState()
    .chats.find((arg) => arg.chat_id === arg);
  if (local) {
    local_a1e12a9e_22.upsertChats([local]);
  }
}
function fn_960d4f4b(arg, arg_2) {
  const local = arg.last_message;
  if (
    local &&
    !local.id.startsWith("tmp_") &&
    !fn_8b91a9ca(arg_2.message_id, local.id)
  ) {
    return arg;
  }
  return fn_d8537a0c(arg, fn_98aefae3(arg_2));
}
function fn_b0a0b408(arg, arg_2) {
  if (arg_2.sender_id === fn_eb3b765e() && arg_2.client_message_id) {
    const local = fn_349371fc(arg_2.client_message_id, arg);
    if (local) {
      arg_2 = {
        ...arg_2,
        _clientKey: local,
      };
    }
  }
  const local = fn_918e216a(arg, arg_2.message_id);
  fn_5dd79c9c(arg);
  const local_2 = local_3f76ebfb;
  arg_2 = fn_9e9059a4(
    local_2
      .getState()
      .messagesByChat[arg]?.find((arg) => arg.message_id === arg_2.message_id),
    arg_2,
  );
  local_a1e12a9e_22.upsertMessages(arg, [arg_2]);
  fn_c42bf40b(arg_2.attachments);
  if (arg_2.sender_id !== fn_eb3b765e()) {
    local_2.setState((arg) => ({
      typingByChat: fn_94c0e6d3(arg.typingByChat, arg),
    }));
  }
  const local_3 = local_2.getState();
  if (
    !local_3.chats.some((arg) => arg.chat_id === arg) &&
    !local_a1e12a9e_41.has(arg)
  ) {
    fn_8f06f7f5();
  }
  const local_4 = local_3.messagesByChat[arg] ?? [];
  const local_5 = local_4.findIndex(
    (arg) => arg.message_id === arg_2.message_id,
  );
  if (local_5 >= 0) {
    const local = local_4[local_5];
    const local_2 = arg_2.attachments;
    const local_3 =
      !local_2 || local_2.length === 0 ? local.attachments : local_2;
    const local_4 = [...local_4];
    local_4[local_5] = {
      ...local,
      ...arg_2,
      attachments: local_3,
      _sendStatus: undefined,
      _tempId: undefined,
    };
    local_2.setState({
      messagesByChat: {
        ...local_3.messagesByChat,
        [arg]: local_4,
      },
    });
    return;
  }
  const local_6 = fn_eb3b765e();
  if (arg_2.sender_id === local_6) {
    let local = -1;
    for (let local = local_4.length - 1; local >= 0; local--) {
      const local = local_4[local];
      if (
        arg_2.client_message_id &&
        local._tempId &&
        local.client_message_id === arg_2.client_message_id
      ) {
        local = local;
        break;
      }
    }
    if (local >= 0) {
      const local = local_4[local];
      const local_2 = [...local_4];
      local_2[local] = {
        ...arg_2,
        attachments:
          local.attachments && local.attachments.length > 0
            ? local.attachments.map((arg, arg_2) => {
                const local = arg_2.attachments?.[arg_2];
                return {
                  ...arg,
                  ...local,
                  url: arg.url.startsWith("blob:")
                    ? arg.url
                    : (local?.url ?? arg.url),
                  _uploadProgress: undefined,
                };
              })
            : arg_2.attachments,
        _clientKey: local._clientKey ?? local._tempId,
      };
      local_2.setState({
        messagesByChat: {
          ...local_3.messagesByChat,
          [arg]: local_2,
        },
        chats: fn_9cf07446(
          local_3.chats.map((arg) => {
            if (arg.chat_id === arg) {
              return fn_960d4f4b(arg, arg_2);
            }
            return arg;
          }),
        ),
      });
      fn_b1707d9e(arg);
      return;
    }
  }
  const local_7 = local_3.isJumpedByChat[arg] === true;
  const local_8 = local_3.myLastRead[arg];
  const local_9 =
    local &&
    arg_2.sender_id !== local_6 &&
    !arg_2.is_deleted &&
    (!local_8 || !fn_8b91a9ca(local_8, arg_2.message_id));
  const local_10 = local_3.chats.some((arg) => arg.chat_id === arg);
  if (
    local_9 &&
    local_3.chats.some((arg) => arg.chat_id === arg && arg.marked_unread)
  ) {
    fn_d6b673bc(arg);
  }
  if (local_9 && local_10) {
    fn_70ba4dad(1);
  }
  if (local_7) {
    local_2.setState({
      chats: fn_9cf07446(
        local_3.chats.map((arg) => {
          if (arg.chat_id === arg) {
            return {
              ...fn_960d4f4b(arg, arg_2),
              unread_count: local_9 ? arg.unread_count + 1 : arg.unread_count,
            };
          }
          return arg;
        }),
      ),
    });
    fn_b1707d9e(arg);
    return;
  }
  const local_11 = local_4.findIndex(
    (arg) => !arg._tempId && fn_8b91a9ca(arg_2.message_id, arg.message_id),
  );
  const local_12 = [...local_4];
  local_12.splice(local_11 < 0 ? local_12.length : local_11, 0, arg_2);
  local_2.setState({
    messagesByChat: {
      ...local_3.messagesByChat,
      [arg]: local_12,
    },
    chats: fn_9cf07446(
      local_3.chats.map((arg) => {
        if (arg.chat_id === arg) {
          return {
            ...fn_960d4f4b(arg, arg_2),
            unread_count: local_9 ? arg.unread_count + 1 : arg.unread_count,
          };
        }
        return arg;
      }),
    ),
  });
  fn_b1707d9e(arg);
}
function fn_26cc4007(arg) {
  const local = arg.event_seq;
  if (!(
    typeof local === "number" &&
    (fn_89a100d3() || local_0a9fda83_6 === null)
  )) {
    if (typeof local === "number" && local_0a9fda83_6 !== null) {
      if (local <= local_0a9fda83_6) {
        return;
      }
      const local = arg.event_seq_count ?? 1;
      if (local_0a9fda83_6 + local !== local) {
        fn_7286a683();
        return;
      }
    }
    fn_be286373(arg);
    if (typeof local === "number") {
      fn_6140d0fa(local);
    }
  }
}
function fn_be286373(arg) {
  fn_45dd5b9c(arg);
  const local = local_3f76ebfb;
  switch (arg.type) {
    case "new_message": {
      fn_b0a0b408(arg.chat_id, arg.message);
      break;
    }
    case "new_messages":
    case "own_messages": {
      const { chat_id: local, messages: local_2 } = arg;
      for (const local of local_2) {
        fn_b0a0b408(local, local);
      }
      break;
    }
    case "message_reactions": {
      fn_695ec5ca(arg);
      break;
    }
    case "chat_settings": {
      const {
        chat_id: local,
        is_pinned: local_2,
        is_muted: local_3,
        marked_unread: local_4,
        is_request: local_5,
      } = arg;
      local.setState((arg) => ({
        chats: fn_9cf07446(
          arg.chats.map((arg) => {
            if (arg.chat_id === local) {
              return {
                ...arg,
                ...(typeof local_2 === "boolean"
                  ? {
                      is_pinned: local_2,
                    }
                  : {}),
                ...(typeof local_3 === "boolean"
                  ? {
                      is_muted: local_3,
                    }
                  : {}),
                ...(typeof local_4 === "boolean"
                  ? {
                      marked_unread: local_4,
                    }
                  : {}),
                ...(typeof local_5 === "boolean"
                  ? {
                      is_request: local_5,
                    }
                  : {}),
              };
            }
            return arg;
          }),
        ),
      }));
      fn_b1707d9e(local);
      if (typeof local_4 === "boolean" || typeof local_5 === "boolean") {
        fn_d6b673bc(local);
      }
      break;
    }
    case "message_edited": {
      const { chat_id: local, message_id: local_2, message: local_3 } = arg;
      const local_4 = local.getState();
      const local_5 = local_4.messagesByChat[local]?.find(
        (arg) => arg.message_id === local_2,
      );
      const local_6 =
        local_3.entities ??
        fn_c96daab9(
          local_5?.text ?? "",
          local_3.text ?? "",
          local_5?.entities ?? [],
        );
      local_a1e12a9e_22.applyEdit(local, local_2, {
        text: local_3.text,
        edited_at: local_3.edited_at,
        entities: local_6,
      });
      local.setState({
        ...(local_3.sender_id !== fn_eb3b765e()
          ? {
              typingByChat: fn_94c0e6d3(local_4.typingByChat, local),
            }
          : {}),
        messagesByChat: {
          ...local_4.messagesByChat,
          [local]: (local_4.messagesByChat[local] ?? []).map((arg) => {
            if (arg.message_id === local_2) {
              return {
                ...arg,
                text: local_3.text,
                edited_at: local_3.edited_at,
                entities: local_6,
              };
            }
            return arg;
          }),
        },
        chats: local_4.chats.map((arg) => {
          if (arg.chat_id === local && arg.last_message?.id === local_2) {
            return fn_d8537a0c(
              arg,
              fn_98aefae3({
                ...local_3,
                entities: local_6,
              }),
            );
          }
          return arg;
        }),
      });
      fn_b1707d9e(local);
      break;
    }
    case "message_deleted": {
      const {
        chat_id: local,
        message_id: local_2,
        new_last_message: local_3,
      } = arg;
      local_a1e12a9e_22.deleteMessages(local, [local_2]);
      const local_4 = local.getState();
      fn_8f06f7f5();
      local.setState({
        messagesByChat: {
          ...local_4.messagesByChat,
          [local]: fn_c293088e(
            local_4.messagesByChat[local] ?? [],
            new Set([local_2]),
          ),
        },
        chats: local_4.chats.map((arg) => {
          if (
            arg.chat_id === local &&
            (local_3 || arg.last_message?.id === local_2)
          ) {
            return fn_d8537a0c(arg, local_3);
          }
          return arg;
        }),
      });
      fn_b1707d9e(local);
      break;
    }
    case "messages_deleted": {
      const {
        chat_id: local,
        message_ids: local_2,
        new_last_message: local_3,
      } = arg;
      local_a1e12a9e_22.deleteMessages(local, local_2);
      const local_4 = new Set(local_2);
      const local_5 = local.getState();
      fn_8f06f7f5();
      const local_6 = fn_c293088e(local_5.messagesByChat[local] ?? [], local_4);
      local.setState({
        messagesByChat: {
          ...local_5.messagesByChat,
          [local]: local_6,
        },
        chats: local_5.chats.map((arg) => {
          if (arg.chat_id !== local) {
            return arg;
          }
          if (local_3) {
            return fn_d8537a0c(arg, local_3);
          }
          if (arg.last_message && local_4.has(arg.last_message.id)) {
            const local = local_6.find((arg) => !arg._sendStatus);
            return fn_d8537a0c(arg, local ? fn_98aefae3(local) : null);
          }
          return arg;
        }),
      });
      fn_b1707d9e(local);
      break;
    }
    case "messages_read": {
      const {
        chat_id: local,
        user_id: local_2,
        last_read_message: local_3,
      } = arg;
      const local_4 = fn_eb3b765e();
      if (local_2 === local_4) {
        const local = local.getState();
        const local_2 = local.myLastRead[local];
        const local_3 =
          local_2 && fn_8b91a9ca(local_2, local_3) ? local_2 : local_3;
        local_a1e12a9e_22.saveReadCursors(local, {
          [local_2]: local_3,
        });
        const local_4 = local.chats.find((arg) => arg.chat_id === local);
        const local_5 =
          !local_4?.last_message?.id ||
          fn_8b91a9ca(local_3, local_4.last_message.id);
        if (local_5) {
          fn_70ba4dad(-(local_4?.unread_count ?? 0));
        }
        local.setState({
          myLastRead: {
            ...local.myLastRead,
            [local]: local_3,
          },
          readCursors: {
            ...local.readCursors,
            [local]: {
              ...(local.readCursors[local] ?? {}),
              [local_2]: local_3,
            },
          },
          chats: local_5
            ? local.chats.map((arg) => {
                if (arg.chat_id === local) {
                  return {
                    ...arg,
                    unread_count: 0,
                    marked_unread: false,
                    is_request: false,
                  };
                }
                return arg;
              })
            : local.chats,
        });
        if (local_4) {
          if (local_5) {
            fn_b1707d9e(local);
          } else {
            fn_d6b673bc(local);
          }
        } else {
          fn_8f06f7f5();
        }
        break;
      }
      const local_5 = local.getState();
      const local_6 = local_5.readCursors[local]?.[local_2];
      const local_7 =
        local_6 && fn_8b91a9ca(local_6, local_3) ? local_6 : local_3;
      local_a1e12a9e_22.saveReadCursors(local, {
        [local_2]: local_7,
      });
      const local_8 = local_5.chats.find(
        (arg) => arg.chat_id === local,
      )?.other_read_message_id;
      const local_9 =
        local_8 && fn_8b91a9ca(local_8, local_3) ? local_8 : local_3;
      local.setState({
        readCursors: {
          ...local_5.readCursors,
          [local]: {
            ...(local_5.readCursors[local] ?? {}),
            [local_2]: local_7,
          },
        },
        chats: local_5.chats.map((arg) => {
          if (arg.chat_id === local) {
            return {
              ...arg,
              other_read_message_id: local_9,
            };
          }
          return arg;
        }),
      });
      fn_b1707d9e(local);
      break;
    }
    case "presence": {
      const { user_id: local, online: local_2 } = arg;
      fn_7f89d931(local, local_2);
      const local_3 = local.getState();
      const local_4 = new Set(local_3.onlineUsers);
      if (local_2 && local_a1f22b9b) {
        local_4.add(local);
      } else {
        local_4.delete(local);
      }
      local.setState({
        onlineUsers: local_4,
      });
      break;
    }
    case "typing": {
      const { chat_id: local } = arg;
      const local_2 = local.getState();
      const local_3 =
        arg.action && local_111e3dce.has(arg.action) ? arg.action : "typing";
      local.setState({
        typingByChat: {
          ...local_2.typingByChat,
          [local]: {
            expiresAt: Date.now() + 5000,
            action: local_3,
            progress:
              typeof arg.progress === "number"
                ? Math.min(1, Math.max(0, arg.progress))
                : undefined,
          },
        },
      });
      break;
    }
    case "chat_created": {
      fn_5dd79c9c(arg.chat_id);
      for (const local of arg.messages ?? []) {
        fn_b0a0b408(arg.chat_id, local);
      }
      if (!(
        local.getState().chats.some((arg) => arg.chat_id === arg.chat_id) ||
        local_a1e12a9e_41.has(arg.chat_id)
      )) {
        fn_8f06f7f5();
      }
      break;
    }
    case "chat_deleted": {
      fn_0f5a4f81(arg.chat_id);
      break;
    }
    case "history_cleared": {
      const { chat_id: local } = arg;
      fn_9614467d(local);
      local_a1e12a9e_22.clearChatMessages(local);
      const local_2 = local.getState();
      fn_70ba4dad(
        -(
          local_2.chats.find((arg) => arg.chat_id === local)?.unread_count ?? 0
        ),
      );
      local.setState({
        messagesByChat: {
          ...local_2.messagesByChat,
          [local]: (local_2.messagesByChat[local] ?? []).filter(
            (arg) => arg._sendStatus,
          ),
        },
        windowEpochByChat: {
          ...local_2.windowEpochByChat,
          [local]: (local_2.windowEpochByChat[local] ?? 0) + 1,
        },
        hasNewerByChat: {
          ...local_2.hasNewerByChat,
          [local]: false,
        },
        isJumpedByChat: {
          ...local_2.isJumpedByChat,
          [local]: false,
        },
        chats: local_2.chats.map((arg) => {
          if (arg.chat_id === local) {
            return {
              ...fn_d8537a0c(arg, null),
              unread_count: 0,
            };
          }
          return arg;
        }),
      });
      fn_b1707d9e(local);
      break;
    }
  }
}
let local_0a9fda83_6 = null;
let local_9b12006c_2 = false;
let local_0a9fda83_7 = null;
let local_9b12006c_3 = false;
let local_9b12006c_4 = false;
let local_f06debfc_40 = 0;
let local_0a9fda83_8 = null;
function fn_89a100d3() {
  return local_9b12006c_2;
}
function fn_ae220630() {
  return local_9b12006c_5 || local_0a9fda83_8 !== null;
}
function fn_f66783a8(arg) {
  if (local_9b12006c_2) {
    local_0a9fda83_7 = arg;
  }
}
function fn_6140d0fa(arg, arg_2 = false) {
  if (!local_9b12006c_2) {
    local_0a9fda83_6 =
      arg_2 || local_0a9fda83_6 === null
        ? arg
        : Math.max(local_0a9fda83_6, arg);
    local_a1e12a9e_22.setLastEventSeq(local_0a9fda83_6, arg_2);
  }
}
function fn_8c878088(arg) {
  if (local_0a9fda83_6 !== null || local_9b12006c_2) {
    return false;
  }
  return ((local_0a9fda83_6 = arg), true);
}
function fn_0908a223() {
  local_0a9fda83_6 = null;
  local_9b12006c_5 = false;
  local_9b12006c_6 = false;
  fn_00b8da40();
  local_9b12006c_2 = false;
  local_0a9fda83_7 = null;
  local_9b12006c_3 = false;
  local_9b12006c_4 = false;
  fn_0d0c2e7f();
  local_a1e12a9e_41.clear();
  local_657db3b7_4 = undefined;
  local_f06debfc_42 = 0;
  for (const local of local_a1e12a9e_42.values()) {
    if (local.timer) {
      clearTimeout(local.timer);
    }
  }
  local_a1e12a9e_42.clear();
  local_f06debfc_41 += 1;
  fn_cc8e1252();
}
function fn_622807ad() {
  return (
    local_3f76ebfb.getState().wsConnected &&
    local_0a9fda83_6 !== null &&
    !local_9b12006c_5 &&
    !local_9b12006c_2 &&
    !local_9b12006c_4
  );
}
function fn_0d0c2e7f() {
  if (local_0a9fda83_8 !== null) {
    clearTimeout(local_0a9fda83_8);
  }
  local_0a9fda83_8 = null;
  local_f06debfc_40 = 0;
}
function fn_90301e0b() {
  if (local_0a9fda83_8 !== null) {
    return;
  }
  const local = symbol_013();
  const local_2 = Math.min(1000 * 2 ** local_f06debfc_40, 30000);
  local_f06debfc_40 = Math.min(local_f06debfc_40 + 1, 5);
  local_0a9fda83_8 = setTimeout(() => {
    local_0a9fda83_8 = null;
    if (symbol_010(local) && (local_9b12006c_2 || local_9b12006c_4)) {
      fn_7286a683();
    }
  }, local_2);
}
async function fn_a142f65a(arg) {
  if (local_9b12006c_3) {
    await local_a1e12a9e_22.clearAllMessages();
    if (!symbol_010(arg)) {
      return;
    }
    local_9b12006c_3 = false;
  }
  local_0a9fda83_7 = null;
  local_9b12006c_4 = true;
  const local = await fn_847bc89c();
  if (!symbol_010(arg)) {
    return;
  }
  if (!local || local_0a9fda83_7 === null) {
    fn_90301e0b();
    return;
  }
  const local_2 = local_0a9fda83_7;
  local_9b12006c_2 = false;
  local_0a9fda83_7 = null;
  fn_0d0c2e7f();
  fn_6140d0fa(local_2, true);
}
let local_9b12006c_5 = false;
let local_9b12006c_6 = false;
const local_a1e12a9e_40 = new Set();
function fn_00b8da40() {
  for (const local of local_a1e12a9e_40) {
    local();
  }
  local_a1e12a9e_40.clear();
}
function fn_1f67dd2d() {
  const local = local_3f76ebfb.getState();
  const local_2 = Object.fromEntries(
    Object.entries(local.messagesByChat)
      .map(([arg, arg_2]) => [arg, arg_2.filter((arg) => arg._sendStatus)])
      .filter(([, arg]) => arg.length > 0),
  );
  local_3f76ebfb.setState({
    messagesByChat: local_2,
    messagesStatus: {},
    hasMoreByChat: {},
    hasNewerByChat: {},
    isJumpedByChat: {},
    isLoadingMoreByChat: {},
    isLoadingNewerByChat: {},
    isExitingToLatestByChat: {},
    windowEpochByChat: Object.fromEntries(
      Array.from(
        new Set([
          ...local.chats.map((arg) => arg.chat_id),
          ...Object.keys(local.messagesByChat),
          ...Object.keys(local.messagesStatus),
          ...Object.keys(local.windowEpochByChat),
          ...(local.activeChatId ? [local.activeChatId] : []),
        ]),
      ).map((arg) => [arg, (local.windowEpochByChat[arg] ?? 0) + 1]),
    ),
  });
}
async function fn_7286a683() {
  const local = symbol_013();
  if (local_9b12006c_5) {
    local_9b12006c_6 = true;
    return;
  }
  local_9b12006c_5 = true;
  try {
    if (
      (local_9b12006c_2 || local_0a9fda83_6 === null) &&
      (!local_9b12006c_2 &&
        local_0a9fda83_6 === null &&
        ((local_9b12006c_3 = true), fn_1f67dd2d()),
      (local_9b12006c_2 = true),
      await fn_a142f65a(local),
      !symbol_010(local) || local_9b12006c_2)
    ) {
      return;
    }
    while (true) {
      const local = local_0a9fda83_6 ?? 0;
      const local_2 = await local_e3e2a477.getUpdates(local);
      if (!symbol_010(local)) {
        return;
      }
      if (local_0a9fda83_6 === local) {
        if (local_2.reset_required) {
          local_9b12006c_2 = true;
          local_9b12006c_3 = true;
          fn_1f67dd2d();
          await fn_a142f65a(local);
          if (!symbol_010(local) || local_9b12006c_2) {
            return;
          }
          continue;
        }
        for (const local of local_2.chats ?? []) {
          local_a1e12a9e_41.add(local.chat_id);
        }
        for (const local of local_2.events) {
          fn_be286373(local);
        }
        if (local_2.chats && local_2.chats.length > 0) {
          fn_58e95fec(local_2.chats);
        }
        fn_6140d0fa(local_2.next_event_seq);
        if (local_2.events.length === 0 || local_2.next_event_seq <= local) {
          local_9b12006c_4 = false;
          fn_0d0c2e7f();
          return;
        }
      }
    }
  } catch {
    if (symbol_010(local)) {
      local_9b12006c_4 = true;
      fn_90301e0b();
    }
  } finally {
    if (symbol_010(local)) {
      local_a1e12a9e_41.clear();
      local_9b12006c_5 = false;
      if (local_9b12006c_6 && !local_9b12006c_2 && !local_9b12006c_4) {
        local_9b12006c_6 = false;
        fn_7286a683();
      } else if (local_9b12006c_2 || local_9b12006c_4) {
        local_9b12006c_6 = false;
      }
      if (!local_9b12006c_5) {
        fn_00b8da40();
      }
    }
  }
}
const local_a1e12a9e_41 = new Set();
function fn_58e95fec(arg) {
  local_a1e12a9e_22.upsertChats(arg);
  local_3f76ebfb.setState((arg) => {
    let local = arg.chats;
    let local_2 = 0;
    for (const local of arg) {
      const local = local.findIndex((arg) => arg.chat_id === local.chat_id);
      local_2 +=
        local.unread_count - (local >= 0 ? local[local].unread_count : 0);
      local =
        local >= 0
          ? local.map((arg, arg_2) => {
              if (arg_2 === local) {
                return local;
              }
              return arg;
            })
          : [local, ...local];
    }
    fn_70ba4dad(local_2);
    return {
      chats: local,
    };
  });
}
function fn_3c16267c(arg, arg_2 = 1) {
  if (local_9b12006c_2) {
    return;
  }
  const local = arg?.event_seq;
  if (
    typeof local !== "number" ||
    local_0a9fda83_6 === null ||
    local <= local_0a9fda83_6
  ) {
    return;
  }
  const local_2 = Math.max(arg?.event_seq_count ?? 1, arg_2);
  if (local - local_0a9fda83_6 <= local_2) {
    fn_6140d0fa(local);
    return;
  }
  fn_7286a683();
}
async function fn_847bc89c() {
  const local = symbol_013();
  if (
    !(await local_3f76ebfb.getState().loadChats({
      bootstrap: true,
      background: true,
    })) ||
    !symbol_010(local)
  ) {
    return false;
  }
  fn_ba681cf0();
  const local_2 = local_3f76ebfb.getState();
  const local_3 = local_2.activeChatId;
  if (
    (local_3 &&
      !(local_2.messagesStatus[local_3] === "ready"
        ? await fn_f6c3af87(local_3)
        : await local_2.loadMessages(local_3, {
            forceNetwork: true,
          }))) ||
    !symbol_010(local)
  ) {
    return false;
  }
  const local_4 = local_3f76ebfb.getState();
  return (
    local_4.chatsStatus === "ready" &&
    (!local_3 || local_4.messagesStatus[local_3] === "ready")
  );
}
async function fn_f6c3af87(arg) {
  const local = symbol_013();
  const local_2 = local_3f76ebfb.getState();
  const local_3 = local_2.messagesStatus[arg];
  if (local_3 === "error") {
    await local_2.loadMessages(arg);
    return (
      symbol_010(local) &&
      local_3f76ebfb.getState().messagesStatus[arg] === "ready"
    );
  }
  if (local_3 !== "ready") {
    return false;
  }
  if (local_2.isJumpedByChat[arg]) {
    return true;
  }
  const local_4 = local_2.windowEpochByChat[arg] ?? 0;
  try {
    let local = local_3f76ebfb.getState().messagesByChat[arg] ?? [];
    const local_2 = await fn_97e1018f(
      arg,
      () => {
        local = local_3f76ebfb.getState().messagesByChat[arg] ?? [];
        return local_e3e2a477.getMessages(arg, {
          limit: local_f06debfc_30,
        });
      },
      () =>
        symbol_010(local) &&
        (local_3f76ebfb.getState().windowEpochByChat[arg] ?? 0) === local_4,
    );
    if (
      !symbol_010(local) ||
      (local_3f76ebfb.getState().windowEpochByChat[arg] ?? 0) !== local_4
    ) {
      return false;
    }
    for (const local of local_2.messages) {
      fn_c42bf40b(local.attachments);
    }
    const local_3 = local_3f76ebfb.getState();
    if (
      (local_3.windowEpochByChat[arg] ?? 0) !== local_4 ||
      local_3.isJumpedByChat[arg]
    ) {
      return false;
    }
    const local_4 = local_3.messagesByChat[arg] ?? [];
    const local_5 = local_4.filter((arg) => arg._sendStatus);
    const local_6 = local_4.filter((arg) => !arg._sendStatus);
    const local_7 = new Set(local_2.messages.map((arg) => arg.message_id));
    const local_8 = local_6.some((arg) => local_7.has(arg.message_id));
    let local_9;
    let local_10 = null;
    let local_11 = false;
    if (local_2.messages.length < local_f06debfc_30) {
      local_9 = [...local_5, ...local_2.messages];
      local_10 = false;
    } else if (local_6.length === 0 || local_8) {
      const local = fn_5db620e2(
        local_2.messages[local_2.messages.length - 1].message_id,
      );
      const local_2 = local_6.filter(
        (arg) =>
          !local_7.has(arg.message_id) && fn_5db620e2(arg.message_id) < local,
      );
      local_9 = [...local_5, ...local_2.messages, ...local_2];
    } else {
      local_9 = [...local_5, ...local_2.messages];
      local_10 = true;
      local_11 = true;
    }
    local_9 = fn_2f920c5b(local, local_4, local_9, true);
    local_3f76ebfb.setState((arg) => ({
      messagesByChat: {
        ...arg.messagesByChat,
        [arg]: local_9,
      },
      readCursors: {
        ...arg.readCursors,
        [arg]: fn_0792a947(arg.readCursors[arg], local_2.read_cursors),
      },
      myLastRead: local_2.my_last_read
        ? fn_bc690cfd(arg.myLastRead, arg, local_2.my_last_read.message_id)
        : arg.myLastRead,
      ...(local_10 !== null
        ? {
            hasMoreByChat: {
              ...arg.hasMoreByChat,
              [arg]: local_10,
            },
          }
        : {}),
      ...(local_11
        ? {
            windowEpochByChat: {
              ...arg.windowEpochByChat,
              [arg]: (arg.windowEpochByChat[arg] ?? 0) + 1,
            },
            hasNewerByChat: {
              ...arg.hasNewerByChat,
              [arg]: false,
            },
            isJumpedByChat: {
              ...arg.isJumpedByChat,
              [arg]: false,
            },
            isLoadingMoreByChat: {
              ...arg.isLoadingMoreByChat,
              [arg]: false,
            },
            isLoadingNewerByChat: {
              ...arg.isLoadingNewerByChat,
              [arg]: false,
            },
          }
        : {}),
    }));
    return true;
  } catch {
    return false;
  }
}
let local_f06debfc_41 = 0;
async function fn_bf8705b9() {
  const local = symbol_013();
  const local_2 = ++local_f06debfc_41;
  const local_3 = () => symbol_010(local) && local_2 === local_f06debfc_41;
  const local_4 = local_3f76ebfb.getState();
  const local_5 = Array.from(
    new Set(
      local_4.chats.map((arg) => arg.other_user_id).filter((arg) => !!arg),
    ),
  );
  if (local_5.length === 0) {
    return;
  }
  let local_6;
  try {
    local_6 =
      typeof local_e3e2a477.getPresenceMany === "function"
        ? await fn_544a1e5a(
            local_5,
            (arg) => local_e3e2a477.getPresenceMany(arg),
            local_3,
          )
        : await fn_8af6aa04(
            local_5,
            (arg) => local_e3e2a477.getPresence(arg),
            local_3,
          );
  } catch (error) {
    const local = error?.status;
    if (!local_3() || (local !== 404 && local !== 405)) {
      return;
    }
    local_6 = await fn_8af6aa04(
      local_5,
      (arg) => local_e3e2a477.getPresence(arg),
      local_3,
    );
  }
  if (!local_3()) {
    return;
  }
  const local_7 = local_3f76ebfb.getState();
  const local_8 = new Set(local_7.onlineUsers);
  for (const [local, local_2] of local_6) {
    fn_b5bc0cac(local, local_2) &&
      (local_2.online ? local_8.add(local) : local_8.delete(local));
  }
  local_3f76ebfb.setState({
    onlineUsers: local_8,
  });
}
const local_a1e12a9e_42 = new Map();
function fn_d6b673bc(arg) {
  const local = local_a1e12a9e_42.get(arg);
  if (local) {
    local.dirty = true;
    return;
  }
  if (local_a1e12a9e_42.size >= 256) {
    return;
  }
  const local_2 = symbol_013();
  const local_3 = {
    timer: null,
    running: false,
    dirty: false,
    attempts: 0,
  };
  local_a1e12a9e_42.set(arg, local_3);
  const local_4 = () => {
    local_3.timer = setTimeout(
      () => {
        local_5();
      },
      local_3.attempts ? Math.min(4000, 250 * 2 ** local_3.attempts) : 80,
    );
  };
  const local_5 = async () => {
    local_3.timer = null;
    if (local_a1e12a9e_42.get(arg) !== local_3 || !symbol_010(local_2)) {
      return;
    }
    local_3.running = true;
    local_3.dirty = false;
    const local = local_3f76ebfb
      .getState()
      .chats.find((arg) => arg.chat_id === arg);
    if (!local) {
      local_a1e12a9e_42.delete(arg);
      return;
    }
    try {
      const local = await local_e3e2a477.getChat(arg);
      if (local_a1e12a9e_42.get(arg) !== local_3 || !symbol_010(local_2)) {
        return;
      }
      const local_2 = local_3f76ebfb
        .getState()
        .chats.find((arg) => arg.chat_id === arg);
      if (local_2 === local) {
        fn_58e95fec([local]);
      } else if (local_2) {
        local_3.dirty = true;
      }
      local_3.attempts = 0;
    } catch (error) {
      const local = error.status;
      if (!local || local === 429 || local >= 500) {
        local_3.dirty = ++local_3.attempts < 3;
      }
    } finally {
      local_3.running = false;
      local_a1e12a9e_42.get(arg) === local_3 &&
        (local_3.dirty && symbol_010(local_2)
          ? local_4()
          : local_a1e12a9e_42.delete(arg));
    }
  };
  local_4();
}
let local_657db3b7_4;
let local_f06debfc_42 = 0;
function fn_145eacc3() {
  if (local_657db3b7_4) {
    return local_657db3b7_4.promise;
  }
  const local = symbol_013();
  const local_2 = async () => {
    if (local_657db3b7_4 === local_5) {
      try {
        if (!symbol_010(local)) {
          return;
        }
        local_5.started = true;
        local_f06debfc_42 = Date.now() + 1000;
        await local_3f76ebfb.getState().loadChats({
          background: true,
        });
      } finally {
        if (local_657db3b7_4 === local_5) {
          local_657db3b7_4 = undefined;
          if (local_5.dirty && symbol_010(local)) {
            fn_8f06f7f5();
          }
        }
      }
    }
  };
  const local_3 = Math.max(80, local_f06debfc_42 - Date.now());
  const local_4 = new Promise((arg) => setTimeout(arg, local_3)).then(local_2);
  const local_5 = {
    promise: local_4,
    started: false,
    dirty: false,
  };
  local_657db3b7_4 = local_5;
  return local_4;
}
function fn_8f06f7f5() {
  if (local_657db3b7_4?.started) {
    local_657db3b7_4.dirty = true;
  }
  fn_145eacc3().catch(() => {});
}
const local_f06debfc_43 = 100;
const local_f06debfc_44 = 100;
async function fn_c8da765e(arg, arg_2 = () => true) {
  const local = [];
  const local_2 = new Set();
  const local_3 = new Set();
  let local_4;
  let local_5;
  let local_6 = false;
  const local_7 = (arg) => ({
    chats: local,
    event_seq: local_5,
    complete: arg,
  });
  for (let local = 0; local < local_f06debfc_44; local++) {
    if (!arg_2()) {
      return local_7(false);
    }
    const local = await arg({
      limit: local_f06debfc_43,
      before: local_4,
    });
    if (!arg_2()) {
      return local_7(false);
    }
    if (local === 0) {
      local_5 = local.event_seq;
    }
    for (const local of local.chats) {
      if (!local_2.has(local.chat_id)) {
        local_2.add(local.chat_id);
        local.push(local);
      }
    }
    if (local.next_before !== undefined) {
      if (local.next_before === null) {
        return local_7(!local_6);
      }
      if (
        typeof local.next_before !== "string" ||
        !local.next_before ||
        local_3.has(local.next_before)
      ) {
        return local_7(false);
      }
      local_3.add(local.next_before);
      local_4 = local.next_before;
      continue;
    }
    if (local.chats.length < local_f06debfc_43) {
      return local_7(!local_6);
    }
    local_6 = true;
    const local_2 = local.chats.at(-1)?.last_message?.at;
    const local_3 = local_2 ? Date.parse(local_2) : Number.NaN;
    if (!Number.isFinite(local_3)) {
      return local_7(false);
    }
    const local_4 = String(Math.max(1, local_3 - 1));
    if (local_3.has(local_4)) {
      return local_7(false);
    }
    local_3.add(local_4);
    local_4 = local_4;
  }
  return local_7(false);
}
function fn_89d5a3d3(arg) {
  let local = false;
  let local_2 = false;
  const local_3 = async (arg = false) => {
    if (!(
      local ||
      local_2 ||
      !arg.current() ||
      !arg.ready() ||
      arg.busy() ||
      (!arg && arg.connected())
    )) {
      local_2 = true;
      try {
        await arg.sync();
      } catch {
      } finally {
        local_2 = false;
      }
    }
  };
  const local_4 = () => {
    local_3(true);
  };
  const local_5 = setInterval(() => {
    local_3();
  }, 5000);
  window.addEventListener("online", local_4);
  document.addEventListener("visibilitychange", local_4);
  return () => {
    local = true;
    clearInterval(local_5);
    window.removeEventListener("online", local_4);
    document.removeEventListener("visibilitychange", local_4);
  };
}
const local_a1e12a9e_43 = new Set();
function fn_260a8521(arg) {
  local_a1e12a9e_43.add(arg);
  return () => local_a1e12a9e_43.delete(arg);
}
const local_aac74809 = imported_5((arg, arg_2) => ({
  isOpen: false,
  images: [],
  initialIndex: 0,
  sourceRect: null,
  resolveSourceRect: null,
  session: 0,
  zoomable: false,
  thumbs: false,
  open: (arg, arg_2 = 0, arg_3 = null, arg_4 = null, arg_5) =>
    arg({
      isOpen: true,
      images: arg,
      initialIndex: arg_2,
      sourceRect: arg_3,
      resolveSourceRect: arg_4,
      zoomable: arg_5?.zoomable ?? false,
      thumbs: arg_5?.thumbs ?? false,
      session: arg_2().session + 1,
    }),
  close: (arg) => {
    if (!(arg !== undefined && arg !== arg_2().session)) {
      arg({
        isOpen: false,
        images: [],
        initialIndex: 0,
        sourceRect: null,
        resolveSourceRect: null,
        zoomable: false,
        thumbs: false,
      });
    }
  },
}));
symbol_025(() => local_aac74809.getState().close());
const local_523d539b = imported_5((arg, arg_2) => ({
  isOpen: false,
  options: null,
  session: 0,
  open: (arg) =>
    arg({
      isOpen: true,
      options: arg,
      session: arg_2().session + 1,
    }),
  close: () =>
    arg({
      isOpen: false,
      options: null,
    }),
}));
symbol_025(() => local_523d539b.getState().close());
const symbol_026 = imported_5((arg) => ({
  track: null,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 1,
  muted: false,
  playbackRate: 1,
  activeAudioId: null,
  setActiveAudio: (arg) =>
    arg({
      activeAudioId: arg,
    }),
}));
class clazz_e92ae479 {
  command = 0;
  cancel() {
    this.command++;
  }
  async prepare(arg, arg_2, arg_3, arg_4) {
    const local = ++this.command;
    if (!arg_2) {
      return arg_4();
    }
    const local_2 = await arg_2();
    if (local !== this.command || !arg_4() || !local_2) {
      return false;
    }
    return (
      local_2 !== arg.getAttribute("src") &&
        ((arg.src = local_2), (arg.currentTime = Math.max(0, arg_3))),
      true
    );
  }
}
const local_a1e12a9e_44 = new clazz_e92ae479();
function fn_e1946866() {
  local_a1e12a9e_44.cancel();
  symbol_026.setState({
    track: null,
    isPlaying: false,
    currentTime: 0,
    duration: 0,
  });
}
symbol_025(() => {
  fn_e1946866();
  symbol_026.setState({
    activeAudioId: null,
  });
});
function fn_5632afdb(arg) {
  if (
    !arg.chat_id ||
    ![
      "message_deleted",
      "messages_deleted",
      "history_cleared",
      "chat_deleted",
    ].includes(arg.type)
  ) {
    return;
  }
  const local = arg.type === "history_cleared" || arg.type === "chat_deleted";
  const local_2 = new Set(
    arg.message_ids ?? (arg.message_id ? [arg.message_id] : []),
  );
  const local_3 = (arg) =>
    !!arg &&
    arg.chatId === arg.chat_id &&
    (local || local_2.has(arg.messageId));
  const local_4 = local_aac74809.getState();
  if (local_4.isOpen && local_4.images.some((arg) => local_3(arg.source))) {
    local_4.close(local_4.session);
  }
  const local_5 = local_523d539b.getState();
  if (local_5.isOpen && local_3(local_5.options?.source)) {
    local_5.close();
  }
  if (local_3(symbol_026.getState().track?.source)) {
    fn_e1946866();
  }
}
let local_0a9fda83_9 = null;
const local_f06debfc_45 = 4000;
const local_a1e12a9e_45 = new Map();
const local_a1e12a9e_46 = new Map();
const local_a1e12a9e_47 = new Map();
const local_a1e12a9e_48 = new Map();
const local_a1e12a9e_49 = new Map();
let local_f06debfc_46 = 0;
let local_657db3b7_5;
function fn_43f5a743(arg) {
  const local = local_a1e12a9e_47.get(arg);
  if (local) {
    clearTimeout(local);
  }
  local_a1e12a9e_47.delete(arg);
  local_a1e12a9e_48.delete(arg);
}
function fn_9614467d(arg) {
  local_a1e12a9e_49.delete(arg);
  local_a1e12a9e_46.delete(arg);
  fn_43f5a743(arg);
}
function fn_d7728abb(arg) {
  if (local_a1e12a9e_47.has(arg)) {
    return;
  }
  const local = local_a1e12a9e_48.get(arg) ?? 0;
  const local_2 = Math.min(1000 * 2 ** local, 30000);
  local_a1e12a9e_48.set(arg, local + 1);
  const local_3 = symbol_013();
  local_a1e12a9e_47.set(
    arg,
    setTimeout(() => {
      local_a1e12a9e_47.delete(arg);
      if (!symbol_010(local_3)) {
        return;
      }
      const local = local_a1e12a9e_46.get(arg);
      if (local) {
        local_3f76ebfb.getState().markRead(arg, local);
      }
    }, local_2),
  );
}
function fn_383a8a5c(arg, arg_2) {
  const local = new Set(arg_2.map((arg) => arg.message_id));
  const local_2 = arg.filter(
    (arg) => arg._sendStatus && !local.has(arg.message_id),
  );
  const local_3 = new Map(arg.map((arg) => [arg.message_id, arg]));
  return [
    ...local_2,
    ...arg_2.map((arg) => fn_9e9059a4(local_3.get(arg.message_id), arg)),
  ];
}
let local_0a9fda83_10 = null;
const local_3f76ebfb = imported_5((arg, arg_2) => ({
  chats: [],
  chatsStatus: "idle",
  chatsError: null,
  messagesByChat: {},
  messagesStatus: {},
  hasMoreByChat: {},
  isLoadingMoreByChat: {},
  olderLoadErrorByChat: {},
  readCursors: {},
  myLastRead: {},
  isAtLiveBottomByChat: {},
  hasNewerByChat: {},
  isJumpedByChat: {},
  isLoadingNewerByChat: {},
  isExitingToLatestByChat: {},
  windowEpochByChat: {},
  scrollIntent: null,
  openingChat: false,
  activeOpenToken: 0,
  firstUnreadByChat: {},
  activeChatId: null,
  onlineUsers: new Set(),
  typingByChat: {},
  wsConnected: local_a1e12a9e_25.isConnected,
  infoPanelOpen: false,
  infoPanelTab: "media",
  draftUser: null,
  confirmedDraft: null,
  wsUnsub: null,
  stateUnsub: null,
  init() {
    const local = symbol_013();
    if (
      local_657db3b7_5?.session === local &&
      (!local_657db3b7_5.ready ||
        (arg_2().chatsStatus === "ready" && fn_622807ad()))
    ) {
      return local_657db3b7_5.promise;
    }
    const local_2 = {
      session: local,
      promise: Promise.resolve(),
      ready: false,
    };
    local_2.promise = (async () => {
      const { wsUnsub: local } = arg_2();
      if (!local) {
        const local = local_a1e12a9e_25.addEventListener((arg) =>
          fn_26cc4007(arg),
        );
        arg({
          wsUnsub: local,
        });
      }
      const local_2 = fn_eb3b765e();
      if (local_2) {
        const local = await local_a1e12a9e_22.start(local_2);
        if (!symbol_010(local) || (await fn_11e49da6(), !symbol_010(local))) {
          return;
        }
        if (local) {
          if (typeof local.eventSeq === "number") {
            fn_8c878088(local.eventSeq);
          }
          if (local.chats.length > 0 && arg_2().chatsStatus === "idle") {
            arg({
              chats: local.chats,
              chatsStatus: "ready",
            });
          }
          (async () => {
            for (const local of local.chats.slice(0, local_f06debfc_31)) {
              if (!symbol_010(local)) {
                return;
              }
              await fn_d31554c2(local.chat_id);
            }
          })();
        }
      }
      if (!arg_2().stateUnsub) {
        const local = local_a1e12a9e_25.addStateListener((arg) => {
          arg({
            wsConnected: arg,
          });
          if (arg) {
            fn_bf8705b9();
            for (const [local, local_2] of local_a1e12a9e_46) {
              arg_2().markRead(local, local_2);
            }
            fn_7286a683();
          }
        });
        arg({
          stateUnsub: local,
          wsConnected: local_a1e12a9e_25.isConnected,
        });
      }
      await fn_7286a683();
      if (symbol_010(local)) {
        await arg_2().loadChats();
        if (symbol_010(local)) {
          if (!local_0a9fda83_9 && typeof document !== "undefined") {
            local_0a9fda83_9 = fn_89d5a3d3({
              ready: () => !document.hidden && navigator.onLine !== false,
              connected: () => arg_2().wsConnected,
              busy: fn_ae220630,
              current: () => symbol_010(local),
              sync: fn_7286a683,
            });
          }
          fn_bf8705b9();
        }
      }
    })()
      .then(() => {
        local_2.ready = arg_2().chatsStatus === "ready" && fn_622807ad();
        if (local_657db3b7_5 === local_2 && !local_2.ready) {
          local_657db3b7_5 = undefined;
        }
      })
      .catch((arg) => {
        if (local_657db3b7_5 === local_2) {
          local_657db3b7_5 = undefined;
        }
        if (symbol_010(local)) {
          arg({
            chatsStatus: "error",
            chatsError: "Не удалось загрузить чаты",
          });
        }
        throw arg;
      });
    local_657db3b7_5 = local_2;
    return local_2.promise;
  },
  dispose() {},
  async setActiveChat(arg) {
    const local = symbol_013();
    const local_2 = fn_fbba3325();
    arg((arg) => ({
      activeChatId: arg,
      scrollIntent: null,
      openingChat: !!arg,
      activeOpenToken: local_2,
      firstUnreadByChat: arg
        ? {
            ...arg.firstUnreadByChat,
            [arg]: undefined,
          }
        : arg.firstUnreadByChat,
      ...(arg
        ? {
            isAtLiveBottomByChat: {
              ...arg.isAtLiveBottomByChat,
              [arg]: false,
            },
          }
        : {}),
    }));
    if (arg) {
      try {
        const local = arg_2().messagesStatus[arg];
        const local_2 =
          (arg_2().chats.find((arg) => arg.chat_id === arg)?.unread_count ??
            0) > 0;
        const local_3 = fn_4353d25c(arg);
        local === "ready" &&
        local_3 &&
        arg_2().messagesByChat[arg]?.some(
          (arg) => arg.message_id === local_3.messageId,
        )
          ? !fn_622807ad() && local_0a9fda83_6 !== null && fn_7286a683()
          : local_2 || arg_2().chatsStatus !== "ready" || local !== "ready"
            ? await arg_2().loadMessages(arg)
            : arg_2().isJumpedByChat[arg]
              ? await arg_2().exitToLatest(arg)
              : !fn_622807ad() && local_0a9fda83_6 !== null && fn_7286a683();
      } finally {
        if (symbol_010(local) && arg_2().activeOpenToken === local_2) {
          const local = fn_4353d25c(arg);
          const local_2 =
            local &&
            arg_2().messagesByChat[arg]?.some(
              (arg) => arg.message_id === local.messageId,
            );
          if (local && !local_2) {
            fn_15da0087(arg, null, local);
          }
          arg({
            openingChat: false,
            ...(local_2
              ? {
                  scrollIntent: {
                    chatId: arg,
                    token: fn_fbba3325(),
                    kind: "message",
                    messageId: local.messageId,
                    highlight: false,
                    windowReplaced: true,
                    align: "start",
                    viewportOffset: local.offset,
                  },
                }
              : {}),
          });
        }
      }
    }
  },
  async loadChats(arg) {
    const local = symbol_013();
    const local_2 = local_f06debfc_20;
    if (!arg?.background || arg.bootstrap) {
      arg({
        chatsStatus: "loading",
        chatsError: null,
      });
    }
    try {
      const local = await fn_c8da765e(
        (arg) => local_e3e2a477.getChats(arg, arg?.background),
        () => symbol_010(local),
      );
      if (!symbol_010(local)) {
        return false;
      }
      const local_2 =
        typeof local.event_seq === "number" &&
        local_0a9fda83_6 !== null &&
        local_0a9fda83_6 > local.event_seq;
      const local_3 = arg?.bootstrap
        ? local.chats
        : fn_53d69dc3(
            arg_2().chats,
            local.chats,
            local_2,
            local.complete,
            local_2,
          );
      if (arg?.bootstrap && typeof local.event_seq === "number") {
        fn_87d9ad30();
        fn_f66783a8(local.event_seq);
      }
      arg({
        chats: fn_9cf07446(local_3),
        chatsStatus: "ready",
        chatsError: null,
      });
      local_a1e12a9e_22.replaceChats(local_3, local.complete && !local_2);
      fn_52ea0275();
      return local.complete;
    } catch (error) {
      if (!(!symbol_010(local) || (arg?.background && !arg.bootstrap))) {
        arg({
          chatsStatus: "error",
          chatsError:
            error instanceof Error
              ? error.message
              : "Не удалось загрузить чаты",
        });
      }
      return false;
    }
  },
  async loadMessages(arg, arg_2) {
    const local = symbol_013();
    if (arg_2().chatsStatus !== "ready") {
      await arg_2().loadChats();
    }
    if (!symbol_010(local)) {
      return false;
    }
    const local_2 =
      (arg_2().chats.find((arg) => arg.chat_id === arg)?.unread_count ?? 0) > 0;
    const local_3 =
      !local_2 && !arg_2?.forceNetwork && (await fn_d31554c2(arg));
    if (!symbol_010(local)) {
      return false;
    }
    if (local_3) {
      if (!fn_622807ad() && local_0a9fda83_6 !== null) {
        fn_7286a683();
      }
      return true;
    }
    const local_4 = arg_2().windowEpochByChat[arg] ?? 0;
    let local_5 = arg_2().messagesByChat[arg] ?? [];
    arg((arg) => ({
      messagesStatus: {
        ...arg.messagesStatus,
        [arg]: "loading",
      },
    }));
    try {
      const local = await fn_97e1018f(arg, async () => {
        if (
          !symbol_010(local) ||
          (arg_2().windowEpochByChat[arg] ?? 0) !== local_4
        ) {
          throw new Error("Session changed");
        }
        local_5 = arg_2().messagesByChat[arg] ?? [];
        const local = await local_e3e2a477.getMessages(arg, {
          limit: local_f06debfc_30,
          skipErrorToast: true,
        });
        return fn_372d4f21(
          local,
          local_2,
          fn_eb3b765e(),
          local_f06debfc_30,
          (arg) =>
            local_e3e2a477.getMessages(arg, {
              limit: local_f06debfc_30,
              before: arg,
            }),
          (arg) =>
            local_e3e2a477.getMessagesAround(arg, arg, local_f06debfc_32),
          () =>
            symbol_010(local) &&
            (arg_2().windowEpochByChat[arg] ?? 0) === local_4,
        );
      });
      if (
        !symbol_010(local) ||
        (arg_2().windowEpochByChat[arg] ?? 0) !== local_4
      ) {
        return false;
      }
      for (const local of local.messages) {
        fn_c42bf40b(local.attachments);
      }
      arg((arg) => ({
        messagesByChat: {
          ...arg.messagesByChat,
          [arg]: fn_2f920c5b(
            local_5,
            arg.messagesByChat[arg] ?? [],
            local.messages,
            !local.hasNewer,
          ),
        },
        messagesStatus: {
          ...arg.messagesStatus,
          [arg]: "ready",
        },
        hasMoreByChat: {
          ...arg.hasMoreByChat,
          [arg]: local.hasOlder,
        },
        windowEpochByChat: {
          ...arg.windowEpochByChat,
          [arg]: (arg.windowEpochByChat[arg] ?? 0) + 1,
        },
        hasNewerByChat: {
          ...arg.hasNewerByChat,
          [arg]: local.hasNewer,
        },
        isJumpedByChat: {
          ...arg.isJumpedByChat,
          [arg]: local.hasNewer,
        },
        isLoadingNewerByChat: {
          ...arg.isLoadingNewerByChat,
          [arg]: false,
        },
        isLoadingMoreByChat: {
          ...arg.isLoadingMoreByChat,
          [arg]: false,
        },
        readCursors: {
          ...arg.readCursors,
          [arg]: fn_0792a947(arg.readCursors[arg], local.read_cursors),
        },
        myLastRead: local.my_last_read
          ? fn_bc690cfd(arg.myLastRead, arg, local.my_last_read.message_id)
          : arg.myLastRead,
        firstUnreadByChat: {
          ...arg.firstUnreadByChat,
          [arg]: local.firstUnread,
        },
        ...(local.firstUnread && arg.activeChatId === arg
          ? {
              scrollIntent: {
                chatId: arg,
                token: fn_fbba3325(),
                kind: "message",
                messageId: local.firstUnread,
                highlight: false,
                windowReplaced: true,
                align: "start",
              },
            }
          : {}),
      }));
      const local_2 = arg_2().messagesByChat[arg] ?? [];
      if (local.hasNewer) {
        local_a1e12a9e_22.persistAroundPage(arg, local_2, local.hasOlder, true);
      } else {
        local_a1e12a9e_22.noteHeadPage(arg, local_2, !local.hasOlder);
      }
      const local_3 = fn_eb3b765e();
      local_a1e12a9e_22.saveReadCursors(arg, {
        ...Object.fromEntries(
          Object.entries(local.read_cursors).map(([arg, arg_2]) => [
            arg,
            arg_2.message_id,
          ]),
        ),
        ...(local_3 && local.my_last_read
          ? {
              [local_3]: local.my_last_read.message_id,
            }
          : {}),
      });
      return true;
    } catch {
      if (!(
        !symbol_010(local) || (arg_2().windowEpochByChat[arg] ?? 0) !== local_4
      )) {
        arg((arg) => ({
          messagesStatus: {
            ...arg.messagesStatus,
            [arg]: "error",
          },
        }));
      }
      return false;
    }
  },
  async loadMoreMessages(arg) {
    const local = symbol_013();
    const local_2 = arg_2();
    if (
      local_2.isLoadingMoreByChat[arg] ||
      local_2.hasMoreByChat[arg] === false
    ) {
      return;
    }
    const local_3 = local_2.messagesByChat[arg] ?? [];
    const local_4 = local_3[local_3.length - 1];
    if (!local_4) {
      return;
    }
    const local_5 = local_2.windowEpochByChat[arg] ?? 0;
    arg((arg) => ({
      isLoadingMoreByChat: {
        ...arg.isLoadingMoreByChat,
        [arg]: true,
      },
      olderLoadErrorByChat: {
        ...arg.olderLoadErrorByChat,
        [arg]: false,
      },
    }));
    const local_6 = local_0c84b6c7(arg);
    const local_7 = await local_a1e12a9e_22.loadOlder(
      arg,
      local_4.message_id,
      local_f06debfc_30,
    );
    const local_8 = local_0c84b6c7(arg) === local_6 ? local_7 : null;
    if (symbol_010(local)) {
      if (local_8 && local_8.kind !== "hole") {
        arg((arg) => {
          if ((arg.windowEpochByChat[arg] ?? 0) !== local_5) {
            return {
              isLoadingMoreByChat: {
                ...arg.isLoadingMoreByChat,
                [arg]: false,
              },
            };
          }
          if (local_8.kind === "end") {
            return {
              hasMoreByChat: {
                ...arg.hasMoreByChat,
                [arg]: false,
              },
              isLoadingMoreByChat: {
                ...arg.isLoadingMoreByChat,
                [arg]: false,
              },
            };
          }
          return {
            messagesByChat: {
              ...arg.messagesByChat,
              [arg]: [...(arg.messagesByChat[arg] ?? []), ...local_8.rows],
            },
            hasMoreByChat: {
              ...arg.hasMoreByChat,
              [arg]: local_8.hasMore,
            },
            isLoadingMoreByChat: {
              ...arg.isLoadingMoreByChat,
              [arg]: false,
            },
          };
        });
        return;
      }
      try {
        const local = await fn_97e1018f(
          arg,
          () =>
            local_e3e2a477.getMessages(arg, {
              limit: local_f06debfc_30,
              before: local_4.message_id,
              skipErrorToast: true,
            }),
          () =>
            symbol_010(local) &&
            (arg_2().windowEpochByChat[arg] ?? 0) === local_5,
        );
        if (
          !symbol_010(local) ||
          (arg_2().windowEpochByChat[arg] ?? 0) !== local_5
        ) {
          return;
        }
        for (const local of local.messages) {
          fn_c42bf40b(local.attachments);
        }
        arg((arg) => {
          if ((arg.windowEpochByChat[arg] ?? 0) !== local_5) {
            return {
              isLoadingMoreByChat: {
                ...arg.isLoadingMoreByChat,
                [arg]: false,
              },
            };
          }
          return {
            messagesByChat: {
              ...arg.messagesByChat,
              [arg]: [...(arg.messagesByChat[arg] ?? []), ...local.messages],
            },
            hasMoreByChat: {
              ...arg.hasMoreByChat,
              [arg]: local.messages.length >= local_f06debfc_30,
            },
            isLoadingMoreByChat: {
              ...arg.isLoadingMoreByChat,
              [arg]: false,
            },
          };
        });
        local_a1e12a9e_22.persistOlderPage(
          arg,
          local.messages,
          local_4.message_id,
          local.messages.length >= local_f06debfc_30,
        );
      } catch {
        if (
          !symbol_010(local) ||
          (arg_2().windowEpochByChat[arg] ?? 0) !== local_5
        ) {
          return;
        }
        arg((arg) => ({
          isLoadingMoreByChat: {
            ...arg.isLoadingMoreByChat,
            [arg]: false,
          },
          olderLoadErrorByChat: {
            ...arg.olderLoadErrorByChat,
            [arg]: true,
          },
        }));
      }
    }
  },
  async jumpToMessage(arg, arg_2) {
    const local = symbol_013();
    if (
      (arg_2().messagesByChat[arg] ?? []).some(
        (arg) => arg.message_id === arg_2,
      )
    ) {
      arg({
        scrollIntent: {
          chatId: arg,
          token: fn_fbba3325(),
          kind: "message",
          messageId: arg_2,
          highlight: true,
          windowReplaced: false,
        },
      });
      return;
    }
    const local_2 = arg_2().windowEpochByChat[arg] ?? 0;
    try {
      const local = await fn_97e1018f(
        arg,
        () =>
          local_e3e2a477.getMessagesAround(arg, arg_2, local_f06debfc_32, {
            skipErrorToast: true,
          }),
        () =>
          symbol_010(local) &&
          (arg_2().windowEpochByChat[arg] ?? 0) === local_2,
      );
      if (
        !symbol_010(local) ||
        (arg_2().windowEpochByChat[arg] ?? 0) !== local_2
      ) {
        return;
      }
      for (const local of local.messages) {
        fn_c42bf40b(local.attachments);
      }
      local_a1e12a9e_22.persistAroundPage(
        arg,
        local.messages,
        local.has_older ?? false,
        local.has_newer ?? false,
      );
      if (arg_2().activeChatId !== arg) {
        return;
      }
      local_0a9fda83_10?.(arg, "older");
      arg((arg) => ({
        messagesByChat: {
          ...arg.messagesByChat,
          [arg]: fn_383a8a5c(arg.messagesByChat[arg] ?? [], local.messages),
        },
        windowEpochByChat: {
          ...arg.windowEpochByChat,
          [arg]: (arg.windowEpochByChat[arg] ?? 0) + 1,
        },
        isLoadingMoreByChat: {
          ...arg.isLoadingMoreByChat,
          [arg]: false,
        },
        isLoadingNewerByChat: {
          ...arg.isLoadingNewerByChat,
          [arg]: false,
        },
        messagesStatus: {
          ...arg.messagesStatus,
          [arg]: "ready",
        },
        hasMoreByChat: {
          ...arg.hasMoreByChat,
          [arg]: local.has_older ?? false,
        },
        hasNewerByChat: {
          ...arg.hasNewerByChat,
          [arg]: local.has_newer ?? false,
        },
        isJumpedByChat: {
          ...arg.isJumpedByChat,
          [arg]: local.has_newer ?? false,
        },
        readCursors: {
          ...arg.readCursors,
          [arg]: fn_0792a947(arg.readCursors[arg], local.read_cursors),
        },
        myLastRead: local.my_last_read
          ? fn_bc690cfd(arg.myLastRead, arg, local.my_last_read.message_id)
          : arg.myLastRead,
        scrollIntent: {
          chatId: arg,
          token: fn_fbba3325(),
          kind: "message",
          messageId: arg_2,
          highlight: true,
          windowReplaced: true,
        },
      }));
    } catch (error) {
      if (!symbol_010(local) || arg_2().activeChatId !== arg) {
        return;
      }
      imported_14.error(
        imported_16(error) && error.status === 404
          ? "Сообщение недоступно"
          : "Не удалось открыть сообщение. Попробуйте ещё раз",
      );
    }
  },
  async loadNewerMessages(arg) {
    const local = symbol_013();
    const local_2 = arg_2();
    if (
      local_2.hasNewerByChat[arg] !== true ||
      local_2.isLoadingNewerByChat[arg]
    ) {
      return;
    }
    const local_3 = (local_2.messagesByChat[arg] ?? [])[0];
    if (!local_3 || local_3._tempId || local_3._sendStatus) {
      return;
    }
    const local_4 = local_2.windowEpochByChat[arg] ?? 0;
    arg((arg) => ({
      isLoadingNewerByChat: {
        ...arg.isLoadingNewerByChat,
        [arg]: true,
      },
    }));
    try {
      const local = await fn_97e1018f(
        arg,
        () =>
          local_e3e2a477.getMessagesAround(
            arg,
            local_3.message_id,
            local_f06debfc_32,
          ),
        () =>
          symbol_010(local) &&
          (arg_2().windowEpochByChat[arg] ?? 0) === local_4,
      );
      if (
        !symbol_010(local) ||
        (arg_2().windowEpochByChat[arg] ?? 0) !== local_4
      ) {
        return;
      }
      for (const local of local.messages) {
        fn_c42bf40b(local.attachments);
      }
      local_a1e12a9e_22.persistAroundPage(
        arg,
        local.messages,
        local.has_older ?? false,
        local.has_newer ?? false,
      );
      arg((arg) => {
        if ((arg.windowEpochByChat[arg] ?? 0) !== local_4) {
          return {};
        }
        const local = arg.messagesByChat[arg] ?? [];
        const local_2 = new Set(local.map((arg) => arg.message_id));
        const local_3 = local.messages.findIndex(
          (arg) => arg.message_id === local_3.message_id,
        );
        const local_4 = (
          local_3 >= 0 ? local.messages.slice(0, local_3) : local.messages
        ).filter((arg) => !local_2.has(arg.message_id) && !arg.is_deleted);
        const local_5 = local.has_newer ?? false;
        return {
          messagesByChat: {
            ...arg.messagesByChat,
            [arg]: [...local_4, ...local],
          },
          hasNewerByChat: {
            ...arg.hasNewerByChat,
            [arg]: local_5,
          },
          isJumpedByChat: {
            ...arg.isJumpedByChat,
            [arg]: local_5,
          },
          readCursors: {
            ...arg.readCursors,
            [arg]: fn_0792a947(arg.readCursors[arg], local.read_cursors),
          },
        };
      });
    } catch {
    } finally {
      if (symbol_010(local)) {
        arg((arg) => ({
          isLoadingNewerByChat: {
            ...arg.isLoadingNewerByChat,
            [arg]: false,
          },
        }));
      }
    }
  },
  async exitToLatest(arg) {
    const local = symbol_013();
    if (arg_2().isExitingToLatestByChat[arg]) {
      return false;
    }
    const local_2 = arg_2().windowEpochByChat[arg] ?? 0;
    let local_3 = arg_2().messagesByChat[arg] ?? [];
    arg((arg) => ({
      isExitingToLatestByChat: {
        ...arg.isExitingToLatestByChat,
        [arg]: true,
      },
    }));
    try {
      const local = await fn_97e1018f(
        arg,
        () => {
          local_3 = arg_2().messagesByChat[arg] ?? [];
          return local_e3e2a477.getMessages(arg, {
            limit: local_f06debfc_30,
          });
        },
        () =>
          symbol_010(local) &&
          (arg_2().windowEpochByChat[arg] ?? 0) === local_2,
      );
      if (
        !symbol_010(local) ||
        (arg_2().windowEpochByChat[arg] ?? 0) !== local_2
      ) {
        return false;
      }
      for (const local of local.messages) {
        fn_c42bf40b(local.attachments);
      }
      fn_15da0087(arg, null, local);
      arg_2().activeChatId === arg && local_0a9fda83_10?.(arg, "newer");
      arg((arg) => ({
        messagesByChat: {
          ...arg.messagesByChat,
          [arg]: fn_2f920c5b(
            local_3,
            arg.messagesByChat[arg] ?? [],
            local.messages,
            true,
          ),
        },
        windowEpochByChat: {
          ...arg.windowEpochByChat,
          [arg]: (arg.windowEpochByChat[arg] ?? 0) + 1,
        },
        isLoadingMoreByChat: {
          ...arg.isLoadingMoreByChat,
          [arg]: false,
        },
        isLoadingNewerByChat: {
          ...arg.isLoadingNewerByChat,
          [arg]: false,
        },
        messagesStatus: {
          ...arg.messagesStatus,
          [arg]: "ready",
        },
        hasMoreByChat: {
          ...arg.hasMoreByChat,
          [arg]: local.messages.length >= local_f06debfc_30,
        },
        hasNewerByChat: {
          ...arg.hasNewerByChat,
          [arg]: false,
        },
        isJumpedByChat: {
          ...arg.isJumpedByChat,
          [arg]: false,
        },
        readCursors: {
          ...arg.readCursors,
          [arg]: fn_0792a947(arg.readCursors[arg], local.read_cursors),
        },
        myLastRead: local.my_last_read
          ? fn_bc690cfd(arg.myLastRead, arg, local.my_last_read.message_id)
          : arg.myLastRead,
        scrollIntent:
          arg.activeChatId === arg
            ? {
                chatId: arg,
                token: fn_fbba3325(),
                kind: "bottom",
                highlight: false,
                windowReplaced: true,
              }
            : arg.scrollIntent,
      }));
      return true;
    } catch {
      return false;
    } finally {
      if (symbol_010(local)) {
        arg((arg) => ({
          isExitingToLatestByChat: {
            ...arg.isExitingToLatestByChat,
            [arg]: false,
          },
        }));
      }
    }
  },
  requestScrollToBottom(arg) {
    fn_15da0087(arg, null, symbol_013());
    arg({
      scrollIntent: {
        chatId: arg,
        token: fn_fbba3325(),
        kind: "bottom",
        highlight: false,
        windowReplaced: false,
      },
    });
  },
  async deleteChat(arg, arg_2) {
    if (
      arg_2 &&
      fn_0e5d3dcd(
        {
          kind: "chat",
          chatId: arg,
        },
        arg_2().chats,
      )
    ) {
      return;
    }
    const local = symbol_013();
    const local_2 = fn_c7bab6c2(arg);
    try {
      const local = await local_e3e2a477.deleteChat(arg, arg_2);
      if (
        !symbol_010(local) ||
        (fn_e3ef0196(local_2),
        typeof local?.event_seq === "number" &&
          local_0a9fda83_6 !== null &&
          local.event_seq <= local_0a9fda83_6)
      ) {
        return;
      }
      fn_0f5a4f81(arg);
      fn_3c16267c(local);
    } catch (error) {
      if (symbol_010(local)) {
        fn_bfcff195(arg, error);
        imported_14.error("Не удалось удалить чат. Попробуйте снова");
      }
    }
  },
  consumeScrollIntent(arg) {
    const local = arg_2().scrollIntent;
    if (local && local.token === arg) {
      arg({
        scrollIntent: null,
      });
    }
  },
  async sendMessage(arg, arg_2, arg_3, arg_4, arg_5, arg_6) {
    return (
      (await fn_0e7e642a(
        {
          kind: "chat",
          chatId: arg,
          replyToId: arg_3,
        },
        {
          kind: "files",
          text: arg_2,
          files: arg_4 ?? [],
          entities: arg_5,
        },
        undefined,
        undefined,
        arg_6,
      )) !== null
    );
  },
  async sendVoiceMessage(arg, arg_2, arg_3, arg_4, arg_5) {
    await fn_0e7e642a(
      {
        kind: "chat",
        chatId: arg,
        replyToId: arg_5,
      },
      {
        kind: "voice",
        blob: arg_2,
        durationSec: arg_3,
        waveformBase64: arg_4,
      },
    );
  },
  startDraft(arg) {
    arg((arg) => ({
      draftUser: arg,
      confirmedDraft:
        arg.confirmedDraft?.peerId === arg.id ? arg.confirmedDraft : null,
    }));
  },
  clearDraft() {
    arg({
      draftUser: null,
      confirmedDraft: null,
    });
  },
  toggleInfoPanel() {
    arg((arg) => ({
      infoPanelOpen: !arg.infoPanelOpen,
    }));
  },
  closeInfoPanel() {
    arg({
      infoPanelOpen: false,
    });
  },
  setInfoPanelTab(arg) {
    arg({
      infoPanelTab: arg,
      infoPanelOpen: true,
    });
  },
  async sendFirstMessage(arg, arg_2, arg_3, arg_4) {
    return fn_0e7e642a(
      {
        kind: "draft",
        userId: arg,
      },
      {
        kind: "files",
        text: arg_2,
        files: arg_3 ?? [],
        entities: arg_4,
      },
    );
  },
  async sendFirstVoice(arg, arg_2, arg_3, arg_4) {
    return fn_0e7e642a(
      {
        kind: "draft",
        userId: arg,
      },
      {
        kind: "voice",
        blob: arg_2,
        durationSec: arg_3,
        waveformBase64: arg_4,
      },
    );
  },
  async markRead(arg, arg_2) {
    const local = symbol_013();
    if (arg_2().chats.find((arg) => arg.chat_id === arg)?.is_request) {
      return;
    }
    const local_2 = local_a1e12a9e_46.get(arg);
    const local_3 = !!local_2 && fn_8b91a9ca(local_2, arg_2);
    if (local_3) {
      arg_2 = local_2;
    }
    const local_4 = arg_2().myLastRead[arg];
    if (
      !local_3 &&
      local_4 &&
      fn_8b91a9ca(local_4, arg_2) &&
      !arg_2().chats.find((arg) => arg.chat_id === arg)?.marked_unread
    ) {
      return;
    }
    const local_5 = ++local_f06debfc_46;
    local_a1e12a9e_49.set(arg, local_5);
    const local_6 = arg_2().chats.find((arg) => arg.chat_id === arg);
    const local_7 = local_6?.last_message?.id;
    const local_8 = !local_7 || fn_8b91a9ca(arg_2, local_7);
    if (local_8) {
      fn_70ba4dad(-(local_6?.unread_count ?? 0));
    }
    arg((arg) => ({
      myLastRead: {
        ...arg.myLastRead,
        [arg]: arg_2,
      },
      chats: local_8
        ? arg.chats.map((arg) => {
            if (arg.chat_id === arg) {
              return {
                ...arg,
                unread_count: 0,
                marked_unread: false,
              };
            }
            return arg;
          })
        : arg.chats,
    }));
    const local_9 = arg_2().chats.find((arg) => arg.chat_id === arg);
    try {
      const local = await local_e3e2a477.markRead(arg, arg_2);
      if (!symbol_010(local)) {
        return;
      }
      fn_3c16267c(local);
      const local_2 = local_a1e12a9e_46.get(arg);
      if (!local_2 || fn_8b91a9ca(arg_2, local_2)) {
        local_a1e12a9e_46.delete(arg);
        fn_43f5a743(arg);
      }
      if (
        local_a1e12a9e_49.get(arg) !== local_5 ||
        !arg_2().chats.some((arg) => arg.chat_id === arg)
      ) {
        return;
      }
      const local_3 = fn_eb3b765e();
      const local_4 = arg_2().myLastRead[arg];
      if (local_4 && local_4 !== arg_2 && fn_8b91a9ca(local_4, arg_2)) {
        return;
      }
      if (local_3) {
        local_a1e12a9e_22.saveReadCursors(arg, {
          [local_3]: arg_2,
        });
      }
      if (arg_2().chats.find((arg) => arg.chat_id === arg) !== local_9) {
        fn_d6b673bc(arg);
        return;
      }
      if (
        typeof local?.remaining_unread === "number" &&
        Number.isFinite(local.remaining_unread)
      ) {
        const local = Math.max(0, local.remaining_unread);
        fn_70ba4dad(
          local -
            (arg_2().chats.find((arg) => arg.chat_id === arg)?.unread_count ??
              0),
        );
        arg((arg) => ({
          chats: arg.chats.map((arg) => {
            if (arg.chat_id === arg) {
              return {
                ...arg,
                unread_count: local,
                marked_unread: false,
              };
            }
            return arg;
          }),
        }));
        const local_2 = arg_2().chats.find((arg) => arg.chat_id === arg);
        if (local_2) {
          local_a1e12a9e_22.upsertChats([local_2]);
        }
      }
    } catch (error) {
      if (
        !symbol_010(local) ||
        local_a1e12a9e_49.get(arg) !== local_5 ||
        !arg_2().chats.some((arg) => arg.chat_id === arg)
      ) {
        return;
      }
      const local =
        imported_16(error) && [400, 403, 404].includes(error.status);
      const local_2 = local_a1e12a9e_46.get(arg);
      if (local) {
        local_a1e12a9e_46.delete(arg);
        fn_43f5a743(arg);
      } else if (!local_2 || fn_8b91a9ca(arg_2, local_2)) {
        local_a1e12a9e_46.set(arg, arg_2);
      }
      arg((arg) => {
        if (arg.myLastRead[arg] !== arg_2) {
          return arg;
        }
        const local = {
          ...arg.myLastRead,
        };
        if (local_4) {
          local[arg] = local_4;
        } else {
          delete local[arg];
        }
        return {
          myLastRead: local,
        };
      });
      const local_3 = arg_2().chats.find((arg) => arg.chat_id === arg);
      if (local_8 && local_6 && local_3 && local_3 === local_9) {
        fn_70ba4dad(local_6.unread_count - local_3.unread_count);
        arg((arg) => ({
          chats: arg.chats.map((arg) => {
            if (arg === local_3) {
              return {
                ...arg,
                unread_count: local_6.unread_count,
              };
            }
            return arg;
          }),
        }));
      }
      fn_d6b673bc(arg);
      if (!local) {
        fn_d7728abb(arg);
      }
    }
  },
  retryMessage(arg) {
    return fn_747952d6(arg);
  },
  setChatAtLiveBottom(arg, arg_2) {
    arg((arg) => {
      if (arg.isAtLiveBottomByChat[arg] === arg_2) {
        return arg;
      }
      return {
        isAtLiveBottomByChat: {
          ...arg.isAtLiveBottomByChat,
          [arg]: arg_2,
        },
      };
    });
  },
  async sendTyping(arg, arg_2 = "typing") {
    if (
      fn_0e5d3dcd(
        {
          kind: "chat",
          chatId: arg,
        },
        arg_2().chats,
      )
    ) {
      return;
    }
    const local = `${arg}:${arg_2}`;
    const local_2 = performance.now();
    const local_3 = local_a1e12a9e_45.get(local) ?? -Infinity;
    if (!(local_2 - local_3 < local_f06debfc_45)) {
      local_a1e12a9e_45.set(local, local_2);
      try {
        await local_e3e2a477.sendTyping(arg, arg_2);
      } catch {}
    }
  },
  async editMessage(arg, arg_2, arg_3) {
    if (
      fn_0e5d3dcd(
        {
          kind: "chat",
          chatId: arg,
        },
        arg_2().chats,
      )
    ) {
      return false;
    }
    const local = symbol_013();
    const local_2 = arg_3.trim();
    const local_3 = (arg_2().messagesByChat[arg] ?? []).find(
      (arg) => arg.message_id === arg_2,
    );
    const local_4 = (local_3?.attachments ?? []).map((arg) => arg.fileId);
    if (!local_3) {
      return false;
    }
    const local_5 = fn_c96daab9(
      local_3.text ?? "",
      local_2,
      local_3.entities ?? [],
    );
    if (!local_2 && local_4.length === 0) {
      return false;
    }
    try {
      const local = await local_e3e2a477.editMessage(
        arg,
        arg_2,
        local_2,
        local_4.length > 0 ? local_4 : undefined,
        local_5,
      );
      if (!symbol_010(local)) {
        return false;
      }
      const local_2 = (arg_2().messagesByChat[arg] ?? []).find(
        (arg) => arg.message_id === arg_2,
      );
      const local_3 =
        typeof local.event_seq === "number" &&
        local_0a9fda83_6 !== null &&
        local.event_seq <= local_0a9fda83_6;
      const local_4 =
        local_2?.edited_at &&
        local.edited_at &&
        local_2.edited_at > local.edited_at;
      fn_3c16267c(local);
      if (local_3 || local_4) {
        return true;
      }
      if (!local_2) {
        return false;
      }
      fn_45dd5b9c({
        type: "message_edited",
        chat_id: arg,
      });
      const local_5 = local.entities ?? local_5;
      local_a1e12a9e_22.applyEdit(arg, arg_2, {
        text: local_2,
        edited_at: local.edited_at,
        entities: local_5,
      });
      arg((arg) => {
        const local = (arg.messagesByChat[arg] ?? []).map((arg) => {
          if (arg.message_id === arg_2) {
            return {
              ...arg,
              text: local_2,
              edited_at: local.edited_at,
              attachments: arg.attachments,
              entities: local_5,
            };
          }
          return arg;
        });
        const local_2 = local.find((arg) => arg.message_id === arg_2);
        const local_3 = local_2
          ? arg.chats.map((arg) => {
              if (arg.chat_id === arg && arg.last_message?.id === arg_2) {
                return fn_d8537a0c(arg, fn_98aefae3(local_2));
              }
              return arg;
            })
          : arg.chats;
        const local_4 = local_3.find((arg) => arg.chat_id === arg);
        if (local_4) {
          local_a1e12a9e_22.upsertChats([local_4]);
        }
        return {
          messagesByChat: {
            ...arg.messagesByChat,
            [arg]: local,
          },
          chats: local_3,
        };
      });
      return true;
    } catch {
      if (symbol_010(local)) {
        imported_14.error(
          "Не удалось сохранить сообщение. Текст остался в поле ввода",
        );
      }
      return false;
    }
  },
  async deleteMessage(arg, arg_2, arg_3) {
    if (
      (arg_2().messagesByChat[arg] ?? []).find(
        (arg) => arg.message_id === arg_2 && arg._sendStatus,
      )
    ) {
      arg_2().cancelUpload(arg_2);
      return;
    }
    await arg_2().bulkDeleteMessages(arg, [arg_2], arg_3);
  },
  cancelUpload(arg, arg_2 = false) {
    const local = arg_2();
    for (const [local, local_2] of Object.entries(local.messagesByChat)) {
      const local = local_2.find(
        (arg) => arg.message_id === arg && arg._sendStatus,
      );
      if (!local) {
        continue;
      }
      if (local._sendStatus === "sending" && local._canCancelSend === false) {
        return;
      }
      local_a1e12a9e_35.get(local._tempId ?? "")?.abort();
      if (local._tempId) {
        fn_9e30c004(local._tempId, arg_2);
      }
      const local_2 = local_2.filter((arg) => arg.message_id !== arg);
      arg((arg) => ({
        messagesByChat: {
          ...arg.messagesByChat,
          [local]: local_2,
        },
        chats: arg.chats.map((arg) => {
          if (arg.chat_id === local && arg.last_message?.id === arg) {
            return fn_d8537a0c(
              arg,
              local_2[0] ? fn_98aefae3(local_2[0]) : null,
            );
          }
          return arg;
        }),
      }));
      for (const local of local.attachments) {
        if (local.url.startsWith("blob:")) {
          URL.revokeObjectURL(local.url);
        }
      }
      return;
    }
  },
  async togglePinned(arg) {
    await fn_50ec3aef(arg, "is_pinned", (arg, arg_2) =>
      local_e3e2a477.setPinned(arg, arg_2),
    );
  },
  async toggleMuted(arg) {
    await fn_50ec3aef(arg, "is_muted", (arg, arg_2) =>
      local_e3e2a477.setMuted(arg, arg_2),
    );
  },
  async clearChatHistory(arg, arg_2 = false) {
    if (
      arg_2 &&
      fn_0e5d3dcd(
        {
          kind: "chat",
          chatId: arg,
        },
        arg_2().chats,
      )
    ) {
      return;
    }
    const local = symbol_013();
    const local_2 = fn_c7bab6c2(arg);
    try {
      const local = await local_e3e2a477.clearHistory(arg, arg_2);
      if (
        !symbol_010(local) ||
        (fn_e3ef0196(local_2),
        typeof local?.event_seq === "number" &&
          local_0a9fda83_6 !== null &&
          local.event_seq <= local_0a9fda83_6)
      ) {
        return;
      }
      fn_9614467d(arg);
      fn_45dd5b9c({
        type: "history_cleared",
        chat_id: arg,
      });
      fn_3c16267c(local);
      local_a1e12a9e_22.clearChatMessages(arg);
      fn_70ba4dad(
        -(arg_2().chats.find((arg) => arg.chat_id === arg)?.unread_count ?? 0),
      );
      arg((arg) => ({
        messagesByChat: {
          ...arg.messagesByChat,
          [arg]: [],
        },
        windowEpochByChat: {
          ...arg.windowEpochByChat,
          [arg]: (arg.windowEpochByChat[arg] ?? 0) + 1,
        },
        hasNewerByChat: {
          ...arg.hasNewerByChat,
          [arg]: false,
        },
        isJumpedByChat: {
          ...arg.isJumpedByChat,
          [arg]: false,
        },
        chats: arg.chats.map((arg) => {
          if (arg.chat_id === arg) {
            return {
              ...fn_d8537a0c(arg, null),
              unread_count: 0,
            };
          }
          return arg;
        }),
      }));
      const local_2 = arg_2().chats.find((arg) => arg.chat_id === arg);
      if (local_2) {
        local_a1e12a9e_22.upsertChats([local_2]);
      }
    } catch (error) {
      if (symbol_010(local)) {
        fn_bfcff195(arg, error);
        imported_14.error("Не удалось очистить историю. Попробуйте снова");
      }
    }
  },
  async bulkDeleteMessages(arg, arg_2, arg_3) {
    if (
      arg_3 &&
      fn_0e5d3dcd(
        {
          kind: "chat",
          chatId: arg,
        },
        arg_2().chats,
      )
    ) {
      return [];
    }
    const local = symbol_013();
    if (arg_2.length === 0) {
      return [];
    }
    try {
      const local = arg_3
        ? await local_e3e2a477.deleteForAll(arg, arg_2)
        : await local_e3e2a477.deleteForMe(arg, arg_2);
      if (!symbol_010(local)) {
        return [];
      }
      fn_3c16267c(local);
      if (local.failed?.length > 0) {
        imported_14.error(
          local.ok.length > 0
            ? "Часть сообщений не удалось удалить"
            : "Не удалось удалить сообщения",
        );
      }
      const local_2 = new Set(local.ok);
      if (local_2.size === 0) {
        return [];
      }
      fn_45dd5b9c({
        type: "messages_deleted",
        chat_id: arg,
        message_ids: [...local_2],
      });
      local_a1e12a9e_22.deleteMessages(arg, [...local_2]);
      arg((arg) => {
        const local = fn_c293088e(arg.messagesByChat[arg] ?? [], local_2);
        const local_2 = arg.hasNewerByChat[arg]
          ? undefined
          : local.find(
              (arg) => !arg._sendStatus && !arg.is_deleted && !arg.unavailable,
            );
        return {
          messagesByChat: {
            ...arg.messagesByChat,
            [arg]: local,
          },
          chats: arg.chats.map((arg) => {
            if (
              arg.chat_id === arg &&
              arg.last_message &&
              local_2.has(arg.last_message.id)
            ) {
              return fn_d8537a0c(arg, local_2 ? fn_98aefae3(local_2) : null);
            }
            return arg;
          }),
        };
      });
      const local_3 = arg_2().chats.find((arg) => arg.chat_id === arg);
      if (local_3) {
        local_a1e12a9e_22.upsertChats([local_3]);
      }
      fn_d6b673bc(arg);
      return [...local_2];
    } catch (error) {
      if (symbol_010(local)) {
        fn_bfcff195(arg, error);
        imported_14.error("Не удалось удалить сообщения. Попробуйте снова");
      }
      return [];
    }
  },
  async forwardMessages(arg, arg_2, arg_3, arg_4 = local_515ecdc0()) {
    if (
      arg_3.some((arg) =>
        fn_e27e6d38(arg_2().chats.find((arg) => arg.chat_id === arg)),
      )
    ) {
      return false;
    }
    const local = symbol_013();
    if (arg_2.length === 0 || arg_3.length === 0) {
      return false;
    }
    const local_2 = await fn_84575e3c(
      arg,
      arg_2,
      arg_3,
      arg_4,
      (arg, arg_2, arg_3, arg_4) =>
        local_e3e2a477.forwardMessages(arg, arg_2, arg_3, arg_4),
      () => symbol_010(local),
    );
    if (!symbol_010(local)) {
      return false;
    }
    const local_3 = local_2
      .filter((arg) => !arg.complete)
      .map((arg) => arg.target);
    if (local_3.length) {
      imported_14.error(
        `Не удалось переслать: ${local_3.map((arg) => arg_2().chats.find((arg) => arg.chat_id === arg)?.title || "Чат").join(", ")}`,
      );
    }
    for (const local of local_2) {
      if (local.response) {
        fn_3c16267c(local.response);
      }
    }
    const local_4 = arg_2();
    const local_5 = local_4.activeChatId;
    if (local_5 && arg_3.includes(local_5) && local_4.isJumpedByChat[local_5]) {
      await local_4.exitToLatest(local_5);
    }
    if (local_3.length) {
      return {
        failedTargetIds: local_3,
      };
    }
    return true;
  },
}));
async function fn_0379c379() {
  fn_53be1ce4();
  local_657db3b7_5 = undefined;
  local_572f2e39();
  fn_45a55f03();
  fn_4e0b3e61();
  fn_5deea6dc();
  local_a1e12a9e_25.disconnectForLogout();
  fn_e035e20a();
  fn_0908a223();
  local_a1e12a9e_45.clear();
  for (const local of Object.values(local_3f76ebfb.getState().messagesByChat)) {
    for (const local of local) {
      for (const local of local.attachments) {
        if (local.url.startsWith("blob:")) {
          URL.revokeObjectURL(local.url);
        }
      }
    }
  }
  local_3f76ebfb.setState({
    chats: [],
    chatsStatus: "idle",
    chatsError: null,
    messagesByChat: {},
    messagesStatus: {},
    hasMoreByChat: {},
    isLoadingMoreByChat: {},
    olderLoadErrorByChat: {},
    readCursors: {},
    myLastRead: {},
    isAtLiveBottomByChat: {},
    hasNewerByChat: {},
    isJumpedByChat: {},
    isLoadingNewerByChat: {},
    isExitingToLatestByChat: {},
    windowEpochByChat: {},
    scrollIntent: null,
    openingChat: false,
    activeOpenToken: 0,
    firstUnreadByChat: {},
    activeChatId: null,
    onlineUsers: new Set(),
    typingByChat: {},
    draftUser: null,
    confirmedDraft: null,
  });
  fn_b10975b4();
  fn_87d9ad30();
  local_a1e12a9e_46.clear();
  local_a1e12a9e_49.clear();
  for (const local of local_a1e12a9e_47.values()) {
    clearTimeout(local);
  }
  local_a1e12a9e_47.clear();
  local_a1e12a9e_48.clear();
  fn_0502dfa0();
  fn_dd361145();
  await Promise.all([local_a1e12a9e_22.clearAll(), fn_7fce17c4()]);
}
symbol_025(fn_0379c379);
fn_f5b4f06f_2(fn_5632afdb);
symbol_025(() => {
  local_0a9fda83_9?.();
  local_0a9fda83_9 = null;
});
local_3f76ebfb.subscribe((arg, arg_2) => {
  if (arg.chats !== arg_2.chats) {
    fn_769d5393(arg.chats, arg_2.chats);
  }
});
symbol_023(() => {
  local_3f76ebfb.setState({
    onlineUsers: new Set(),
  });
});
fn_260a8521(
  ({
    ownerId: arg,
    peerId: arg_2,
    displayName: arg_3,
    session: arg_4,
    deleted: arg_5,
    avatar: arg_6,
  }) => {
    if (!(!symbol_010(arg_4) || fn_eb3b765e() !== arg || arg_2 === arg)) {
      local_3f76ebfb.setState((arg) => {
        let local = false;
        const local_2 = arg.chats.map((arg) => {
          if (arg.chat_type !== 0 || arg.other_user_id !== arg_2) {
            return arg;
          }
          const local = arg_5 ?? arg.other_user_deleted;
          const local_2 = local ? "" : arg_3;
          const local_3 = local
            ? null
            : arg_6 === undefined
              ? arg.avatar
              : arg_6;
          if (
            arg.title === local_2 &&
            arg.other_user_deleted === local &&
            arg.avatar === local_3
          ) {
            return arg;
          }
          return (
            (local = true),
            {
              ...arg,
              title: local_2,
              avatar: local_3,
              other_user_deleted: local,
            }
          );
        });
        if (local) {
          return {
            chats: local_2,
          };
        }
        return arg;
      });
    }
  },
);
fn_f5b4f06f(({ chatId: arg, notice: arg_2 }) => {
  if (arg_2 === "deleted") {
    local_3f76ebfb.setState((arg) => ({
      chats: arg.chats.map((arg) => {
        if (arg.chat_id === arg && arg.chat_type === 0) {
          return {
            ...arg,
            title: "",
            avatar: null,
            other_user_deleted: true,
          };
        }
        return arg;
      }),
    }));
  }
});
function fn_a5e24aef(arg) {
  const local = arg || undefined;
  const local_2 =
    !!local &&
    (/^(https?:)?\/\//.test(local) || local.startsWith("../site/index.html"));
  return {
    avatar: local_2 ? local : undefined,
    avatarEmoji: local_2 ? undefined : local,
  };
}
const local_ba3c0c25 = "yr26_qlO1USkq";
const local_75ca7c1a = "yr26_9miX6j7B";
const local_0a135a99 = "yr26_7EXqNiAd";
const local_2f44032c = "yr26_TFX9ywWZ";
const local_b7280717 = "yr26_BdogIf8Y";
const local_aa4794c1 = "yr26_3C9eU6ht";
const local_699403e8 = "yr26_Mz1kHDEz";
const local_9806d55b = "yr26_OepTykjR";
const local_3854fc44 = "yr26_xJFe5hHZ";
const local_ca590955 = "yr26_si2070pL";
const local_ee89d7f8 = "yr26_aTbX-NMx";
const local_87c85041 = "yr26_EPVDSEzN";
const local_a94c4c2c = "yr26_gUYLbghI";
const local_f58e7922 = "yr26_UH6EdUgr";
const local_a4d28c6b = "yr26_r1XGBf8z";
const local_c41b4441 = "yr26_T0hmCjIW";
const local_27f5834d = "yr26_hFsnz96n";
const local_a891cdbf = "yr26_zFmkNMh-";
const local_bb1d07ef = "yr26_XSkmindr";
const local_bf536251 = "yr26_07Blt-hC";
const local_97241a52 = "yr26_gKcsBrlw";
const local_7f549d36 = "yr26_TCPMUvCN";
const local_bb347b27 = "yr26_27HFD4hT";
const local_6f796a9b = "yr26_2fMSrnjN";
const local_08b677bf = "yr26_xqa8D0Og";
const local_231d5339 = {
  userName: local_ba3c0c25,
  identity: local_75ca7c1a,
  badges: local_0a135a99,
  badgesMatchName: local_2f44032c,
  pinBadge: local_b7280717,
  text: local_aa4794c1,
  nukstaGlow: local_699403e8,
  xs: local_9806d55b,
  sm: local_3854fc44,
  md: local_ca590955,
  lg: local_ee89d7f8,
  nameEnding: local_87c85041,
  pinWrapper: local_a94c4c2c,
  nickname: local_f58e7922,
  schoolSilver: local_a4d28c6b,
  withNickname: local_c41b4441,
  trailing: local_27f5834d,
  plain: local_a891cdbf,
  compact: local_bb1d07ef,
  pinClickable: local_bf536251,
  pinTooltip: local_97241a52,
  pinTooltipFadeIn: local_7f549d36,
  pinTooltipRow: local_bb347b27,
  pinTooltipLabel: local_6f796a9b,
  pinTooltipArrow: local_08b677bf,
};
const local_dc634aac = imported_18(null);
const local_a1e12a9e_50 = new Map();
const local_f06debfc_47 = 512;
let local_f06debfc_48 = 0;
let local_9b12006c_7 = false;
let local_657db3b7_6;
let local_f06debfc_49 = 0;
const local_06c04f6b =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function fn_457292f6() {
  local_f06debfc_49++;
  for (const local of local_a1e12a9e_50.values()) {
    local.value = null;
    local.deadline = 0;
    local.refreshAt = 0;
    local.optimistic = undefined;
    local.listeners.forEach((arg) => arg());
  }
  fn_c89c9576();
}
function fn_2b3b7847() {
  const local = performance.now();
  for (const [local, local_2] of local_a1e12a9e_50) {
    if (
      !local_2.listeners.size &&
      (!local_2.value ||
        local_2.deadline <= local ||
        local_a1e12a9e_50.size > local_f06debfc_47)
    ) {
      local_a1e12a9e_50.delete(local);
    }
  }
}
function fn_a749828a() {
  local_f06debfc_49++;
  for (const local of local_a1e12a9e_50.values()) {
    local.refreshAt = 0;
  }
  fn_bc10bcd8();
}
function fn_6696f3dc(arg) {
  const local = arg.detail;
  if (
    local &&
    typeof local.userId === "string" &&
    local_06c04f6b.test(local.userId) &&
    (local.label === null ||
      (typeof local.label === "string" && local.label.length <= 128))
  ) {
    const local = local_a1e12a9e_50.get(local.userId);
    if (local) {
      local.optimistic = {
        label: local.label,
        until: performance.now() + 30000,
      };
      local.listeners.forEach((arg) => arg());
    }
  }
  fn_a749828a();
}
async function fn_c89c9576() {
  if (local_9b12006c_7 || document.hidden || !imported_10() || !imported_38()) {
    return;
  }
  const local = [...local_a1e12a9e_50]
    .filter(
      ([, arg]) => arg.listeners.size && arg.refreshAt <= performance.now(),
    )
    .map(([arg]) => arg);
  if (!local.length) {
    return;
  }
  local_9b12006c_7 = true;
  const local_2 = local_f06debfc_49;
  try {
    for (let local = 0; local < local.length; local += 200) {
      const local = local.slice(local, local + 200);
      const local_2 = performance.now();
      const local_3 = await imported_4.get(
        `/event-nicknames/?ids=${local.join(",")}`,
        {
          skipErrorToast: true,
        },
      );
      if (local_2 !== local_f06debfc_49) {
        return;
      }
      if (
        !local_3?.data ||
        typeof local_3.data !== "object" ||
        Array.isArray(local_3.data)
      ) {
        throw new Error("Invalid nickname response");
      }
      const local_4 = Date.parse(local_3.serverTime);
      const local_5 = Math.min(
        60000,
        Date.parse(local_3.displayValidUntil) - local_4,
      );
      if (!Number.isFinite(local_4) || !Number.isFinite(local_5)) {
        throw new Error("Invalid nickname clock");
      }
      for (const local of local) {
        const local = local_a1e12a9e_50.get(local);
        if (!local) {
          continue;
        }
        const local_2 = local_3.data[local];
        if (
          local.optimistic &&
          performance.now() < local.optimistic.until &&
          (local_2?.label ?? null) !== local.optimistic.label
        ) {
          local.refreshAt = local_2 + 1000;
          continue;
        }
        local.optimistic = undefined;
        const local_3 = local_2 ? Date.parse(local_2.expiresAt) - local_4 : 0;
        local.value =
          local_2 &&
          typeof local_2.label === "string" &&
          local_2.label.length <= 128 &&
          Number.isFinite(local_3) &&
          local_3 > 0
            ? local_2
            : null;
        local.deadline =
          local_2 + (Number.isFinite(local_3) ? Math.max(0, local_3) : 0);
        local.refreshAt =
          local_2 +
          Math.max(
            5000,
            Math.min(30000, Number.isFinite(local_5) ? local_5 / 2 : 5000),
          );
        local.listeners.forEach((arg) => arg());
      }
    }
  } catch {
    for (const local of local_2 === local_f06debfc_49 ? local : []) {
      const local = local_a1e12a9e_50.get(local);
      if (local) {
        local.refreshAt = performance.now() + 10000;
      }
    }
  } finally {
    local_9b12006c_7 = false;
    if (local_2 !== local_f06debfc_49) {
      fn_c89c9576();
    }
  }
}
function fn_bc10bcd8() {
  for (const local of local_a1e12a9e_50.values()) {
    if (local.optimistic && performance.now() >= local.optimistic.until) {
      local.optimistic = undefined;
      local.refreshAt = 0;
      local.listeners.forEach((arg) => arg());
    }
    if (local.value && performance.now() >= local.deadline) {
      local.value = null;
      local.listeners.forEach((arg) => arg());
    }
  }
  fn_c89c9576();
}
function fn_b449e98b() {
  if (!document.hidden) {
    fn_a749828a();
  }
}
imported_53(() => {
  fn_457292f6();
  fn_2b3b7847();
});
imported_39(() => fn_457292f6());
function fn_4e126eb8(arg) {
  const local = imported_19(local_dc634aac);
  const [, local_2] = imported(0);
  imported_2(() => {
    if (local || !arg || !local_06c04f6b.test(arg)) {
      return;
    }
    imported_37();
    fn_2b3b7847();
    let local = local_a1e12a9e_50.get(arg);
    if (!local) {
      local = {
        listeners: new Set(),
        value: null,
        deadline: 0,
        refreshAt: 0,
      };
      local_a1e12a9e_50.set(arg, local);
    }
    const local_2 = () => local_2((arg) => arg + 1);
    local.listeners.add(local_2);
    local_f06debfc_48++;
    if (!local_657db3b7_6) {
      local_657db3b7_6 = setInterval(fn_bc10bcd8, 1000);
      document.addEventListener("visibilitychange", fn_b449e98b);
      window.addEventListener("online", fn_a749828a);
      window.addEventListener("event-nickname-changed", fn_6696f3dc);
    }
    const local_3 = setTimeout(fn_bc10bcd8, 0);
    return () => {
      clearTimeout(local_3);
      local.listeners.delete(local_2);
      local_f06debfc_48--;
      fn_2b3b7847();
      if (!local_f06debfc_48) {
        clearInterval(local_657db3b7_6);
        local_657db3b7_6 = undefined;
        document.removeEventListener("visibilitychange", fn_b449e98b);
        window.removeEventListener("online", fn_a749828a);
        window.removeEventListener("event-nickname-changed", fn_6696f3dc);
        local_f06debfc_49++;
      }
    };
  }, [arg, local]);
  if (arg && local) {
    return local(arg);
  }
  const local_3 = arg ? local_a1e12a9e_50.get(arg) : undefined;
  if (local_3?.optimistic && performance.now() < local_3.optimistic.until) {
    const local = local_3.optimistic.label;
    if (local) {
      return {
        id: `pending:${local}`,
        label: local,
        styleKey: "school_gold",
        eventId: "aliceai",
        expiresAt: "",
        stateVersion: 0,
      };
    }
    return null;
  }
  return local_3?.value ?? null;
}
function fn_5bbebc39(arg, arg_2, arg_3) {
  if (!arg || arg_3) {
    return arg;
  }
  let local = false;
  try {
    local = new URL(arg, "https://itd.invalid").pathname.includes(
      "/images/avatars/",
    );
  } catch {}
  if (local) {
    return arg_2 ?? null;
  }
  return arg;
}
function fn_6b8ab363(arg, arg_2) {
  if (arg_2) {
    return arg;
  }
}
const local_c96a6214 = "yr26_ux7-kr6Q";
const local_28a42cad = "yr26_3w9Ql5QW";
const local_2b5dd039 = "yr26_FNn-eTV9";
const local_5d5bd235 = "yr26_YbyK09tL";
const local_620a4068 = "yr26_gmtfm-hz";
const local_ae31c538 = "yr26_5GkwlQ-s";
const local_c77a3fc6 = "yr26_ADfSyaG5";
const local_183b6e6e = {
  pumpkin: local_c96a6214,
  pumpkinView: local_28a42cad,
  carver: local_2b5dd039,
  thanks: local_5d5bd235,
  viewActions: local_620a4068,
  share: local_ae31c538,
  close: local_c77a3fc6,
};
const local_b390de23 = "yr26_cnFQQ182";
const local_e3cffaad = {
  lit: local_b390de23,
};
const local_7b7aeece = {
  grin: [
    "22,46 27,38 33,33 39,38 44,46 33,43",
    "67,43 56,46 61,38 67,33 73,38 78,46",
    "22,61 30,65 38,67 38,63 44,63 44,68 50,68.5 56,68 56,63 62,63 62,67 70,65 78,61 72,72 64,78 56,81 50,82 44,81 36,78 28,72",
  ],
  wink: [
    "22,46 27,38 33,33 39,38 44,46 33,43",
    "57,43 63,39.5 70,38.5 76,40 81,44 75,42.5 70,42 63,43",
    "26,64 40,68 55,68 68,64 77,58 73,68 63,75 50,78 38,76 30,71",
  ],
  cat: [
    "20,37 30,36 40,40 44,47 34,47 25,44",
    "75,44 66,47 56,47 60,40 70,36 80,37",
    "46,60 54,60 51,65 56,70 63,70 68,65 70,67 64,74 55,74 50,70 45,74 36,74 30,67 32,65 37,70 44,70 49,65",
  ],
};
function fn_201846dd(arg, arg_2) {
  if (
    arg === "custom" ? !imported_41(arg_2) : !Object.hasOwn(local_7b7aeece, arg)
  ) {
    return null;
  }
  if (arg === "custom") {
    return arg_2.map((arg) =>
      arg
        .map(([arg, arg_2]) => `${arg / 10},${arg_2 / 10}`)
        .join("./anniversary-replay.js"),
    );
  }
  return local_7b7aeece[arg];
}
const local_1b52e42b = (arg) =>
  `${arg} ${arg % 10 === 1 && arg % 100 !== 11 ? "человека" : "человек"}`;
function fn_158ab25c(arg, arg_2) {
  const local = (3 + arg * 2) * (arg_2 ? 0.5 : 1);
  if (arg) {
    return `drop-shadow(0 0 ${local}px rgba(255, 160, 50, ${(0.45 + arg * 0.1).toFixed(2)})) brightness(${1 + arg * 0.05})`;
  }
  return "saturate(.6) brightness(.9)";
}
function fn_aa24da56({
  templateId: arg,
  contours: arg_2,
  glow: arg_3 = 0,
  thanks: arg_4,
  className: arg_5,
  style: arg_6,
  inline: arg_7 = false,
}) {
  const local = `pumpkin-face-${imported_20()}`;
  const local_2 = fn_201846dd(arg, arg_2);
  if (local_2) {
    return imported_3("svg", {
      className: `${arg_5 ?? ""} ${arg_3 ? local_e3cffaad.lit : ""}`,
      style: {
        ...arg_6,
        filter: fn_158ab25c(arg_3, arg_7),
      },
      viewBox: "0 0 100 100",
      "aria-hidden": "true",
      focusable: "false",
      children: [
        !!arg_4 &&
          imported_3("title", {
            children: `спасибо от ${local_1b52e42b(arg_4)}`,
          }),
        imported_3("defs", {
          children: imported_3("clipPath", {
            id: local,
            children: imported_3("ellipse", {
              cx: "50",
              cy: "58",
              rx: "33.5",
              ry: "27.5",
            }),
          }),
        }),
        imported_3("image", {
          href: `${imported_40}/pumpkin-body.webp`,
          width: "100",
          height: "100",
        }),
        imported_3("g", {
          clipPath: `url(#${local})`,
          fill: "#ffd35a",
          stroke: "#5a2410",
          strokeWidth: "1.1",
          strokeLinejoin: "round",
          children: local_2.map((arg, arg_2) =>
            imported_3(
              "polygon",
              {
                points: arg,
              },
              arg_2,
            ),
          ),
        }),
      ],
    });
  }
  return null;
}
const local_f06debfc_50 = 1080;
const local_f06debfc_51 = 1350;
const local_f06debfc_52 = 860;
const local_f06debfc_53 = 150;
function fn_10a37429(arg) {
  return new Promise((arg, arg_2) => {
    const local = new Image();
    local.onload = () => arg(local);
    local.onerror = arg_2;
    local.crossOrigin = "anonymous";
    local.src = arg;
  });
}
const local_aa159048 = "Pangolin, system-ui, sans-serif";
const local_fdb0080f = ["cyrillic", "latin"].map(
  (arg) =>
    `${imported_40.replace(/\/art$/, "")}/fonts/pangolin-normal-${arg}.woff2`,
);
let local_0a9fda83_11 = null;
function fn_2800a981() {
  local_0a9fda83_11 ??= Promise.all(
    local_fdb0080f.map((arg) =>
      new FontFace("Pangolin", `url(${arg})`)
        .load()
        .then((arg) => document.fonts.add(arg)),
    ),
  ).catch(() => {});
  return local_0a9fda83_11;
}
const local_6337b016 = (arg) =>
  /^(https?:)?\/\//.test(arg) || arg.startsWith("../site/index.html");
async function fn_1222d71d(arg) {
  const local = fn_201846dd(arg.templateId, arg.contours);
  if (!local) {
    throw new Error("Unknown pumpkin");
  }
  const [local_2, local_3] = await Promise.all([
    fn_10a37429(`${imported_40}/pumpkin-body.webp`),
    fn_10a37429(`${imported_40}/courtyard.webp`),
    fn_2800a981(),
  ]);
  const local_4 = document.createElement("canvas");
  local_4.width = local_f06debfc_50;
  local_4.height = local_f06debfc_51;
  const local_5 = local_4.getContext("2d");
  const local_6 = local_aa159048;
  const local_7 = Math.max(
    local_f06debfc_50 / local_3.width,
    local_f06debfc_51 / local_3.height,
  );
  local_5.drawImage(
    local_3,
    (local_f06debfc_50 - local_3.width * local_7) / 2,
    (local_f06debfc_51 - local_3.height * local_7) / 2,
    local_3.width * local_7,
    local_3.height * local_7,
  );
  local_5.fillStyle = "rgba(14, 10, 20, 0.62)";
  local_5.fillRect(0, 0, local_f06debfc_50, local_f06debfc_51);
  const local_8 = local_5.createRadialGradient(
    local_f06debfc_50 / 2,
    local_f06debfc_53 + 500,
    40,
    local_f06debfc_50 / 2,
    local_f06debfc_53 + 500,
    620,
  );
  local_8.addColorStop(0, "rgba(255, 150, 40, 0.32)");
  local_8.addColorStop(1, "rgba(255, 150, 40, 0)");
  local_5.fillStyle = local_8;
  local_5.fillRect(0, 0, local_f06debfc_50, local_f06debfc_51);
  const local_9 = (local_f06debfc_50 - local_f06debfc_52) / 2;
  const local_10 = local_f06debfc_52 / 100;
  local_5.drawImage(
    local_2,
    local_9,
    local_f06debfc_53,
    local_f06debfc_52,
    local_f06debfc_52,
  );
  local_5.save();
  local_5.beginPath();
  local_5.ellipse(
    local_9 + 50 * local_10,
    local_f06debfc_53 + 58 * local_10,
    33.5 * local_10,
    27.5 * local_10,
    0,
    0,
    Math.PI * 2,
  );
  local_5.clip();
  local_5.fillStyle = "#ffd35a";
  local_5.strokeStyle = "#5a2410";
  local_5.lineWidth = 1.1 * local_10;
  local_5.lineJoin = "round";
  local_5.shadowColor = "rgba(255, 190, 80, 0.9)";
  local_5.shadowBlur = 30;
  for (const local of local) {
    local_5.beginPath();
    for (const [local, local_2] of local
      .split("./anniversary-replay.js")
      .entries()) {
      const [local, local_2] = local_2.split(",").map(Number);
      if (local) {
        local_5.lineTo(
          local_9 + local * local_10,
          local_f06debfc_53 + local_2 * local_10,
        );
      } else {
        local_5.moveTo(
          local_9 + local * local_10,
          local_f06debfc_53 + local_2 * local_10,
        );
      }
    }
    local_5.closePath();
    local_5.fill();
    local_5.stroke();
  }
  local_5.restore();
  const local_11 =
    arg.avatar && !local_6337b016(arg.avatar) ? arg.avatar : null;
  local_5.textBaseline = "middle";
  local_5.font = `64px ${local_6}`;
  const local_12 = Array.from(arg.name);
  const local_13 =
    local_12.length > 24 ? `${local_12.slice(0, 23).join("")}…` : arg.name;
  const local_14 = local_f06debfc_50 - 80 - (local_11 ? 112 : 0);
  const local_15 = Math.min(local_14, local_5.measureText(local_13).width);
  const local_16 = (local_11 ? 112 : 0) + local_15;
  let local_17 = (local_f06debfc_50 - local_16) / 2;
  const local_18 = local_f06debfc_53 + local_f06debfc_52 + 60;
  if (local_11) {
    local_5.fillStyle = "#1f1c26";
    local_5.beginPath();
    local_5.arc(local_17 + 44, local_18, 44, 0, Math.PI * 2);
    local_5.fill();
    local_5.font = `52px ${local_6}`;
    local_5.textAlign = "center";
    local_5.fillText(local_11, local_17 + 44, local_18 + 3);
    local_17 += 112;
  }
  local_5.textAlign = "left";
  local_5.font = `64px ${local_6}`;
  local_5.fillStyle = "#f4efe6";
  local_5.fillText(local_13, local_17, local_18, local_14);
  local_5.textAlign = "center";
  if (arg.username) {
    local_5.font = `40px ${local_6}`;
    local_5.fillStyle = "#a49dae";
    local_5.fillText(`@${arg.username}`, local_f06debfc_50 / 2, local_18 + 70);
  }
  local_5.font = `38px ${local_6}`;
  local_5.fillStyle = "#ffb14a";
  local_5.fillText(
    "Тыква с Хеллоуина в ИТД",
    local_f06debfc_50 / 2,
    local_f06debfc_51 - 56,
  );
  return new Promise((arg, arg_2) =>
    local_4.toBlob((arg) => {
      if (arg) {
        return arg(arg);
      }
      return arg_2(new Error("Canvas export failed"));
    }, "image/png"),
  );
}
async function fn_da912f66(arg) {
  try {
    await navigator.clipboard.write([
      new ClipboardItem({
        "image/png": Promise.resolve(arg),
      }),
    ]);
    imported_90({
      title: "Картинка скопирована",
      sub: "Вставь её в пост или в чат",
    });
  } catch {
    imported_90({
      title: "Не получилось скопировать",
      sub: "Попробуй «Поделиться»",
    });
  }
}
const local_9a30396e = () =>
  typeof ClipboardItem !== "undefined" &&
  typeof navigator.clipboard?.write === "function";
async function fn_db3c95f2(arg, arg_2) {
  let local;
  try {
    local = await arg_2;
  } catch {
    imported_90({
      title: "Не получилось сделать картинку",
      sub: "Попробуй ещё раз",
    });
    return;
  }
  const local_2 = new File([local], "pumpkin.png", {
    type: "image/png",
  });
  const local_3 = arg.username
    ? `${location.origin}/@${arg.username}`
    : location.href;
  if (
    navigator.canShare?.({
      files: [local_2],
    })
  ) {
    try {
      await navigator.share({
        files: [local_2],
        text: `Тыква ${arg.name}`,
        url: local_3,
      });
      return;
    } catch (error) {
      if (error?.name === "AbortError") {
        return;
      }
    }
  }
  const local_4 = document.createElement("a");
  local_4.href = URL.createObjectURL(local);
  local_4.download = "pumpkin.png";
  local_4.click();
  setTimeout(() => URL.revokeObjectURL(local_4.href), 1000);
  imported_90({
    title: "Картинка сохранена",
    sub: "Отправь её друзьям",
  });
}
const local_a1e12a9e_51 = new Map();
let local_657db3b7_7;
function fn_5e8eace9() {
  clearTimeout(local_657db3b7_7);
  const local = [...local_a1e12a9e_51.values()].filter(
    (arg) => arg > imported_92(),
  );
  if (local.length) {
    local_657db3b7_7 = setTimeout(
      () => {
        for (const [local, local_2] of local_a1e12a9e_51) {
          if (local_2 <= imported_92()) {
            local();
          }
        }
        fn_5e8eace9();
      },
      Math.min(2147483647, Math.max(1, Math.min(...local) - imported_92())),
    );
  }
}
function fn_6c328ad5(arg) {
  const local = imported_91((arg) => arg.event);
  const local_2 = imported_91((arg) => arg.serverOffsetMs);
  const [local_3, local_4] = imported(imported_92);
  const local_5 = Math.min(
    Date.parse(arg?.expiresAt ?? ""),
    Date.parse(local?.displayUntil ?? ""),
  );
  const local_6 = Number.isFinite(local_5) ? local_5 : null;
  imported_2(() => {
    if (local_6 === null) {
      return;
    }
    const local = () => local_4(imported_92());
    queueMicrotask(local);
    local_a1e12a9e_51.set(local, local_6);
    fn_5e8eace9();
    const local_2 = () => local();
    window.addEventListener("focus", local_2);
    document.addEventListener("visibilitychange", local_2);
    return () => {
      local_a1e12a9e_51.delete(local);
      fn_5e8eace9();
      window.removeEventListener("focus", local_2);
      document.removeEventListener("visibilitychange", local_2);
    };
  }, [local_6, local_2]);
  return imported_42(arg, local ?? undefined, local_3);
}
function fn_7ec4a464({
  pumpkin: arg,
  name: arg_2,
  username: arg_3,
  avatar: arg_4,
  baseAvatar: arg_5,
  interactive: arg_6 = true,
}) {
  const [local, local_2] = imported(false);
  const local_3 = imported_43.store((arg) => arg.enabled);
  const local_4 = imported_21(null);
  const local_5 = imported_21(null);
  const local_6 = imported_21(null);
  const local_7 = arg?.templateId;
  const local_8 = fn_5bbebc39(arg_4 ?? null, arg_5, local_3) ?? arg_5;
  const local_9 = local_7
    ? {
        templateId: local_7,
        contours: arg.contours,
        name: arg_2,
        username: arg_3,
        avatar: local_8,
      }
    : null;
  const local_10 = () => {
    local_2(false);
    local_4.current?.focus();
  };
  imported_2(() => {
    local_2(false);
    local_6.current = null;
  }, [arg, arg_6]);
  imported_2(() => {
    if (!local || !local_9) {
      return;
    }
    local_5.current?.focus();
    const local = fn_1222d71d(local_9);
    const local_2 = {
      promise: local,
    };
    local_6.current = local_2;
    local
      .then((arg) => {
        local_2.blob = arg;
      })
      .catch(() => {});
    const local_3 = (arg) => {
      if (arg.key === "Escape") {
        arg.stopPropagation();
        local_10();
      }
    };
    window.addEventListener("keydown", local_3);
    return () => {
      window.removeEventListener("keydown", local_3);
      local_4.current?.focus();
    };
  }, [local]);
  if (!local_9) {
    return null;
  }
  const local_11 = arg.thanks ? `, спасибо: ${arg.thanks}` : "";
  return imported_3(imported_23, {
    children: [
      imported_3("span", {
        ref: local_4,
        className: local_183b6e6e.pumpkin,
        "data-halloween-pumpkin": true,
        role: arg_6 ? "button" : undefined,
        tabIndex: arg_6 ? 0 : undefined,
        "aria-expanded": arg_6 ? local : undefined,
        "aria-label": `Тыква: ${arg_2}`,
        title: `Хеллоуинская тыква${local_11}${arg_6 ? ". Нажми, чтобы рассмотреть" : ""}`,
        onClick: arg_6
          ? (arg) => {
              arg.preventDefault();
              arg.stopPropagation();
              local_2(true);
            }
          : undefined,
        onKeyDown: arg_6
          ? (arg) => {
              if (!(
                arg.key !== "Enter" && arg.key !== "./anniversary-replay.js"
              )) {
                arg.preventDefault();
                arg.stopPropagation();
                if (!arg.repeat) {
                  local_2(true);
                }
              }
            }
          : undefined,
        children: imported_3(fn_aa24da56, {
          templateId: local_9.templateId,
          contours: arg.contours,
          glow: arg.glow,
          thanks: arg.thanks,
          inline: true,
        }),
      }),
      arg_6 &&
        local &&
        imported_22(
          imported_3("div", {
            className: local_183b6e6e.pumpkinView,
            role: "dialog",
            "aria-modal": "true",
            "aria-label": `Тыква: ${arg_2}`,
            onClick: (arg) => {
              arg.stopPropagation();
              if (arg.target === arg.currentTarget) {
                local_10();
              }
            },
            children: [
              imported_3(fn_aa24da56, {
                templateId: local_9.templateId,
                contours: arg.contours,
                glow: arg.glow,
                thanks: arg.thanks,
              }),
              imported_3("div", {
                className: local_183b6e6e.carver,
                children: [
                  imported_3(imported_48, {
                    src: local_8 ?? null,
                    baseAvatar: arg_5,
                    alt: arg_2,
                    size: "md",
                  }),
                  imported_3("div", {
                    children: [
                      imported_3("b", {
                        children: arg_2,
                      }),
                      arg_3 &&
                        imported_3("span", {
                          children: ["@", arg_3],
                        }),
                    ],
                  }),
                ],
              }),
              !!arg.thanks &&
                imported_3("p", {
                  className: local_183b6e6e.thanks,
                  children: [
                    "Фонарь светит: спасибо от ",
                    local_1b52e42b(arg.thanks),
                  ],
                }),
              imported_3("div", {
                className: local_183b6e6e.viewActions,
                children: [
                  imported_3("button", {
                    type: "button",
                    className: local_183b6e6e.share,
                    onClick: () =>
                      local_6.current &&
                      void fn_db3c95f2(
                        local_9,
                        local_6.current.blob ?? local_6.current.promise,
                      ),
                    children: "Поделиться",
                  }),
                  local_9a30396e() &&
                    imported_3("button", {
                      type: "button",
                      className: local_183b6e6e.close,
                      onClick: () =>
                        local_6.current &&
                        void fn_da912f66(
                          local_6.current.blob ?? local_6.current.promise,
                        ),
                      children: "Скопировать",
                    }),
                  imported_3("button", {
                    type: "button",
                    className: local_183b6e6e.close,
                    ref: local_5,
                    onClick: local_10,
                    children: "Закрыть",
                  }),
                ],
              }),
            ],
          }),
          document.body,
        ),
    ],
  });
}
const local_23bb5d69 =
  typeof __SENTRY_DEBUG__ === "undefined" || __SENTRY_DEBUG__;
const local_f090a36f_2 = globalThis;
const local_326e3068 = "10.71.0";
function fn_324f4519() {
  fn_2e1450a8(local_f090a36f_2);
  return local_f090a36f_2;
}
function fn_2e1450a8(arg) {
  const local = (arg.__SENTRY__ = arg.__SENTRY__ || {});
  local.version = local.version || local_326e3068;
  return (local[local_326e3068] = local[local_326e3068] || {});
}
function fn_9cfc19fb(arg, arg_2, arg_3 = local_f090a36f_2) {
  const local = (arg_3.__SENTRY__ = arg_3.__SENTRY__ || {});
  const local_2 = (local[local_326e3068] = local[local_326e3068] || {});
  return local_2[arg] || (local_2[arg] = arg_2());
}
const local_43ff4522 = "Sentry Logger ";
const local_603ced16 = {};
function fn_a1a275d6(arg) {
  if (!("console" in local_f090a36f_2)) {
    return arg();
  }
  const local = local_f090a36f_2.console;
  const local_2 = {};
  const local_3 = Object.keys(local_603ced16);
  local_3.forEach((arg) => {
    const local = local_603ced16[arg];
    local_2[arg] = local[arg];
    local[arg] = local;
  });
  try {
    return arg();
  } finally {
    local_3.forEach((arg) => {
      local[arg] = local_2[arg];
    });
  }
}
function fn_200718a0() {
  fn_4b52037e().enabled = true;
}
function fn_a39512de() {
  fn_4b52037e().enabled = false;
}
function fn_5a72670c() {
  return fn_4b52037e().enabled;
}
function fn_3ad7d7c6(...arg) {
  fn_0646d840("log", ...arg);
}
function fn_ef2987cf(...arg) {
  fn_0646d840("warn", ...arg);
}
function fn_359adae9(...arg) {
  fn_0646d840("error", ...arg);
}
function fn_0646d840(arg, ...arg_2) {
  if (local_23bb5d69 && fn_5a72670c()) {
    fn_a1a275d6(() => {
      local_f090a36f_2.console[arg](`${local_43ff4522}[${arg}]:`, ...arg_2);
    });
  }
}
function fn_4b52037e() {
  if (local_23bb5d69) {
    return fn_9cfc19fb("loggerSettings", () => ({
      enabled: false,
    }));
  }
  return {
    enabled: false,
  };
}
const local_5a6ba1bf = {
  enable: fn_200718a0,
  disable: fn_a39512de,
  isEnabled: fn_5a72670c,
  log: fn_3ad7d7c6,
  warn: fn_ef2987cf,
  error: fn_359adae9,
};
const local_dac76287 = Object.prototype.toString;
function fn_e2e38ba2(arg, arg_2) {
  return local_dac76287.call(arg) === `[object ${arg_2}]`;
}
function fn_5ee37d10(arg) {
  return fn_e2e38ba2(arg, "Object");
}
function fn_0dbd451a(arg) {
  return !!(arg?.then && typeof arg.then === "function");
}
function fn_84ede063(arg, arg_2, arg_3) {
  try {
    Object.defineProperty(arg, arg_2, {
      value: arg_3,
      writable: true,
      configurable: true,
    });
  } catch {
    if (local_23bb5d69) {
      local_5a6ba1bf.log(
        `Failed to add non-enumerable property "${String(arg_2)}" to object`,
        arg,
      );
    }
  }
}
let local_657db3b7_8;
function fn_3ba42ed1(arg) {
  if (local_657db3b7_8 !== undefined) {
    if (local_657db3b7_8) {
      return local_657db3b7_8(arg);
    }
    return arg();
  }
  const local = Symbol.for("__SENTRY_SAFE_RANDOM_ID_WRAPPER__");
  const local_2 = local_f090a36f_2;
  if (local in local_2 && typeof local_2[local] === "function") {
    return ((local_657db3b7_8 = local_2[local]), local_657db3b7_8(arg));
  }
  return ((local_657db3b7_8 = null), arg());
}
function fn_ce103458() {
  return fn_3ba42ed1(() => Math.random());
}
function fn_ce103458_2() {
  return fn_3ba42ed1(() => Date.now());
}
function fn_910ea535(arg, arg_2 = 0) {
  if (typeof arg !== "string" || arg_2 === 0 || arg.length <= arg_2) {
    return arg;
  }
  return `${arg.slice(0, arg_2)}...`;
}
function fn_701f14d0() {
  const local = local_f090a36f_2;
  return local.crypto || local.msCrypto;
}
let local_657db3b7_9;
function fn_0362e0cf() {
  return fn_ce103458() * 16;
}
function fn_8e541891(arg = fn_701f14d0()) {
  try {
    if (arg?.randomUUID) {
      return fn_3ba42ed1(() => arg.randomUUID()).replace(/-/g, "");
    }
  } catch {}
  if (!local_657db3b7_9) {
    local_657db3b7_9 = `10000000100040008000${100000000000}`;
  }
  return local_657db3b7_9.replace(/[018]/g, (arg) =>
    (arg ^ ((fn_0362e0cf() & 15) >> (arg / 4))).toString(16),
  );
}
const local_f06debfc_54 = 1000;
function fn_f900ccad() {
  return fn_ce103458_2() / local_f06debfc_54;
}
function fn_ed6a49b6() {
  const { performance: local } = local_f090a36f_2;
  if (!local?.now || !local.timeOrigin) {
    return fn_f900ccad;
  }
  const local_2 = local.timeOrigin;
  return () => (local_2 + fn_3ba42ed1(() => local.now())) / local_f06debfc_54;
}
let local_657db3b7_10;
function fn_d10ac820() {
  return (local_657db3b7_10 ??= fn_ed6a49b6())();
}
function fn_f4593a38(arg, arg_2 = {}) {
  arg_2.user &&
    (!arg.ipAddress &&
      arg_2.user.ip_address &&
      (arg.ipAddress = arg_2.user.ip_address),
    !arg.did &&
      !arg_2.did &&
      (arg.did = arg_2.user.id || arg_2.user.email || arg_2.user.username));
  arg.timestamp = arg_2.timestamp || fn_d10ac820();
  if (arg_2.abnormal_mechanism) {
    arg.abnormal_mechanism = arg_2.abnormal_mechanism;
  }
  if (arg_2.ignoreDuration) {
    arg.ignoreDuration = arg_2.ignoreDuration;
  }
  if (arg_2.sid) {
    arg.sid = arg_2.sid.length === 32 ? arg_2.sid : fn_8e541891();
  }
  if (arg_2.init !== undefined) {
    arg.init = arg_2.init;
  }
  if (!arg.did && arg_2.did) {
    arg.did = `${arg_2.did}`;
  }
  if (typeof arg_2.started === "number") {
    arg.started = arg_2.started;
  }
  if (arg.ignoreDuration) {
    arg.duration = undefined;
  } else if (typeof arg_2.duration === "number") {
    arg.duration = arg_2.duration;
  } else {
    const local = arg.timestamp - arg.started;
    arg.duration = local >= 0 ? local : 0;
  }
  if (arg_2.release) {
    arg.release = arg_2.release;
  }
  if (arg_2.environment) {
    arg.environment = arg_2.environment;
  }
  if (!arg.ipAddress && arg_2.ipAddress) {
    arg.ipAddress = arg_2.ipAddress;
  }
  if (!arg.userAgent && arg_2.userAgent) {
    arg.userAgent = arg_2.userAgent;
  }
  if (typeof arg_2.errors === "number") {
    arg.errors = arg_2.errors;
  }
  if (arg_2.status) {
    arg.status = arg_2.status;
  }
}
function fn_152db074(arg, arg_2, arg_3 = 2) {
  if (!arg_2 || typeof arg_2 !== "object" || arg_3 <= 0) {
    return arg_2;
  }
  if (arg && Object.keys(arg_2).length === 0) {
    return arg;
  }
  const local = {
    ...arg,
  };
  for (const local in arg_2) {
    if (Object.prototype.hasOwnProperty.call(arg_2, local)) {
      local[local] = fn_152db074(local[local], arg_2[local], arg_3 - 1);
    }
  }
  return local;
}
function fn_ddb3f7b3() {
  return fn_8e541891();
}
function fn_ee3cb9c3(arg) {
  try {
    const local = local_f090a36f_2.WeakRef;
    if (typeof local === "function") {
      return new local(arg);
    }
  } catch {}
  return arg;
}
function fn_2207778a(arg) {
  if (arg) {
    if (
      typeof arg === "object" &&
      "deref" in arg &&
      typeof arg.deref === "function"
    ) {
      try {
        return arg.deref();
      } catch {
        return;
      }
    }
    return arg;
  }
}
const local_e49fd8b4 = "_sentrySpan";
function fn_5e2607b2(arg, arg_2) {
  if (arg_2) {
    fn_84ede063(arg, local_e49fd8b4, fn_ee3cb9c3(arg_2));
  } else {
    delete arg[local_e49fd8b4];
  }
}
function fn_012843ab(arg) {
  return fn_2207778a(arg[local_e49fd8b4]);
}
const local_f06debfc_55 = 100;
class clazz_b6ac9163 {
  constructor() {
    this._notifyingListeners = false;
    this._scopeListeners = [];
    this._eventProcessors = [];
    this._breadcrumbs = [];
    this._attachments = [];
    this._user = {};
    this._tags = {};
    this._attributes = {};
    this._extra = {};
    this._contexts = {};
    this._sdkProcessingMetadata = {};
    this._propagationContext = {
      traceId: fn_ddb3f7b3(),
      sampleRand: fn_ce103458(),
    };
  }
  clone() {
    const local = new clazz_b6ac9163();
    local._breadcrumbs = [...this._breadcrumbs];
    local._tags = {
      ...this._tags,
    };
    local._attributes = {
      ...this._attributes,
    };
    local._extra = {
      ...this._extra,
    };
    local._contexts = {
      ...this._contexts,
    };
    if (this._contexts.flags) {
      local._contexts.flags = {
        values: [...this._contexts.flags.values],
      };
    }
    local._user = this._user;
    local._level = this._level;
    local._session = this._session;
    local._transactionName = this._transactionName;
    local._fingerprint = this._fingerprint;
    local._eventProcessors = [...this._eventProcessors];
    local._attachments = [...this._attachments];
    local._sdkProcessingMetadata = {
      ...this._sdkProcessingMetadata,
    };
    local._propagationContext = {
      ...this._propagationContext,
    };
    local._client = this._client;
    local._lastEventId = this._lastEventId;
    local._conversationId = this._conversationId;
    fn_5e2607b2(local, fn_012843ab(this));
    return local;
  }
  setClient(arg) {
    this._client = arg;
  }
  setLastEventId(arg) {
    this._lastEventId = arg;
  }
  getClient() {
    return this._client;
  }
  lastEventId() {
    return this._lastEventId;
  }
  addScopeListener(arg) {
    this._scopeListeners.push(arg);
  }
  addEventProcessor(arg) {
    this._eventProcessors.push(arg);
    return this;
  }
  setUser(arg) {
    this._user = arg || {
      email: undefined,
      id: undefined,
      ip_address: undefined,
      username: undefined,
    };
    if (this._session) {
      fn_f4593a38(this._session, {
        user: arg,
      });
    }
    this._notifyScopeListeners();
    return this;
  }
  getUser() {
    return this._user;
  }
  setConversationId(arg) {
    this._conversationId = arg || undefined;
    this._notifyScopeListeners();
    return this;
  }
  setTags(arg) {
    this._tags = {
      ...this._tags,
      ...arg,
    };
    this._notifyScopeListeners();
    return this;
  }
  setTag(arg, arg_2) {
    return this.setTags({
      [arg]: arg_2,
    });
  }
  setAttributes(arg) {
    this._attributes = {
      ...this._attributes,
      ...arg,
    };
    this._notifyScopeListeners();
    return this;
  }
  setAttribute(arg, arg_2) {
    return this.setAttributes({
      [arg]: arg_2,
    });
  }
  removeAttribute(arg) {
    if (arg in this._attributes) {
      delete this._attributes[arg];
      this._notifyScopeListeners();
    }
    return this;
  }
  setExtras(arg) {
    this._extra = {
      ...this._extra,
      ...arg,
    };
    this._notifyScopeListeners();
    return this;
  }
  setExtra(arg, arg_2) {
    this._extra = {
      ...this._extra,
      [arg]: arg_2,
    };
    this._notifyScopeListeners();
    return this;
  }
  setFingerprint(arg) {
    this._fingerprint = arg;
    this._notifyScopeListeners();
    return this;
  }
  setLevel(arg) {
    this._level = arg;
    this._notifyScopeListeners();
    return this;
  }
  setTransactionName(arg) {
    this._transactionName = arg;
    this._notifyScopeListeners();
    return this;
  }
  setContext(arg, arg_2) {
    if (arg_2 === null) {
      delete this._contexts[arg];
    } else {
      this._contexts[arg] = arg_2;
    }
    this._notifyScopeListeners();
    return this;
  }
  setSession(arg) {
    if (arg) {
      this._session = arg;
    } else {
      delete this._session;
    }
    this._notifyScopeListeners();
    return this;
  }
  getSession() {
    return this._session;
  }
  update(arg) {
    if (!arg) {
      return this;
    }
    const local = typeof arg === "function" ? arg(this) : arg;
    const local_2 =
      local instanceof clazz_b6ac9163
        ? local.getScopeData()
        : fn_5ee37d10(local)
          ? arg
          : undefined;
    const {
      tags: local_3,
      attributes: local_4,
      extra: local_5,
      user: local_6,
      contexts: local_7,
      level: local_8,
      fingerprint: local_9 = [],
      propagationContext: local_10,
      conversationId: local_11,
    } = local_2 || {};
    this._tags = {
      ...this._tags,
      ...local_3,
    };
    this._attributes = {
      ...this._attributes,
      ...local_4,
    };
    this._extra = {
      ...this._extra,
      ...local_5,
    };
    this._contexts = {
      ...this._contexts,
      ...local_7,
    };
    if (local_6 && Object.keys(local_6).length) {
      this._user = local_6;
    }
    if (local_8) {
      this._level = local_8;
    }
    if (local_9.length) {
      this._fingerprint = local_9;
    }
    if (local_10) {
      this._propagationContext = local_10;
    }
    if (local_11) {
      this._conversationId = local_11;
    }
    return this;
  }
  clear() {
    this._breadcrumbs = [];
    this._tags = {};
    this._attributes = {};
    this._extra = {};
    this._user = {};
    this._contexts = {};
    this._level = undefined;
    this._transactionName = undefined;
    this._fingerprint = undefined;
    this._session = undefined;
    this._conversationId = undefined;
    fn_5e2607b2(this, undefined);
    this._attachments = [];
    this.setPropagationContext({
      traceId: fn_ddb3f7b3(),
      sampleRand: fn_ce103458(),
    });
    this._notifyScopeListeners();
    return this;
  }
  addBreadcrumb(arg, arg_2) {
    const local = typeof arg_2 === "number" ? arg_2 : local_f06debfc_55;
    if (local <= 0) {
      return this;
    }
    const local_2 = {
      timestamp: fn_f900ccad(),
      ...arg,
      message: arg.message ? fn_910ea535(arg.message, 2048) : arg.message,
    };
    this._breadcrumbs.push(local_2);
    if (this._breadcrumbs.length > local) {
      this._breadcrumbs = this._breadcrumbs.slice(-local);
      this._client?.recordDroppedEvent("buffer_overflow", "log_item");
    }
    this._notifyScopeListeners();
    return this;
  }
  getLastBreadcrumb() {
    return this._breadcrumbs[this._breadcrumbs.length - 1];
  }
  clearBreadcrumbs() {
    this._breadcrumbs = [];
    this._notifyScopeListeners();
    return this;
  }
  addAttachment(arg) {
    this._attachments.push(arg);
    return this;
  }
  clearAttachments() {
    this._attachments = [];
    return this;
  }
  getScopeData() {
    return {
      breadcrumbs: this._breadcrumbs,
      attachments: this._attachments,
      contexts: this._contexts,
      tags: this._tags,
      attributes: this._attributes,
      extra: this._extra,
      user: this._user,
      level: this._level,
      fingerprint: this._fingerprint || [],
      eventProcessors: this._eventProcessors,
      propagationContext: this._propagationContext,
      sdkProcessingMetadata: this._sdkProcessingMetadata,
      transactionName: this._transactionName,
      span: fn_012843ab(this),
      conversationId: this._conversationId,
    };
  }
  setSDKProcessingMetadata(arg) {
    this._sdkProcessingMetadata = fn_152db074(
      this._sdkProcessingMetadata,
      arg,
      2,
    );
    return this;
  }
  setPropagationContext(arg) {
    this._propagationContext = arg;
    return this;
  }
  getPropagationContext() {
    return this._propagationContext;
  }
  captureException(arg, arg_2) {
    const local = arg_2?.event_id || fn_8e541891();
    if (!this._client) {
      if (local_23bb5d69) {
        local_5a6ba1bf.warn(
          "No client configured on scope - will not capture exception!",
        );
      }
      return local;
    }
    const local_2 = new Error("Sentry syntheticException");
    this._client.captureException(
      arg,
      {
        originalException: arg,
        syntheticException: local_2,
        ...arg_2,
        event_id: local,
      },
      this,
    );
    return local;
  }
  captureMessage(arg, arg_2, arg_3) {
    const local = arg_3?.event_id || fn_8e541891();
    if (!this._client) {
      if (local_23bb5d69) {
        local_5a6ba1bf.warn(
          "No client configured on scope - will not capture message!",
        );
      }
      return local;
    }
    const local_2 = arg_3?.syntheticException ?? new Error(arg);
    this._client.captureMessage(
      arg,
      arg_2,
      {
        originalException: arg,
        syntheticException: local_2,
        ...arg_3,
        event_id: local,
      },
      this,
    );
    return local;
  }
  captureEvent(arg, arg_2) {
    const local = arg.event_id || arg_2?.event_id || fn_8e541891();
    if (this._client) {
      return (
        this._client.captureEvent(
          arg,
          {
            ...arg_2,
            event_id: local,
          },
          this,
        ),
        local
      );
    }
    return (
      local_23bb5d69 &&
        local_5a6ba1bf.warn(
          "No client configured on scope - will not capture event!",
        ),
      local
    );
  }
  _notifyScopeListeners() {
    if (!this._notifyingListeners) {
      this._notifyingListeners = true;
      this._scopeListeners.forEach((arg) => {
        arg(this);
      });
      this._notifyingListeners = false;
    }
  }
}
function fn_32277858() {
  return fn_9cfc19fb("defaultCurrentScope", () => new clazz_b6ac9163());
}
function fn_6fc936f4() {
  return fn_9cfc19fb("defaultIsolationScope", () => new clazz_b6ac9163());
}
const local_45405e2f = (arg) => arg instanceof Promise && !arg[local_9071e751];
const local_9071e751 = Symbol("chained PromiseLike");
const local_a0eafe6b = (arg, arg_2, arg_3) => {
  const local = arg.then(
    (arg) => {
      arg_2(arg);
      return arg;
    },
    (arg) => {
      arg_3(arg);
      throw arg;
    },
  );
  if (local_45405e2f(local) && local_45405e2f(arg)) {
    return local;
  }
  return local_c0f65dd2(arg, local);
};
const local_c0f65dd2 = (arg, arg_2) => {
  if (!arg_2) {
    return arg;
  }
  let local = false;
  for (const local in arg) {
    if (local in arg_2) {
      continue;
    }
    local = true;
    const local = arg[local];
    if (typeof local === "function") {
      Object.defineProperty(arg_2, local, {
        value: (...arg) => local.apply(arg, arg),
        enumerable: true,
        configurable: true,
        writable: true,
      });
    } else {
      arg_2[local] = local;
    }
  }
  if (local) {
    Object.assign(arg_2, {
      [local_9071e751]: true,
    });
  }
  return arg_2;
};
class clazz_dca7c5a8 {
  constructor(arg, arg_2) {
    let local;
    if (arg) {
      local = arg;
    } else {
      local = new clazz_b6ac9163();
    }
    let local_2;
    if (arg_2) {
      local_2 = arg_2;
    } else {
      local_2 = new clazz_b6ac9163();
    }
    this._stack = [
      {
        scope: local,
      },
    ];
    this._isolationScope = local_2;
  }
  withScope(arg) {
    const local = this._pushScope();
    let local_2;
    try {
      local_2 = arg(local);
    } catch (error) {
      this._popScope();
      throw error;
    }
    if (fn_0dbd451a(local_2)) {
      return local_a0eafe6b(
        local_2,
        () => this._popScope(),
        () => this._popScope(),
      );
    }
    return (this._popScope(), local_2);
  }
  getClient() {
    return this.getStackTop().client;
  }
  getScope() {
    return this.getStackTop().scope;
  }
  getIsolationScope() {
    return this._isolationScope;
  }
  getStackTop() {
    return this._stack[this._stack.length - 1];
  }
  _pushScope() {
    const local = this.getScope().clone();
    this._stack.push({
      client: this.getClient(),
      scope: local,
    });
    return local;
  }
  _popScope() {
    if (this._stack.length <= 1) {
      return false;
    }
    return !!this._stack.pop();
  }
}
function fn_811be520() {
  const local = fn_324f4519();
  const local_2 = fn_2e1450a8(local);
  return (local_2.stack =
    local_2.stack || new clazz_dca7c5a8(fn_32277858(), fn_6fc936f4()));
}
function fn_77d7b663(arg) {
  return fn_811be520().withScope(arg);
}
function fn_f46854e5(arg, arg_2) {
  const local = fn_811be520();
  return local.withScope(() => {
    local.getStackTop().scope = arg;
    return arg_2(arg);
  });
}
function fn_5f43ff6d(arg) {
  return fn_811be520().withScope(() => arg(fn_811be520().getIsolationScope()));
}
function fn_9d11c0cb() {
  return {
    withIsolationScope: fn_5f43ff6d,
    withScope: fn_77d7b663,
    withSetScope: fn_f46854e5,
    withSetIsolationScope: (arg, arg_2) => fn_5f43ff6d(arg_2),
    getCurrentScope: () => fn_811be520().getScope(),
    getIsolationScope: () => fn_811be520().getIsolationScope(),
  };
}
function fn_16dd7cb0(arg) {
  const local = fn_2e1450a8(arg);
  if (local.acs) {
    return local.acs;
  }
  return fn_9d11c0cb();
}
function fn_bff325b9() {
  const local = fn_324f4519();
  return fn_16dd7cb0(local).getCurrentScope();
}
function fn_a2fae08b(arg) {
  if (arg) {
    if (fn_48b4cf9b(arg)) {
      return {
        captureContext: arg,
      };
    }
    if (fn_3ea0d91c(arg)) {
      return {
        captureContext: arg,
      };
    }
    return arg;
  }
}
function fn_48b4cf9b(arg) {
  return arg instanceof clazz_b6ac9163 || typeof arg === "function";
}
const local_a0348a55 = [
  "user",
  "level",
  "extra",
  "contexts",
  "tags",
  "fingerprint",
  "propagationContext",
];
function fn_3ea0d91c(arg) {
  return Object.keys(arg).some((arg) => local_a0348a55.includes(arg));
}
function fn_0e42a633(arg, arg_2) {
  return fn_bff325b9().captureException(arg, fn_a2fae08b(arg_2));
}
const local_4a23e27c = "yr26_1p-D2Vt-";
const local_20cba33f = "yr26_FpuF21K0";
const local_422d26c8 = "yr26_5sCa23qt";
const local_424915ed = "yr26_6PtC9efw";
const local_7e03e862 = "yr26_aKDDasBg";
const local_cb3a781c = "yr26_UfFr5TYD";
const local_41412879 = {
  overlay: local_4a23e27c,
  dialog: local_20cba33f,
  title: local_422d26c8,
  message: local_424915ed,
  actions: local_7e03e862,
  column: local_cb3a781c,
};
const local_a207d941 = {
  default: "primary",
  cancel: "secondary",
  destructive: "danger",
};
function symbol_029({
  decoration: arg,
  illustration: arg_2,
  title: arg_3,
  message: arg_4,
  actions: arg_5,
  dialogClassName: arg_6,
  stackActions: arg_7 = false,
  onDismiss: arg_8,
}) {
  const local = arg_5.some((arg) => arg.loading);
  const local_2 = imported_21(null);
  imported_24(() => {
    const local =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    local_2.current?.querySelector("button[autofocus]")?.focus({
      preventScroll: true,
    });
    return () => {
      if (local?.isConnected && local.getClientRects().length) {
        local.focus({
          preventScroll: true,
        });
      }
    };
  }, []);
  imported_2(() => {
    const local = (arg) => {
      if (arg.key === "Escape") {
        arg.stopPropagation();
        arg_8?.();
      }
    };
    document.addEventListener("keydown", local);
    const local_2 = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", local);
      document.body.style.overflow = local_2;
    };
  }, []);
  return imported_22(
    imported_3("div", {
      className: local_41412879.overlay,
      onClick: (arg) => {
        arg.target === arg.currentTarget && !local && arg_8?.();
      },
      children: imported_3("div", {
        ref: local_2,
        role: "alertdialog",
        "aria-modal": "true",
        className: `${local_41412879.dialog} ${arg_6 ?? ""}`,
        children: [
          arg &&
            imported_3("div", {
              style: {
                pointerEvents: "none",
              },
              children: arg,
            }),
          arg_2,
          imported_3("h2", {
            className: local_41412879.title,
            children: arg_3,
          }),
          arg_4 !== undefined &&
            imported_3("p", {
              className: local_41412879.message,
              children: arg_4,
            }),
          imported_3("div", {
            className: `${local_41412879.actions} ${arg_5.length > 2 || arg_7 ? local_41412879.column : ""}`,
            children: arg_5.map((arg) =>
              imported_3(
                imported_51,
                {
                  variant: local_a207d941[arg.role ?? "default"],
                  size: "lg",
                  loading: arg.loading,
                  disabled: local && !arg.loading,
                  autofocus: arg.role === "cancel",
                  onClick: (arg) => {
                    arg.stopPropagation();
                    arg.onClick();
                  },
                  children: arg.label,
                },
                arg.label,
              ),
            ),
          }),
        ],
      }),
    }),
    document.body,
  );
}
const local_a1e12a9e_52 = new WeakMap();
function fn_f74e8887(arg) {
  if (arg instanceof Error) {
    return /failed to fetch dynamically imported module|importing a module script failed|error loading dynamically imported module|unable to preload css|failed to load module script/i.test(
      arg.message,
    );
  }
  return false;
}
async function fn_308f0fa0(arg) {
  const local = /^Unable to preload CSS for (.+)$/.exec(arg.message);
  if (!local) {
    return;
  }
  const local_2 = new URL(local[1], location.href);
  if (
    local_2.origin !== location.origin ||
    !local_2.pathname.startsWith("/assets/") ||
    !local_2.pathname.endsWith(".css")
  ) {
    throw arg;
  }
  const local_3 = [...document.querySelectorAll('link[rel="stylesheet"]')].find(
    (arg) => arg.href === local_2.href,
  );
  const local_4 = local_3
    ? local_3.cloneNode()
    : document.createElement("link");
  local_4.rel = "stylesheet";
  local_4.href = local_2.href;
  await new Promise((arg, arg_2) => {
    const local = (arg) => {
      clearTimeout(local_2);
      local_4.onload = null;
      local_4.onerror = null;
      if (arg) {
        local_4.remove();
        arg_2(arg);
      } else {
        arg();
      }
    };
    const local_2 = setTimeout(() => local(true), 8000);
    local_4.onload = () => local(false);
    local_4.onerror = () => local(true);
    if (local_3) {
      local_3.replaceWith(local_4);
    } else {
      document.head.append(local_4);
    }
  });
}
async function fn_55804296(arg, arg_2 = 500) {
  const local = async () => {
    const local = local_a1e12a9e_52.get(arg);
    if (local) {
      await fn_308f0fa0(local);
      local_a1e12a9e_52.delete(arg);
    }
    return arg();
  };
  try {
    return await local();
  } catch (error) {
    if (!fn_f74e8887(error)) {
      throw error;
    }
    if (error.message.startsWith("Unable to preload CSS for ")) {
      local_a1e12a9e_52.set(arg, error);
    }
    await new Promise((arg) => setTimeout(arg, arg_2));
    return local();
  }
}
const local_6af88b83 = "yr26_921E4bKX";
const local_c2837da0 = {
  dialog: local_6af88b83,
};
function fn_52650602(arg) {
  let local = null;
  let local_2 = null;
  const local_3 = () => {
    if (local) {
      return Promise.resolve(local);
    }
    return (
      local_2 ||
        (local_2 = fn_55804296(arg)
          .then((arg) => {
            local = arg.default;
            return local;
          })
          .catch((arg) => {
            fn_0e42a633(arg, {
              tags: {
                feature: "nuksta",
                phase: "module-load",
              },
            });
            throw arg;
          })
          .finally(() => {
            local_2 = null;
          })),
      local_2
    );
  };
  return function (arg) {
    const [local, local_2] = imported(() => local);
    const [local_3, local_4] = imported(false);
    const [local_5, local_6] = imported(false);
    const [local_7, local_8] = imported(0);
    imported_2(() => {
      if (!arg.isOpen || local) {
        return;
      }
      let local = true;
      local_4(false);
      const local_2 = setTimeout(() => {
        if (local) {
          local_6(true);
        }
      }, 150);
      local_3()
        .then((arg) => {
          if (local) {
            local_2(() => arg);
          }
        })
        .catch(() => {
          if (local) {
            local_4(true);
            local_6(true);
          }
        });
      return () => {
        local = false;
        clearTimeout(local_2);
      };
    }, [arg.isOpen, local, local_7]);
    if (arg.isOpen) {
      if (local) {
        return imported_3(local, {
          ...arg,
        });
      }
      if (local_5) {
        return imported_3(symbol_029, {
          dialogClassName: local_c2837da0.dialog,
          title: local_3 ? "Не удалось открыть окно" : "Загружаем окно",
          message: local_3
            ? "Проверьте соединение и попробуйте ещё раз"
            : "Подождите немного",
          actions: local_3
            ? [
                {
                  label: "Повторить",
                  onClick: () => {
                    local_4(false);
                    local_8((arg) => arg + 1);
                  },
                },
                {
                  label: "Закрыть",
                  role: "cancel",
                  onClick: arg.onClose,
                },
              ]
            : [
                {
                  label: "Закрыть",
                  role: "cancel",
                  onClick: arg.onClose,
                },
              ],
          onDismiss: arg.onClose,
        });
      }
      return null;
    }
    return null;
  };
}
const local_06c04f6b_2 =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const local_fde36742 = new Intl.PluralRules("ru-RU");
const local_a1e12a9e_53 = new Map();
const local_a1e12a9e_54 = new Map();
let local_f06debfc_56 = 0;
function symbol_028() {
  local_f06debfc_56++;
  local_a1e12a9e_53.clear();
  local_a1e12a9e_54.clear();
}
imported_25(symbol_028);
function fn_0959d723(arg) {
  const local = local_fde36742.select(arg);
  const local_2 =
    local === "one" ? "подписку" : local === "few" ? "подписки" : "подписок";
  return `Подарил ${arg.toLocaleString("ru-RU")} ${local_2}`;
}
function symbol_007(arg) {
  if (!local_06c04f6b_2.test(arg)) {
    return Promise.reject(Error("Invalid giver"));
  }
  const local = arg.toLowerCase();
  const local_2 = local_a1e12a9e_53.get(local);
  if (local_2 && local_2.until > Date.now()) {
    return Promise.resolve(local_2.value);
  }
  const local_3 = local_a1e12a9e_54.get(local);
  if (local_3) {
    return local_3;
  }
  const local_4 = local_f06debfc_56;
  const local_5 = imported_4
    .get(`/v1/subscription/gift-giver/${local}`, {
      skipErrorToast: true,
    })
    .then((arg) => {
      const local = arg?.giftsGiven;
      if (
        typeof local !== "number" ||
        !Number.isSafeInteger(local) ||
        local < 0
      ) {
        throw Error("Invalid giver count");
      }
      if (local_4 !== local_f06debfc_56) {
        throw Error("Session changed");
      }
      if (local_a1e12a9e_53.size >= 200) {
        local_a1e12a9e_53.delete(local_a1e12a9e_53.keys().next().value);
      }
      local_a1e12a9e_53.set(local, {
        value: local,
        until: Date.now() + 60000,
      });
      return local;
    })
    .finally(() => {
      if (local_a1e12a9e_54.get(local) === local_5) {
        local_a1e12a9e_54.delete(local);
      }
    });
  local_a1e12a9e_54.set(local, local_5);
  return local_5;
}
const local_3241a073 = "yr26_PQdQQFfh";
const local_dc7b525b = "yr26_-vWuQu94";
const local_4ae1eafe = {
  pin: local_3241a073,
  hint: local_dc7b525b,
};
const local_f7c05f3e = fn_52650602(() =>
  imported_15(
    () => import("./chunk-2ea475c800fe.js"),
    local_db761d81([
      18, 1, 2, 6, 3, 7, 4, 5, 19, 20, 21, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
      22,
    ]),
  ),
);
function fn_228bfd06({
  userId: arg,
  name: arg_2,
  url: arg_3,
  size: arg_4,
  visible: arg_5,
  onLoad: arg_6,
  onError: arg_7,
}) {
  const [local, local_2] = imported(false);
  const [local_3, local_4] = imported(null);
  const [local_5, local_6] = imported(null);
  const local_7 = imported_21(null);
  const local_8 = imported_21(0);
  imported_2(() => {
    local_8.current++;
    local_4(null);
    local_6(null);
    local_2(false);
    return () => {
      local_8.current++;
    };
  }, [arg]);
  imported_2(
    () =>
      imported_25(() => {
        local_8.current++;
        local_4(null);
        local_6(null);
        local_2(false);
      }),
    [],
  );
  const local_9 = () => {
    const local = local_7.current?.getBoundingClientRect();
    if (!local) {
      return;
    }
    local_4({
      x: Math.max(110, Math.min(innerWidth - 110, local.x + local.width / 2)),
      y: local.y < 70 ? local.bottom + 54 : local.y - 8,
    });
    const local_2 = local_8.current;
    symbol_007(arg)
      .then((arg) => {
        if (local_8.current === local_2) {
          local_6(arg);
        }
      })
      .catch(() => {});
  };
  const local_10 = (arg) => {
    arg.preventDefault();
    arg.stopPropagation();
    local_4(null);
    local_2(true);
  };
  return imported_3(imported_23, {
    children: [
      imported_3("span", {
        ref: local_7,
        className: local_4ae1eafe.pin,
        style: arg_5
          ? undefined
          : {
              display: "none",
            },
        role: "button",
        tabIndex: 0,
        "aria-haspopup": "dialog",
        "aria-label": "Даритель НУКСТА",
        onClick: local_10,
        onKeyDown: (arg) => {
          if (arg.key === "Enter" || arg.key === "./anniversary-replay.js") {
            local_10(arg);
          }
        },
        onMouseEnter: local_9,
        onMouseLeave: () => local_4(null),
        onFocus: local_9,
        onBlur: () => local_4(null),
        children: imported_3("img", {
          src: arg_3,
          width: arg_4,
          height: arg_4,
          alt: "Даритель НУКСТА",
          onLoad: arg_6,
          onError: arg_7,
        }),
      }),
      local_3 &&
        imported_22(
          imported_3("div", {
            className: local_4ae1eafe.hint,
            style: {
              left: local_3.x,
              top: local_3.y,
            },
            role: "tooltip",
            children: imported_3("strong", {
              children:
                local_5 === null ? "Даритель НУКСТА" : fn_0959d723(local_5),
            }),
          }),
          document.body,
        ),
      local &&
        imported_3(local_f7c05f3e, {
          isOpen: true,
          userId: arg,
          name: arg_2,
          image: arg_3,
          onClose: () => local_2(false),
        }),
    ],
  });
}
const local_f1050464 = fn_52650602(() =>
  imported_15(
    () => import("./chunk-3f1296ee71cd.js"),
    local_db761d81([
      23, 17, 1, 2, 3, 19, 6, 7, 4, 5, 20, 21, 24, 25, 15, 11, 12, 16, 10, 13,
      26, 8, 9, 14, 27,
    ]),
  ).then((arg) => ({
    default: arg.SubscriptionModal,
  })),
);
const local_f06debfc_57 = 16;
const local_e22f9db9 = "subscription_nuksta";
function fn_7cd1d170({
  userId: arg,
  compact: arg_2,
  badgesMatchName: arg_3,
  trailing: arg_4,
  name: arg_5,
  verified: arg_6,
  hasNuksta: arg_7,
  pin: arg_8,
  halloween: arg_9,
  size: arg_10 = "md",
  className: arg_11,
  owner: arg_12,
}) {
  const local = fn_4e126eb8(arg);
  const local_2 = fn_6c328ad5(arg_9)?.effects.find(
    (arg) => arg.slot === "pumpkin",
  )?.parameters;
  const local_3 = imported_21(null);
  const [local_4, local_5] = imported(null);
  const [local_6, local_7] = imported(false);
  const [local_8, local_9] = imported(null);
  const local_10 = !!arg_8?.url && local_8 === arg_8.url;
  const local_11 = arg_8?.slug === local_e22f9db9;
  const local_12 = imported_6(() => {
    if (!local_3.current) {
      return;
    }
    const local = local_3.current.getBoundingClientRect();
    local_5({
      x: local.left + local.width / 2,
      y: local.top,
    });
  }, []);
  const local_13 = imported_6(() => {
    local_5(null);
  }, []);
  const local_14 =
    local &&
    imported_3("span", {
      className: local_231d5339.nickname,
      "data-nickname": local.id,
      title: local.label.toLocaleLowerCase("ru-RU"),
      children: imported_3("bdi", {
        className:
          local.styleKey === "school_gold"
            ? local_231d5339.schoolSilver
            : undefined,
        children: local.label.toLocaleLowerCase("ru-RU"),
      }),
    });
  const local_15 = (arg) => {
    if (arg_7) {
      return imported_3("span", {
        className: local_231d5339.nukstaGlow,
        children: imported_3("span", {
          className: local_231d5339.text,
          children: arg,
        }),
      });
    }
    return imported_3("span", {
      className: local_231d5339.text,
      children: arg,
    });
  };
  const local_16 =
    arg_10 === "lg" && (arg_6 || local_10 || local_2)
      ? /\S+$/u.exec(arg_5)
      : null;
  const local_17 =
    (arg_6 || arg_8 || local_2) &&
    imported_3("span", {
      className: local_231d5339.badges,
      children: [
        arg_6 &&
          imported_3(imported_68, {
            size: local_f06debfc_57,
          }),
        arg_8?.slug === "subscription_gift_giver" && arg && arg_8.url
          ? imported_3(fn_228bfd06, {
              userId: arg,
              name: arg_5,
              url: arg_8.url,
              size: local_f06debfc_57,
              visible: local_10,
              onLoad: () => local_9(arg_8.url || null),
              onError: () => local_9(null),
            })
          : arg_8 &&
            imported_3("span", {
              ref: local_3,
              className: `${local_231d5339.pinWrapper} ${local_11 ? local_231d5339.pinClickable : ""}`,
              style: local_10
                ? undefined
                : {
                    display: "none",
                  },
              onMouseEnter: local_12,
              onMouseLeave: local_13,
              onClick: local_11
                ? (arg) => {
                    arg.stopPropagation();
                    arg.preventDefault();
                    local_7(true);
                  }
                : undefined,
              children: [
                imported_3("img", {
                  src: arg_8.url,
                  alt: arg_8.name,
                  className: local_231d5339.pinBadge,
                  width: local_f06debfc_57,
                  height: local_f06debfc_57,
                  onLoad: () => local_9(arg_8.url || null),
                  onError: () => local_9(null),
                }),
                local_4 &&
                  imported_22(
                    imported_3("div", {
                      className: local_231d5339.pinTooltip,
                      style: {
                        left: `${local_4.x}px`,
                        top: `${local_4.y}px`,
                      },
                      children: [
                        imported_3("span", {
                          className: local_231d5339.pinTooltipRow,
                          children: [
                            imported_3("span", {
                              className: local_231d5339.pinTooltipLabel,
                              children: "Пин:",
                            }),
                            "./anniversary-replay.js",
                            arg_8.name,
                          ],
                        }),
                        arg_8.description &&
                          imported_3("span", {
                            className: local_231d5339.pinTooltipRow,
                            children: [
                              imported_3("span", {
                                className: local_231d5339.pinTooltipLabel,
                                children: "Ивент:",
                              }),
                              "./anniversary-replay.js",
                              arg_8.description,
                            ],
                          }),
                        imported_3("span", {
                          className: local_231d5339.pinTooltipArrow,
                        }),
                      ],
                    }),
                    document.body,
                  ),
              ],
            }),
        local_2 &&
          imported_3(fn_7ec4a464, {
            pumpkin: local_2,
            name: arg_5,
            ...arg_12,
          }),
      ],
    });
  return imported_3("span", {
    className: `${local_231d5339.userName} ${local_231d5339[arg_10]} ${arg_3 ? local_231d5339.badgesMatchName : ""} ${arg_2 && local ? local_231d5339.compact : ""} ${local ? local_231d5339.withNickname : local_231d5339.plain} ${arg_11 || ""}`,
    "data-user-name": arg,
    children: [
      imported_3("span", {
        className: local_231d5339.identity,
        children: local_16
          ? imported_3(imported_23, {
              children: [
                local_15(arg_5.slice(0, local_16.index)),
                imported_3("span", {
                  className: local_231d5339.nameEnding,
                  children: [local_15(local_16[0]), local_17],
                }),
                local_14,
              ],
            })
          : imported_3(imported_23, {
              children: [local_15(arg_5), local_17, local_14],
            }),
      }),
      arg_4 &&
        imported_3("span", {
          className: local_231d5339.trailing,
          onClick: (arg) => {
            arg.preventDefault();
            arg.stopPropagation();
          },
          children: arg_4,
        }),
      local_6 &&
        imported_3(imported_26, {
          fallback: null,
          children: imported_3(local_f1050464, {
            isOpen: true,
            onClose: () => local_7(false),
          }),
        }),
    ],
  });
}
function fn_77c4115f(arg, arg_2) {
  imported_54((arg) => arg.posts[arg]);
  imported_54((arg) => arg.generation);
  const [local, local_2] = imported(0);
  const local_3 = imported_44().status === "allowed";
  const local_4 = imported_55.read(arg_2);
  const local_5 = local_4?.state;
  const local_6 = local_4?.received;
  const local_7 =
    local_5 && local_6 !== undefined ? imported_56(local_5, local_6) : Infinity;
  const local_8 = local_3 && !!arg_2;
  imported_2(() => {
    if (local_8) {
      return imported_57(arg);
    }
  }, [arg, local_8]);
  imported_2(() => {
    if (!local_5 || local_6 === undefined) {
      return;
    }
    const local = () => local_2((arg) => arg + 1);
    const local_2 = [...local_5.events, ...local_5.marks]
      .map((arg) => Date.parse(arg.endsAt))
      .filter((arg) => arg > local_7);
    const local_3 = local_2.length
      ? setTimeout(
          local,
          Math.min(
            2147483647,
            Math.max(
              1,
              Math.min(...local_2) - imported_56(local_5, local_6) + 10,
            ),
          ),
        )
      : undefined;
    window.addEventListener("focus", local);
    return () => {
      clearTimeout(local_3);
      window.removeEventListener("focus", local);
    };
  }, [local_5, local_6, local, local_7]);
  const local_9 =
    local_5?.marks.filter((arg) => Date.parse(arg.endsAt) > local_7) ?? [];
  const local_10 = !!local_5 && !!arg_2 && local_5.revision !== arg_2.revision;
  const local_11 =
    local_5?.events.find(
      (arg) => Date.parse(arg.endsAt) > local_7 && arg.applicationsEnabled,
    ) ?? local_5?.events.find((arg) => Date.parse(arg.endsAt) > local_7);
  if (local_3) {
    return {
      state: local_5,
      marks: local_10 ? [] : local_9,
      event: local_10 ? undefined : local_11,
      locked: local_9.length > 0,
      staleText: local_10,
    };
  }
  return {
    state: undefined,
    marks: [],
    event: undefined,
    locked: false,
    staleText: false,
  };
}
const local_0b6ad39b = "yr26_TTKNTpuC";
const local_7ade4053 = "yr26_-0y0AB4-";
const local_2086eae0 = "yr26_eKW45XRf";
const local_e78656d6 = "yr26_IBQkSk2H";
const local_49cc7be5 = "yr26_pL-D6lYu";
const local_ffa86496 = "yr26_8LYbPGe3";
const local_bd2d5350 = {
  dialog: local_0b6ad39b,
  title: local_7ade4053,
  copy: local_2086eae0,
  bullets: local_e78656d6,
  price: local_49cc7be5,
  unavailable: local_ffa86496,
};
const local_1623ad5c = {
  post_notebook: {
    title: "Тетрадка",
    details:
      "Оформи один пост как страницу школьной тетради. В магазине перед покупкой выберешь клетку или линейку.",
    bullets: [
      "Одна покупка — один пост",
      "Выбор клетки или линейки",
      "Предпросмотр до публикации",
    ],
  },
  duty_corrector: {
    title: "Дежурный",
    details:
      "Корректором можно замазать часть текста в чужом посте. Точные ограничения и цену увидишь в карточке, когда товар вернётся в магазин.",
    bullets: ["Только чужие посты", "Правку видят все"],
  },
  red_pen: {
    title: "Красная ручка",
    details:
      "Красной ручкой можно исправить слова в чужом посте. Точные ограничения и цену увидишь в карточке, когда товар вернётся в магазин.",
    bullets: ["Только чужие посты"],
  },
};
function fn_350f11bd({
  productId: arg,
  icon: arg_2,
  onClose: arg_3,
  postId: arg_4,
  eventId: arg_5,
}) {
  const [local, local_2] = imported("loading");
  const [local_3, local_4] = imported(null);
  const local_5 = imported_6(async () => {
    local_2("loading");
    try {
      const local =
        (
          await imported_4.get("/v1/aliceai/shop", {
            skipErrorToast: true,
          })
        ).items.find((arg) => arg.id === arg) ?? null;
      local_4(local);
      local_2(local?.isAvailable ? "available" : "unavailable");
    } catch {
      local_2("error");
    }
  }, [arg]);
  imported_2(() => {
    local_5();
  }, [local_5]);
  const local_6 =
    local === "available"
      ? [
          {
            label: "Закрыть",
            role: "cancel",
            onClick: arg_3,
          },
          {
            label: "Купить в магазине",
            onClick: () => {
              const local = new URLSearchParams({
                product: arg,
                returnTo: window.location.pathname,
              });
              if (arg_4 && arg_5) {
                local.set("source", "post-signature");
                local.set("postId", arg_4);
                local.set("eventId", arg_5);
              }
              arg_3();
              imported_36(`/event/alice-ai?${local.toString()}`);
            },
          },
        ]
      : local === "error"
        ? [
            {
              label: "Закрыть",
              role: "cancel",
              onClick: arg_3,
            },
            {
              label: "Повторить",
              onClick: () => {
                local_5();
              },
            },
          ]
        : [
            {
              label: "Понятно",
              role: "cancel",
              onClick: arg_3,
            },
          ];
  const local_7 = local_3 ?? local_1623ad5c[arg];
  return imported_3(symbol_029, {
    title: imported_3("span", {
      className: local_bd2d5350.title,
      children: [arg_2, arg === "post_notebook" ? "Тетрадка" : local_7.title],
    }),
    message: imported_3("span", {
      className: local_bd2d5350.copy,
      children: [
        imported_3("span", {
          children: local_7.details,
        }),
        local_7.bullets.length > 0 &&
          imported_3("span", {
            className: local_bd2d5350.bullets,
            children: local_7.bullets.map((arg) =>
              imported_3(
                "span",
                {
                  children: ["— ", arg],
                },
                arg,
              ),
            ),
          }),
        local_3 &&
          imported_3("span", {
            className: local_bd2d5350.price,
            children: ["Цена: ", local_3.price, " мелков"],
          }),
        local === "loading" &&
          imported_3("span", {
            role: "status",
            children: "Проверяем витрину…",
          }),
        local === "unavailable" &&
          imported_3("span", {
            role: "status",
            className: local_bd2d5350.unavailable,
            children: "Сейчас купить нельзя.",
          }),
        local === "error" &&
          imported_3("span", {
            role: "alert",
            className: local_bd2d5350.unavailable,
            children: "Не удалось проверить витрину. Попробуй ещё раз.",
          }),
      ],
    }),
    actions: local_6,
    dialogClassName: local_bd2d5350.dialog,
    onDismiss: arg_3,
  });
}
const local_745ebb91 = "yr26_jrhkljD-";
const local_8ae7b812 = "yr26_0ZKDkzlM";
const local_3b6cfbe2 = "yr26_YZPWKhgA";
const local_f281d301 = "yr26_sDQLgRF2";
const local_65d17d0d = "yr26_4lbLJMbq";
const local_4ba86423 = "yr26_bc9lTsqQ";
const local_2333cdcc = "yr26_ZUwYaDuZ";
const local_33aba8a4 = "yr26_-A4D8-XK";
const local_514a25fb = "yr26_23I7Dgsm";
const local_72dc2f2a = "yr26_c8pciIN-";
const local_e282ef72 = "yr26_2cHJBEUc";
const local_d0830fbc = "yr26_XbvgCv1R";
const local_6da27861 = "yr26_dUv642rx";
const local_84238732 = "yr26_iblpv85L";
const local_1b19f939 = "yr26_0VCjH-YG";
const local_2d8a1279 = {
  panel: local_745ebb91,
  panelBody: local_8ae7b812,
  heading: local_3b6cfbe2,
  toolHint: local_f281d301,
  actionButton: local_65d17d0d,
  preview: local_4ba86423,
  invalid: local_2333cdcc,
  error: local_33aba8a4,
  signature: local_514a25fb,
  signatureAction: local_72dc2f2a,
  signatureText: local_e282ef72,
  actor: local_d0830fbc,
  stamp: local_6da27861,
  signatureMenu: local_84238732,
  srOnly: local_1b19f939,
};
function fn_6f83e8d9({
  marks: arg,
  postId: arg_2,
  userId: arg_3,
  onClose: arg_4,
}) {
  const [local, local_2] = imported(false);
  const [local_3, local_4] = imported(null);
  const [local_5, local_6] = imported("");
  const local_7 = arg.some((arg) => arg.actor.id === arg_3);
  const local_8 = [
    ...new Map(
      arg
        .filter((arg) => arg.actor.id !== arg_3)
        .map((arg) => [arg.actor.id, arg]),
    ).values(),
  ];
  const local_9 = [];
  if (local_7) {
    local_9.push({
      label: local ? "Удалить закрашивания" : "Удалить мои закрашивания",
      role: "destructive",
      loading: local_3 === "delete",
      onClick: async () => {
        if (!local) {
          local_2(true);
          return;
        }
        local_4("delete");
        local_6("");
        try {
          await imported_4.post(
            "/correctors/cancel",
            {
              postId: arg_2,
            },
            {
              skipErrorToast: true,
            },
          );
          await imported_58([arg_2]);
          arg_4();
        } catch {
          local_6("Не удалось удалить закрашивания. Попробуйте ещё раз");
        } finally {
          local_4(null);
        }
      },
    });
  }
  if (!local) {
    for (const local of local_8) {
      local_9.push({
        label: `Пожаловаться на ${local.actor.username ? `@${local.actor.username}` : local.actor.displayName}`,
        role: "default",
        loading: local_3 === local.actor.id,
        onClick: async () => {
          local_4(local.actor.id);
          local_6("");
          try {
            await imported_4.post(
              "/correctors/report",
              {
                postId: arg_2,
                markId: local.id,
                reason: "Неприемлемая правка",
              },
              {
                skipErrorToast: true,
              },
            );
            local_6("Жалоба отправлена");
          } catch {
            local_6("Не удалось отправить жалобу. Попробуйте ещё раз");
          } finally {
            local_4(null);
          }
        },
      });
    }
  }
  local_9.push({
    label: local ? "Назад" : "Закрыть",
    role: "cancel",
    onClick: () => {
      if (local) {
        return local_2(false);
      }
      return arg_4();
    },
  });
  return imported_3(symbol_029, {
    title: "Корректор",
    stackActions: true,
    onDismiss: arg_4,
    actions: local_9,
    message: imported_3(imported_23, {
      children: [
        local_7
          ? local
            ? "Удалить все ваши закрашивания в этом посте? Корректор не вернётся."
            : "Свои закрашивания можно удалить. Потраченный корректор не вернётся."
          : "Выберите, на чью правку пожаловаться.",
        local_5 &&
          imported_3("span", {
            role: "status",
            children: ["./anniversary-replay.js", local_5],
          }),
      ],
    }),
  });
}
function fn_cdee80a3({ marks: arg, postId: arg_2 }) {
  const [local, local_2] = imported(false);
  const { openModal: local_3, closeModal: local_4 } = imported_27();
  const local_5 = imported_8((arg) => arg.profile?.id);
  const local_6 = [
    ...new Map(arg.map((arg) => [arg.actor.id, arg.actor])).values(),
  ];
  if (local_6.length) {
    return imported_3(imported_23, {
      children: [
        imported_3("span", {
          className: local_2d8a1279.signature,
          "data-corrector-signature": true,
          children: [
            imported_3("button", {
              type: "button",
              className: local_2d8a1279.signatureAction,
              "aria-label": "О корректоре",
              onClick: (arg) => {
                arg.stopPropagation();
                local_2(true);
              },
            }),
            imported_3("span", {
              className: local_2d8a1279.stamp,
              "aria-hidden": "true",
              children: imported_3("img", {
                src: imported_69,
                alt: "",
              }),
            }),
            imported_3("span", {
              className: local_2d8a1279.signatureText,
              children: [
                local_6.length === 1
                  ? "Проверил дежурный"
                  : "Проверили дежурные",
                "./anniversary-replay.js",
                local_6.map((arg, arg_2) =>
                  imported_3(
                    "span",
                    {
                      className: local_2d8a1279.actor,
                      children: [
                        arg.username
                          ? imported_3("a", {
                              href: `/@${arg.username}`,
                              onClick: (arg) => arg.stopPropagation(),
                              children: ["@", arg.username],
                            })
                          : arg.displayName,
                        arg_2 < local_6.length - 1 ? ", " : "",
                      ],
                    },
                    arg.id,
                  ),
                ),
              ],
            }),
            local_5 &&
              imported_3("button", {
                type: "button",
                className: local_2d8a1279.signatureMenu,
                "aria-label": "Действия с корректором",
                onClick: (arg) => {
                  arg.stopPropagation();
                  const local = local_3(
                    imported_3(fn_6f83e8d9, {
                      marks: arg,
                      postId: arg_2,
                      userId: local_5,
                      onClose: () => local_4(local),
                    }),
                  );
                },
                children: "···",
              }),
          ],
        }),
        local &&
          imported_3(fn_350f11bd, {
            productId: "duty_corrector",
            icon: imported_3("img", {
              src: imported_69,
              alt: "",
            }),
            postId: arg_2,
            eventId: arg[0].eventId,
            onClose: () => local_2(false),
          }),
      ],
    });
  }
  return null;
}
function fn_11f1d910(arg, arg_2) {
  imported_24(() => {
    const local = arg.current;
    if (!local || !arg_2) {
      return;
    }
    let local_2 = 0;
    const local_3 = () => {
      const local = window.visualViewport;
      const local_2 = local?.width ?? window.innerWidth;
      const local_3 = local?.height ?? window.innerHeight;
      const local_4 = local?.offsetLeft ?? 0;
      const local_5 = local?.offsetTop ?? 0;
      const local_6 = 16;
      const local_7 = getComputedStyle(local);
      const local_8 =
        local_5 +
        Math.max(
          local_6,
          parseFloat(local_7.getPropertyValue("--safe-top")) || 0,
        );
      let local_9 =
        local_5 +
        local_3 -
        Math.max(
          local_6,
          parseFloat(local_7.getPropertyValue("--safe-bottom")) || 0,
        );
      for (const local of document.querySelectorAll("nav")) {
        const local = local.getBoundingClientRect();
        if (
          local.width > local_2 / 2 &&
          local.top > local_5 + local_3 / 2 &&
          local.top < local_9 &&
          local.bottom >= local_5 + local_3 - 120
        ) {
          local_9 = Math.min(local_9, local.top - local_6);
        }
      }
      local.style.width = `${Math.max(1, Math.min(352, local_2 - local_6 * 2))}px`;
      local.style.setProperty(
        "--bubble-max-height",
        `${Math.max(80, local_9 - local_8)}px`,
      );
      const local_10 = local.getBoundingClientRect();
      const local_11 = local_9 - arg_2.bottom - local_6;
      const local_12 = arg_2.top - local_6 - local_8;
      let local_13 = "below";
      let local_14 = arg_2.bottom + local_6;
      local_11 < local_10.height &&
        (local_12 >= local_10.height
          ? ((local_13 = "above"),
            (local_14 = arg_2.top - local_6 - local_10.height))
          : Math.max(local_12, local_11) >= 240
            ? ((local_13 = local_12 > local_11 ? "above" : "below"),
              local.style.setProperty(
                "--bubble-max-height",
                `${Math.max(local_12, local_11)}px`,
              ),
              (local_14 =
                local_13 === "above"
                  ? arg_2.top - local_6 - local.getBoundingClientRect().height
                  : arg_2.bottom + local_6))
            : ((local_13 = "floating"),
              (local_14 = Math.max(
                local_8,
                Math.min(local_14, local_9 - local_10.height),
              ))));
      const local_15 = (arg_2.left + arg_2.right) / 2;
      const local_16 = Math.max(
        local_4 + local_6,
        Math.min(
          local_15 - local_10.width / 2,
          local_4 + local_2 - local_6 - local_10.width,
        ),
      );
      const local_17 = Math.max(
        local_8,
        Math.min(local_14, local_9 - local.getBoundingClientRect().height),
      );
      if (Math.abs(local_17 - local_14) > 1) {
        local_13 = "floating";
      }
      local.style.left = `${local_16}px`;
      local.style.top = `${local_17}px`;
      local.style.setProperty(
        "--arrow-x",
        `${Math.max(24, Math.min(local_15 - local_16, local_10.width - 24))}px`,
      );
      local.dataset.placement = local_13;
      local.style.visibility = "visible";
    };
    const local_4 = () => {
      cancelAnimationFrame(local_2);
      local_2 = requestAnimationFrame(local_3);
    };
    const local_5 = new ResizeObserver(local_4);
    local_5.observe(local);
    window.visualViewport?.addEventListener("resize", local_4);
    window.visualViewport?.addEventListener("scroll", local_4);
    local_4();
    return () => {
      cancelAnimationFrame(local_2);
      local_5.disconnect();
      window.visualViewport?.removeEventListener("resize", local_4);
      window.visualViewport?.removeEventListener("scroll", local_4);
    };
  }, [arg, arg_2]);
}
function fn_4e6d6cc0(arg, arg_2) {
  imported_59((arg) => arg.posts[arg]);
  imported_59((arg) => arg.generation);
  const [local, local_2] = imported(0);
  const local_3 = imported_44().status === "allowed";
  const local_4 = imported_60.read(arg_2);
  const local_5 = local_4?.state;
  const local_6 = local_4?.received;
  const local_7 =
    local_5 && local_6 !== undefined ? imported_56(local_5, local_6) : Infinity;
  const local_8 = local_3 && !!arg_2;
  imported_2(() => {
    if (local_8) {
      return imported_61(arg);
    }
  }, [arg, local_8]);
  imported_2(() => {
    if (!local_5 || local_6 === undefined) {
      return;
    }
    const local = () => local_2((arg) => arg + 1);
    const local_2 = [
      ...local_5.events,
      ...(local_5.claims ?? (local_5.claim ? [local_5.claim] : [])),
    ]
      .map((arg) => Date.parse(arg.endsAt))
      .filter((arg) => arg > local_7);
    const local_3 = local_2.length
      ? setTimeout(
          local,
          Math.min(
            2147483647,
            Math.max(
              1,
              Math.min(...local_2) - imported_56(local_5, local_6) + 10,
            ),
          ),
        )
      : undefined;
    window.addEventListener("focus", local);
    return () => {
      clearTimeout(local_3);
      window.removeEventListener("focus", local);
    };
  }, [local_5, local_6, local, local_7]);
  const local_9 = (
    local_5?.claims ?? (local_5?.claim ? [local_5.claim] : [])
  ).filter((arg) => Date.parse(arg.endsAt) > local_7);
  const local_10 = local_9.find((arg) => arg.isOwner) ?? local_9[0] ?? null;
  const local_11 = local_9.find((arg) => arg.isOwner) ?? null;
  const local_12 = !!local_5 && !!arg_2 && local_5.revision !== arg_2.revision;
  const local_13 =
    local_5?.events.find(
      (arg) => arg.id === local_10?.eventId && Date.parse(arg.endsAt) > local_7,
    ) ?? local_5?.events.find((arg) => Date.parse(arg.endsAt) > local_7);
  if (local_3) {
    return {
      state: local_5,
      claim: local_10,
      ownClaim: local_11,
      claims: local_9,
      corrections:
        local_12 || !local_9.length ? [] : (local_5?.corrections ?? []),
      event: local_12 ? undefined : local_13,
      locked: local_9.length > 0,
      staleText: local_12,
    };
  }
  return {
    state: undefined,
    claim: null,
    ownClaim: null,
    claims: [],
    corrections: [],
    event: undefined,
    locked: false,
    staleText: false,
  };
}
function fn_f3df7598({
  postId: arg,
  claims: arg_2,
  userId: arg_3,
  onClose: arg_4,
}) {
  const [local, local_2] = imported(false);
  const [local_3, local_4] = imported(null);
  const [local_5, local_6] = imported("");
  const local_7 = arg_2.find((arg) => arg.actor.id === arg_3);
  const local_8 = arg_2.filter((arg) => arg.actor.id !== arg_3);
  const local_9 = [];
  if (local_7) {
    local_9.push({
      label: local ? "Удалить правки" : "Удалить мои правки",
      role: "destructive",
      loading: local_3 === "delete",
      onClick: async () => {
        if (!local) {
          local_2(true);
          return;
        }
        local_4("delete");
        local_6("");
        try {
          await imported_4.post(
            "/red-pens/cancel",
            {
              postId: arg,
              claimId: local_7.id,
            },
            {
              skipErrorToast: true,
            },
          );
          await imported_62([arg]);
          arg_4();
        } catch {
          local_6("Не удалось удалить правки. Попробуйте ещё раз");
        } finally {
          local_4(null);
        }
      },
    });
  }
  if (!local) {
    for (const local of local_8) {
      local_9.push({
        label: `Пожаловаться на ${local.actor.username ? `@${local.actor.username}` : local.actor.displayName}`,
        loading: local_3 === local.id,
        onClick: async () => {
          local_4(local.id);
          local_6("");
          try {
            await imported_4.post(
              "/red-pens/report",
              {
                postId: arg,
                claimId: local.id,
                reason: "Неприемлемая правка",
              },
              {
                skipErrorToast: true,
              },
            );
            local_6("Жалоба отправлена");
          } catch {
            local_6("Не удалось отправить жалобу. Попробуйте ещё раз");
          } finally {
            local_4(null);
          }
        },
      });
    }
  }
  local_9.push({
    label: local ? "Назад" : "Закрыть",
    role: "cancel",
    onClick: () => {
      if (local) {
        return local_2(false);
      }
      return arg_4();
    },
  });
  return imported_3(symbol_029, {
    title: "Красная ручка",
    stackActions: true,
    onDismiss: arg_4,
    actions: local_9,
    message: imported_3(imported_23, {
      children: [
        local
          ? "Удалить все ваши правки в этом посте? Ручка и использованные слова не вернутся."
          : local_7
            ? local_8.length
              ? "Можно удалить свои правки или пожаловаться на чужие."
              : "Свои правки можно удалить. Потраченная ручка не вернётся."
            : "Выберите, на чью правку пожаловаться.",
        local_5 &&
          imported_3("span", {
            role: "status",
            children: ["./anniversary-replay.js", local_5],
          }),
      ],
    }),
  });
}
function fn_11be7b88({ claims: arg, visible: arg_2, postId: arg_3 }) {
  const [local, local_2] = imported(false);
  const { openModal: local_3, closeModal: local_4 } = imported_27();
  const local_5 = imported_8((arg) => arg.profile?.id);
  if (!arg.length || !arg_2) {
    return null;
  }
  return imported_3(imported_23, {
    children: [
      imported_3("span", {
        className: local_2d8a1279.signature,
        "data-red-pen-signature": true,
        children: [
          imported_3("button", {
            type: "button",
            className: local_2d8a1279.signatureAction,
            "aria-label": "О красной ручке",
            onClick: (arg) => {
              arg.stopPropagation();
              local_2(true);
            },
          }),
          imported_3("span", {
            className: imported_76.penIcon,
            children: imported_3("img", {
              src: imported_70,
              alt: "",
            }),
          }),
          imported_3("span", {
            className: `${local_2d8a1279.signatureText} ${imported_76.signatureText}`,
            children: [
              "Исправлено красной ручкой",
              "./anniversary-replay.js",
              arg.map((arg, arg_2) =>
                imported_3(
                  "span",
                  {
                    className: local_2d8a1279.actor,
                    children: [
                      arg.actor.username
                        ? imported_3("a", {
                            href: `/@${arg.actor.username}`,
                            onClick: (arg) => arg.stopPropagation(),
                            children: ["@", arg.actor.username],
                          })
                        : arg.actor.displayName,
                      arg_2 < arg.length - 1 ? ", " : "",
                    ],
                  },
                  arg.id,
                ),
              ),
            ],
          }),
          local_5 &&
            imported_3("button", {
              className: local_2d8a1279.signatureMenu,
              type: "button",
              "aria-label": "Действия с правкой",
              onClick: (arg) => {
                arg.stopPropagation();
                const local = local_3(
                  imported_3(fn_f3df7598, {
                    postId: arg_3,
                    claims: arg,
                    userId: local_5,
                    onClose: () => local_4(local),
                  }),
                );
              },
              children: "···",
            }),
        ],
      }),
      local &&
        imported_3(fn_350f11bd, {
          productId: "red_pen",
          icon: imported_3("img", {
            src: imported_70,
            alt: "",
          }),
          postId: arg_3,
          eventId: arg[0].eventId,
          onClose: () => local_2(false),
        }),
    ],
  });
}
function fn_70a92759(arg, arg_2) {
  const local = new Map();
  for (const local of [
    ...arg.map((arg) => ({
      kind: "paint",
      ...arg,
    })),
    ...arg_2.map((arg) => ({
      kind: "pen",
      ...arg,
    })),
  ]) {
    const local = `${local.start}:${local.end}`;
    const local_2 =
      local.createdAtMicros ??
      (local.createdAt ? Date.parse(local.createdAt) * 1000 : 0);
    const local_3 = local.get(local);
    if (
      !local_3 ||
      local_2 > local_3.at ||
      (local_2 === local_3.at && local.id > local_3.id)
    ) {
      local.set(local, {
        kind: local.kind,
        id: local.id,
        at: local_2,
      });
    }
  }
  return {
    marks: arg.filter(
      (arg) => local.get(`${arg.start}:${arg.end}`)?.id === arg.id,
    ),
    corrections: arg_2.filter(
      (arg) => local.get(`${arg.start}:${arg.end}`)?.id === arg.id,
    ),
  };
}
const local_ce175a48 =
  typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter("ru", {
        granularity: "grapheme",
      })
    : null;
const local_f06debfc_58 = 3;
function fn_7da75763({
  postId: arg,
  authorId: arg_2,
  text: arg_3,
  spans: arg_4,
  initial: arg_5,
  initialRedPen: arg_6,
  selectable: arg_7 = true,
  signature: arg_8 = true,
}) {
  const local = imported_21(null);
  const local_2 = imported_21(null);
  const local_3 = imported_21(false);
  const local_4 = fn_77c4115f(arg, arg_5);
  const local_5 = fn_4e6d6cc0(arg, arg_6);
  const local_6 = imported_28(
    () => fn_70a92759(local_4.marks, local_5.corrections),
    [local_4.marks, local_5.corrections],
  );
  const local_7 = imported_8((arg) => arg.profile?.id);
  const local_8 = imported_54((arg) => arg.inventory);
  const local_9 = imported_59((arg) => arg.inventory);
  const local_10 = local_8?.events.find(
    (arg) => arg.id === local_4.event?.id,
  )?.balance;
  const local_11 = local_9?.events.find(
    (arg) => arg.id === local_5.event?.id,
  )?.balance;
  const local_12 = !!arg_2 && arg_2 === local_7;
  const local_13 = !!local_4.event && !local_12 && (local_10 ?? 0) > 0;
  const local_14 =
    !!local_5.event &&
    arg_2 !== local_7 &&
    ((local_11 ?? 0) > 0 || !!local_5.ownClaim);
  const local_15 = arg_7 && !!local_7 && (local_13 || local_14);
  const [local_16, local_17] = imported(null);
  const [local_18, local_19] = imported("pen");
  const [local_20, local_21] = imported("");
  const [local_22, local_23] = imported("");
  const [local_24, local_25] = imported(false);
  const [local_26, local_27] = imported(null);
  const [local_28, local_29] = imported("");
  const [local_30, local_31] = imported("");
  const local_32 =
    !!local_16 &&
    local_16.actorId === local_7 &&
    (local_15 || local_24 || !!local_26);
  const local_33 =
    local_26?.tool ??
    (local_18 === "pen" && local_14 ? "pen" : local_13 ? "corrector" : "pen");
  fn_11f1d910(local_2, local_32 ? local_16?.anchor : undefined);
  imported_24(() => {
    let local = false;
    if (
      !local_16 ||
      !local_20 ||
      !local.current ||
      imported_77(arg_3, local_16.start, local_16.end) ||
      imported_78(
        local_16.text,
        local_20,
        local_5.corrections.some(
          (arg) => arg.start === local_16.start && arg.end === local_16.end,
        ),
      )
    ) {
      local_31("");
      return;
    }
    const local_2 = () => {
      if (local || !local.current) {
        return;
      }
      const local = imported_79(local.current, [
        ...local_6.corrections.filter(
          (arg) => arg.start !== local_16.start || arg.end !== local_16.end,
        ),
        {
          start: local_16.start,
          end: local_16.end,
          replacement: local_20,
        },
      ]);
      local_31(
        local ? "" : "Правки не помещаются в строке. Выберите слово короче",
      );
    };
    local_2();
    document.fonts.load("600 14px EventCaveat").then(local_2);
    document.fonts.addEventListener("loadingdone", local_2);
    return () => {
      local = true;
      document.fonts.removeEventListener("loadingdone", local_2);
    };
  }, [local_16, local_20, arg_3, local_5.corrections, local_6.corrections]);
  imported_2(() => {
    if (!local_15) {
      return;
    }
    let local;
    const local_2 = () => {
      if (
        !local_ce175a48 ||
        local_3.current ||
        local_26 ||
        local_2.current?.contains(document.activeElement)
      ) {
        return;
      }
      const local = window.getSelection();
      const local_2 = local.current;
      if (!local_2 || !local?.rangeCount || local.isCollapsed) {
        local_17(null);
        return;
      }
      const local_3 = local.getRangeAt(0);
      if (
        !local_2.contains(local_3.startContainer) ||
        !local_2.contains(local_3.endContainer)
      ) {
        local_17(null);
        return;
      }
      const local_4 = local_3.cloneRange();
      local_4.selectNodeContents(local_2);
      local_4.setEnd(local_3.startContainer, local_3.startOffset);
      const local_5 = local_4.toString().length;
      const local_6 = local_3.toString();
      const local_7 = local_5 + local_6.length;
      if (arg_3.slice(local_5, local_7) !== local_6) {
        return;
      }
      const local_8 = local_3.getBoundingClientRect();
      local_8.width &&
        ((local_16?.start === local_5 &&
          local_16.end === local_7 &&
          local_16.actorId === local_7) ||
          (local_17({
            start: local_5,
            end: local_7,
            text: local_6,
            count: [...local_ce175a48.segment(local_6)].filter(
              (arg) => !/^\s+$/u.test(arg.segment),
            ).length,
            anchor: {
              left: local_8.left,
              right: local_8.right,
              top: local_8.top,
              bottom: local_8.bottom,
            },
            actorId: local_7,
            operationId: crypto.randomUUID(),
            penRevision: local_5.state?.revision,
            paintRevision: local_4.state?.revision,
          }),
          local_19(local_14 ? "pen" : "corrector"),
          local_21(""),
          local_23(""),
          local_29("")));
    };
    const local_3 = () => {
      clearTimeout(local);
      local = setTimeout(local_2, 350);
    };
    document.addEventListener("selectionchange", local_3);
    return () => {
      clearTimeout(local);
      document.removeEventListener("selectionchange", local_3);
    };
  }, [
    local_15,
    local_7,
    arg_3,
    local_5.state,
    local_4.state,
    local_14,
    local_26,
    local_16,
  ]);
  imported_2(() => {
    if (!local_16) {
      return;
    }
    const local = () => {
      if (!local_3.current && !local_26) {
        local_17(null);
      }
    };
    const local_2 = (arg) => {
      if (
        !local_2.current?.contains(arg.target) &&
        !local.current?.contains(arg.target)
      ) {
        local();
      }
    };
    const local_3 = (arg) => {
      if (arg.key === "Escape") {
        local();
        local.current?.focus();
      }
    };
    const local_4 = (arg) => {
      if (
        !local_2.current?.contains(arg.target) &&
        !local_2.current?.contains(document.activeElement)
      ) {
        local();
      }
    };
    document.addEventListener("pointerdown", local_2);
    document.addEventListener("keydown", local_3);
    document.addEventListener("scroll", local_4, true);
    return () => {
      document.removeEventListener("pointerdown", local_2);
      document.removeEventListener("keydown", local_3);
      document.removeEventListener("scroll", local_4, true);
    };
  }, [local_16, local_26]);
  const local_34 =
    !!local_16 &&
    local_4.marks.some(
      (arg) =>
        arg.start < local_16.end &&
        arg.end > local_16.start &&
        (arg.start !== local_16.start || arg.end !== local_16.end),
    );
  const local_35 =
    !!local_16 &&
    local_5.corrections.some(
      (arg) =>
        arg.start < local_16.end &&
        arg.end > local_16.start &&
        (arg.start !== local_16.start || arg.end !== local_16.end),
    );
  const local_36 =
    !!local_16 &&
    local_4.marks.some(
      (arg) =>
        arg.actor.id === local_7 &&
        arg.start === local_16.start &&
        arg.end === local_16.end,
    );
  const local_37 =
    !!local_16 &&
    local_6.corrections.some(
      (arg) =>
        arg.start === local_16.start &&
        arg.end === local_16.end &&
        arg.replacement === local_20,
    );
  const local_38 =
    !!local_16 &&
    arg_4?.some(
      (arg) =>
        ["link", "mention", "hashtag", "spoiler"].includes(arg.type) &&
        arg.offset < local_16.end &&
        arg.offset + arg.length > local_16.start,
    );
  const local_39 = local_4.event
    ? local_4.event.applicationsEnabled
      ? local_16 && (local_16.count < 1 || local_16.count > 10)
        ? "Выберите от 1 до 10 символов без учёта пробелов"
        : local_4.event.used >= 3
          ? "На этом посте вы уже использовали 3 корректора"
          : local_36
            ? "Вы уже закрасили этот фрагмент"
            : local_34
              ? "Выделите весь закрашенный фрагмент"
              : local_35
                ? "Выделите всё исправленное слово"
                : local_10 === 0
                  ? "У вас пока нет корректоров"
                  : ""
      : "Применение временно недоступно"
    : "Ивент завершён";
  const local_40 = local_5.event
    ? local_5.event.applicationsEnabled
      ? local_5.ownClaim && local_5.ownClaim.used >= local_f06debfc_58
        ? `Вы уже исправили ${local_f06debfc_58} слов`
        : local_16 && imported_77(arg_3, local_16.start, local_16.end)
          ? imported_77(arg_3, local_16.start, local_16.end)
          : local_38
            ? "Ссылки, упоминания и скрытый текст исправлять нельзя"
            : local_34
              ? "Выделите весь закрашенный фрагмент"
              : local_35
                ? "Выделите всё исправленное слово"
                : local_37
                  ? "Это слово уже так исправлено"
                  : local_16
                    ? imported_78(
                        local_16.text,
                        local_20,
                        local_5.corrections.some(
                          (arg) =>
                            arg.start === local_16.start &&
                            arg.end === local_16.end,
                        ),
                      )
                    : ""
      : "Исправления временно недоступны"
    : "Ивент завершён";
  const local_41 = local_33 === "pen" ? local_40 || local_30 : local_39;
  const local_42 =
    local_16 && local_ce175a48
      ? [...local_ce175a48.segment(local_16.text)]
          .map((arg) => {
            if (
              local_4.marks.some(
                (arg) =>
                  arg.start < local_16.start + arg.index + arg.segment.length &&
                  arg.end > local_16.start + arg.index,
              ) &&
              !/^\s+$/u.test(arg.segment)
            ) {
              return "■";
            }
            return arg.segment;
          })
          .join("")
      : "";
  const local_43 = () =>
    Promise.allSettled([
      ...(arg_5 ? [imported_58([arg]), imported_64()] : []),
      ...(arg_6 ? [imported_62([arg]), imported_65()] : []),
    ]);
  async function fn() {
    if (!local_16 || local_3.current) {
      return;
    }
    const local = local_33 === "pen" ? local_5.event : local_4.event;
    const local_2 =
      local_33 === "pen" ? local_16.penRevision : local_16.paintRevision;
    if (
      !local_26 &&
      (!local || !local_2 || local_41 || (local_33 === "pen" && !local_20))
    ) {
      return;
    }
    const local_3 = local_26 ?? {
      tool: local_33,
      body: {
        eventId: local.id,
        postId: arg,
        revision: local_2,
        start: local_16.start,
        end: local_16.end,
        operationId: local_16.operationId,
        ...(local_33 === "pen"
          ? {
              replacement: local_20,
            }
          : {}),
      },
    };
    local_3.current = true;
    local_25(true);
    local_23("");
    try {
      await imported_4.post(
        local_3.tool === "pen" ? "/red-pens/apply" : "/correctors/apply",
        local_3.body,
        {
          skipErrorToast: true,
        },
      );
      local_27(null);
      local_29(local_3.tool === "pen" ? "Слово исправлено" : "Текст закрашен");
      local_17(null);
      window.getSelection()?.removeAllRanges();
      await local_43();
    } catch (error) {
      const local = error;
      local_27(!local.status || local.status >= 500 ? local_3 : null);
      local_23(local.message || "Не удалось получить ответ. Повторите запрос");
      await local_43();
    } finally {
      local_3.current = false;
      local_25(false);
    }
  }
  const local_44 = () => {
    if (!local_3.current) {
      local_17(null);
      local_23("");
      local_27(null);
      window.getSelection()?.removeAllRanges();
    }
  };
  return imported_3(imported_23, {
    children: [
      imported_3("span", {
        className: `${imported_76.textLayer} ${local_6.corrections.length > 0 ? imported_76.withCorrections : ""}`,
        "data-post-tool-text": true,
        children: [
          imported_3("span", {
            ref: local,
            "data-corrector-text": arg,
            "data-corrector-applied":
              local_28 === "Текст закрашен" || undefined,
            tabIndex: local_15 ? 0 : undefined,
            onCopy: local_6.marks.length
              ? (arg) => {
                  const local = window.getSelection();
                  if (!local?.rangeCount || !local.current) {
                    return;
                  }
                  const local_2 = local.getRangeAt(0);
                  if (
                    !local.current.contains(local_2.startContainer) ||
                    !local.current.contains(local_2.endContainer)
                  ) {
                    arg.preventDefault();
                    return;
                  }
                  const local_3 = local_2.cloneRange();
                  local_3.selectNodeContents(local.current);
                  local_3.setEnd(local_2.startContainer, local_2.startOffset);
                  let local_4 = local_3.toString().length;
                  const local_5 = Array.from(local.toString())
                    .map((arg) => {
                      const local = local_4;
                      local_4 += arg.length;
                      if (
                        local_6.marks.some(
                          (arg) => local >= arg.start && local < arg.end,
                        ) &&
                        !/\s/u.test(arg)
                      ) {
                        return "■";
                      }
                      return arg;
                    })
                    .join("");
                  arg.preventDefault();
                  arg.clipboardData?.setData("text/plain", local_5);
                }
              : undefined,
            children:
              local_4.staleText || local_5.staleText
                ? imported_3("span", {
                    children: "Пост изменился. Обновите страницу",
                  })
                : imported_3(imported_49, {
                    text: arg_3,
                    spans: arg_4,
                    correctorMarks: local_6.marks,
                  }),
          }),
          local_6.corrections.length > 0 &&
            imported_3(imported_80, {
              root: local,
              corrections: local_6.corrections,
            }),
        ],
      }),
      arg_8 &&
        imported_3(imported_23, {
          children: [
            imported_3(fn_cdee80a3, {
              marks: local_4.marks,
              postId: arg,
            }),
            imported_3(fn_11be7b88, {
              claims: local_5.claims,
              visible: local_5.corrections.length > 0,
              postId: arg,
            }),
          ],
        }),
      local_28 &&
        imported_3("span", {
          className: local_2d8a1279.srOnly,
          role: "status",
          children: local_28,
        }),
      local_32 &&
        local_16 &&
        imported_22(
          imported_3("div", {
            ref: local_2,
            role: "dialog",
            "aria-label":
              local_33 === "pen" ? "Красная ручка" : "Закрасить текст",
            "data-corrector-panel": true,
            "data-post-tool-panel": true,
            className: local_2d8a1279.panel,
            onClick: (arg) => arg.stopPropagation(),
            children: imported_3("div", {
              className: local_2d8a1279.panelBody,
              children: [
                imported_3("div", {
                  className: local_2d8a1279.heading,
                  children: [
                    imported_3("strong", {
                      children:
                        local_33 === "pen" ? "Красная ручка" : "Корректор",
                    }),
                    imported_3(imported_51, {
                      variant: "secondary",
                      size: "sm",
                      iconOnly: true,
                      "aria-label": "Закрыть",
                      disabled: local_24,
                      onClick: local_44,
                      children: imported_3(imported_63, {
                        size: 18,
                      }),
                    }),
                  ],
                }),
                imported_3("p", {
                  className: local_2d8a1279.toolHint,
                  children:
                    local_33 === "pen"
                      ? `Одно слово до ${imported_81} символов · до ${local_f06debfc_58} правок на пост`
                      : "До 10 символов за одно применение",
                }),
                local_14 &&
                  local_13 &&
                  imported_3("div", {
                    className: imported_76.tools,
                    "aria-label": "Предметы",
                    children: [
                      imported_3(imported_51, {
                        size: "sm",
                        variant: "secondary",
                        className:
                          local_33 === "pen" ? imported_76.selected : "",
                        "aria-pressed": local_33 === "pen",
                        disabled: local_24 || !!local_26,
                        onClick: () => {
                          local_19("pen");
                          local_23("");
                        },
                        children: "Ручка",
                      }),
                      imported_3(imported_51, {
                        size: "sm",
                        variant: "secondary",
                        className:
                          local_33 === "corrector" ? imported_76.selected : "",
                        "aria-pressed": local_33 === "corrector",
                        disabled: local_24 || !!local_26,
                        onClick: () => {
                          local_19("corrector");
                          local_23("");
                        },
                        children: "Корректор",
                      }),
                    ],
                  }),
                imported_3("div", {
                  className: local_2d8a1279.preview,
                  "data-corrector-preview": true,
                  children: [
                    imported_3("span", {
                      children: local_42,
                    }),
                    local_33 === "corrector" &&
                      imported_3("b", {
                        className:
                          local_16.count > 10 ? local_2d8a1279.invalid : "",
                        children: [local_16.count, "/10"],
                      }),
                  ],
                }),
                local_33 === "pen" &&
                  imported_3("label", {
                    className: imported_76.replacement,
                    children: [
                      "Новое слово",
                      imported_3("input", {
                        "aria-label": "Новое слово",
                        placeholder: `До ${imported_81} символов`,
                        value: local_20,
                        disabled:
                          local_24 ||
                          !!local_26 ||
                          (!!local_40 &&
                            local_40 !==
                              imported_78(
                                local_16.text,
                                local_20,
                                local_5.corrections.some(
                                  (arg) =>
                                    arg.start === local_16.start &&
                                    arg.end === local_16.end,
                                ),
                              )),
                        autoComplete: "off",
                        onInput: (arg) => {
                          local_21(imported_82(arg.currentTarget.value));
                          local_23("");
                        },
                        onKeyDown: (arg) => {
                          if (arg.key === "Enter" && !arg.isComposing) {
                            arg.preventDefault();
                            fn();
                          }
                        },
                      }),
                    ],
                  }),
                (local_41 || local_22) &&
                  imported_3("p", {
                    className: local_2d8a1279.error,
                    role: "status",
                    children: local_22 || local_41,
                  }),
                imported_3(imported_51, {
                  size: "md",
                  fullWidth: true,
                  className: local_2d8a1279.actionButton,
                  disabled:
                    local_24 ||
                    (!local_26 &&
                      (!!local_41 ||
                        (local_33 === "pen"
                          ? !local_20
                          : local_10 === undefined))),
                  onClick: fn,
                  children: local_24
                    ? "Сохраняем…"
                    : local_26
                      ? "Проверить и повторить"
                      : local_33 === "pen"
                        ? "Исправить"
                        : "Закрасить · 1 корректор",
                }),
              ],
            }),
          }),
          document.body,
        ),
    ],
  });
}
const local_cbeb5add = (arg) => {
  switch (arg) {
    case "window":
      return "layer_window";
    case "stain":
      return "splash";
    default:
      return arg;
  }
};
const local_560afbde = "alice-profile-changed";
function symbol_001(arg) {
  window.dispatchEvent(
    new CustomEvent(local_560afbde, {
      detail: arg,
    }),
  );
}
const local_73319df8 = "alice-balloon-thrown";
function fn_4dc1c636(arg, arg_2, arg_3) {
  const local = Date.now();
  return (arg ?? [])
    .filter(
      (arg) =>
        arg.anchor?.kind === arg_2 &&
        arg.anchor.id === arg_3 &&
        Date.parse(arg.expiresAt) > local,
    )
    .map((arg, arg_2) => ({
      id: arg.id,
      kind: "splash",
      asset: "water_stain",
      x: arg.x,
      y: arg.y,
      size: 0.22,
      angle: arg.angle,
      z: arg_2 + 1,
      createdBy: "",
      createdAt: arg.thrownAt,
      anchor: {
        kind: arg_2,
        id: arg_3,
      },
    }));
}
const local_fab830fd = (arg) => ({
  ...arg,
  layers: [
    ...(arg.window.broken
      ? [
          {
            slot: "window",
            asset: arg.window.asset ?? "window_broken",
            setBy: "",
            setAt: arg.window.brokenAt ?? "",
          },
        ]
      : []),
    ...(arg.curtains.closed
      ? [
          {
            slot: "curtains",
            asset: "curtain_spread",
            setBy: arg.profileId,
            setAt: "",
          },
        ]
      : []),
  ],
  placements: arg.placements.map((arg) => ({
    ...arg,
    kind: arg.kind === "stain" ? "splash" : "sticker",
    wear: {
      stage: arg.wear,
      float: 0,
      holes: 0,
      seed: 0,
      erasesLeft: Math.max(0, 4 - arg.wear),
    },
  })),
});
const symbol_031 = {
  profileRaw: (arg) =>
    imported_4.get(`/v1/aliceai/profiles/${encodeURIComponent(arg)}`, {
      skipErrorToast: true,
    }),
  profile: async (arg) => local_fab830fd(await symbol_031.profileRaw(arg)),
  throwBalloon: (arg, arg_2, arg_3, arg_4) =>
    imported_4.post(
      `/v1/aliceai/profiles/${encodeURIComponent(arg)}/balloons`,
      {
        inventoryItemId: arg_2,
        ...arg_3,
      },
      {
        headers: {
          "Idempotency-Key": arg_4,
        },
        skipErrorToast: true,
      },
    ),
  throwCushion: (arg, arg_2, arg_3, arg_4) =>
    imported_4.post(
      `/v1/aliceai/profiles/${encodeURIComponent(arg)}/cushion`,
      {
        inventoryItemId: arg_2,
        ...arg_4,
      },
      {
        headers: {
          "Idempotency-Key": arg_3,
        },
        skipErrorToast: true,
      },
    ),
  claimCushion: (arg) =>
    imported_4.post(
      `/v1/aliceai/profiles/${encodeURIComponent(arg)}/cushion/claim`,
      {},
      {
        skipErrorToast: true,
      },
    ),
  setCurtains: (arg, arg_2) =>
    imported_4.put(
      `/v1/aliceai/profiles/${encodeURIComponent(arg)}/curtains`,
      {
        closed: arg_2,
      },
      {
        skipErrorToast: true,
      },
    ),
  donateCurtains: (arg, arg_2, arg_3) =>
    imported_4.post(
      `/v1/aliceai/profiles/${encodeURIComponent(arg)}/curtains/donations`,
      {
        amount: arg_2,
      },
      {
        headers: {
          "Idempotency-Key": arg_3,
        },
        skipErrorToast: true,
      },
    ),
  recyclePost: (arg, arg_2) =>
    imported_4.post(
      `/v1/aliceai/waste-paper/posts/${encodeURIComponent(arg)}`,
      {},
      {
        headers: {
          "Idempotency-Key": arg_2,
        },
        skipErrorToast: true,
      },
    ),
  balance: () =>
    imported_4
      .get("/v1/aliceai/balance", {
        skipErrorToast: true,
      })
      .then((arg) => arg.balance),
  nicknames: () =>
    imported_4.get("/v1/aliceai/nicknames", {
      skipErrorToast: true,
    }),
  setActiveNickname: (arg) =>
    imported_4.put(
      "/v1/aliceai/nicknames/active",
      {
        form: arg,
      },
      {
        skipErrorToast: true,
      },
    ),
  inventory: async () => ({
    items: (
      await imported_4.get("/v1/aliceai/inventory", {
        skipErrorToast: true,
      })
    ).items.map((arg) => ({
      ...arg,
      kind: local_cbeb5add(arg.kind),
    })),
  }),
  profileAvatar: () =>
    imported_4
      .get("/profile-avatar/", {
        skipErrorToast: true,
      })
      .then((arg) => arg.data),
  removeProfileAvatar: () =>
    imported_4
      .delete("/profile-avatar/", {
        skipErrorToast: true,
      })
      .then((arg) => arg.data),
  place: (arg, arg_2, arg_3, arg_4, arg_5) =>
    imported_4.post(
      `/v1/aliceai/profiles/${encodeURIComponent(arg)}/placements`,
      {
        inventoryItemId: arg_2,
        ...arg_3,
        ...(arg_5
          ? {
              anchor: arg_5,
            }
          : {}),
      },
      {
        headers: {
          "Idempotency-Key": arg_4,
        },
      },
    ),
  breakWindow: (arg, arg_2, arg_3) =>
    imported_4.post(
      `/v1/aliceai/profiles/${encodeURIComponent(arg)}/window/break`,
      {
        inventoryItemId: arg_2,
      },
      {
        headers: {
          "Idempotency-Key": arg_3,
        },
      },
    ),
  erase: (arg, arg_2, arg_3) =>
    imported_4.post(
      `/v1/aliceai/profiles/${encodeURIComponent(arg)}/placements/${encodeURIComponent(arg_2)}/erase`,
      {},
      {
        headers: {
          "Idempotency-Key": arg_3,
        },
      },
    ),
};
const local_79f96c35 = "yr26_hkP6D0Bv";
const local_aefee222 = "yr26_olc1aY7H";
const local_d87edbe8 = "yr26_g34DH9hN";
const local_84b00f5b = {
  layer: local_79f96c35,
  stain: local_aefee222,
  arriving: local_d87edbe8,
};
function fn_2cc0a591({
  placements: arg,
  anchorKind: arg_2,
  anchorId: arg_3,
  className: arg_4 = "",
}) {
  const [local] = imported(Date.now);
  const [local_2, local_3] = imported([]);
  imported_2(() => {
    const local = [];
    const local_2 = (arg) => {
      const local = arg.detail;
      const [local_2] = fn_4dc1c636([local], arg_2, arg_3);
      if (local_2) {
        local_3((arg) => {
          if (arg.some((arg) => arg.id === local_2.id)) {
            return arg;
          }
          return [...arg, local_2];
        });
        local.push(
          window.setTimeout(
            () => local_3((arg) => arg.filter((arg) => arg.id !== local_2.id)),
            Math.max(0, Date.parse(local.expiresAt) - Date.now()),
          ),
        );
      }
    };
    window.addEventListener(local_73319df8, local_2);
    return () => {
      window.removeEventListener(local_73319df8, local_2);
      local.forEach(window.clearTimeout);
    };
  }, [arg_2, arg_3]);
  const local_4 = [
    ...arg,
    ...local_2.filter((arg) => !arg.some((arg) => arg.id === arg.id)),
  ];
  if (local_4.length === 0) {
    return null;
  }
  return imported_3("div", {
    className: `${local_84b00f5b.layer} ${arg_4}`,
    "aria-hidden": "true",
    children: local_4.map((arg) =>
      imported_3(
        "img",
        {
          "data-alice-water-placement-id": arg.id,
          className: `${local_84b00f5b.stain} ${local - Date.parse(arg.createdAt) < 3000 ? local_84b00f5b.arriving : ""}`,
          src: imported_83(arg.asset),
          alt: "",
          draggable: false,
          style: {
            left: `${arg.x * 100}%`,
            top: `${arg.y * 100}%`,
            width: `${arg.size * 100}%`,
            zIndex: arg.z,
            transform: `translate(-50%, -50%) rotate(${arg.angle}deg)`,
          },
        },
        arg.id,
      ),
    ),
  });
}
function fn_ed532b12() {
  return imported_3("svg", {
    viewBox: "0 0 32 32",
    "aria-hidden": "true",
    focusable: "false",
    children: [
      imported_3("path", {
        fill: "#252747",
        d: "M6 3.5c6-.5 14-.5 20 .2 1.4.2 2.1 1 2.1 2.3v21c0 1.4-.8 2.2-2.2 2.4-6.8.8-14.2.7-20.8.2-1.4-.1-2.2-1-2.2-2.3V6c0-1.4 1-2.3 3.1-2.5Z",
      }),
      imported_3("path", {
        fill: "#fffaf0",
        d: "M7 5.1c5.5-.4 12.1-.3 18.4.2v21.8c-6.2.5-12.3.5-18.4.1V5.1Z",
      }),
      imported_3("path", {
        fill: "none",
        stroke: "#8564ba",
        "stroke-width": "1.6",
        "stroke-linecap": "round",
        d: "M10 11.2h12.8M10 15.2h12.8M10 19.2h12.8M10 23.2h12.8",
      }),
      imported_3("path", {
        fill: "none",
        stroke: "#c65e85",
        "stroke-width": "1.6",
        d: "M11.6 5.4v21.5",
      }),
      imported_3("path", {
        fill: "none",
        stroke: "#a84b70",
        "stroke-width": "2.4",
        "stroke-linecap": "round",
        d: "M6 4.2v24",
      }),
      imported_3("path", {
        fill: "#8c53d4",
        d: "m25.5 1.2.6 2 .6-2 .6 2-.6.8-.6-.8-.6.8-.6-.8ZM28.5 5.5l.5 1.1 1.1.5-1.1.5-.5 1.1-.5-1.1-1.1-.5 1.1-.5Z",
      }),
    ],
  });
}
function fn_d6230a7d() {
  return imported_3("svg", {
    viewBox: "0 0 40 40",
    "aria-hidden": "true",
    focusable: "false",
    children: imported_3("path", {
      d: "M20 5.5c-3.7 0-6.7 4.3-11.5 12.5C3.8 26 3.5 30.2 7 33c3.4 2.8 22.6 2.8 26 0 3.5-2.8 3.2-7-1.5-15C26.7 9.8 23.7 5.5 20 5.5Z",
    }),
  });
}
function fn_d1d5590c({ className: arg, disabled: arg_2 = false }) {
  const [local, local_2] = imported(false);
  return imported_3(imported_23, {
    children: [
      imported_3("button", {
        type: "button",
        className: arg,
        onClick: (arg) => {
          arg.stopPropagation();
          if (!arg_2) {
            local_2(true);
          }
        },
        "aria-label": "Тетрадка: узнать о покупке",
        children: [imported_3(fn_d6230a7d, {}), "Тетрадка"],
      }),
      local &&
        imported_3(fn_350f11bd, {
          productId: "post_notebook",
          icon: imported_3(fn_ed532b12, {}),
          onClose: () => local_2(false),
        }),
    ],
  });
}
const local_7d5e90a9 = {
  WASTE_PAPER_POST_TOO_NEW: "Сдать можно только пост старше трёх месяцев",
  WASTE_PAPER_NOT_OWNER: "Сдать можно только свой пост",
  WASTE_PAPER_EVENT_ENDED: "Сбор макулатуры сейчас закрыт",
  WASTE_PAPER_CLOSED: "Сбор завершён: 10000 постов уже сдано",
  WASTE_PAPER_DAILY_LIMIT:
    "Сегодня уже сдано три поста — это дневной предел. Заходи завтра",
  EVENT_APPLICATIONS_DISABLED: "Сбор макулатуры сейчас закрыт",
  WASTE_PAPER_PAUSED: "Сбор макулатуры сейчас закрыт",
  WASTE_PAPER_POST_NOT_FOUND: "Пост уже недоступен",
};
const local_a1e12a9e_55 = new Map();
const local_a1e12a9e_56 = new Set();
async function fn_93a99c1f(arg, arg_2) {
  if (local_a1e12a9e_56.has(arg)) {
    return;
  }
  const local = local_a1e12a9e_55.get(arg) ?? crypto.randomUUID();
  local_a1e12a9e_55.set(arg, local);
  local_a1e12a9e_56.add(arg);
  try {
    await symbol_031.recyclePost(arg, local);
    local_a1e12a9e_55.delete(arg);
    arg_2(arg);
    imported_14.success("Пост сдан и сразу учтён в сборе макулатуры");
  } catch (error) {
    const local = imported_16(error) ? local_7d5e90a9[error.code] : undefined;
    if (local) {
      local_a1e12a9e_55.delete(arg);
    }
    imported_14.error(local ?? "Не получилось сдать пост. Попробуй ещё раз");
  } finally {
    local_a1e12a9e_56.delete(arg);
  }
}
const local_773e56e9 = "yr26_h8U33MFK";
const local_f1274139 = "yr26_NwqsLXKT";
const local_7227aaa7 = "yr26_DDgM8Vrz";
const local_9a5e224f = "yr26_tBmZJAFy";
const local_260481c8 = "yr26_dY9U57Eq";
const local_596f9242 = "yr26_tnQTK6vu";
const local_18015430 = "yr26_qNNPV3FG";
const local_f304ca42 = "yr26_DWQmgYbp";
const local_8ce19477 = "yr26_QcMo7v7Y";
const local_b849b2bc = {
  dropdownWrapper: local_773e56e9,
  trigger: local_f1274139,
  menu: local_7227aaa7,
  hidden: local_9a5e224f,
  menuItem: local_260481c8,
  danger: local_596f9242,
  itemIcon: local_18015430,
  itemLabel: local_f304ca42,
  divider: local_8ce19477,
};
function fn_dd0e4f0f({
  trigger: arg,
  items: arg_2,
  position: arg_3 = "bottom-right",
  dividerAfter: arg_4 = [],
  className: arg_5,
}) {
  const [local, local_2] = imported(false);
  const [local_3, local_4] = imported(false);
  const [local_5, local_6] = imported({
    top: 0,
    left: 0,
  });
  const local_7 = imported_21(null);
  const local_8 = imported_21(null);
  const local_9 = imported_6(() => {
    if (!local_7.current) {
      return;
    }
    const local = local_7.current.getBoundingClientRect();
    const local_2 = local_8.current?.offsetHeight || 150;
    const local_3 = local_8.current?.offsetWidth || 160;
    let local_4 = 0;
    let local_5 = 0;
    if (arg_3.startsWith("bottom")) {
      local_4 = local.bottom + 4;
    } else {
      local_4 = local.top - local_2 - 4;
    }
    if (arg_3.endsWith("right")) {
      local_5 = local.right - local_3;
    } else {
      local_5 = local.left;
    }
    const local_6 = window.innerWidth;
    const local_7 = window.innerHeight;
    if (local_5 + local_3 > local_6) {
      local_5 = local_6 - local_3 - 8;
    }
    if (local_5 < 8) {
      local_5 = 8;
    }
    if (local_4 + local_2 > local_7) {
      local_4 = local.top - local_2 - 4;
    }
    if (local_4 < 8) {
      local_4 = local.bottom + 4;
    }
    local_6({
      top: local_4,
      left: local_5,
    });
    local_4(true);
  }, [arg_3]);
  const local_10 = imported_6((arg) => {
    const local = arg.target;
    if (
      local_7.current &&
      !local_7.current.contains(local) &&
      local_8.current &&
      !local_8.current.contains(local)
    ) {
      local_2(false);
      local_4(false);
    }
  }, []);
  imported_2(() => {
    if (local) {
      local_9();
      document.addEventListener("mousedown", local_10);
      window.addEventListener("scroll", local_9, true);
      window.addEventListener("resize", local_9);
      return () => {
        document.removeEventListener("mousedown", local_10);
        window.removeEventListener("scroll", local_9, true);
        window.removeEventListener("resize", local_9);
      };
    }
  }, [local, local_10, local_9]);
  const local_11 = (arg) => {
    arg.stopPropagation();
    if (local) {
      local_2(false);
      local_4(false);
    } else {
      local_2(true);
    }
  };
  const local_12 = (arg, arg_2) => {
    arg.stopPropagation();
    arg_2.onClick();
    local_2(false);
    local_4(false);
  };
  return imported_3("div", {
    className: `${local_b849b2bc.dropdownWrapper} ${arg_5 || ""}`,
    children: [
      imported_3("div", {
        ref: local_7,
        className: local_b849b2bc.trigger,
        onClick: local_11,
        children: arg,
      }),
      local &&
        imported_22(
          imported_3("div", {
            ref: local_8,
            className: `${local_b849b2bc.menu} ${local_3 ? "" : local_b849b2bc.hidden}`,
            style: {
              top: local_5.top,
              left: local_5.left,
            },
            children: arg_2.map((arg, arg_2) =>
              imported_3(
                "div",
                {
                  children: [
                    imported_3("button", {
                      type: "button",
                      className: `${local_b849b2bc.menuItem} ${arg.danger ? local_b849b2bc.danger : ""}`,
                      onClick: (arg) => local_12(arg, arg),
                      children: [
                        arg.icon &&
                          imported_3("span", {
                            className: local_b849b2bc.itemIcon,
                            children: arg.icon,
                          }),
                        imported_3("span", {
                          className: local_b849b2bc.itemLabel,
                          children: arg.label,
                        }),
                      ],
                    }),
                    arg_4.includes(arg.id) &&
                      arg_2 < arg_2.length - 1 &&
                      imported_3("div", {
                        className: local_b849b2bc.divider,
                      }),
                  ],
                },
                arg.id,
              ),
            ),
          }),
          document.body,
        ),
    ],
  });
}
function fn_c8887011({ size: arg = 16 }) {
  return imported_3("svg", {
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    children: [
      imported_3("path", {
        d: "M4 8h16v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z",
      }),
      imported_3("path", {
        d: "M6 8V5h12v3M8 12h8M8 16h5M12 8v12",
      }),
    ],
  });
}
const local_f105ae8a = 2160 * 60 * 60 * 1000;
const local_ff843c9b = (arg) =>
  Date.now() - new Date(arg).getTime() >= local_f105ae8a;
function fn_4a8354ac({
  accessory: arg,
  editLocked: arg_2 = false,
  author: arg_3,
  createdAt: arg_4,
  editedAt: arg_5,
  postId: arg_6,
  showAvatar: arg_7 = true,
  isOnOwnProfile: arg_8 = false,
  isPinned: arg_9 = false,
  onReport: arg_10,
  onEdit: arg_11,
  onDelete: arg_12,
  onPin: arg_13,
  onCopyLink: arg_14,
  onWastePaper: arg_15,
}) {
  const local = fn_b5e97943(arg_4);
  const local_2 = fn_4e126eb8(arg_3.id);
  const local_3 = imported_8((arg) => arg.profile?.id);
  const local_4 = arg_3.id === local_3;
  const local_5 = 2880 * 60 * 1000;
  const local_6 =
    local_4 && !arg_2 && Date.now() - new Date(arg_4).getTime() < local_5;
  const local_7 = imported_44().status === "allowed";
  const local_8 = !!arg_15 && local_4 && local_7 && local_ff843c9b(arg_4);
  const local_9 = imported_28(() => {
    const local = [];
    local.push({
      id: "copy-link",
      label: "Скопировать ссылку",
      icon: imported_3(imported_99, {
        size: 16,
      }),
      onClick: () => arg_14?.(arg_6),
    });
    if (local_6) {
      local.push({
        id: "edit",
        label: "Редактировать",
        icon: imported_3(local_ba611ac5, {
          size: 16,
        }),
        onClick: () => arg_11?.(arg_6),
      });
    }
    if (arg_8) {
      local.push({
        id: "pin",
        label: arg_9 ? "Открепить" : "Закрепить",
        icon: imported_3(local_c88205fb, {
          size: 16,
        }),
        onClick: () => arg_13?.(arg_6),
      });
    }
    if (local_8) {
      local.push({
        id: "waste-paper",
        label: "Сдать в макулатуру",
        icon: imported_3(fn_c8887011, {
          size: 16,
        }),
        onClick: () => arg_15?.(arg_6),
      });
    }
    if (local_4 || arg_8) {
      local.push({
        id: "delete",
        label: "Удалить",
        icon: imported_3(imported_97, {
          size: 16,
        }),
        danger: true,
        onClick: () => arg_12?.(arg_6),
      });
    }
    if (!local_4) {
      local.push({
        id: "report",
        label: "Пожаловаться",
        icon: imported_3(local_5bc17b74, {
          size: 16,
        }),
        danger: true,
        onClick: () => arg_10?.(arg_6),
      });
    }
    return local;
  }, [
    local_4,
    local_6,
    local_8,
    arg_8,
    arg_9,
    arg_6,
    arg_11,
    arg_12,
    arg_13,
    arg_10,
    arg_14,
    arg_15,
  ]);
  return imported_3("header", {
    className: imported_71.header,
    children: [
      arg_9 &&
        imported_3("div", {
          className: imported_71.pinnedBadge,
          children: [
            imported_3(local_c88205fb, {
              size: 14,
            }),
            imported_3("span", {
              children: "Закреплённый пост",
            }),
          ],
        }),
      imported_3("div", {
        className: `${imported_71.headerMain} ${arg ? imported_71.hasAccessory : ""}`,
        children: [
          arg_7 &&
            imported_3("a", {
              href: `/@${arg_3.username}`,
              children: imported_3(imported_48, {
                username: arg_3.username,
                src: arg_3.avatar,
                baseAvatar: arg_3.baseAvatar,
                alt: arg_3.displayName,
                size: "sm",
                online: arg_3.online,
                halloween: arg_3.halloween,
              }),
            }),
          imported_3("div", {
            className: imported_71.authorInfo,
            children: [
              imported_3("a", {
                href: `/@${arg_3.username}`,
                className: imported_71.authorLink,
                children: imported_3(fn_7cd1d170, {
                  userId: arg_3.id,
                  halloween: arg_3.halloween,
                  name: arg_3.displayName,
                  owner: arg_3,
                  verified: arg_3.isVerified,
                  hasNuksta: arg_3.hasNuksta,
                  pin: arg_3.pin,
                  size: "sm",
                  badgesMatchName: true,
                  trailing: local_2
                    ? imported_3("time", {
                        dateTime: arg_4,
                        className: imported_71.time,
                        "data-post-time": true,
                        children: [
                          local,
                          arg_5 &&
                            imported_3(imported_84, {
                              text: new Date(arg_5).toLocaleString("ru-RU"),
                              children: imported_3("span", {
                                className: imported_71.edited,
                                children: " (ред.)",
                              }),
                            }),
                        ],
                      })
                    : undefined,
                }),
              }),
              !local_2 &&
                imported_3("time", {
                  dateTime: arg_4,
                  className: imported_71.time,
                  "data-post-time": true,
                  children: [
                    local,
                    arg_5 &&
                      imported_3(imported_84, {
                        text: new Date(arg_5).toLocaleString("ru-RU"),
                        children: imported_3("span", {
                          className: imported_71.edited,
                          children: " (ред.)",
                        }),
                      }),
                  ],
                }),
            ],
          }),
          arg &&
            imported_3("div", {
              className: imported_71.headerAccessory,
              children: arg,
            }),
          imported_3(fn_dd0e4f0f, {
            trigger: imported_3(local_7ad188d1, {
              size: 18,
            }),
            items: local_9,
            position: "bottom-right",
            className: imported_71.moreDropdown,
          }),
        ],
      }),
    ],
  });
}
function symbol_009(arg, arg_2, arg_3) {
  const {
    isVisible: local,
    isRevealing: local_2,
    onRevealComplete: local_3,
  } = arg_3;
  const local_4 = imported_21([]);
  const local_5 = imported_21(null);
  const local_6 = imported_21(null);
  const local_7 = imported_21({
    width: 0,
    height: 0,
  });
  const local_8 = imported_21(1);
  const local_9 = imported_6((arg, arg_2) => {
    const local = Math.random() * 80 + 60;
    return {
      x: Math.random() * arg,
      y: Math.random() * arg_2,
      size: Math.random() * 1.2 + 0.5,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.5 + 0.2,
      life: Math.random() * local,
      maxLife: local,
    };
  }, []);
  const local_10 = imported_6(
    (arg, arg_2) => {
      const local = Math.floor((arg * arg_2) / 600);
      const local_2 = [];
      for (let local = 0; local < local; local++) {
        local_2.push(local_9(arg, arg_2));
      }
      local_4.current = local_2;
    },
    [local_9],
  );
  const local_11 = imported_6(() => {
    const local = arg.current;
    const local_2 = arg_2.current;
    if (!local || !local_2) {
      return;
    }
    const local_3 = local_2.getBoundingClientRect();
    if (local_3.width === 0 || local_3.height === 0) {
      return;
    }
    const local_4 = window.devicePixelRatio || 1;
    if (
      local_7.current.width !== local_3.width ||
      local_7.current.height !== local_3.height
    ) {
      local_7.current = {
        width: local_3.width,
        height: local_3.height,
      };
      local.width = local_3.width * local_4;
      local.height = local_3.height * local_4;
      local.style.width = `${local_3.width}px`;
      local.style.height = `${local_3.height}px`;
      const local = local.getContext("2d");
      if (local) {
        local.setTransform(local_4, 0, 0, local_4, 0, 0);
        local_6.current = local;
      }
      local_10(local_3.width, local_3.height);
    }
  }, [arg, arg_2, local_10]);
  const local_12 = imported_6(() => {
    local_8.current = 1;
  }, []);
  imported_2(() => {
    if (!local) {
      if (local_5.current) {
        cancelAnimationFrame(local_5.current);
        local_5.current = null;
      }
      return;
    }
    local_11();
    const local = () => {
      const local = local_6.current;
      const { width: local_2, height: local_3 } = local_7.current;
      if (!local || local_2 === 0 || local_3 === 0) {
        local_5.current = requestAnimationFrame(local);
        return;
      }
      if (local_2 && ((local_8.current -= 0.05), local_8.current <= 0)) {
        local_3();
        return;
      }
      local.clearRect(0, 0, local_2, local_3);
      local_4.current.forEach((arg, arg_2) => {
        arg.x += arg.speedX;
        arg.y += arg.speedY;
        arg.life--;
        if (arg.x < 0) {
          arg.x = local_2;
        }
        if (arg.x > local_2) {
          arg.x = 0;
        }
        if (arg.y < 0) {
          arg.y = local_3;
        }
        if (arg.y > local_3) {
          arg.y = 0;
        }
        if (arg.life <= 0) {
          local_4.current[arg_2] = local_9(local_2, local_3);
          return;
        }
        const local = arg.life / arg.maxLife;
        const local_2 = local < 0.3 ? local / 0.3 : 1;
        const local_3 = arg.opacity * local_2 * local_8.current;
        local.beginPath();
        local.arc(arg.x, arg.y, arg.size, 0, Math.PI * 2);
        local.fillStyle = `rgba(255, 255, 255, ${local_3})`;
        local.fill();
      });
      local_5.current = requestAnimationFrame(local);
    };
    local_5.current = requestAnimationFrame(local);
    window.addEventListener("resize", local_11);
    return () => {
      if (local_5.current) {
        cancelAnimationFrame(local_5.current);
      }
      window.removeEventListener("resize", local_11);
    };
  }, [local, local_2, local_9, local_11, local_3]);
  return {
    resetOpacity: local_12,
  };
}
const local_43e9eef7 = "yr26_-HZIZPMN";
const local_1f32b282 = "yr26_aTlmk6cT";
const local_6fae5776 = "yr26_sbbqpFQT";
const local_400dcef3 = "yr26_vdTs-oEt";
const local_f6037dbe = "yr26_JUgtG-w6";
const local_a0105c2d = {
  container: local_43e9eef7,
  hidden: local_1f32b282,
  image: local_6fae5776,
  revealing: local_400dcef3,
  canvas: local_f6037dbe,
};
const local_f06debfc_59 = 5;
function fn_090757c0({
  src: arg,
  alt: arg_2 = "",
  spoiler: arg_3 = false,
  width: arg_4,
  height: arg_5,
  className: arg_6 = "",
  onClick: arg_7,
}) {
  const [local, local_2] = imported(!arg_3);
  const [local_3, local_4] = imported(false);
  const [local_5, local_6] = imported(false);
  const local_7 = imported_21(null);
  const local_8 = imported_21(null);
  const local_9 = imported_21(null);
  const local_10 = imported_21(false);
  const { resetOpacity: local_11 } = symbol_009(local_7, local_8, {
    isVisible: local_5 && !local && arg_3,
    isRevealing: local_3,
    onRevealComplete: () => local_2(true),
  });
  imported_2(() => {
    const local = local_8.current;
    if (!local) {
      return;
    }
    const local_2 = new IntersectionObserver(
      (arg) => {
        arg.forEach((arg) => {
          local_6(arg.isIntersecting);
        });
      },
      {
        threshold: 0,
        rootMargin: "0px 200px 0px 200px",
      },
    );
    local_2.observe(local);
    return () => {
      local_2.disconnect();
    };
  }, []);
  const local_12 = (arg) => {
    local_9.current = {
      x: arg.clientX,
      y: arg.clientY,
    };
    local_10.current = false;
  };
  const local_13 = (arg) => {
    if (!local_9.current) {
      return;
    }
    const local = Math.abs(arg.clientX - local_9.current.x);
    const local_2 = Math.abs(arg.clientY - local_9.current.y);
    if (local > local_f06debfc_59 || local_2 > local_f06debfc_59) {
      local_10.current = true;
    }
  };
  const local_14 = (arg) => {
    if (local_10.current) {
      local_10.current = false;
      arg.stopPropagation();
      return;
    }
    if (!local && !local_3 && arg_3) {
      arg.stopPropagation();
      local_4(true);
      local_11();
    } else if (arg_7) {
      arg_7(arg);
    }
  };
  const local_15 = !local && arg_3;
  const local_16 =
    arg_4 && arg_5
      ? {
          aspectRatio: `${arg_4} / ${arg_5}`,
        }
      : undefined;
  if (arg_3) {
    return imported_3("div", {
      ref: local_8,
      className: `${local_a0105c2d.container} ${arg_6} ${local_15 ? local_a0105c2d.hidden : ""} ${local_3 ? local_a0105c2d.revealing : ""}`,
      style: local_16,
      onPointerDown: local_12,
      onPointerMove: local_13,
      onClick: local_14,
      children: [
        imported_3("img", {
          src: arg,
          alt: arg_2,
          className: local_a0105c2d.image,
          loading: "lazy",
          width: arg_4,
          height: arg_5,
          draggable: false,
          "data-post-media-image": true,
        }),
        local_15 &&
          imported_3("canvas", {
            ref: local_7,
            className: local_a0105c2d.canvas,
          }),
      ],
    });
  }
  return imported_3("img", {
    src: arg,
    alt: arg_2,
    className: arg_6,
    loading: "lazy",
    draggable: false,
    width: arg_4,
    height: arg_5,
    style:
      arg_4 && arg_5
        ? {
            aspectRatio: `${arg_4} / ${arg_5}`,
          }
        : undefined,
    onClick: arg_7,
    "data-post-media-image": true,
  });
}
function fn_3d85e25b(arg) {
  let local = arg;
  let local_2 = 0;
  while (local && local_2 < 4) {
    const local = window.getComputedStyle(local).borderRadius;
    if (local && local !== "0px" && local !== "0%") {
      return local;
    }
    local = local.parentElement;
    local_2++;
  }
  return "0px";
}
function fn_326c4d77(arg, arg_2) {
  const local =
    (arg
      ? [
          ...(arg.matches("img") ? [arg] : []),
          ...Array.from(arg.querySelectorAll("img")),
        ]
      : []
    ).find((arg) => {
      const local = arg.getBoundingClientRect();
      return local.width > 0 && local.height > 0;
    }) ?? arg;
  const local_2 = local?.getBoundingClientRect();
  if (!local_2 || local_2.width <= 0 || local_2.height <= 0) {
    return null;
  }
  const local_3 = arg_2?.getBoundingClientRect();
  const local_4 = Math.max(0, local_3 ? local_3.left : 0);
  const local_5 = Math.max(0, local_3 ? local_3.top : 0);
  const local_6 = Math.min(
    window.innerWidth,
    local_3 ? local_3.right : Infinity,
  );
  const local_7 = Math.min(
    window.innerHeight,
    local_3 ? local_3.bottom : Infinity,
  );
  const local_8 = Math.max(local_2.left, local_4);
  const local_9 = Math.max(local_2.top, local_5);
  const local_10 = Math.min(local_2.right, local_6);
  const local_11 = Math.min(local_2.bottom, local_7);
  const local_12 = Math.max(0, local_10 - local_8);
  const local_13 = Math.max(0, local_11 - local_9);
  if (local_12 <= 0 || local_13 <= 0) {
    return null;
  }
  return {
    left: local_8,
    top: local_9,
    width: local_12,
    height: local_13,
    hiddenLeft: local_8 - local_2.left,
    hiddenTop: local_9 - local_2.top,
    hiddenRight: local_2.right - local_10,
    hiddenBottom: local_2.bottom - local_11,
    borderRadius: fn_3d85e25b(local),
  };
}
const local_16468f59 = {
  photo_open: 1,
  video_progress: 2,
};
const local_f06debfc_60 = 2000;
const local_f06debfc_61 = 20;
const local_5d1a826f_2 = "dwell_sid";
function fn_67c4b2b3_2() {
  try {
    let local = sessionStorage.getItem(local_5d1a826f_2);
    if (!local) {
      local = crypto.randomUUID();
      sessionStorage.setItem(local_5d1a826f_2, local);
    }
    return local;
  } catch {
    return crypto.randomUUID();
  }
}
class clazz_af2db558 {
  buffer = [];
  sessionId = "";
  bound = false;
  ensureInit() {
    if (!(this.bound || typeof window === "undefined")) {
      this.bound = true;
      this.sessionId = fn_67c4b2b3_2();
      window.setInterval(() => this.flush(), local_f06debfc_60);
      window.addEventListener("pagehide", () => this.flushBeacon());
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
          this.flushBeacon();
        }
      });
    }
  }
  trackPhotoOpen(arg, arg_2, arg_3, arg_4) {
    if (!arg || !arg_2) {
      return;
    }
    this.ensureInit();
    const local = {
      t: local_16468f59.photo_open,
      v: arg,
      ai: arg_2,
    };
    if (arg_3 !== undefined) {
      local.mi = arg_3;
    }
    if (arg_4) {
      local.s = local_2c7e8deb[arg_4];
    }
    this.enqueue(local);
  }
  trackVideoProgress(arg, arg_2, arg_3, arg_4, arg_5) {
    if (
      !arg ||
      !arg_2 ||
      !Number.isFinite(arg_3) ||
      arg_3 <= 0 ||
      !Number.isFinite(arg_4) ||
      arg_4 <= 0
    ) {
      return;
    }
    this.ensureInit();
    const local = {
      t: local_16468f59.video_progress,
      v: arg,
      ai: arg_2,
      pm: Math.round(arg_3),
      dm: Math.round(arg_4),
    };
    if (arg_5) {
      local.s = local_2c7e8deb[arg_5];
    }
    this.enqueue(local);
  }
  enqueue(arg) {
    this.buffer.push(arg);
    if (this.buffer.length >= local_f06debfc_61) {
      this.flush();
    }
  }
  async maybeCompress(arg) {
    const local = {
      "Content-Type": "application/json",
    };
    if (typeof CompressionStream === "undefined" || arg.length < 512) {
      return {
        body: new TextEncoder().encode(arg),
        headers: local,
      };
    }
    try {
      const local = new Blob([arg])
        .stream()
        .pipeThrough(new CompressionStream("deflate"));
      const local_2 = await new Response(local).arrayBuffer();
      if (local_2.byteLength < arg.length) {
        return {
          body: local_2,
          headers: {
            ...local,
            "Content-Encoding": "deflate",
          },
        };
      }
    } catch {}
    return {
      body: new TextEncoder().encode(arg),
      headers: local,
    };
  }
  async flush() {
    if (this.buffer.length === 0) {
      return;
    }
    const local = this.buffer;
    this.buffer = [];
    const local_2 = JSON.stringify({
      sid: this.sessionId,
      e: local,
    });
    const { body: local_3, headers: local_4 } =
      await this.maybeCompress(local_2);
    imported_4
      .post(imported_34.posts.interactionLog, local_3, {
        headers: local_4,
      })
      .catch(() => {});
  }
  flushBeacon() {
    if (this.buffer.length === 0) {
      return;
    }
    const local = this.buffer;
    this.buffer = [];
    imported_4
      .post(
        imported_34.posts.interactionLog,
        {
          sid: this.sessionId,
          e: local,
        },
        {
          keepalive: true,
        },
      )
      .catch(() => {});
  }
}
const symbol_014 = new clazz_af2db558();
function fn_e578e8b1(arg, arg_2) {
  return imported_6(
    (arg, arg_2) => {
      if (!arg || !arg) {
        return;
      }
      const local = arg_2 === "post_page" || arg_2 === "link";
      symbol_014.trackPhotoOpen(arg, arg, arg_2, local ? arg_2 : undefined);
    },
    [arg, arg_2],
  );
}
const local_4139e46a = "yr26_ghL-MnS2";
const local_4420236e = "yr26_8P4T--X8";
const local_79a63f7b = "yr26_S-vesUPV";
const local_282e9c62 = "yr26_-M1EONT2";
const local_a5e9dd98 = "yr26_1fPrfsgA";
const local_f75c06aa = "yr26_PV2e3X8T";
const local_f6ea3acd = "yr26_e5EXzaXi";
const local_b2fba8fb = {
  mediaWrapper: local_4139e46a,
  isFeed: local_4420236e,
  single: local_79a63f7b,
  image: local_282e9c62,
  singleVideo: local_a5e9dd98,
  media: local_f75c06aa,
  dragging: local_f6ea3acd,
};
const local_ce1cb453 = imported_30(() =>
  imported_15(
    () => import("./post-media-video.js"),
    local_db761d81([
      28, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 29,
    ]),
  ).then((arg) => ({
    default: arg.PostMediaVideo,
  })),
);
const local_f06debfc_62 = 5;
const local_f06debfc_63 = 0.95;
const local_f06debfc_64 = 0.5;
const local_f06debfc_65 = 650;
const local_f06debfc_66 = 500;
const local_f06debfc_67 = 300;
function fn_c467be0d(arg, arg_2, arg_3, arg_4) {
  const local = arg / arg_2;
  if (local > arg_3 / arg_4) {
    return Math.min(arg, arg_3);
  }
  return Math.min(arg_2, arg_4) * local;
}
function fn_f3a3e394({
  media: arg,
  isFeed: arg_2 = false,
  postVs: arg_3,
  source: arg_4,
}) {
  const local = arg?.filter((arg) => arg.type === "image") ?? [];
  const local_2 = arg?.filter((arg) => arg.type === "video") ?? [];
  const local_3 = imported_21(null);
  const local_4 = local_aac74809((arg) => arg.open);
  const local_5 = imported_29() ? local_f06debfc_67 : local_f06debfc_66;
  const local_6 = fn_e578e8b1(arg_3, arg_4);
  const local_7 = imported_21(false);
  const local_8 = imported_21(0);
  const local_9 = imported_21(0);
  const local_10 = imported_21(false);
  const local_11 = imported_21(0);
  const local_12 = imported_21(0);
  const local_13 = imported_21(0);
  const local_14 = imported_21(null);
  const local_15 = () => {
    if (local_14.current) {
      cancelAnimationFrame(local_14.current);
      local_14.current = null;
    }
  };
  const local_16 = () => {
    const local = local_3.current;
    if (local) {
      local_13.current *= local_f06debfc_63;
      if (Math.abs(local_13.current) < local_f06debfc_64) {
        local_15();
        return;
      }
      local.scrollLeft += local_13.current;
      local_14.current = requestAnimationFrame(local_16);
    }
  };
  const local_17 = (arg) => {
    const local = local_3.current;
    if (!(!local || local.length + local_2.length <= 1)) {
      local_15();
      local_7.current = true;
      local.classList.add(local_b2fba8fb.dragging);
      local_8.current = arg.clientX;
      local_11.current = arg.clientX;
      local_12.current = Date.now();
      local_9.current = local.scrollLeft;
      local_10.current = false;
      local_13.current = 0;
      arg.preventDefault();
    }
  };
  const local_18 = (arg) => {
    if (!local_7.current) {
      return;
    }
    const local = local_3.current;
    if (!local) {
      return;
    }
    const local_2 = Date.now();
    const local_3 = arg.clientX - local_8.current;
    const local_4 = arg.clientX - local_11.current;
    const local_5 = local_2 - local_12.current;
    if (Math.abs(local_3) > local_f06debfc_62) {
      local_10.current = true;
    }
    if (local_5 > 0) {
      local_13.current = (-local_4 / local_5) * 16;
    }
    local_11.current = arg.clientX;
    local_12.current = local_2;
    local.scrollLeft = local_9.current - local_3;
  };
  const local_19 = () => {
    if (local_7.current && Math.abs(local_13.current) > local_f06debfc_64) {
      local_16();
    }
    local_7.current = false;
    local_3.current?.classList.remove(local_b2fba8fb.dragging);
  };
  const local_20 = () => {
    if (local_7.current) {
      if (Math.abs(local_13.current) > local_f06debfc_64) {
        local_16();
      }
      local_7.current = false;
      local_3.current?.classList.remove(local_b2fba8fb.dragging);
    }
  };
  imported_2(
    () => () => {
      local_15();
      local_3.current?.classList.remove(local_b2fba8fb.dragging);
    },
    [],
  );
  const local_21 = (arg, arg_2) => {
    if (local_10.current) {
      local_10.current = false;
      arg_2.stopPropagation();
      return;
    }
    const local = local[arg];
    if (local) {
      local_6(local.id, arg);
    }
    const local_2 = arg_2.currentTarget ?? null;
    const local_3 = fn_326c4d77(local_2, local_3.current);
    const local_4 = (arg) => {
      const local = local_3.current;
      if (!local) {
        if (arg !== arg || !local_2?.isConnected) {
          return null;
        }
        return fn_326c4d77(local_2, null);
      }
      const local_2 = local.querySelectorAll("[data-post-media-image]")[arg];
      if (local_2) {
        return (
          local_2.scrollIntoView({
            behavior: "instant",
            inline: "center",
            block: "nearest",
          }),
          fn_326c4d77(local_2, local)
        );
      }
      return null;
    };
    local_4(
      local.map((arg) => ({
        id: arg.id,
        url: arg.url,
        width: arg.width || 800,
        height: arg.height || 600,
      })),
      arg,
      local_3,
      local_4,
    );
  };
  const local_22 = (arg) => {
    arg.stopPropagation();
    local_10.current = false;
  };
  if (local.length === 0 && local_2.length === 0) {
    return null;
  }
  const local_23 = local.length + local_2.length;
  if (local_23 === 1) {
    if (local.length === 1) {
      const local = local[0];
      const local_2 =
        local.width && local.height
          ? {
              width: `${Math.round(fn_c467be0d(local.width, local.height, local_f06debfc_65, local_5))}px`,
              aspectRatio: `${local.width} / ${local.height}`,
            }
          : undefined;
      return imported_3("div", {
        className: `${local_b2fba8fb.mediaWrapper} ${arg_2 ? local_b2fba8fb.isFeed : ""}`,
        "data-count": 1,
        children: imported_3("div", {
          className: local_b2fba8fb.single,
          style: local_2,
          onClick: (arg) => {
            arg.stopPropagation();
            local_21(0, arg);
          },
          children: imported_3(
            fn_090757c0,
            {
              src: local.url,
              spoiler: local.spoiler,
              width: local.width,
              height: local.height,
              className: local_b2fba8fb.image,
              onClick: (arg) => {
                arg.stopPropagation();
                local_21(0, arg);
              },
            },
            local.id,
          ),
        }),
      });
    }
    if (local_2.length === 1) {
      const local = local_2[0];
      return imported_3("div", {
        className: `${local_b2fba8fb.mediaWrapper} ${arg_2 ? local_b2fba8fb.isFeed : ""}`,
        "data-count": 1,
        onClick: (arg) => arg.stopPropagation(),
        children: imported_3("div", {
          className: local_b2fba8fb.singleVideo,
          children: imported_3(imported_26, {
            fallback: null,
            children: imported_3(
              local_ce1cb453,
              {
                src: local.url,
                spoiler: local.spoiler,
                width: local.width,
                height: local.height,
                duration: local.duration,
                postVs: arg_3,
                source: arg_4,
                attachmentId: local.id,
              },
              local.id,
            ),
          }),
        }),
      });
    }
  }
  return imported_3("div", {
    className: `${local_b2fba8fb.mediaWrapper} ${arg_2 ? local_b2fba8fb.isFeed : ""}`,
    "data-count": local_23,
    children: imported_3("div", {
      ref: local_3,
      className: `${local_b2fba8fb.media} ${arg_2 ? local_b2fba8fb.isFeed : ""}`,
      "data-count": local_23,
      onClick: local_22,
      onMouseDown: local_17,
      onMouseMove: local_18,
      onMouseUp: local_19,
      onMouseLeave: local_20,
      children: [
        local_2.map((arg) =>
          imported_3(
            imported_26,
            {
              fallback: null,
              children: imported_3(local_ce1cb453, {
                src: arg.url,
                spoiler: arg.spoiler,
                width: arg.width,
                height: arg.height,
                duration: arg.duration,
                className: local_b2fba8fb.image,
                postVs: arg_3,
                source: arg_4,
                attachmentId: arg.id,
              }),
            },
            arg.id,
          ),
        ),
        local.map((arg, arg_2) =>
          imported_3(
            fn_090757c0,
            {
              src: arg.url,
              spoiler: arg.spoiler,
              width: arg.width,
              height: arg.height,
              className: local_b2fba8fb.image,
              onClick: (arg) => local_21(arg_2, arg),
            },
            arg.id,
          ),
        ),
      ],
    }),
  });
}
function fn_e21f617e({
  liked: arg,
  reposted: arg_2,
  likesCount: arg_3,
  repostsCount: arg_4,
  commentsCount: arg_5,
  viewsCount: arg_6,
  dominantEmoji: arg_7,
  onLike: arg_8,
  onRepost: arg_9,
  onComment: arg_10,
  disableRepost: arg_11 = false,
  halloweenAppearance: arg_12 = false,
  compact: arg_13 = false,
  emojiOnly: arg_14 = false,
  flush: arg_15 = false,
  infiniteLike: arg_16 = false,
}) {
  const [local, local_2] = imported(false);
  const [local_3, local_4] = imported(null);
  const local_5 = imported_21(null);
  const local_6 = imported_100(imported_91((arg) => arg.event) ?? undefined);
  const local_7 = arg_12 || local_6;
  const local_8 = imported_21(arg);
  imported_2(() => {
    const local = arg && !local_8.current;
    local_8.current = arg;
    const local_2 = local_5.current?.getBoundingClientRect();
    if (!(!local || !local_7 || !local_2)) {
      local_4((arg) => ({
        n: (arg?.n ?? 0) + 1,
        x: local_2.left + local_2.width / 2,
        y: local_2.top + local_2.height / 2,
      }));
    }
  }, [arg, local_7]);
  const local_9 = arg_16 ? `liked-${arg_3}` : arg ? "liked" : "not-liked";
  const local_10 = arg_13 ? 17 : 20;
  return imported_3("footer", {
    className: `${imported_72.actions} ${arg_13 ? imported_72.compact : ""} ${arg_15 ? imported_72.flush : ""}`,
    children: [
      imported_3("div", {
        className: imported_72.actionsLeft,
        children: [
          imported_3("div", {
            className: imported_72.reactionWrapper,
            onClick: (arg) => arg.stopPropagation(),
            children: imported_3("button", {
              className: `${imported_72.action} ${arg ? imported_72.liked : ""} ${local && !arg ? imported_72.unliked : ""} ${!local && arg ? imported_72.noAnimation : ""}`,
              onClick: (arg) => {
                arg.stopPropagation();
                local_2(true);
                arg_8();
              },
              "aria-label": "Нравится",
              children: [
                local_7
                  ? imported_3("span", {
                      ref: local_5,
                      className: imported_72.batAnchor,
                      children: [
                        imported_3(
                          imported_93,
                          {
                            filled: arg,
                            size: local_10,
                          },
                          local_9,
                        ),
                        local_3 &&
                          imported_3(
                            imported_94,
                            {
                              origin: local_3,
                              onDone: () => local_4(null),
                            },
                            local_3.n,
                          ),
                      ],
                    })
                  : imported_3(
                      imported_73,
                      {
                        filled: arg,
                        size: local_10,
                      },
                      local_9,
                    ),
                imported_3(imported_74, {
                  value: arg_3,
                }),
              ],
            }),
          }),
          imported_3("button", {
            className: imported_72.action,
            onClick: (arg) => {
              arg.stopPropagation();
              arg_10();
            },
            "aria-label": "Комментировать",
            children: [
              imported_3(imported_45, {
                size: local_10,
              }),
              imported_3(imported_74, {
                value: arg_5,
              }),
            ],
          }),
          imported_3("button", {
            className: `${imported_72.action} ${arg_2 ? imported_72.reposted : ""} ${arg_11 ? imported_72.disabled : ""}`,
            onClick: (arg) => {
              arg.stopPropagation();
              if (!arg_11) {
                arg_9();
              }
            },
            disabled: arg_11,
            "aria-label": "Репост",
            children: [
              imported_3(imported_46, {
                size: local_10,
              }),
              imported_3(imported_74, {
                value: arg_4,
              }),
            ],
          }),
        ],
      }),
      imported_3("div", {
        className: imported_72.actionsRight,
        children: [
          arg_7 &&
            (arg_14
              ? imported_3(imported_84, {
                  text: "Эмоджи, которое чаще всего лайкало этот пост",
                  className: imported_72.capturedSolo,
                  children: imported_3("span", {
                    className: imported_72.capturedEmoji,
                    children: arg_7,
                  }),
                })
              : imported_3(imported_23, {
                  children: [
                    imported_3(imported_84, {
                      text: "Эмоджи, которое чаще всего лайкало этот пост",
                      className: imported_72.captured,
                      children: [
                        imported_3("span", {
                          className: imported_72.capturedEmoji,
                          children: arg_7,
                        }),
                        imported_3("span", {
                          className: imported_72.capturedText,
                          children: "Пост захвачен",
                        }),
                      ],
                    }),
                    imported_3(imported_84, {
                      text: "Эмоджи, которое чаще всего лайкало этот пост",
                      className: imported_72.capturedMobile,
                      children: imported_3("span", {
                        children: arg_7,
                      }),
                    }),
                  ],
                })),
          imported_3("span", {
            className: imported_72.views,
            children: [
              imported_3(imported_47, {
                size: local_10,
              }),
              imported_3(imported_74, {
                value: arg_6,
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
const local_8ef0fa77 = (arg) => Symbol.iterator in arg;
const local_80f5e00d = (arg) => "entries" in arg;
const local_c4ab5a8e = (arg, arg_2) => {
  const local = arg instanceof Map ? arg : new Map(arg.entries());
  const local_2 = arg_2 instanceof Map ? arg_2 : new Map(arg_2.entries());
  if (local.size !== local_2.size) {
    return false;
  }
  for (const [local, local_2] of local) {
    if (!local_2.has(local) || !Object.is(local_2, local_2.get(local))) {
      return false;
    }
  }
  return true;
};
const local_470c261b = (arg, arg_2) => {
  const local = arg[Symbol.iterator]();
  const local_2 = arg_2[Symbol.iterator]();
  let local_3 = local.next();
  let local_4 = local_2.next();
  while (!local_3.done && !local_4.done) {
    if (!Object.is(local_3.value, local_4.value)) {
      return false;
    }
    local_3 = local.next();
    local_4 = local_2.next();
  }
  return !!local_3.done && !!local_4.done;
};
function fn_7135e770(arg, arg_2) {
  if (Object.is(arg, arg_2)) {
    return true;
  }
  if (
    typeof arg !== "object" ||
    arg === null ||
    typeof arg_2 !== "object" ||
    arg_2 === null ||
    Object.getPrototypeOf(arg) !== Object.getPrototypeOf(arg_2)
  ) {
    return false;
  }
  if (local_8ef0fa77(arg) && local_8ef0fa77(arg_2)) {
    if (local_80f5e00d(arg) && local_80f5e00d(arg_2)) {
      return local_c4ab5a8e(arg, arg_2);
    }
    return local_470c261b(arg, arg_2);
  }
  return local_c4ab5a8e(
    {
      entries: () => Object.entries(arg),
    },
    {
      entries: () => Object.entries(arg_2),
    },
  );
}
function fn_28c24f1b(arg) {
  const local = imported_31.useRef(undefined);
  return (arg) => {
    const local = arg(arg);
    if (fn_7135e770(local.current, local)) {
      return local.current;
    }
    return (local.current = local);
  };
}
const local_2ae06a9c = "yr26_3e-fACDW";
const local_f2510e33 = "yr26_gvj5O4mX";
const local_5e0b2072 = "yr26_Kyw03Kxe";
const local_5418fea6 = "yr26_2sZcPUMm";
const local_5877a3f8 = "yr26_DR-4wR4R";
const local_5833fe11 = "yr26_6vFMyO3g";
const local_3004abcc = "yr26_rbtjloyE";
const local_5c03374f = "yr26_PbMv-Uz7";
const local_7242ff38 = "yr26_jwheupxz";
const local_4b9609b2 = "yr26_Z9z9Nhj1";
const local_902d03ba = "yr26_vyRXysy7";
const local_58e87931 = "yr26_WZfmwKtC";
const local_9bea0fc1 = "yr26_--KGnOa3";
const local_d965ab05 = "yr26_M8GooWeu";
const local_8fd3ea4b = "yr26_3Kz6szVo";
const local_d8c61781 = "yr26_Gxm577So";
const local_ad54dc1d = "yr26_u8XjVyvf";
const local_44205290 = "yr26_yLCac1JD";
const local_e9978a42 = "yr26_-oocCyWx";
const local_551598a1 = "yr26_-tZYq-kM";
const local_2922ab83 = "yr26_dGDhXngp";
const local_7384aa15 = "yr26_X3EsTD22";
const local_abbb2498 = "yr26_UbNPqOUg";
const local_798a21ec = {
  skeleton: local_2ae06a9c,
  comment: local_f2510e33,
  content: local_5e0b2072,
  header: local_5418fea6,
  headerLeft: local_5877a3f8,
  body: local_5833fe11,
  actions: local_3004abcc,
  likeBtn: local_5c03374f,
  shimmer: local_7242ff38,
  avatar: local_4b9609b2,
  more: local_902d03ba,
  likeIcon: local_58e87931,
  name: local_9bea0fc1,
  time: local_d965ab05,
  line: local_8fd3ea4b,
  w100: local_d8c61781,
  w85: local_ad54dc1d,
  w65: local_44205290,
  w50: local_e9978a42,
  w40: local_551598a1,
  replyLabel: local_2922ab83,
  likeCount: local_7384aa15,
  list: local_abbb2498,
};
function fn_f30b8739(arg) {
  switch (arg) {
    case "short":
      return imported_3("div", {
        className: local_798a21ec.body,
        children: imported_3("div", {
          className: `${local_798a21ec.shimmer} ${local_798a21ec.line} ${local_798a21ec.w50}`,
        }),
      });
    case "medium":
      return imported_3("div", {
        className: local_798a21ec.body,
        children: [
          imported_3("div", {
            className: `${local_798a21ec.shimmer} ${local_798a21ec.line} ${local_798a21ec.w100}`,
          }),
          imported_3("div", {
            className: `${local_798a21ec.shimmer} ${local_798a21ec.line} ${local_798a21ec.w65}`,
          }),
        ],
      });
    case "long":
      return imported_3("div", {
        className: local_798a21ec.body,
        children: [
          imported_3("div", {
            className: `${local_798a21ec.shimmer} ${local_798a21ec.line} ${local_798a21ec.w100}`,
          }),
          imported_3("div", {
            className: `${local_798a21ec.shimmer} ${local_798a21ec.line} ${local_798a21ec.w85}`,
          }),
          imported_3("div", {
            className: `${local_798a21ec.shimmer} ${local_798a21ec.line} ${local_798a21ec.w40}`,
          }),
        ],
      });
  }
}
function fn_64f7df4b({ variant: arg = "medium", delayMs: arg_2 = 0 }) {
  const local = arg_2
    ? {
        "--shimmer-delay": `${arg_2}ms`,
      }
    : undefined;
  return imported_3("div", {
    className: local_798a21ec.skeleton,
    "aria-hidden": "true",
    style: local,
    children: imported_3("div", {
      className: local_798a21ec.comment,
      children: [
        imported_3("div", {
          className: `${local_798a21ec.shimmer} ${local_798a21ec.avatar}`,
        }),
        imported_3("div", {
          className: local_798a21ec.content,
          children: [
            imported_3("div", {
              className: local_798a21ec.header,
              children: [
                imported_3("div", {
                  className: local_798a21ec.headerLeft,
                  children: [
                    imported_3("div", {
                      className: `${local_798a21ec.shimmer} ${local_798a21ec.name}`,
                    }),
                    imported_3("div", {
                      className: `${local_798a21ec.shimmer} ${local_798a21ec.time}`,
                    }),
                  ],
                }),
                imported_3("div", {
                  className: `${local_798a21ec.shimmer} ${local_798a21ec.more}`,
                }),
              ],
            }),
            fn_f30b8739(arg),
            imported_3("div", {
              className: local_798a21ec.actions,
              children: [
                imported_3("div", {
                  className: `${local_798a21ec.shimmer} ${local_798a21ec.replyLabel}`,
                }),
                imported_3("div", {
                  className: local_798a21ec.likeBtn,
                  children: [
                    imported_3("div", {
                      className: `${local_798a21ec.shimmer} ${local_798a21ec.likeIcon}`,
                    }),
                    imported_3("div", {
                      className: `${local_798a21ec.shimmer} ${local_798a21ec.likeCount}`,
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
const local_82346740 = ["medium", "short", "long", "medium", "short"];
function fn_4392d77d({ count: arg = 4 }) {
  return imported_3("div", {
    className: local_798a21ec.list,
    role: "status",
    "aria-busy": "true",
    "aria-live": "polite",
    "aria-label": "Загрузка комментариев",
    children: Array.from(
      {
        length: arg,
      },
      (arg, arg_2) =>
        imported_3(
          fn_64f7df4b,
          {
            variant: local_82346740[arg_2 % local_82346740.length],
            delayMs: arg_2 * 120,
          },
          arg_2,
        ),
    ),
  });
}
const local_d9356576 = "yr26_zvrN5PjP";
const local_29b33f07 = "yr26_o4v0Th7s";
const local_e85c478d = "yr26_9z4Fae6O";
const local_130c77bb = "yr26_OZyLAXoZ";
const local_355fb7f9 = "yr26_qkt1B-Se";
const local_09c0c4dd = "yr26_NnAA9aR5";
const local_4e4a86d6 = "yr26_8VQ9tkvu";
const local_3c592716 = "yr26_1kiPVEoP";
const local_ede37d90 = "yr26_7-FV--mv";
const local_1ca60622 = "yr26_YcHPIdSs";
const local_29efebb4 = "yr26_gCvfav03";
const local_4371c64b = "yr26_E2nruMka";
const local_54a79ed8 = "yr26_4kGpf0vO";
const local_00ebe6b7 = "yr26_KjJlgojt";
const local_37837e60 = "yr26_Cx0g6jEq";
const local_ab9ea50d = "yr26_p5GJeZxt";
const local_98b0f38d = "yr26_cUSewSej";
const local_c170eff7 = "yr26_71Nxxfic";
const local_fb8d1046 = "yr26_A98xrbTV";
const local_81e25834 = "yr26_1GyIHOHX";
const local_1a1fda40 = "yr26_7zmsUsxP";
const local_38d9026c = {
  commentInput: local_d9356576,
  replyMode: local_29b33f07,
  inputRow: local_e85c478d,
  attachmentStrip: local_130c77bb,
  circleButton: local_355fb7f9,
  micButton: local_09c0c4dd,
  sendButton: local_4e4a86d6,
  submitting: local_3c592716,
  textareaContainer: local_ede37d90,
  expanded: local_1ca60622,
  voiceMode: local_29efebb4,
  inputWrapper: local_4371c64b,
  commentCharCount: local_54a79ed8,
  error: local_00ebe6b7,
  input: local_37837e60,
  replyHeader: local_ab9ea50d,
  replyText: local_98b0f38d,
  replyName: local_c170eff7,
  replyClose: local_fb8d1046,
  dragActive: local_81e25834,
  dragOverlay: local_1a1fda40,
};
const local_26dda052 = "yr26_xlS7-fBp";
const local_beddeb62 = "yr26_b7Qp-wjg";
const local_b63cf562 = "yr26_V3sje3Mh";
const local_1019f609 = {
  textInput: local_26dda052,
  entering: local_beddeb62,
  sendButton: local_b63cf562,
};
const local_f06debfc_68 = 1000;
function fn_7c04b577({
  text: arg,
  spans: arg_2,
  onChange: arg_3,
  placeholder: arg_4,
  onSubmit: arg_5,
  isEntering: arg_6,
  autoFocus: arg_7,
  isSubmitting: arg_8,
  sendDisabled: arg_9,
  onImagePaste: arg_10,
}) {
  const local = local_f06debfc_68 - arg.length;
  const local_2 = local < 0;
  const local_3 = [
    local_1019f609.textInput,
    arg_6 ? local_1019f609.entering : "",
  ]
    .filter(Boolean)
    .join("./anniversary-replay.js");
  return imported_3("div", {
    className: local_3,
    children: [
      imported_3("div", {
        className: local_38d9026c.inputWrapper,
        children: [
          imported_3(imported_101, {
            value: arg,
            spans: arg_2,
            onChange: arg_3,
            placeholder: arg_4,
            autoFocus: arg_7,
            className: local_38d9026c.input,
            minHeight: 24,
            maxHeight: 200,
            onSubmit: local_2 ? undefined : arg_5,
            disableFormatting: true,
            onImagePaste: arg_10,
          }),
          local_2 &&
            imported_3("span", {
              className: `${local_38d9026c.commentCharCount} ${local_38d9026c.error}`,
              children: local,
            }),
        ],
      }),
      imported_3("button", {
        className: `${local_38d9026c.circleButton} ${local_38d9026c.sendButton} ${local_1019f609.sendButton} ${arg_8 ? local_38d9026c.submitting : ""}`,
        onClick: arg_5,
        disabled: arg_8 || arg_9 || local_2,
        children: arg_8
          ? imported_3(imported_66, {
              size: "xs",
            })
          : imported_3(symbol_004, {
              size: 20,
            }),
      }),
    ],
  });
}
const local_b2e3d882 = imported_30(() =>
  imported_15(
    () => import("./voice-input.js"),
    local_db761d81([
      30, 1, 2, 6, 3, 7, 31, 4, 5, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 32,
    ]),
  ).then((arg) => ({
    default: arg.VoiceInput,
  })),
);
function fn_77e82b07({
  onSubmit: arg,
  onVoiceSend: arg_2,
  placeholder: arg_3 = "Написать комментарий...",
  replyTo: arg_4,
  onCancelReply: arg_5,
  autoFocus: arg_6,
}) {
  const {
    text: local,
    spans: local_2,
    handleChange: local_3,
    reset: local_4,
  } = imported_102();
  const [local_5, local_6] = imported("text");
  const [local_7, local_8] = imported(false);
  const [local_9, local_10] = imported(false);
  const [local_11, local_12] = imported(false);
  const [local_13, local_14] = imported(false);
  const local_15 = imported_21(false);
  const local_16 = imported_21(null);
  const local_17 = imported_21(0);
  const {
    images: local_18,
    uploadingImages: local_19,
    isUploading: local_20,
    openFilePicker: local_21,
    removeImage: local_22,
    uploadFiles: local_23,
    clearAll: local_24,
    fileInputRef: local_25,
    handleFileChange: local_26,
  } = imported_103(4);
  imported_2(
    () => () => {
      if (local_16.current) {
        clearTimeout(local_16.current);
      }
    },
    [],
  );
  const local_27 = local_18.length > 0 || local_19.length > 0;
  const local_28 = local.length > 0 || local_11 || local_27;
  const local_29 = local_5 === "voice";
  const local_30 = 1000;
  const local_31 = async () => {
    const local = local.trim().length > 0;
    const local_2 = local_18.length > 0;
    if (
      (!local && !local_2) ||
      local_11 ||
      local_20 ||
      local.length > local_30
    ) {
      return;
    }
    const local_3 = local.trim();
    const local_4 = [...local_2];
    const local_5 = local_18.map((arg) => ({
      mediaId: arg.mediaId,
    }));
    local_12(true);
    try {
      await arg(local_3, local_4, local_5.length > 0 ? local_5 : undefined);
      local_4();
      local_24();
    } catch (error) {
      console.error("Failed to submit comment:", error);
    } finally {
      local_12(false);
    }
  };
  const local_32 = () => {
    local_15.current = true;
    local_6("voice");
    local_10(false);
  };
  const local_33 = () => {
    local_8(true);
  };
  const local_34 = () => {
    local_8(false);
    local_6("text");
    local_10(true);
    if (local_16.current) {
      clearTimeout(local_16.current);
    }
    local_16.current = window.setTimeout(() => {
      local_16.current = null;
      local_10(false);
    }, 300);
  };
  const local_35 = imported_6((arg) => {
    arg.preventDefault();
    arg.stopPropagation();
    local_17.current++;
    if (arg.dataTransfer?.types.includes("Files")) {
      local_14(true);
    }
  }, []);
  const local_36 = imported_6((arg) => {
    arg.preventDefault();
    arg.stopPropagation();
  }, []);
  const local_37 = imported_6((arg) => {
    arg.preventDefault();
    arg.stopPropagation();
    local_17.current--;
    if (local_17.current === 0) {
      local_14(false);
    }
  }, []);
  const local_38 = imported_6(
    (arg) => {
      arg.preventDefault();
      arg.stopPropagation();
      local_17.current = 0;
      local_14(false);
      const local = arg.dataTransfer?.files;
      if (local && local.length > 0) {
        local_23(Array.from(local));
      }
    },
    [local_23],
  );
  const local_39 = [
    local_38d9026c.commentInput,
    local_28 ? local_38d9026c.expanded : "",
    local_29 ? local_38d9026c.voiceMode : "",
    arg_4 ? local_38d9026c.replyMode : "",
    local_13 ? local_38d9026c.dragActive : "",
  ]
    .filter(Boolean)
    .join("./anniversary-replay.js");
  return imported_3("div", {
    className: local_39,
    onDragEnter: local_35,
    onDragOver: local_36,
    onDragLeave: local_37,
    onDrop: local_38,
    children: [
      local_13 &&
        imported_3("div", {
          className: local_38d9026c.dragOverlay,
          children: [
            imported_3(imported_104, {
              size: 24,
            }),
            imported_3("span", {
              children: "Перетащите изображение",
            }),
          ],
        }),
      arg_4 &&
        imported_3("div", {
          className: local_38d9026c.replyHeader,
          children: [
            imported_3("span", {
              className: local_38d9026c.replyText,
              children: [
                "Ответ для ",
                imported_3("span", {
                  className: local_38d9026c.replyName,
                  children: arg_4.authorName,
                }),
              ],
            }),
            imported_3("button", {
              className: local_38d9026c.replyClose,
              onClick: arg_5,
              children: imported_3(imported_63, {
                size: 16,
              }),
            }),
          ],
        }),
      !local_29 &&
        !local_7 &&
        local_27 &&
        imported_3("div", {
          className: local_38d9026c.attachmentStrip,
          children: imported_3(imported_105, {
            images: local_18,
            uploadingImages: local_19,
            onRemove: local_22,
          }),
        }),
      imported_3("div", {
        className: local_38d9026c.inputRow,
        children: [
          imported_3("button", {
            className: local_38d9026c.circleButton,
            onClick: local_29 ? local_33 : local_21,
            children: local_29
              ? imported_3(imported_63, {
                  size: 20,
                })
              : imported_3(imported_106, {
                  size: 20,
                }),
          }),
          imported_3("div", {
            className: local_38d9026c.textareaContainer,
            children:
              local_29 || local_7
                ? imported_3(imported_26, {
                    fallback: null,
                    children: imported_3(local_b2e3d882, {
                      onCancel: local_33,
                      onSend: arg_2,
                      isExiting: local_7,
                      onExitComplete: local_34,
                    }),
                  })
                : imported_3(fn_7c04b577, {
                    text: local,
                    spans: local_2,
                    onChange: local_3,
                    placeholder: arg_3,
                    onSubmit: local_31,
                    isEntering: local_9,
                    autoFocus: arg_6,
                    isSubmitting: local_11,
                    sendDisabled: local_20,
                    onImagePaste: local_23,
                  }),
          }),
          !local_29 &&
            !local_7 &&
            imported_3("button", {
              className: `${local_38d9026c.circleButton} ${local_38d9026c.micButton}`,
              onClick: local_32,
              children: imported_3(local_c518db66, {
                size: 20,
              }),
            }),
        ],
      }),
      imported_3("input", {
        ref: local_25,
        type: "file",
        accept: imported_107,
        multiple: true,
        onChange: local_26,
        style: {
          display: "none",
        },
      }),
    ],
  });
}
const local_e7d85737 = "yr26_bBaRJRiu";
const local_fb0d6a9e = "yr26_RJdd6F76";
const local_315e8246 = "yr26_9vZH9G0N";
const local_b89fd31d = "yr26_D-biGNF7";
const local_dd5f1670 = "yr26_EA1NEJdU";
const local_511263a4 = "yr26_ZOGR2RTY";
const local_afbd1746 = "yr26_11m6Jvv4";
const local_cd4b9b22 = "yr26_fJuAfrCr";
const local_e6f3586b = "yr26_APtxk1eW";
const local_a042c423 = "yr26_UCL7hF3k";
const local_de437c6c = "yr26_Wl-7kPG1";
const local_f54e7799 = "yr26_KVX3fUy7";
const local_210cd495 = "yr26_gjs8-cXr";
const local_ed12bbfc = "yr26_LluxB0yg";
const local_9517503e = "yr26_wOmRlumM";
const local_5f5abff8 = "yr26_5qotHwv-";
const local_3fa3bdc2 = "yr26_rehjMAGD";
const local_2f1e6ae0 = "yr26_sg6QOyyS";
const local_b8617833 = "yr26_oqW5vuPN";
const local_ba15cc1b = "yr26_aKrj-J6G";
const local_54ef7663 = "yr26_JRrEpaUa";
const local_c6ab60f0 = "yr26_BKfEZEy6";
const local_af462656 = "yr26_xNq8kZta";
const local_70383d86 = "yr26_ViS3qJej";
const local_1707ab2d = {
  commentWrapper: local_e7d85737,
  threadItem: local_fb0d6a9e,
  avatarWrapper: local_315e8246,
  threadLine: local_b89fd31d,
  commentBody: local_dd5f1670,
  showMoreBtn: local_511263a4,
  avatarPlaceholder: local_afbd1746,
  comment: local_cd4b9b22,
  small: local_e6f3586b,
  commentTime: local_a042c423,
  commentText: local_de437c6c,
  commentActions: local_f54e7799,
  commentContent: local_210cd495,
  avatarLink: local_ed12bbfc,
  authorLink: local_9517503e,
  commentHeader: local_5f5abff8,
  moreButton: local_3fa3bdc2,
  commentHeaderLeft: local_2f1e6ae0,
  replyMention: local_b8617833,
  commentMedia: local_ba15cc1b,
  reactionWrapper: local_54ef7663,
  commentAction: local_c6ab60f0,
  liked: local_af462656,
  replyButton: local_70383d86,
};
const local_2effe254 = imported_30(() =>
  imported_15(
    () => import("./chunk-df7a91360eb5.js"),
    local_db761d81([
      33, 1, 2, 6, 3, 7, 31, 4, 5, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 34,
    ]),
  ).then((arg) => ({
    default: arg.VoiceMessage,
  })),
);
const local_db68447a = imported_32(function ({
  author: arg,
  commentId: arg_2,
  text: arg_3,
  spans: arg_4 = [],
  attachments: arg_5 = [],
  createdAt: arg_6,
  reactionsCount: arg_7,
  isReacted: arg_8,
  size: arg_9 = "sm",
  onLike: arg_10,
  onReply: arg_11,
  onReport: arg_12,
  onEdit: arg_13,
  onDelete: arg_14,
  replyTo: arg_15,
  hideAvatar: arg_16 = false,
  isWallOwner: arg_17 = false,
}) {
  const local = fn_b5e97943(arg_6);
  const local_2 = fn_4e126eb8(arg.id);
  const local_3 = imported_8((arg) => arg.profile?.id);
  const local_4 = arg.id === local_3;
  const local_5 = local_4 || arg_17;
  const local_6 = arg_9 === "xs";
  const local_7 = imported_28(() => {
    const local = [];
    if (local_4 && arg_13) {
      local.push({
        id: "edit",
        label: "Редактировать",
        icon: imported_3(local_ba611ac5, {
          size: 16,
        }),
        onClick: () => arg_13(arg_2),
      });
    }
    if (local_5 && arg_14) {
      local.push({
        id: "delete",
        label: "Удалить",
        icon: imported_3(imported_97, {
          size: 16,
        }),
        danger: true,
        onClick: () => arg_14(arg_2),
      });
    }
    if (!local_4) {
      local.push({
        id: "report",
        label: "Пожаловаться",
        icon: imported_3(local_5bc17b74, {
          size: 16,
        }),
        danger: true,
        onClick: () => arg_12(arg_2),
      });
    }
    return local;
  }, [local_4, local_5, arg_2, arg_13, arg_14, arg_12]);
  const local_8 = `/@${arg.username ?? arg.id}`;
  return imported_3("div", {
    className: `${local_1707ab2d.comment} ${local_6 ? local_1707ab2d.small : ""}`,
    children: [
      !arg_16 &&
        imported_3("a", {
          href: local_8,
          className: local_1707ab2d.avatarLink,
          children: imported_3(imported_48, {
            username: arg.username,
            src: arg.avatar,
            baseAvatar: arg.baseAvatar,
            alt: arg.displayName,
            size: arg_9,
            halloween: arg.halloween,
          }),
        }),
      imported_3("div", {
        className: local_1707ab2d.commentContent,
        children: [
          imported_3("div", {
            className: local_1707ab2d.commentHeader,
            children: [
              imported_3("div", {
                className: local_1707ab2d.commentHeaderLeft,
                children: [
                  imported_3("a", {
                    href: local_8,
                    className: local_1707ab2d.authorLink,
                    children: imported_3(fn_7cd1d170, {
                      userId: arg.id,
                      halloween: arg.halloween,
                      name: arg.displayName,
                      verified: arg.isVerified,
                      hasNuksta: arg.hasNuksta,
                      pin: arg.pin,
                      size: arg_9,
                      badgesMatchName: true,
                      trailing: local_2
                        ? imported_3("span", {
                            className: local_1707ab2d.commentTime,
                            "data-comment-time": true,
                            children: local,
                          })
                        : undefined,
                    }),
                  }),
                  !local_2 &&
                    imported_3("span", {
                      className: local_1707ab2d.commentTime,
                      "data-comment-time": true,
                      children: local,
                    }),
                ],
              }),
              imported_3(fn_dd0e4f0f, {
                trigger: imported_3(local_7ad188d1, {
                  size: local_6 ? 14 : 16,
                }),
                items: local_7,
                position: "bottom-right",
                className: local_1707ab2d.moreButton,
              }),
            ],
          }),
          (arg_15 || arg_3) &&
            imported_3("div", {
              className: local_1707ab2d.commentText,
              children: [
                arg_15 &&
                  imported_3(imported_23, {
                    children: [
                      imported_3("a", {
                        href: `/@${arg_15.username}`,
                        className: local_1707ab2d.replyMention,
                        children: ["@", arg_15.displayName],
                      }),
                      ", ",
                    ],
                  }),
                arg_3 &&
                  imported_3(imported_49, {
                    text: arg_3,
                    spans: arg_4,
                  }),
              ],
            }),
          fn_9f548ab4(arg_5).length > 0 &&
            imported_3("div", {
              className: local_1707ab2d.commentMedia,
              children: imported_3(fn_f3a3e394, {
                media: fn_9f548ab4(arg_5),
              }),
            }),
          arg_5
            .filter((arg) => arg.type === "audio")
            .map((arg) =>
              imported_3(
                imported_26,
                {
                  fallback: null,
                  children: imported_3(local_2effe254, {
                    src: arg.url,
                    duration: arg.duration,
                  }),
                },
                arg.id,
              ),
            ),
          imported_3("div", {
            className: local_1707ab2d.commentActions,
            children: [
              imported_3("button", {
                className: local_1707ab2d.replyButton,
                onClick: arg_11,
                children: "Ответить",
              }),
              imported_3("div", {
                className: local_1707ab2d.reactionWrapper,
                children: imported_3("button", {
                  className: `${local_1707ab2d.commentAction} ${arg_8 ? local_1707ab2d.liked : ""}`,
                  onClick: () => arg_10(),
                  children: [
                    imported_3(imported_73, {
                      size: 14,
                      filled: arg_8,
                    }),
                    imported_3(imported_74, {
                      value: arg_7,
                    }),
                  ],
                }),
              }),
            ],
          }),
        ],
      }),
    ],
  });
});
const local_12419613 = imported_32(function ({
  comment: arg,
  onLike: arg_2,
  onLikeReply: arg_3,
  replyingTo: arg_4,
  onStartReply: arg_5,
  onCancelReply: arg_6,
  onSubmitReply: arg_7,
  onVoiceSend: arg_8,
  onLoadReplies: arg_9,
  onReport: arg_10,
  onEdit: arg_11,
  onDelete: arg_12,
  isLoadingReplies: arg_13 = false,
  flashingCommentId: arg_14,
  isWallOwner: arg_15 = false,
}) {
  const local = arg_4?.commentId === arg.id;
  const local_2 = {
    id: arg.author.id,
    username: arg.author.username,
    avatar: arg.author.avatar ?? "",
    baseAvatar: arg.author.baseAvatar,
    displayName: arg.author.displayName,
    isVerified: arg.author.isVerified,
    pin: arg.author.pin,
    halloween: arg.author.halloween,
  };
  const local_3 = arg.previewReplies ?? [];
  const local_4 = arg_14 === arg.id;
  const local_5 = arg.stats.replies > local_3.length;
  const local_6 = [
    {
      type: "parent",
      data: arg,
      author: local_2,
    },
    ...local_3.map((arg) => ({
      type: "reply",
      data: arg,
      author: {
        id: arg.author.id,
        username: arg.author.username,
        avatar: arg.author.avatar ?? "",
        baseAvatar: arg.author.baseAvatar,
        displayName: arg.author.displayName,
        isVerified: arg.author.isVerified,
        pin: arg.author.pin,
        halloween: arg.author.halloween,
      },
    })),
  ];
  return imported_3("div", {
    className: `${local_1707ab2d.commentWrapper} ${local_4 ? "flash-highlight" : ""}`,
    "data-comment-id": arg.id,
    children: [
      local_6.map((arg, arg_2) => {
        const local = !(arg_2 === local_6.length - 1 && !local && !local_5);
        const local_2 = arg_14 === arg.data.id;
        return imported_3(
          "div",
          {
            "data-comment-id": arg.data.id,
            className: `${local_1707ab2d.threadItem} ${local_2 ? "flash-highlight" : ""}`,
            children: [
              imported_3("div", {
                className: local_1707ab2d.avatarWrapper,
                children: [
                  imported_3("a", {
                    href: `/@${arg.author.username ?? arg.author.id}`,
                    className: local_1707ab2d.avatarLink,
                    children: imported_3(imported_48, {
                      username: arg.author.username,
                      src: arg.author.avatar,
                      baseAvatar: arg.author.baseAvatar,
                      alt: arg.author.displayName,
                      size: "sm",
                      halloween: arg.author.halloween,
                    }),
                  }),
                  local &&
                    imported_3("div", {
                      className: local_1707ab2d.threadLine,
                    }),
                ],
              }),
              imported_3("div", {
                className: local_1707ab2d.commentBody,
                children: imported_3(local_db68447a, {
                  author: arg.author,
                  commentId: arg.data.id,
                  text: arg.data.text,
                  spans: arg.data.spans ?? [],
                  attachments: arg.data.attachments ?? [],
                  replyTo: arg.data.replyTo,
                  createdAt: arg.data.createdAt,
                  reactionsCount: arg.data.reactions.total,
                  isReacted: arg.data.reactions.myReaction !== null,
                  size: "sm",
                  onLike:
                    arg.type === "parent" ? arg_2 : () => arg_3(arg.data.id),
                  onReply: () => {
                    if (arg.type === "parent") {
                      return arg_5(
                        arg.id,
                        arg.author.username ?? arg.author.id,
                        arg.author.displayName,
                        arg.author.id,
                      );
                    }
                    return arg_5(
                      arg.id,
                      arg.data.author.username ?? arg.data.author.id,
                      arg.data.author.displayName,
                      arg.data.author.id,
                      arg.data.id,
                    );
                  },
                  onReport: arg_10,
                  onEdit: arg_11,
                  onDelete: arg_12,
                  hideAvatar: true,
                  isWallOwner: arg_15,
                }),
              }),
            ],
          },
          arg.data.id,
        );
      }),
      local &&
        imported_3("div", {
          className: local_1707ab2d.threadItem,
          children: [
            imported_3("div", {
              className: local_1707ab2d.avatarWrapper,
              children: [
                imported_3("div", {
                  className: local_1707ab2d.avatarPlaceholder,
                }),
                local_5 &&
                  imported_3("div", {
                    className: local_1707ab2d.threadLine,
                  }),
              ],
            }),
            imported_3("div", {
              className: local_1707ab2d.commentBody,
              children: imported_3(fn_77e82b07, {
                placeholder: "Написать ответ...",
                replyTo: {
                  id: arg_4.commentId,
                  authorName: arg_4.displayName,
                },
                onCancelReply: arg_6,
                onSubmit: arg_7,
                onVoiceSend: arg_8,
                autoFocus: true,
              }),
            }),
          ],
        }),
      local_5 &&
        !arg_13 &&
        imported_3("button", {
          className: local_1707ab2d.showMoreBtn,
          onClick: () => arg_9(arg.id),
          children: [
            "Показать ещё ",
            arg.stats.replies - local_3.length,
            " ответов",
          ],
        }),
    ],
  });
});
function fn_7472e995({
  itemCount: arg,
  estimatedItemHeight: arg_2,
  overscan: arg_3 = 5,
  getItemKey: arg_4 = (arg) => arg,
}) {
  const local = imported_21(null);
  const [local_2, local_3] = imported(0);
  const [local_4, local_5] = imported(0);
  const local_6 = imported_21(new Map());
  const local_7 = imported_21(new Map());
  const local_8 = imported_21(0);
  if (local_8.current !== arg) {
    local_8.current = arg;
    local_7.current.clear();
  }
  const local_9 = imported_6(
    (arg) => {
      const local = arg_4(arg);
      return local_6.current.get(local) ?? arg_2;
    },
    [arg_4, arg_2],
  );
  const local_10 = imported_6(
    (arg) => {
      if (arg === 0) {
        return 0;
      }
      const local = local_7.current.get(arg);
      if (local !== undefined) {
        return local;
      }
      let local_2 = 0;
      let local_3 = 0;
      for (let local = arg - 1; local >= 0; local--) {
        const local = local_7.current.get(local);
        if (local !== undefined) {
          local_2 = local;
          local_3 = local;
          break;
        }
      }
      for (let local = local_2; local < arg; local++) {
        local_3 += local_9(local);
      }
      local_7.current.set(arg, local_3);
      return local_3;
    },
    [local_9],
  );
  const local_11 = imported_28(() => {
    if (arg === 0) {
      return 0;
    }
    return local_10(arg - 1) + local_9(arg - 1);
  }, [arg, local_10, local_9]);
  const { startIndex: local_12, endIndex: local_13 } = imported_28(() => {
    if (arg === 0 || local_4 === 0) {
      return {
        startIndex: 0,
        endIndex: 0,
      };
    }
    let local = 0;
    let local_2 = arg - 1;
    while (local < local_2) {
      const local = Math.floor((local + local_2) / 2);
      const local_2 = local_10(local);
      const local_3 = local_9(local);
      if (local_2 + local_3 < local_2) {
        local = local + 1;
      } else {
        local_2 = local;
      }
    }
    const local_3 = Math.max(0, local - arg_3);
    let local_4 = local;
    let local_5 = local_10(local) - local_2;
    while (local_4 < arg && local_5 < local_4 + arg_2 * arg_3) {
      local_5 += local_9(local_4);
      local_4++;
    }
    local_4 = Math.min(arg - 1, local_4 + arg_3);
    return {
      startIndex: local_3,
      endIndex: local_4,
    };
  }, [arg, local_2, local_4, local_10, local_9, arg_3, arg_2]);
  const local_14 = imported_28(() => {
    if (arg === 0) {
      return [];
    }
    const local = [];
    for (let local = local_12; local <= local_13; local++) {
      local.push({
        index: local,
        key: arg_4(local),
        start: local_10(local),
        size: local_9(local),
      });
    }
    return local;
  }, [local_12, local_13, arg_4, local_10, local_9, arg]);
  const local_15 = imported_6(
    (arg, arg_2) => {
      if (!arg) {
        return;
      }
      const local = arg_4(arg_2);
      const local_2 = arg.getBoundingClientRect().height;
      if (local_2 <= 0) {
        return;
      }
      const local_3 = local_6.current.get(local);
      if (local_3 === undefined || Math.abs(local_3 - local_2) > 2) {
        local_6.current.set(local, local_2);
        local_7.current.clear();
      }
    },
    [arg_4],
  );
  const local_16 = imported_6(() => {
    if (local.current) {
      local_3(local.current.scrollTop);
    }
  }, []);
  const local_17 = imported_6(
    (arg) => {
      if (local.current) {
        local.current.removeEventListener("scroll", local_16);
      }
      local.current = arg;
      if (arg) {
        local_5(arg.clientHeight);
        local_3(arg.scrollTop);
        arg.addEventListener("scroll", local_16, {
          passive: true,
        });
      }
    },
    [local_16],
  );
  imported_2(() => {
    if (!local.current) {
      return;
    }
    const local = new ResizeObserver((arg) => {
      for (const local of arg) {
        local_5(local.contentRect.height);
      }
    });
    local.observe(local.current);
    return () => local.disconnect();
  }, []);
  imported_2(
    () => () => {
      if (local.current) {
        local.current.removeEventListener("scroll", local_16);
      }
    },
    [local_16],
  );
  return {
    containerRef: local_17,
    virtualItems: local_14,
    totalSize: local_11,
    measureElement: local_15,
  };
}
const local_c3bc53e2 = "yr26_Y1yc1oge";
const local_fdae672d = "yr26_fNjj3XoC";
const local_5b26a5e4 = "yr26_uIpkkXLH";
const local_5c8209d6 = "yr26_Vibskezl";
const local_400e3932 = "yr26_apsLNmq7";
const local_627f6463 = "yr26_89P8-y-5";
const local_fa065e0d = "yr26_46Bi-8R5";
const local_30fe1fea = "yr26_7qBB-NZF";
const local_c3932409 = "yr26_oxl5MNDt";
const local_3f8f6575 = "yr26_noY0i5RF";
const local_83595a1c = "yr26_TToYpBcV";
const local_e5f334bd = {
  comments: local_c3bc53e2,
  sortWrapper: local_fdae672d,
  sortSelect: local_5b26a5e4,
  commentsList: local_5c8209d6,
  commentItem: local_400e3932,
  empty: local_627f6463,
  loadMoreSentinel: local_fa065e0d,
  virtualContainer: local_30fe1fea,
  virtualContent: local_c3932409,
  virtualItem: local_3f8f6575,
  inputWrapper: local_83595a1c,
};
const local_f06debfc_69 = 120;
function fn_ac428428({
  comments: arg,
  hasMore: arg_2,
  isLoadingMore: arg_3,
  onLoadMore: arg_4,
  replyingTo: arg_5,
  flashingCommentId: arg_6,
  loadingRepliesId: arg_7,
  isWallOwner: arg_8,
  onLikeComment: arg_9,
  onLikeReply: arg_10,
  onStartReply: arg_11,
  onCancelReply: arg_12,
  onSubmitReply: arg_13,
  onVoiceSend: arg_14,
  onLoadReplies: arg_15,
  onReport: arg_16,
  onEdit: arg_17,
  onDelete: arg_18,
}) {
  const local = imported_21(false);
  const {
    containerRef: local_2,
    virtualItems: local_3,
    totalSize: local_4,
    measureElement: local_5,
  } = fn_7472e995({
    itemCount: arg.length,
    estimatedItemHeight: local_f06debfc_69,
    overscan: 3,
    getItemKey: (arg) => arg[arg]?.id ?? arg,
  });
  imported_2(() => {
    if (!arg_2 || arg_3 || local_3.length === 0) {
      local.current = false;
      return;
    }
    const local = local_3[local_3.length - 1]?.index ?? 0;
    const local_2 = arg.length - 5;
    if (local >= local_2 && !local.current) {
      local.current = true;
      arg_4();
    }
  }, [local_3, arg.length, arg_2, arg_3, arg_4]);
  imported_2(() => {
    if (!arg_3) {
      local.current = false;
    }
  }, [arg_3]);
  const local_6 = imported_6(
    (arg, arg_2) => {
      local_5(arg, arg_2);
    },
    [local_5],
  );
  return imported_3("div", {
    ref: local_2,
    className: local_e5f334bd.virtualContainer,
    "data-comments-scroll": true,
    children: [
      imported_3("div", {
        className: local_e5f334bd.virtualContent,
        style: {
          height: `${local_4}px`,
        },
        children: local_3.map((arg) => {
          const local = arg[arg.index];
          if (local) {
            return imported_3(
              "div",
              {
                ref: (arg) => local_6(arg, arg.index),
                className: local_e5f334bd.virtualItem,
                style: {
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  transform: `translateY(${arg.start}px)`,
                },
                children: imported_3(local_12419613, {
                  comment: local,
                  onLike: () => arg_9(local.id),
                  onLikeReply: arg_10,
                  replyingTo: arg_5?.commentId === local.id ? arg_5 : null,
                  onStartReply: arg_11,
                  onCancelReply: arg_12,
                  onSubmitReply: arg_13,
                  onVoiceSend: arg_14,
                  onLoadReplies: arg_15,
                  onReport: arg_16,
                  onEdit: arg_17,
                  onDelete: arg_18,
                  isLoadingReplies: arg_7 === local.id,
                  flashingCommentId: arg_6,
                  isWallOwner: arg_8,
                }),
              },
              arg.key,
            );
          }
          return null;
        }),
      }),
      arg_3 &&
        imported_3(fn_64f7df4b, {
          variant: "medium",
        }),
    ],
  });
}
const local_f78bf3ac = "yr26_pVuTUrxJ";
const local_34e9100c = "yr26_8ZWAQ-cO";
const local_a58edfc2 = "yr26_rWOdhV-G";
const local_fad6f529 = "yr26_8mbCBvgI";
const local_324c678d = "yr26_3PiB1r0S";
const local_65ec0e6c = "yr26_iIqvajEE";
const local_e8390c1a = "yr26_zp73o3EH";
const local_24b94ed6 = "yr26_q-HEMy-c";
const local_5ee65319 = "yr26_dTuXqs3G";
const local_c3d46693 = "yr26_51XdjKFw";
const local_1ba8c306 = "yr26_2kNZaU46";
const local_9883d67a = "yr26_6X5wK0Px";
const local_9bab1bec = {
  editCommentModal: local_f78bf3ac,
  form: local_34e9100c,
  header: local_a58edfc2,
  title: local_fad6f529,
  content: local_324c678d,
  editor: local_65ec0e6c,
  actions: local_e8390c1a,
  mediaButtons: local_24b94ed6,
  mediaButton: local_5ee65319,
  submitGroup: local_c3d46693,
  charCount: local_1ba8c306,
  error: local_9883d67a,
};
const local_f06debfc_70 = 2000;
function fn_7d1c885c({
  commentId: arg,
  initialText: arg_2,
  initialSpans: arg_3 = [],
}) {
  const { closeModal: local } = imported_27();
  const local_2 = imported_110((arg) => arg.editComment);
  const local_3 = imported_8((arg) => arg.profile);
  const local_4 = imported_29();
  const {
    text: local_5,
    spans: local_6,
    editorRef: local_7,
    handleChange: local_8,
    insertText: local_9,
  } = imported_102(arg_2, arg_3);
  const [local_10, local_11] = imported(false);
  const local_12 = local_f06debfc_70 - local_5.length;
  const local_13 = local_12 < 0;
  const local_14 = local_5 !== arg_2;
  const local_15 = JSON.stringify(local_6) !== JSON.stringify(arg_3);
  const local_16 = local_14 || local_15;
  const local_17 = imported_6(
    (arg) => {
      local_9(arg.emoji);
    },
    [local_9],
  );
  const local_18 = imported_6(async () => {
    if (!(!local_5.trim() || local_13 || !local_16 || local_10)) {
      local_11(true);
      try {
        await local_2(arg, local_5, local_6);
        local();
      } catch (error) {
        console.error("Failed to update comment:", error);
      } finally {
        local_11(false);
      }
    }
  }, [local_5, local_6, local_13, local_16, local_10, local_2, arg, local]);
  return imported_3(imported_52, {
    frameless: true,
    onClose: local,
    className: local_9bab1bec.editCommentModal,
    children: imported_3("div", {
      className: local_9bab1bec.form,
      children: [
        imported_3("div", {
          className: local_9bab1bec.header,
          children: imported_3("span", {
            className: local_9bab1bec.title,
            children: "Редактирование комментария",
          }),
        }),
        imported_3("div", {
          className: local_9bab1bec.content,
          children: [
            imported_3(imported_48, {
              username: local_3?.username,
              src: local_3?.avatar ?? "",
              baseAvatar: local_3?.baseAvatar,
              size: "sm",
            }),
            imported_3(imported_101, {
              ref: local_7,
              value: local_5,
              spans: local_6,
              onChange: local_8,
              placeholder: "Комментарий...",
              maxLength: local_f06debfc_70,
              autoFocus: true,
              className: local_9bab1bec.editor,
              minHeight: 40,
              maxHeight: 300,
              disableFormatting: true,
            }),
          ],
        }),
        imported_3("div", {
          className: local_9bab1bec.actions,
          children: [
            imported_3("div", {
              className: local_9bab1bec.mediaButtons,
              children:
                !local_4 &&
                imported_3(imported_108, {
                  onEmojiSelect: local_17,
                  buttonClassName: local_9bab1bec.mediaButton,
                }),
            }),
            imported_3("div", {
              className: local_9bab1bec.submitGroup,
              children: [
                local_13 &&
                  imported_3("span", {
                    className: `${local_9bab1bec.charCount} ${local_9bab1bec.error}`,
                    children: local_12,
                  }),
                imported_3(imported_51, {
                  size: "md",
                  variant: "ghost",
                  onClick: () => local(),
                  children: "Отмена",
                }),
                imported_3(imported_51, {
                  size: "md",
                  disabled:
                    !local_5.trim() || local_13 || !local_16 || local_10,
                  onClick: local_18,
                  children: local_10 ? "Сохранение..." : "Сохранить",
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
const local_cd4b3875 = imported_30(() =>
  imported_15(
    () => import("./chunk-e5e262a240a3.js"),
    local_db761d81([35, 1, 2, 6, 3, 7, 24, 25, 36]),
  ).then((arg) => ({
    default: arg.ReportModal,
  })),
);
function fn_2827a7b0({
  comments: arg,
  isLoading: arg_2,
  isLoadingMore: arg_3,
  hasMore: arg_4,
  sort: arg_5,
  onSortChange: arg_6,
  onLikeComment: arg_7,
  onAddComment: arg_8,
  onVoiceSend: arg_9,
  onLoadMore: arg_10,
  isWallOwner: arg_11 = false,
  variant: arg_12 = "modal",
  hideInput: arg_13 = false,
}) {
  const local = imported_29() && arg_12 === "modal";
  const [local_2, local_3] = imported(null);
  const [local_4, local_5] = imported(null);
  const [local_6, local_7] = imported(null);
  const [local_8, local_9] = imported(null);
  const local_10 = imported_21(null);
  const { openModal: local_11 } = imported_27();
  const local_12 = imported_110((arg) => arg.highlightedCommentId);
  const local_13 = imported_110((arg) => arg.clearHighlightedComment);
  const local_14 = imported_110((arg) => arg.loadReplies);
  const local_15 = imported_110((arg) => arg.deleteComment);
  const local_16 = imported_110((arg) => arg.toggleCommentLike);
  fn_c6e473a2({
    sentinelRef: local_10,
    hasMore: arg_4,
    isLoading: arg_3,
    onLoadMore: arg_10,
    rootMargin: "200px",
  });
  imported_2(
    () => () => {
      local_13();
    },
    [local_13],
  );
  imported_2(() => {
    if (!local_12) {
      return;
    }
    let local = false;
    const local_2 = [];
    const local_3 = (arg) => {
      if (local) {
        return;
      }
      const local = document.querySelector(`[data-comment-id="${local_12}"]`);
      if (!local) {
        if (arg > 0) {
          local_2.push(window.setTimeout(() => local_3(arg - 1), 150));
        } else {
          local_13();
        }
        return;
      }
      local.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      local_5(local_12);
      local_13();
      local_2.push(window.setTimeout(() => local_5(null), 900));
    };
    local_3(40);
    return () => {
      local = true;
      local_2.forEach((arg) => clearTimeout(arg));
    };
  }, [local_12, local_13]);
  const local_17 = async (arg, arg_2, arg_3) => {
    if (local_2) {
      await arg_8({
        text: arg,
        spans: arg_2,
        parentId: local_2.commentId,
        replyToUserId: local_2.userId,
        replyToInfo: {
          id: local_2.userId,
          username: local_2.username,
          displayName: local_2.displayName,
        },
        attachments: arg_3,
      });
      local_3(null);
    }
  };
  const local_18 = (arg, arg_2, arg_3, arg_4, arg_5) => {
    local_3({
      commentId: arg,
      username: arg_2,
      displayName: arg_3,
      userId: arg_4,
      replyId: arg_5,
    });
  };
  const local_19 = () => {
    local_3(null);
  };
  const local_20 = imported_6(
    (arg) => {
      local_16(arg);
    },
    [local_16],
  );
  const local_21 = imported_6(
    async (arg) => {
      local_7(arg);
      try {
        await local_14(arg);
      } finally {
        local_7(null);
      }
    },
    [local_14],
  );
  const local_22 = imported_6((arg) => {
    local_9(arg);
  }, []);
  const local_23 = imported_6(
    (arg) => {
      let local = "";
      let local_2 = [];
      for (const local of arg) {
        if (local.id === arg) {
          local = local.text;
          local_2 = local.spans ?? [];
          break;
        }
        const local = local.previewReplies?.find((arg) => arg.id === arg);
        if (local) {
          local = local.text;
          local_2 = local.spans ?? [];
          break;
        }
      }
      local_11(
        imported_3(fn_7d1c885c, {
          commentId: arg,
          initialText: local,
          initialSpans: local_2,
        }),
      );
    },
    [arg, local_11],
  );
  const local_24 = imported_6(
    (arg) => {
      if (confirm("Вы уверены, что хотите удалить этот комментарий?")) {
        local_15(arg);
      }
    },
    [local_15],
  );
  return imported_3("div", {
    className: local_e5f334bd.comments,
    children: [
      imported_3("div", {
        className: local_e5f334bd.sortWrapper,
        children: imported_3("select", {
          value: arg_5,
          onChange: (arg) => arg_6(arg.target.value),
          className: local_e5f334bd.sortSelect,
          children: [
            imported_3("option", {
              value: "new",
              children: "Новые",
            }),
            imported_3("option", {
              value: "old",
              children: "Старые",
            }),
            imported_3("option", {
              value: "popular",
              children: "Популярные",
            }),
          ],
        }),
      }),
      arg_2
        ? imported_3(fn_4392d77d, {
            count: 5,
          })
        : arg.length === 0
          ? imported_3("div", {
              className: local_e5f334bd.empty,
              children: "Нет комментариев",
            })
          : local
            ? imported_3(fn_ac428428, {
                comments: arg,
                hasMore: arg_4,
                isLoadingMore: arg_3,
                onLoadMore: arg_10,
                replyingTo: local_2,
                flashingCommentId: local_4,
                loadingRepliesId: local_6,
                isWallOwner: arg_11,
                onLikeComment: arg_7,
                onLikeReply: local_20,
                onStartReply: local_18,
                onCancelReply: local_19,
                onSubmitReply: local_17,
                onVoiceSend: arg_9,
                onLoadReplies: local_21,
                onReport: local_22,
                onEdit: local_23,
                onDelete: local_24,
              })
            : imported_3("div", {
                className: local_e5f334bd.commentsList,
                children: [
                  arg.map((arg) =>
                    imported_3(
                      "div",
                      {
                        className: local_e5f334bd.commentItem,
                        children: imported_3(local_12419613, {
                          comment: arg,
                          onLike: () => arg_7(arg.id),
                          onLikeReply: local_20,
                          replyingTo:
                            local_2?.commentId === arg.id ? local_2 : null,
                          onStartReply: local_18,
                          onCancelReply: local_19,
                          onSubmitReply: local_17,
                          onVoiceSend: arg_9,
                          onLoadReplies: local_21,
                          onReport: local_22,
                          onEdit: local_23,
                          onDelete: local_24,
                          isLoadingReplies: local_6 === arg.id,
                          flashingCommentId: local_4,
                          isWallOwner: arg_11,
                        }),
                      },
                      arg.id,
                    ),
                  ),
                  arg_4 &&
                    imported_3("div", {
                      ref: local_10,
                      className: local_e5f334bd.loadMoreSentinel,
                      children:
                        arg_3 &&
                        imported_3(fn_64f7df4b, {
                          variant: "medium",
                        }),
                    }),
                ],
              }),
      !arg_13 &&
        imported_3("div", {
          className: local_e5f334bd.inputWrapper,
          children: imported_3(fn_77e82b07, {
            onSubmit: (arg, arg_2, arg_3) =>
              arg_8({
                text: arg,
                spans: arg_2,
                attachments: arg_3,
              }),
            onVoiceSend: arg_9,
          }),
        }),
      local_8 &&
        imported_3(imported_26, {
          fallback: null,
          children: imported_3(local_cd4b3875, {
            targetType: "comment",
            targetId: local_8,
            onClose: () => local_9(null),
          }),
        }),
    ],
  });
}
const local_99853184 = "yr26_MS9j7IYB";
const local_88fb14f2 = "yr26_S9v2xi0g";
const local_68100822 = "yr26_1KL9Hkga";
const local_d8315f55 = "yr26_KYhHiAm0";
const local_bd39b1cd = {
  commentsModal: local_99853184,
  header: local_88fb14f2,
  title: local_68100822,
  content: local_d8315f55,
};
function fn_65967977({ postId: arg, onClose: arg_2 }) {
  const local = imported_21(null);
  const {
    comments: local_2,
    commentsLoading: local_3,
    commentsLoadingMore: local_4,
    commentsHasMore: local_5,
    clearComments: local_6,
    fetchComments: local_7,
    loadMoreComments: local_8,
    toggleCommentLike: local_9,
    addComment: local_10,
  } = imported_110(
    fn_28c24f1b((arg) => ({
      comments: arg.comments,
      commentsLoading: arg.commentsLoading,
      commentsLoadingMore: arg.commentsLoadingMore,
      commentsHasMore: arg.commentsHasMore,
      clearComments: arg.clearComments,
      fetchComments: arg.fetchComments,
      loadMoreComments: arg.loadMoreComments,
      toggleCommentLike: arg.toggleCommentLike,
      addComment: arg.addComment,
    })),
  );
  const { commentsSort: local_11, setCommentsSort: local_12 } = imported_111(
    fn_28c24f1b((arg) => ({
      commentsSort: arg.commentsSort,
      setCommentsSort: arg.setCommentsSort,
    })),
  );
  if (local.current !== arg) {
    local.current = arg;
    local_6();
  }
  imported_2(() => {
    local_7(arg);
  }, [arg, local_7]);
  const local_13 = imported_6(
    (arg) => {
      local_12(arg);
      local_7(arg);
    },
    [local_12, local_7, arg],
  );
  const local_14 = imported_6(() => {
    if (local_5 && !local_4) {
      local_8(arg);
    }
  }, [local_5, local_4, local_8, arg]);
  const local_15 = imported_6(
    (arg) => {
      local_9(arg);
    },
    [local_9],
  );
  const local_16 = imported_6(
    async (arg) => {
      await local_10(arg, arg);
    },
    [local_10, arg],
  );
  const local_17 = imported_6(
    async (arg) => {
      const local = `voice_${Date.now()}.webm`;
      const local_2 = new File([arg], local, {
        type: arg.type || "audio/webm",
      });
      const local_3 = await imported_109.uploadMedia(local_2);
      await local_10(arg, {
        text: "",
        attachments: [
          {
            mediaId: local_3.id,
          },
        ],
      });
    },
    [local_10, arg],
  );
  return imported_3(imported_52, {
    frameless: true,
    onClose: arg_2,
    className: local_bd39b1cd.commentsModal,
    children: [
      imported_3("div", {
        className: local_bd39b1cd.header,
        children: imported_3("span", {
          className: local_bd39b1cd.title,
          children: "Комментарии",
        }),
      }),
      imported_3("div", {
        className: local_bd39b1cd.content,
        "data-comments-modal": true,
        children: imported_3(fn_2827a7b0, {
          comments: local_2,
          isLoading: local_3,
          isLoadingMore: local_4,
          hasMore: local_5,
          sort: local_11,
          onSortChange: local_13,
          onLikeComment: local_15,
          onAddComment: local_16,
          onVoiceSend: local_17,
          onLoadMore: local_14,
        }),
      }),
    ],
  });
}
const local_3493819c = "yr26_fVC3vuFt";
const local_8aed073d = "yr26_KfAoCLr-";
const local_c8e0d2e4 = "yr26_oJiPsuF-";
const local_ee984a8b = "yr26_maokU0Dq";
const local_15e90586 = "yr26_9Xl7WYNi";
const local_1ff205cc = "yr26_crIvgJ3c";
const local_708e1790 = "yr26_VFASYkDD";
const local_64429ba7 = "yr26_X6v4hjqn";
const local_636cd2a8 = "yr26_nfytyLqj";
const local_42e7edc7 = "yr26_ypUx7XBv";
const local_98e2c491 = {
  editPostModal: local_3493819c,
  form: local_8aed073d,
  whatsNew: local_c8e0d2e4,
  editor: local_ee984a8b,
  actions: local_15e90586,
  mediaButtons: local_1ff205cc,
  mediaButton: local_708e1790,
  submitGroup: local_64429ba7,
  charCount: local_636cd2a8,
  error: local_42e7edc7,
};
const local_f06debfc_71 = 5000;
function fn_02b6baa8({
  postId: arg,
  initialText: arg_2,
  initialSpans: arg_3 = [],
}) {
  const { closeModal: local } = imported_27();
  const local_2 = imported_98((arg) => arg.editPost);
  const local_3 = imported_8((arg) => arg.profile);
  const local_4 = imported_29();
  const {
    text: local_5,
    spans: local_6,
    editorRef: local_7,
    handleChange: local_8,
    insertText: local_9,
  } = imported_102(arg_2, arg_3);
  const [local_10, local_11] = imported(false);
  const local_12 = local_f06debfc_71 - local_5.length;
  const local_13 = local_12 < 0;
  const local_14 = local_5 !== arg_2;
  const local_15 = JSON.stringify(local_6) !== JSON.stringify(arg_3);
  const local_16 = local_14 || local_15;
  const local_17 = imported_6(
    (arg) => {
      local_9(arg.emoji);
    },
    [local_9],
  );
  const local_18 = imported_6(async () => {
    if (!(!local_5.trim() || local_13 || !local_16 || local_10)) {
      local_11(true);
      try {
        await local_2(arg, local_5, local_6);
        local();
      } catch (error) {
        console.error("Failed to update post:", error);
      } finally {
        local_11(false);
      }
    }
  }, [local_5, local_6, local_13, local_16, local_10, local_2, arg, local]);
  return imported_3(imported_52, {
    frameless: true,
    onClose: local,
    className: local_98e2c491.editPostModal,
    children: imported_3("div", {
      className: local_98e2c491.form,
      children: [
        imported_3("div", {
          className: local_98e2c491.whatsNew,
          children: [
            imported_3(imported_48, {
              username: local_3?.username,
              src: local_3?.avatar ?? "",
              baseAvatar: local_3?.baseAvatar,
              size: "md",
            }),
            imported_3(imported_101, {
              ref: local_7,
              value: local_5,
              spans: local_6,
              onChange: local_8,
              placeholder: "Что нового?",
              maxLength: local_f06debfc_71,
              autoFocus: true,
              className: local_98e2c491.editor,
              minHeight: 40,
              maxHeight: 400,
            }),
          ],
        }),
        imported_3("div", {
          className: local_98e2c491.actions,
          children: [
            imported_3("div", {
              className: local_98e2c491.mediaButtons,
              children:
                !local_4 &&
                imported_3(imported_108, {
                  onEmojiSelect: local_17,
                  buttonClassName: local_98e2c491.mediaButton,
                }),
            }),
            imported_3("div", {
              className: local_98e2c491.submitGroup,
              children: [
                local_13 &&
                  imported_3("span", {
                    className: `${local_98e2c491.charCount} ${local_98e2c491.error}`,
                    children: local_12,
                  }),
                imported_3(imported_51, {
                  size: "lg",
                  disabled: !local_5.trim() || local_13 || !local_16,
                  loading: local_10,
                  onClick: local_18,
                  children: "Сохранить",
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
const local_110c4696 = "yr26_UPkoDMom";
const local_f0f788de = "yr26_bVREsIPe";
const local_e3022653 = "yr26_HUMoy7dU";
const local_b1d8f242 = "yr26_GaCPsE3d";
const local_39473c90 = "yr26_34gk87By";
const local_5122c2d2 = "yr26_z4jR0CwQ";
const local_eba44d72 = "yr26_653AETNQ";
const local_caf1f0d8 = "yr26_GNjTtmBR";
const local_46a7c825 = "yr26_dDWaACoc";
const local_0e000903 = {
  repostModal: local_110c4696,
  content: local_f0f788de,
  title: local_e3022653,
  inputSection: local_b1d8f242,
  textarea: local_39473c90,
  originalPost: local_5122c2d2,
  postHeader: local_eba44d72,
  postText: local_caf1f0d8,
  actions: local_46a7c825,
};
function fn_1e9ba258({ post: arg, onClose: arg_2, onSuccess: arg_3 }) {
  const [local, local_2] = imported("");
  const [local_3, local_4] = imported(false);
  const local_5 = imported_8((arg) => arg.profile);
  const local_6 = imported_98((arg) => arg.updatePostReposted);
  const local_7 = imported_98((arg) => arg.prependPost);
  const local_8 = imported_85((arg) => arg.posts[arg.id]?.werewolf);
  const local_9 = local_8?.night ? local_8.text : undefined;
  const local_10 = async () => {
    local_4(true);
    try {
      const local = await imported_67.createRepost(
        arg.id,
        local.trim() || undefined,
      );
      local_6(arg.id, true, arg.reposted ? 0 : 1);
      local_7(local);
      if (local_5?.username) {
        imported_67.invalidateWallCache(local_5.username);
      }
      arg_3?.();
      arg_2();
    } catch (error) {
      console.error("Failed to create repost:", error);
    } finally {
      local_4(false);
    }
  };
  return imported_3(imported_52, {
    onClose: arg_2,
    showHeader: false,
    frameless: false,
    className: local_0e000903.repostModal,
    children: imported_3("div", {
      className: local_0e000903.content,
      children: [
        imported_3("h2", {
          className: local_0e000903.title,
          children: "Репост",
        }),
        imported_3("div", {
          className: local_0e000903.inputSection,
          children: [
            local_5 &&
              imported_3(imported_48, {
                username: local_5.username,
                src: local_5.avatar,
                baseAvatar: local_5.baseAvatar,
                alt: local_5.displayName,
                size: "sm",
              }),
            imported_3("textarea", {
              className: local_0e000903.textarea,
              spellcheck: false,
              placeholder: "Добавьте комментарий к репосту...",
              value: local,
              onInput: (arg) => local_2(arg.target.value),
              rows: 3,
            }),
          ],
        }),
        imported_3("div", {
          className: local_0e000903.originalPost,
          children: [
            imported_3("div", {
              className: local_0e000903.postHeader,
              children: [
                imported_3(imported_48, {
                  username: arg.author.username,
                  src: arg.author.avatar ?? "",
                  baseAvatar: arg.author.baseAvatar,
                  alt: arg.author.displayName,
                  size: "xs",
                  halloween: arg.author.halloween,
                }),
                imported_3(fn_7cd1d170, {
                  userId: arg.author.id,
                  halloween: arg.author.halloween,
                  name: arg.author.displayName,
                  verified: arg.author.isVerified,
                  hasNuksta: arg.author.hasNuksta,
                  pin: arg.author.pin,
                  size: "xs",
                  badgesMatchName: true,
                }),
              ],
            }),
            imported_3("div", {
              className: local_0e000903.postText,
              children:
                local_9 !== undefined
                  ? local_9
                  : arg.corrector || arg.redPen
                    ? imported_3(fn_7da75763, {
                        postId: arg.id,
                        authorId: arg.author.id,
                        text: arg.text,
                        spans: arg.spans,
                        initial: arg.corrector,
                        initialRedPen: arg.redPen,
                        selectable: false,
                      })
                    : arg.text,
            }),
          ],
        }),
        imported_3("div", {
          className: local_0e000903.actions,
          children: [
            imported_3(imported_51, {
              variant: "secondary",
              onClick: (arg) => {
                arg.stopPropagation();
                arg_2();
              },
              disabled: local_3,
              children: "Отмена",
            }),
            imported_3(imported_51, {
              variant: "primary",
              onClick: (arg) => {
                arg.stopPropagation();
                local_10();
              },
              disabled: local_3,
              children: local_3 ? "Репост..." : "Репостнуть",
            }),
          ],
        }),
      ],
    }),
  });
}
function fn_8ac78f2e(arg) {
  if (arg.length > 8) {
    return `${arg.slice(0, 8)}…`;
  }
  return arg;
}
const local_f06debfc_72 = 2;
const local_fd9c24b5 = new RegExp(
  `[\\p{Mn}\\p{Me}]{${local_f06debfc_72 + 1}}`,
  "u",
);
const local_d6ab6d03 = /[\p{Mn}\p{Me}]+/gu;
const local_987c2f23 = (arg, arg_2 = local_f06debfc_72) => {
  if (!arg || !local_fd9c24b5.test(arg)) {
    return arg;
  }
  return arg.replace(local_d6ab6d03, (arg) => {
    const local = Array.from(arg);
    if (local.length > arg_2) {
      return local.slice(0, arg_2).join("");
    }
    return arg;
  });
};
function fn_0b549f07(arg, arg_2) {
  const local = arg.chat_type !== 0;
  const local_2 = fn_e27e6d38(arg);
  const local_3 = !local && arg.other_user_deleted === true;
  const local_4 = arg.other_user_id ?? arg.chat_id;
  const local_5 = fn_a5e24aef(arg.avatar);
  const local_6 = {
    id: local_4,
    name: local_2
      ? "ИТД"
      : local_3
        ? "Удалённый аккаунт"
        : local_987c2f23(arg.title ?? "", 8) ||
          (local ? "Группа" : fn_8ac78f2e(local_4)),
    username: local_4,
    avatar: local_2 ? local_913c7e94 : local_3 ? undefined : local_5.avatar,
    avatarEmoji: local_2
      ? undefined
      : local_3
        ? "👤"
        : (local_5.avatarEmoji ?? (local_5.avatar && local ? "👥" : undefined)),
    deleted: local_3,
    verified: false,
    online:
      !local_2 && !local && !local_3 && arg.other_user_id
        ? arg_2.has(arg.other_user_id)
        : false,
  };
  return {
    id: arg.chat_id,
    user: local_6,
    isGroup: local,
    lastMessage: arg.last_message
      ? {
          text: local_987c2f23(
            arg.last_message.text ??
              fn_c7013472(
                arg.last_message.attachment_kind,
                arg.last_message.attachment_count,
                arg.last_message.attachment_filename,
              ) ??
              "",
            8,
          ),
          createdAt: arg.last_message.at ?? "",
          isOutgoing: false,
          isRead: false,
          isPending: arg.last_message.id.startsWith("tmp_"),
        }
      : undefined,
    markedUnread: arg.marked_unread,
    isRequest: arg.is_request,
    unreadCount: arg.unread_count,
    isPinned: arg.is_pinned,
    isMuted: arg.is_muted,
  };
}
const local_a1e12a9e_57 = new Map();
const local_a1e12a9e_58 = new Map();
const local_a1e12a9e_59 = new Map();
symbol_025(() => {
  local_a1e12a9e_57.clear();
  local_a1e12a9e_58.clear();
  local_a1e12a9e_59.clear();
});
function fn_2637497e(arg) {
  local_a1e12a9e_57.set(arg.id, arg);
  local_a1e12a9e_58.delete(arg.id);
}
const local_9d01cb12 = [
  [0, 0, 96, 28],
  [96, 0, 107, 52],
  [203, 0, 107, 107],
  [310, 0, 109, 105],
  [419, 0, 170, 114],
  [589, 0, 168, 102],
  [757, 0, 177, 93],
  [934, 0, 165, 105],
  [1099, 0, 170, 111],
  [1269, 0, 176, 123],
  [1445, 0, 141, 148],
  [1586, 0, 115, 157],
  [1701, 0, 144, 112],
  [1845, 0, 135, 114],
  [1980, 0, 136, 129],
  [2116, 0, 131, 114],
];
const local_f06debfc_73 = 2247;
const local_f06debfc_74 = 157;
const local_a7ee6c81 = [
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  [0, 673, 329],
  [1, 666, 304],
  [1, 666, 306],
  [1, 666, 306],
  [1, 666, 306],
  [1, 666, 306],
  [1, 666, 306],
  [1, 666, 306],
  [1, 666, 306],
  [1, 666, 306],
  [1, 666, 306],
  [1, 666, 306],
  [1, 666, 306],
  [1, 666, 306],
  [1, 666, 306],
  [1, 666, 306],
  [1, 666, 306],
  [1, 666, 306],
  [1, 666, 306],
  [1, 666, 306],
  [1, 666, 306],
  [1, 666, 306],
  [1, 666, 303],
  [2, 648, 252],
  [2, 651, 253],
  [2, 651, 253],
  [2, 651, 253],
  [2, 651, 253],
  [2, 651, 253],
  [2, 651, 253],
  [2, 651, 253],
  [2, 651, 253],
  [2, 651, 253],
  [2, 651, 253],
  [2, 651, 253],
  [2, 651, 253],
  [2, 651, 253],
  [2, 651, 253],
  [2, 651, 253],
  [2, 651, 253],
  [2, 649, 253],
  [3, 636, 259],
  [3, 639, 258],
  [3, 639, 258],
  [3, 639, 258],
  [3, 639, 258],
  [3, 639, 258],
  [3, 639, 258],
  [3, 639, 258],
  [3, 639, 258],
  [3, 639, 258],
  [3, 639, 258],
  [3, 639, 258],
  [3, 639, 258],
  [3, 639, 258],
  [3, 639, 258],
  [3, 639, 258],
  [3, 639, 258],
  [3, 639, 258],
  [3, 639, 258],
  [3, 639, 258],
  [3, 637, 255],
  [3, 635, 259],
  [4, 627, 287],
  [5, 615, 316],
  [6, 612, 320],
  [6, 612, 320],
  [7, 615, 320],
  [7, 615, 320],
  [6, 612, 320],
  [6, 612, 320],
  [7, 615, 322],
  [7, 615, 327],
  [8, 617, 330],
  [9, 605, 334],
  [10, 628, 357],
  [11, 632, 393],
  [12, 617, 530],
  [13, 626, 575],
  [14, 623, 638],
  [15, 628, 717],
  [14, 623, 811],
  [15, 629, 922],
  [14, 623, 1052],
  [15, 629, 1202],
  [14, 623, 1373],
  [15, 629, 1567],
  [14, 624, 1785],
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
];
const local_2cae01a0 = local_a7ee6c81.length;
const local_9308d9b8 = 370 / 1080;
const local_f06debfc_75 = 605;
const local_f06debfc_76 = 40;
const local_16468f59_2 = {
  s: 14,
  x: 623,
};
const local_16468f59_3 = {
  s: 15,
  x: 629,
};
function fn_b267a7cf(arg, arg_2) {
  const local = (arg + arg_2 + 200) / local_9308d9b8;
  const local_2 = local_a7ee6c81.slice();
  let local_3 = 1785;
  let local_4 = 218;
  let local_5 = true;
  for (
    let local = 98;
    local < local_2cae01a0 &&
    ((local_4 += 18), (local_3 += local_4), !(local_3 > local));
    local++
  ) {
    const local = local_5 ? local_16468f59_3 : local_16468f59_2;
    local_2[local] = [local.s, local.x, local_3];
    local_5 = !local_5;
  }
  return local_2;
}
function symbol_003({ placement: arg = "subscription" }) {
  const local = imported_21(null);
  const local_2 = imported_21(null);
  const local_3 = imported_21({
    f: 0,
    ts: 0,
    tl: local_a7ee6c81.slice(),
    xOff: 0,
    yOff: 0,
    centerX: null,
  });
  imported_2(() => {
    const local = local_2.current;
    const local_2 = local.current;
    if (!local || !local_2) {
      return;
    }
    const local_3 = window.matchMedia("(prefers-reduced-motion: reduce)");
    let local_4 = local_3.matches;
    const local_5 =
      arg === "dialog"
        ? local_2.closest('[role="alertdialog"]')
        : local_2.parentElement;
    function fn() {
      const local = window.innerHeight;
      const local_2 = window.innerWidth;
      let local_3;
      let local_4;
      if (local_5) {
        const local = local_5.getBoundingClientRect();
        local_3 = local.top;
        local_4 = local.left + (local.width - 370) / 2;
        local_3.current.centerX =
          arg === "dialog" ? local.left + local.width / 2 : null;
      } else {
        local_3 = (local - 900) / 2;
        local_4 = (local_2 - 370) / 2;
        local_3.current.centerX = arg === "dialog" ? local_2 / 2 : null;
      }
      const local_5 = local_2 <= 1173;
      const local_6 = arg === "subscription" && local_5 ? 60 : 0;
      local_3.current.yOff = 357 * local_9308d9b8 - local_3 + local_6;
      const local_7 = 260;
      local_3.current.xOff =
        local_f06debfc_75 * local_9308d9b8 - local_4 - local_7;
      local_3.current.tl = fn_b267a7cf(local, local_3.current.yOff);
      if (arg === "subscription" && local_4) {
        local.style.visibility = "hidden";
      }
      if (arg === "dialog" && local_4) {
        const [local, , local_2, local_3] = local_9d01cb12[2];
        const local_4 = (local_2 * local_9308d9b8 + 0.5) | 0;
        const local_5 = (local_3 * local_9308d9b8 + 0.5) | 0;
        const local_6 = (local_3.current.centerX - local_4 / 2 + 0.5) | 0;
        const local_7 = (local_3 - local_5 + 0.5) | 0;
        local.style.cssText = `position:absolute;top:0;left:0;visibility:visible;width:${local_4}px;height:${local_5}px;background-image:url(/assets/nuksta/nuksta-chechik-sprite.png);background-repeat:no-repeat;image-rendering:pixelated;background-position:${-((local * local_9308d9b8 + 0.5) | 0)}px 0px;background-size:${(local_f06debfc_73 * local_9308d9b8 + 0.5) | 0}px ${(local_f06debfc_74 * local_9308d9b8 + 0.5) | 0}px;transform:translate(${local_6}px,${local_7}px)`;
      }
    }
    const local_6 = setTimeout(fn, 260);
    let local_7;
    const local_8 = () => {
      clearTimeout(local_7);
      local_7 = setTimeout(fn, 150);
    };
    window.addEventListener("resize", local_8);
    let local_9 = null;
    const local_10 = (arg) => {
      if (arg.target === local_5) {
        fn();
      }
    };
    local_5?.addEventListener("animationend", local_10);
    local_9 =
      local_5 && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(fn)
        : null;
    local_5 && local_9?.observe(local_5);
    let local_11;
    function fn_2(arg) {
      const local = local_3.current;
      if (arg - local.ts >= local_f06debfc_76) {
        const local = local.tl[local.f];
        if (!local) {
          local.style.visibility = "hidden";
        } else {
          const [local, local_2, local_3] = local;
          const [local_4, , local_5, local_6] = local_9d01cb12[local];
          const local_7 = (local_5 * local_9308d9b8 + 0.5) | 0;
          const local_8 = (local_6 * local_9308d9b8 + 0.5) | 0;
          const local_9 =
            local.centerX === null
              ? (local_2 * local_9308d9b8 - local.xOff + 0.5) | 0
              : (local.centerX - local_7 / 2 + 0.5) | 0;
          local.style.cssText = `position:absolute;top:0;left:0;visibility:visible;width:${local_7}px;height:${local_8}px;background-image:url(/assets/nuksta/nuksta-chechik-sprite.png);background-repeat:no-repeat;image-rendering:pixelated;will-change:transform;background-position:${-((local_4 * local_9308d9b8 + 0.5) | 0)}px 0px;background-size:${(local_f06debfc_73 * local_9308d9b8 + 0.5) | 0}px ${(local_f06debfc_74 * local_9308d9b8 + 0.5) | 0}px;transform:translate(${local_9}px,${(local_3 * local_9308d9b8 - local.yOff + 0.5) | 0}px)`;
        }
        local.f = (local.f + 1) % local_2cae01a0;
        local.ts = arg;
      }
      local_11 = requestAnimationFrame(fn_2);
    }
    if (!local_4) {
      local_11 = requestAnimationFrame(fn_2);
    }
    const local_12 = () => {
      local_4 = local_3.matches;
      if (local_11 !== undefined) {
        cancelAnimationFrame(local_11);
      }
      fn();
      if (!local_4) {
        local_11 = requestAnimationFrame(fn_2);
      }
    };
    local_3.addEventListener?.("change", local_12);
    return () => {
      if (local_11 !== undefined) {
        cancelAnimationFrame(local_11);
      }
      clearTimeout(local_6);
      clearTimeout(local_7);
      window.removeEventListener("resize", local_8);
      local_5?.removeEventListener("animationend", local_10);
      local_9?.disconnect();
      local_3.removeEventListener?.("change", local_12);
    };
  }, [arg]);
  return imported_3(imported_23, {
    children: [
      imported_3("div", {
        ref: local,
        style: {
          position: "absolute",
          top: 0,
          left: 0,
          width: 0,
          height: 0,
          pointerEvents: "none",
        },
      }),
      imported_22(
        imported_3("div", {
          "aria-hidden": "true",
          style: {
            position: "fixed",
            inset: 0,
            pointerEvents: "none",
            zIndex: 99999,
            overflow: "hidden",
          },
          children: imported_3("div", {
            ref: local_2,
            style: {
              position: "absolute",
              backgroundImage: "url(/assets/nuksta/nuksta-chechik-sprite.png)",
              backgroundRepeat: "no-repeat",
              imageRendering: "pixelated",
              willChange: "transform",
            },
          }),
        }),
        document.body,
      ),
    ],
  });
}
const local_8e04eaef = "yr26_pFmfe2Lc";
const local_b024b92c = "yr26_3T1by6-w";
const local_cd0bda3f = {
  dialog: local_8e04eaef,
  illustration: local_b024b92c,
};
function fn_c89da09d({ onSubscribe: arg, onDismiss: arg_2 }) {
  return imported_3(symbol_029, {
    dialogClassName: local_cd0bda3f.dialog,
    stackActions: true,
    decoration: imported_3(symbol_003, {
      placement: "dialog",
    }),
    title: imported_3(imported_23, {
      children: ["Ну кста…", imported_3("br", {}), "мы уже переписываемся"],
    }),
    illustration: imported_3("picture", {
      children: [
        imported_3("source", {
          media: "(prefers-reduced-motion: reduce)",
          srcSet: "../assets/subscription-required-still.webp",
        }),
        imported_3("img", {
          className: local_cd0bda3f.illustration,
          src: "../assets/subscription-required.webp",
          alt: "",
          width: 400,
          height: 290,
          decoding: "async",
          draggable: false,
        }),
      ],
    }),
    message: imported_3(imported_23, {
      children:
        "Сейчас отправлять сообщения могут наши самые близкие пользователи, которые поддержали ИТД и оформили подписку «ИТД НУКСТА».",
    }),
    onDismiss: arg_2,
    actions: [
      {
        label: "Не сейчас",
        role: "cancel",
        onClick: arg_2,
      },
      {
        label: "Оформить подписку",
        onClick: arg,
      },
    ],
  });
}
const local_19a0ed90 = "yr26_6BbdUhIs";
const local_cbfa1e70 = "yr26_VNWUnph5";
const local_0ae37ca9 = "yr26_prmaQ7rb";
const local_eb1fc615 = "yr26_GNhhszIM";
const local_ff7c259f = "yr26_MCmXSB21";
const local_04e86bd6 = "yr26_sQd9xTvN";
const local_7bf95a2f = "yr26_7EyiOSyI";
const local_8e3be87b = "yr26_bKaK7LLf";
const local_a8c17f2d = "yr26_4QlvhFFw";
const local_8246cd54 = "yr26_lI7j--Ed";
const local_70e2a7c2 = "yr26_25Zqv3Kq";
const local_b7b22300 = "yr26_QGEYgh2-";
const local_3fd905b9 = "yr26_Lh0ps6D8";
const local_315f2c99 = "yr26_8lz7TlNn";
const local_59d2af39 = "yr26_9W7YP-dm";
const local_a1e7a58f = "yr26_W1ULSZnZ";
const local_174b45d5 = "yr26_wFblL7ja";
const local_d32d8d29 = "yr26_J0vXFlzq";
const local_94929ca8 = "yr26_V8n6kQSg";
const local_274214b0 = "yr26_sfa3oAmy";
const local_7157fb11 = "yr26_6BsLZE4r";
const local_d51d8686 = "yr26_ksJtQUFI";
const local_43fcfe0f = "yr26_-3s8n2Oo";
const local_2440a181 = "yr26_MxE2gLob";
const local_3af2afcf = "yr26_r0YuIEmZ";
const local_5b10f6c4 = "yr26_sA2e7c9B";
const local_b7a7d55c = "yr26_pKMxVzZ7";
const local_4d3ee6f3 = {
  shareModal: local_19a0ed90,
  content: local_cbfa1e70,
  header: local_0ae37ca9,
  headerCentered: local_eb1fc615,
  close: local_ff7c259f,
  title: local_04e86bd6,
  body: local_7bf95a2f,
  search: local_8e3be87b,
  searchInput: local_a8c17f2d,
  chatsRow: local_8246cd54,
  actionsRow: local_70e2a7c2,
  sendRow: local_b7b22300,
  messageInput: local_3fd905b9,
  sendBtn: local_315f2c99,
  tile: local_59d2af39,
  skeletonTile: local_a1e7a58f,
  skeleton: local_174b45d5,
  skeletonAvatar: local_d32d8d29,
  skeletonLabel: local_94929ca8,
  avatar: local_274214b0,
  avatarEmoji: local_7157fb11,
  avatarWrap: local_d51d8686,
  checkBadge: local_43fcfe0f,
  repostBtn: local_2440a181,
  copyBtn: local_3af2afcf,
  tileLabel: local_5b10f6c4,
  failure: local_b7a7d55c,
};
const local_a1e12a9e_60 = new Set();
function fn_97ef095a({
  post: arg,
  onClose: arg_2,
  onRepost: arg_3,
  onCopyLink: arg_4,
}) {
  const local = local_3f76ebfb((arg) => arg.chats);
  const local_2 = local_3f76ebfb((arg) => arg.chatsStatus);
  const [local_3, local_4] = imported("");
  const [local_5, local_6] = imported(new Set());
  const [local_7, local_8] = imported("");
  const [local_9, local_10] = imported(false);
  const [local_11, local_12] = imported("");
  const [local_13, local_14] = imported(null);
  const local_15 = imported_33();
  const local_16 = imported_21(false);
  const local_17 = imported_21(true);
  const local_18 = imported_21(new Map());
  imported_2(() => {
    local_17.current = true;
    return () => {
      local_17.current = false;
    };
  }, []);
  imported_2(() => {
    const local = symbol_013();
    return fn_f5b4f06f_3(() => {
      if (local_17.current && symbol_010(local)) {
        local_14("notice");
      }
    });
  }, []);
  const local_19 = imported_29();
  imported_2(() => {
    if (local_3f76ebfb.getState().chats.length === 0) {
      local_3f76ebfb.getState().loadChats();
    }
  }, []);
  const local_20 = imported_28(() => {
    const local = local
      .filter((arg) => !fn_e27e6d38(arg) && arg.other_user_deleted !== true)
      .map((arg) => fn_0b549f07(arg, local_a1e12a9e_60));
    if (!local_3.trim()) {
      return local;
    }
    const local_2 = local_3.trim().toLowerCase();
    return local.filter((arg) => arg.user.name.toLowerCase().includes(local_2));
  }, [local, local_3]);
  const local_21 =
    local_20.length === 0 && local_2 !== "ready" && local_2 !== "error";
  const local_22 = (arg) => {
    if (!local_16.current) {
      local_6((arg) => {
        const local = new Set(arg);
        if (local.has(arg)) {
          local.delete(arg);
        } else {
          local.add(arg);
        }
        return local;
      });
    }
  };
  const local_23 = async () => {
    if (local_5.size === 0 || local_16.current) {
      return;
    }
    if (
      local_15?.subscription?.isActive === false &&
      local.some(
        (arg) =>
          local_5.has(arg.chat_id) &&
          arg.chat_type === 0 &&
          arg.other_user_id &&
          arg.other_user_id !== local_15.id,
      )
    ) {
      local_14("notice");
      return;
    }
    local_16.current = true;
    local_10(true);
    local_12("");
    const local = symbol_013();
    fn_2637497e(arg);
    const local_2 = local_7.trim();
    const local_3 = [
      {
        type: "post",
        post_id: arg.id,
      },
    ];
    const local_4 = local_3f76ebfb.getState().sendMessage;
    const local_5 = new Set(local_5);
    let local_6 = 0;
    try {
      for (const local of local_5) {
        if (!symbol_010(local)) {
          return;
        }
        let local = local_18.current.get(local);
        if (!local || local.text !== local_2) {
          local = {
            text: local_2,
            id: fn_4c2acfa0(),
          };
          local_18.current.set(local, local);
        }
        let local_2 = false;
        try {
          local_2 = await local_4(
            local,
            local_2,
            null,
            undefined,
            local_3,
            local.id,
          );
        } catch {}
        if (!symbol_010(local)) {
          return;
        }
        if (local_2) {
          local_5.delete(local);
          local_18.current.delete(local);
          local_6++;
          if (local_17.current) {
            local_6(new Set(local_5));
          }
        }
      }
      if (!local_17.current || !symbol_010(local)) {
        return;
      }
      if (local_5.size) {
        local_12(
          local_6
            ? "Часть сообщений отправлена. Остальным отправить не удалось. Можно повторить"
            : "Не удалось отправить. Выбранные чаты и текст сохранены",
        );
      } else {
        imported_14.success("Отправлено");
        arg_2();
      }
    } finally {
      local_16.current = false;
      if (local_17.current && symbol_010(local)) {
        local_10(false);
      }
    }
  };
  return imported_3(imported_23, {
    children: [
      imported_3(imported_52, {
        onClose: arg_2,
        showHeader: false,
        frameless: false,
        className: local_4d3ee6f3.shareModal,
        children: imported_3("div", {
          className: local_4d3ee6f3.content,
          role: "dialog",
          "aria-modal": "true",
          "aria-label": "Поделиться",
          children: [
            imported_3("div", {
              className: `${local_4d3ee6f3.header} ${local_19 ? local_4d3ee6f3.headerCentered : ""}`,
              children: [
                imported_3("span", {
                  className: local_4d3ee6f3.title,
                  children: "Поделиться",
                }),
                imported_3("button", {
                  type: "button",
                  className: local_4d3ee6f3.close,
                  onClick: arg_2,
                  "aria-label": "Закрыть",
                  children: imported_3(imported_63, {
                    size: 20,
                  }),
                }),
              ],
            }),
            imported_3("div", {
              className: local_4d3ee6f3.body,
              children: [
                imported_3("label", {
                  className: local_4d3ee6f3.search,
                  children: [
                    imported_3(local_e33d719c, {
                      size: 24,
                    }),
                    imported_3("input", {
                      className: local_4d3ee6f3.searchInput,
                      type: "text",
                      placeholder: "Поиск",
                      value: local_3,
                      onInput: (arg) => local_4(arg.currentTarget.value),
                    }),
                  ],
                }),
                imported_3("div", {
                  className: local_4d3ee6f3.chatsRow,
                  children: local_21
                    ? Array.from({
                        length: 5,
                      }).map((arg, arg_2) =>
                        imported_3(
                          "div",
                          {
                            className: local_4d3ee6f3.skeletonTile,
                            "aria-hidden": "true",
                            children: [
                              imported_3("span", {
                                className: `${local_4d3ee6f3.skeleton} ${local_4d3ee6f3.skeletonAvatar}`,
                              }),
                              imported_3("span", {
                                className: `${local_4d3ee6f3.skeleton} ${local_4d3ee6f3.skeletonLabel}`,
                              }),
                            ],
                          },
                          `sk-${arg_2}`,
                        ),
                      )
                    : local_20.map((arg) => {
                        const local = local_5.has(arg.id);
                        return imported_3(
                          "button",
                          {
                            type: "button",
                            className: local_4d3ee6f3.tile,
                            disabled: local_9,
                            "aria-pressed": local,
                            onClick: () => local_22(arg.id),
                            children: [
                              imported_3("span", {
                                className: local_4d3ee6f3.avatarWrap,
                                children: [
                                  imported_3("span", {
                                    className: local_4d3ee6f3.avatar,
                                    children: arg.user.avatar
                                      ? imported_3("img", {
                                          src: arg.user.avatar,
                                          alt: "",
                                        })
                                      : imported_3("span", {
                                          className: local_4d3ee6f3.avatarEmoji,
                                          children:
                                            arg.user.avatarEmoji ??
                                            arg.user.name
                                              .slice(0, 1)
                                              .toUpperCase(),
                                        }),
                                  }),
                                  local &&
                                    imported_3("span", {
                                      className: local_4d3ee6f3.checkBadge,
                                      children: imported_3("svg", {
                                        width: "10",
                                        height: "10",
                                        viewBox: "0 0 10 10",
                                        fill: "none",
                                        "aria-hidden": "true",
                                        children: imported_3("path", {
                                          stroke: "currentColor",
                                          strokeLinecap: "round",
                                          strokeLinejoin: "round",
                                          strokeWidth: "2",
                                          d: "M8 3 3.9 7 2 5.2",
                                        }),
                                      }),
                                    }),
                                ],
                              }),
                              imported_3("span", {
                                className: local_4d3ee6f3.tileLabel,
                                children: arg.user.name,
                              }),
                            ],
                          },
                          arg.id,
                        );
                      }),
                }),
                local_5.size > 0
                  ? imported_3("div", {
                      className: local_4d3ee6f3.sendRow,
                      children: [
                        imported_3("textarea", {
                          className: local_4d3ee6f3.messageInput,
                          spellcheck: false,
                          placeholder: "Напишите сообщение",
                          value: local_7,
                          disabled: local_9,
                          maxLength: 4096,
                          onInput: (arg) => local_8(arg.currentTarget.value),
                          onKeyDown: (arg) => {
                            if (arg.key === "Enter" && !arg.shiftKey) {
                              arg.preventDefault();
                              local_23();
                            }
                          },
                          autoFocus: true,
                        }),
                        imported_3(imported_51, {
                          variant: "primary",
                          size: "lg",
                          loading: local_9,
                          className: local_4d3ee6f3.sendBtn,
                          onClick: local_23,
                          children: "Отправить",
                        }),
                      ],
                    })
                  : imported_3("div", {
                      className: local_4d3ee6f3.actionsRow,
                      children: [
                        imported_3("button", {
                          type: "button",
                          className: local_4d3ee6f3.tile,
                          onClick: arg_3,
                          children: [
                            imported_3("span", {
                              className: `${local_4d3ee6f3.avatar} ${local_4d3ee6f3.repostBtn}`,
                              children: imported_3(imported_46, {
                                size: 26,
                              }),
                            }),
                            imported_3("span", {
                              className: local_4d3ee6f3.tileLabel,
                              children: "Репост",
                            }),
                          ],
                        }),
                        imported_3("button", {
                          type: "button",
                          className: local_4d3ee6f3.tile,
                          onClick: arg_4,
                          children: [
                            imported_3("span", {
                              className: `${local_4d3ee6f3.avatar} ${local_4d3ee6f3.copyBtn}`,
                              children: imported_3(imported_99, {
                                size: 24,
                              }),
                            }),
                            imported_3("span", {
                              className: local_4d3ee6f3.tileLabel,
                              children: "Копировать ссылку",
                            }),
                          ],
                        }),
                      ],
                    }),
                local_11 &&
                  imported_3("p", {
                    className: local_4d3ee6f3.failure,
                    role: "alert",
                    children: local_11,
                  }),
              ],
            }),
          ],
        }),
      }),
      local_13 === "notice" &&
        imported_3(fn_c89da09d, {
          onDismiss: () => local_14(null),
          onSubscribe: () => local_14("purchase"),
        }),
      local_13 === "purchase" &&
        imported_3(imported_26, {
          fallback: null,
          children: imported_3(local_f1050464, {
            isOpen: true,
            onClose: () => local_14(null),
          }),
        }),
    ],
  });
}
const local_cd4b3875_2 = imported_30(() =>
  imported_15(
    () => import("./chunk-e5e262a240a3.js"),
    local_db761d81([35, 1, 2, 6, 3, 7, 24, 25, 36]),
  ).then((arg) => ({
    default: arg.ReportModal,
  })),
);
function fn_4736897d(arg, arg_2) {
  const { openModal: local, closeModal: local_2, onDelete: local_3 } = arg_2;
  const local_4 = imported_29();
  const local_5 = imported_98((arg) => arg.deletePost);
  const local_6 = imported_98((arg) => arg.updatePostLike);
  const local_7 = imported_98((arg) => arg.beginLikeMutation);
  const local_8 = imported_98((arg) => arg.endLikeMutation);
  const local_9 = imported_98((arg) => arg.updatePollVote);
  const local_10 = imported_98((arg) => arg.updatePollData);
  const local_11 = fn_61d7292b(arg);
  const local_12 = local_11.myReaction !== null;
  const local_13 = local_11.likesTotal;
  const local_14 = imported_28(
    () => fn_65dff5a1(arg.attachments),
    [arg.attachments],
  );
  const local_15 = imported_6(async () => {
    const local = local_12;
    const local_2 = local ? -1 : 1;
    local_6(arg.id, local ? null : "love", local_2);
    local_7(arg.id);
    try {
      const local = local
        ? await imported_67.unlikePost(arg.id)
        : await imported_67.likePost(arg.id);
      local_8(arg.id, local?.likesCount);
    } catch (error) {
      local_6(arg.id, local ? "love" : null, -local_2);
      local_8(arg.id);
      console.error("Failed to toggle like:", error);
    }
  }, [arg.id, local_12, local_6, local_7, local_8]);
  const local_16 = imported_6(() => {
    if (!local_12) {
      local_15();
    }
  }, [local_12, local_15]);
  const local_17 = imported_6(
    (arg) => {
      const local = arg.author.username ?? arg.author.id;
      const local_2 = `${window.location.origin}/@${local}/post/${arg}`;
      navigator.clipboard.writeText(local_2);
      imported_14.success("Ссылка скопирована");
    },
    [arg.author.username, arg.author.id],
  );
  const local_18 = imported_6(
    (arg) => {
      local(
        imported_3(local_cd4b3875_2, {
          targetType: "post",
          targetId: arg,
          onClose: local_2,
        }),
      );
    },
    [local, local_2],
  );
  const local_19 = imported_6(
    (arg) => {
      local(
        imported_3(fn_02b6baa8, {
          postId: arg.id,
          initialText: arg.text ?? "",
          initialSpans: arg.spans ?? [],
        }),
      );
    },
    [local, arg.id, arg.text, arg.spans],
  );
  const local_20 = imported_6(
    async (arg) => {
      if (confirm("Вы уверены, что хотите удалить этот пост?")) {
        try {
          await local_5(arg);
          local_3?.(arg);
        } catch (error) {
          console.error("Failed to delete post:", error);
        }
      }
    },
    [local_5, local_3],
  );
  const local_21 = imported_6(() => {
    if (local_4) {
      local(
        imported_3(fn_65967977, {
          postId: arg.id,
          onClose: local_2,
        }),
      );
    } else {
      const local = arg.author.username ?? arg.author.id;
      imported_36(`/@${local}/post/${arg.id}`);
    }
  }, [arg.author.username, arg.author.id, arg.id, local_4, local, local_2]);
  const local_22 = imported_6(() => {
    local(
      imported_3(fn_1e9ba258, {
        post: arg,
        onClose: local_2,
      }),
    );
  }, [local, local_2, arg]);
  const local_23 = imported_6(() => {
    local(
      imported_3(fn_97ef095a, {
        post: arg,
        onClose: local_2,
        onRepost: () => {
          local_2();
          local_22();
        },
        onCopyLink: () => {
          local_2();
          local_17(arg.id);
        },
      }),
    );
  }, [local, local_2, arg, local_22, local_17]);
  const local_24 = imported_6(
    async (arg) => {
      const local = local_14?.myVote ?? null;
      local_9(arg.id, arg, local);
      try {
        const local = await imported_67.votePoll(arg.id, [arg]);
        if (local) {
          local_10(arg.id, local);
          return local;
        }
      } catch (error) {
        console.error("[Poll] Failed to vote:", error);
        if (local) {
          local_9(arg.id, local, arg);
        }
      }
      return null;
    },
    [arg.id, local_14?.myVote, local_9, local_10],
  );
  const local_25 = imported_6(
    async (arg) => {
      try {
        const local = await imported_67.votePoll(arg.id, arg);
        if (local) {
          local_10(arg.id, local);
          return local;
        }
      } catch (error) {
        console.error("[Poll] Failed to vote multiple:", error);
      }
      return null;
    },
    [arg.id, local_10],
  );
  return {
    liked: local_12,
    totalLikes: local_13,
    handleLike: local_15,
    handleDoubleTap: local_16,
    handleComment: local_21,
    handleRepost: local_22,
    handleShare: local_23,
    handleReport: local_18,
    handleEdit: local_19,
    handleDelete: local_20,
    handleCopyLink: local_17,
    handlePollVote: local_24,
    handlePollVoteMultiple: local_25,
  };
}
function fn_312f28f6(arg) {
  const local = imported_6(() => {
    imported_98.getState().updatePostLike(arg, "love", 1);
  }, [arg]);
  const local_2 = imported_6(() => {
    const { postStatsCache: local, applyStatsUpdates: local_2 } =
      imported_98.getState();
    const local_3 = local[arg];
    if (local_3) {
      local_2([
        {
          id: arg,
          likesCount: local_3.likesTotal,
          commentsCount: local_3.commentsCount + 1,
          repostsCount: local_3.repostsCount,
          viewsCount: local_3.viewsCount,
          dominantEmoji: local_3.dominantEmoji,
        },
      ]);
    }
  }, [arg]);
  const local_3 = imported_6(() => {
    imported_98.getState().updatePostReposted(arg, true, 1);
  }, [arg]);
  return {
    handleLike: local,
    handleComment: local_2,
    handleRepost: local_3,
  };
}
function fn_8998240c(arg) {
  if (!arg) {
    return "";
  }
  const local = new Date(arg);
  if (isNaN(local.getTime())) {
    return "";
  }
  return local.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "short",
  });
}
function fn_5ef7518c({ attachments: arg, postVs: arg_2, source: arg_3 }) {
  const local = imported_28(() => fn_9f548ab4(arg), [arg]);
  if (local.length === 0) {
    return null;
  }
  return imported_3("div", {
    className: imported_75.originalPostMedia,
    children: imported_3(fn_f3a3e394, {
      media: local,
      postVs: arg_2,
      source: arg_3,
    }),
  });
}
function fn_4a54d97d({
  originalPost: arg,
  source: arg_2,
  showcase: arg_3 = false,
}) {
  const local = imported_43.store((arg) => arg.enabled);
  const local_2 = fn_6b8ab363(arg.notebook, local);
  const local_3 = fn_8998240c(arg.createdAt);
  const { openModal: local_4, closeModal: local_5 } = imported_27();
  const {
    liked: local_6,
    totalLikes: local_7,
    handleLike: local_8,
    handleComment: local_9,
    handleRepost: local_10,
  } = fn_4736897d(arg, {
    openModal: local_4,
    closeModal: local_5,
  });
  const {
    handleLike: local_11,
    handleComment: local_12,
    handleRepost: local_13,
  } = fn_312f28f6(arg.id);
  const local_14 = fn_61d7292b(arg);
  const local_15 = imported_86(arg_3 ? undefined : arg.id);
  const local_16 = imported_95(arg.id, local_15);
  const local_17 = imported_6(async () => {
    const local = local_6;
    await local_8();
    if (!local) {
      imported_96(arg.id);
    }
  }, [local_6, local_8, arg.id]);
  const local_18 = imported_6(
    (arg) => {
      arg.stopPropagation();
      if (arg_3) {
        return;
      }
      const local = arg.author.username ?? arg.author.id;
      imported_36(`/@${local}/post/${arg.id}`);
    },
    [arg.author.username, arg.author.id, arg.id, arg_3],
  );
  return imported_3("div", {
    className: `${imported_75.originalPost} ${local_2 ? imported_75.originalNotebook : ""} ${local_2?.style === "grid" ? imported_75.notebookGrid : ""} ${local_2?.style === "ruled" ? imported_75.notebookRuled : ""}`,
    "data-night": local_16 ? "" : undefined,
    onClick: local_18,
    children: [
      imported_3("div", {
        className: imported_75.originalPostHeader,
        children: [
          imported_3(imported_46, {
            size: 14,
          }),
          imported_3(imported_48, {
            src: arg.author.avatar ?? "",
            baseAvatar: arg.author.baseAvatar,
            alt: arg.author.displayName,
            size: "xs",
            halloween: arg.author.halloween,
          }),
          imported_3(fn_7cd1d170, {
            userId: arg.author.id,
            halloween: arg.author.halloween,
            name: arg.author.displayName,
            verified: arg.author.isVerified,
            hasNuksta: arg.author.hasNuksta,
            pin: arg.author.pin,
            badgesMatchName: true,
            size: "xs",
          }),
          imported_3("span", {
            className: imported_75.originalPostTime,
            children: local_3,
          }),
        ],
      }),
      local_2 &&
        imported_3(fn_d1d5590c, {
          className: imported_75.notebookLabel,
          disabled: arg_3,
        }),
      local_16
        ? imported_3(imported_23, {
            children: [
              local_16.text &&
                imported_3("div", {
                  className: imported_75.originalPostText,
                  children: local_16.text,
                }),
              !!local_16.images?.length &&
                imported_3("div", {
                  className: imported_75.originalPostMedia,
                  children: imported_3(fn_f3a3e394, {
                    media: local_16.images.map((arg, arg_2) => ({
                      id: `night-${arg_2}`,
                      type: "image",
                      url: arg,
                    })),
                    source: arg_2,
                  }),
                }),
            ],
          })
        : arg.text &&
          imported_3("div", {
            className: imported_75.originalPostText,
            children:
              arg.corrector || arg.redPen
                ? imported_3(fn_7da75763, {
                    postId: arg.id,
                    authorId: arg.author.id,
                    text: arg.text,
                    spans: arg.spans,
                    initial: arg.corrector,
                    initialRedPen: arg.redPen,
                    selectable: false,
                  })
                : arg.text,
          }),
      !local_16 &&
        arg.attachments &&
        arg.attachments.length > 0 &&
        imported_3(fn_5ef7518c, {
          attachments: arg.attachments,
          postVs: arg.vs,
          source: arg_2,
        }),
      imported_3(fn_e21f617e, {
        liked: local_6,
        reposted: local_14.reposted,
        likesCount: local_7,
        repostsCount: local_14.repostsCount,
        commentsCount: local_14.commentsCount,
        viewsCount: local_14.viewsCount,
        dominantEmoji: local_14.dominantEmoji,
        onLike: arg_3
          ? local_11
          : local_15?.werewolf?.night
            ? local_17
            : local_8,
        onRepost: arg_3 ? local_13 : local_10,
        onComment: arg_3 ? local_12 : local_9,
        compact: true,
        emojiOnly: arg_3,
        infiniteLike: arg_3,
      }),
    ],
  });
}
const local_0487f6d2 = imported_30(() =>
  imported_15(
    () => import("./chunk-3a328ba8129c.js"),
    local_db761d81([37, 1, 2, 38]),
  ).then((arg) => ({
    default: arg.Poll,
  })),
);
function fn_f6ec0041(arg) {
  return {
    id: arg.id,
    username: arg.username ?? "",
    displayName: arg.displayName,
    avatar: arg.avatar ?? "",
    baseAvatar: arg.baseAvatar,
    isVerified: arg.isVerified,
    hasNuksta: arg.hasNuksta ?? false,
    pin: arg.pin ?? null,
    halloween: arg.halloween,
  };
}
function fn_9f548ab4(arg) {
  return arg
    .filter(
      (arg) =>
        arg.type === "image" ||
        arg.type === "video" ||
        (arg.type === "media" && "media" in arg),
    )
    .map((arg) => {
      if (arg.type === "media" && "media" in arg) {
        return arg.media;
      }
      return arg;
    });
}
function fn_65dff5a1(arg) {
  return arg.find((arg) => arg.type === "poll");
}
const local_f06debfc_77 = 300;
const local_f06debfc_78 = 500;
const local_b8e269f5 = imported_32(
  function ({
    post: arg,
    variant: arg_2 = "feed",
    className: arg_3,
    isOnOwnProfile: arg_4 = false,
    isPinned: arg_5 = false,
    isHighlighted: arg_6 = false,
    source: arg_7,
    sourceContext: arg_8 = "",
    showcase: arg_9 = false,
    aliceReplay: arg_10,
    halloweenReplay: arg_11,
    onEdit: arg_12,
    onPin: arg_13,
    onDelete: arg_14,
    aliceWaterStains: arg_15 = [],
  }) {
    const local = imported_44().status === "allowed";
    const local_2 = local ? arg.notebook : undefined;
    const local_3 = arg_10?.paper ?? local_2?.style;
    const local_4 = arg_2 === "feed";
    const local_5 = imported_29();
    const { openModal: local_6, closeModal: local_7 } = imported_27();
    const local_8 = imported_98((arg) => arg.setCurrentPost);
    const local_9 = imported_98((arg) => arg.removePost);
    const local_10 = imported_98((arg) => arg.seedPostStats);
    const local_11 = imported_98((arg) =>
      arg.posts.find((arg) => arg.id === arg.id),
    );
    const local_12 = imported_8((arg) => arg.profile);
    const local_13 = fn_77c4115f(arg.id, arg.corrector);
    const local_14 = fn_4e6d6cc0(arg.id, arg.redPen);
    imported_2(() => {
      local_10(arg);
    }, [arg, local_10]);
    const local_15 = fn_61d7292b(arg);
    const local_16 = imported_86(arg_9 || arg_11 ? undefined : arg.id);
    const [local_17, local_18] = imported(false);
    const local_19 = imported_95(arg.id, local_16, local_17);
    const local_20 = !!local_19 || arg_11?.kind === "night";
    const local_21 = arg_9 ? undefined : local_16?.possession;
    const {
      isFollowing: local_22,
      follow: local_23,
      unfollow: local_24,
    } = fn_c8ddca88(arg.author.id);
    const local_25 =
      local_4 && local_12?.id !== arg.author.id ? local_22 : undefined;
    const {
      liked: local_26,
      totalLikes: local_27,
      handleLike: local_28,
      handleDoubleTap: local_29,
      handleComment: local_30,
      handleShare: local_31,
      handleReport: local_32,
      handleEdit: local_33,
      handleDelete: local_34,
      handleCopyLink: local_35,
      handlePollVote: local_36,
      handlePollVoteMultiple: local_37,
    } = fn_4736897d(arg, {
      openModal: local_6,
      closeModal: local_7,
      onDelete: arg_14,
    });
    const local_38 = !!local_16?.werewolf?.night;
    const local_39 = imported_6(async () => {
      const local = local_26;
      await local_28();
      if (!local) {
        imported_96(arg.id);
      }
    }, [local_26, local_28, arg.id]);
    const {
      handleLike: local_40,
      handleComment: local_41,
      handleRepost: local_42,
    } = fn_312f28f6(arg.id);
    const local_43 = imported_6(() => {
      local_25 !== undefined &&
        (local_25
          ? local_6(
              imported_3(fn_e97bc576, {
                displayName: arg.author.displayName,
                onConfirm: local_24,
                onClose: local_7,
              }),
            )
          : local_23());
    }, [
      local_25,
      arg.author.displayName,
      local_23,
      local_24,
      local_6,
      local_7,
    ]);
    const local_44 = imported_6(
      (arg) => {
        fn_93a99c1f(arg, (arg) => {
          local_9(arg);
          arg_14?.(arg);
        });
      },
      [local_9, arg_14],
    );
    const local_45 = imported_21(null);
    const local_46 = imported_21(null);
    const local_47 = imported_21(null);
    const [local_48, local_49] = imported(local_f06debfc_77);
    const [local_50, local_51] = imported(null);
    const local_52 = arg_10?.seed;
    const local_53 =
      local_52 === undefined
        ? local_48
        : local_50 && local_50.seed === local_52
          ? local_50.height
          : local_f06debfc_77;
    const [local_54, local_55] = imported(0);
    const local_56 = local_54 > local_53;
    imported_2(
      () => () => {
        if (local_47.current) {
          cancelAnimationFrame(local_47.current);
          local_47.current = null;
        }
      },
      [],
    );
    const local_57 = imported_6(
      (arg) => {
        if (arg && local_4) {
          if (local_47.current) {
            cancelAnimationFrame(local_47.current);
          }
          local_47.current = requestAnimationFrame(() => {
            local_47.current = null;
            local_55(arg.scrollHeight);
          });
        }
        if (local_46) {
          local_46.current = arg;
        }
      },
      [local_4, local_52],
    );
    imported_2(() => {
      const local = local_46.current;
      const local_2 = local?.firstElementChild;
      if (local_52 === undefined || !local || !local_2 || !local_4) {
        return;
      }
      let local_3 = 0;
      const local_4 = new ResizeObserver(() => {
        cancelAnimationFrame(local_3);
        local_3 = requestAnimationFrame(() => local_55(local.scrollHeight));
      });
      local_4.observe(local_2);
      return () => {
        local_4.disconnect();
        cancelAnimationFrame(local_3);
      };
    }, [local_4, local_52, arg.text]);
    const local_58 = imported_6(
      (arg) => {
        arg.stopPropagation();
        if (local_52 === undefined) {
          local_49((arg) => arg + local_f06debfc_78);
        } else {
          local_51({
            seed: local_52,
            height: local_53 + local_f06debfc_78,
          });
        }
      },
      [local_52, local_53],
    );
    fn_2df383fe(arg.id, local_45, arg_7, arg_8, arg.vs);
    const local_59 = arg.originalPost?.id;
    imported_2(() => {
      const local = local_45.current;
      if (!local) {
        return;
      }
      const local_2 = local_59 ? [arg.id, local_59] : arg.id;
      local_89524df6.observe(local, local_2);
      return () => local_89524df6.unobserve(local);
    }, [arg.id, local_59]);
    const local_60 = imported_21(null);
    const local_61 = imported_21(0);
    const local_62 = imported_6((arg) => {
      local_60.current = arg.target;
    }, []);
    const local_63 = imported_6(() => {
      local_8(local_11 ?? arg);
      const local = arg.author.username ?? arg.author.id;
      imported_36(`/@${local}/post/${arg.id}`);
    }, [arg, local_11, local_8]);
    const local_64 = imported_6(
      (arg) => {
        const local = arg.target;
        if (
          local.closest("button") ||
          local.closest("a") ||
          local.closest("video") ||
          local.closest("img")
        ) {
          return;
        }
        if (local_5) {
          const local = Date.now();
          if (local - local_61.current < 300) {
            local_61.current = 0;
            if (local_38 && !local_26) {
              local_39();
            } else {
              local_29();
            }
            return;
          }
          local_61.current = local;
          return;
        }
        if (local_60.current !== local) {
          local_60.current = null;
          return;
        }
        local_60.current = null;
        const local_2 = window.getSelection();
        if (!(local_2 && local_2.toString().length > 0)) {
          local_63();
        }
      },
      [local_5, local_29, local_63, local_38, local_26, local_39],
    );
    const local_65 = imported_28(() => fn_f6ec0041(arg.author), [arg.author]);
    const local_66 = imported_28(
      () => fn_9f548ab4(arg.attachments),
      [arg.attachments],
    );
    const local_67 = imported_28(
      () => fn_65dff5a1(arg.attachments),
      [arg.attachments],
    );
    const local_68 = imported_3("div", {
      className: `${imported_75.postInner} ${local_4 ? imported_75.isFeed : ""} ${arg_3 || ""}`,
      children: [
        local_4 &&
          imported_3("a", {
            href: `/@${arg.author.username ?? arg.author.id}`,
            className: imported_75.avatarLink,
            style: local_20
              ? {
                  position: "relative",
                }
              : undefined,
            children: imported_3(imported_48, {
              username: arg.author.username,
              src: arg.author.avatar ?? "",
              baseAvatar: arg.author.baseAvatar,
              alt: arg.author.displayName,
              size: "sm",
              followBadge: local_25,
              onFollowBadgeClick: local_43,
              halloween: arg.author.halloween,
            }),
          }),
        imported_3("div", {
          className: imported_75.postContent,
          children: [
            imported_3(fn_4a8354ac, {
              author: local_65,
              createdAt: arg.createdAt,
              editedAt: arg.editedAt,
              postId: arg.id,
              showAvatar: !local_4,
              isOnOwnProfile: arg_4,
              isPinned: arg_5,
              onReport: local_32,
              onEdit: arg_12 ?? local_33,
              onDelete: local_34,
              onPin: arg_13,
              onCopyLink: local_35,
              onWastePaper: arg_9 ? undefined : local_44,
              editLocked: local_13.locked || local_14.locked,
              accessory: local_2
                ? imported_3(fn_d1d5590c, {
                    className: imported_75.notebookLabel,
                    disabled: arg_9,
                  })
                : null,
            }),
            local_16?.werewolf &&
              imported_3(imported_87, {
                wolf: local_16.werewolf,
                own: local_12?.id === arg.author.id,
                flipped: local_17,
                onFlip: local_18,
              }),
            arg_11?.badge,
            imported_3("div", {
              className: imported_75.postBody,
              children: [
                (local_19 ? local_19.text : arg.text) &&
                  imported_3("div", {
                    className: imported_75.textWrapper,
                    children: [
                      imported_3("div", {
                        ref: local_57,
                        className: `${imported_75.text} ${local_56 ? imported_75.collapsed : ""}`,
                        style:
                          local_4 && local_56
                            ? {
                                maxHeight: `${local_53}px`,
                              }
                            : undefined,
                        "data-haunt-text": true,
                        children: local_19
                          ? imported_3(imported_49, {
                              text: local_19.text ?? "",
                              spans: [],
                            })
                          : arg_10 &&
                              !local_13.marks.length &&
                              !local_14.corrections.length
                            ? imported_3(arg_10.Text, {
                                text: arg.text,
                                spans: arg.spans ?? undefined,
                                seed: arg_10.seed,
                                revealed: arg_10.revealed,
                              })
                            : arg.corrector || arg.redPen
                              ? imported_3(fn_7da75763, {
                                  postId: arg.id,
                                  authorId: arg.author.id,
                                  text: arg.text,
                                  spans: arg.spans,
                                  initial: arg.corrector,
                                  initialRedPen: arg.redPen,
                                  signature: false,
                                  selectable: !local_56 && !arg_9,
                                })
                              : imported_3(imported_49, {
                                  text: arg.text,
                                  spans: arg.spans ?? [],
                                }),
                      }),
                      local_4 &&
                        local_56 &&
                        imported_3("button", {
                          type: "button",
                          className: imported_75.expandButton,
                          onClick: local_58,
                          children: "Читать далее",
                        }),
                    ],
                  }),
                !!local_19?.images?.length &&
                  imported_3(fn_f3a3e394, {
                    media: local_19.images.map((arg, arg_2) => ({
                      id: `night-${arg_2}`,
                      type: "image",
                      url: arg,
                    })),
                    isFeed: local_4,
                  }),
                !local_19 &&
                  local_66.length > 0 &&
                  imported_3(fn_f3a3e394, {
                    media: local_66,
                    isFeed: local_4,
                    postVs: arg.vs,
                    source: arg_7,
                  }),
                !local_19 &&
                  local_67 &&
                  imported_3(imported_26, {
                    fallback: null,
                    children: imported_3(local_0487f6d2, {
                      title: local_67.question,
                      options: local_67.options.map((arg) => ({
                        id: arg.id,
                        text: arg.text,
                        votes: arg.votes ?? 0,
                      })),
                      totalVotes: local_67.totalVotes ?? 0,
                      voted:
                        (local_67.myVotes ?? []).length > 0 ||
                        (local_67.myVote !== undefined &&
                          local_67.myVote !== null),
                      selectedOptionId: local_67.myVote,
                      selectedOptionIds: local_67.myVotes ?? [],
                      multipleChoice: local_67.multipleChoice ?? false,
                      onVote: local_36,
                      onVoteMultiple: local_37,
                      disabled: local_67.id.startsWith("temp-"),
                    }),
                  }),
                !local_19 &&
                  arg.originalPost &&
                  imported_3(fn_4a54d97d, {
                    originalPost: arg.originalPost,
                    source: arg_7,
                    showcase: arg_9,
                  }),
                !local_19 &&
                  arg.corrector &&
                  imported_3(fn_cdee80a3, {
                    marks: local_13.marks,
                    postId: arg.id,
                  }),
                !local_19 &&
                  arg.redPen &&
                  imported_3(fn_11be7b88, {
                    claims: local_14.claims,
                    visible: local_14.corrections.length > 0,
                    postId: arg.id,
                  }),
                imported_3(fn_e21f617e, {
                  compact: arg_9,
                  emojiOnly: arg_9 || !!local_21 || arg_11?.kind === "ghost",
                  halloweenAppearance:
                    arg_11?.kind === "night" || arg_11?.kind === "ghost",
                  flush: arg_9,
                  infiniteLike: arg_9,
                  liked: local_26,
                  reposted: local_15.reposted,
                  likesCount: local_27,
                  repostsCount: local_15.repostsCount,
                  commentsCount: local_15.commentsCount,
                  viewsCount: local_15.viewsCount,
                  dominantEmoji: local_15.dominantEmoji,
                  onLike: arg_9 ? local_40 : local_38 ? local_39 : local_28,
                  onRepost: arg_9 ? local_42 : local_31,
                  onComment: arg_9 ? local_41 : local_30,
                }),
              ],
            }),
          ],
        }),
      ],
    });
    if (local_4) {
      return imported_3("article", {
        ref: local_45,
        className: `${imported_75.post} ${local_3 ? imported_75.notebookPost : ""} ${local_3 === "grid" ? imported_75.notebookGrid : ""} ${local_3 === "ruled" ? imported_75.notebookRuled : ""} ${arg_6 ? "flash-highlight" : ""}`,
        "data-alice-water-anchor-kind": "post",
        "data-alice-water-anchor-id": arg.id,
        "data-night": local_20 ? "" : undefined,
        "data-recap-row": arg_10
          ? "alice"
          : arg_11 && arg_11.kind !== "ordinary"
            ? "halloween"
            : undefined,
        onMouseDown: local_62,
        onClick: local_64,
        children: [
          local &&
            imported_3(fn_2cc0a591, {
              placements: arg_15,
              anchorKind: "post",
              anchorId: arg.id,
            }),
          local_68,
          arg_11?.overlay,
          local_16?.werewolf &&
            imported_3(imported_88, {
              postId: arg.id,
              night: !!local_19,
            }),
          local_21 &&
            imported_3(
              imported_89,
              {
                postId: arg.id,
                possession: local_21,
                authorUsername: arg.author.username ?? arg.author.id,
              },
              local_21.id,
            ),
        ],
      });
    }
    return imported_3("div", {
      ref: local_45,
      className: `${local_2 ? imported_75.notebookPost : ""} ${local_2?.style === "grid" ? imported_75.notebookGrid : ""} ${local_2?.style === "ruled" ? imported_75.notebookRuled : ""} ${local_21 || local_19 ? imported_75.haunted : ""}`,
      "data-night": local_19 ? "" : undefined,
      children: [
        local_68,
        local_16?.werewolf &&
          imported_3(imported_88, {
            postId: arg.id,
            night: !!local_19,
          }),
        local_21 &&
          imported_3(
            imported_89,
            {
              postId: arg.id,
              possession: local_21,
              authorUsername: arg.author.username ?? arg.author.id,
            },
            local_21.id,
          ),
      ],
    });
  },
  (arg, arg_2) =>
    arg.post.id === arg_2.post.id &&
    arg.post.text === arg_2.post.text &&
    arg.post.spans === arg_2.post.spans &&
    arg.post.corrector === arg_2.post.corrector &&
    arg.post.redPen === arg_2.post.redPen &&
    arg.post.notebook?.style === arg_2.post.notebook?.style &&
    arg.post.editedAt === arg_2.post.editedAt &&
    arg.post.attachments === arg_2.post.attachments &&
    arg.post.originalPost === arg_2.post.originalPost &&
    arg.variant === arg_2.variant &&
    arg.isOnOwnProfile === arg_2.isOnOwnProfile &&
    arg.isPinned === arg_2.isPinned &&
    arg.isHighlighted === arg_2.isHighlighted &&
    arg.source === arg_2.source &&
    arg.showcase === arg_2.showcase &&
    arg.halloweenReplay === arg_2.halloweenReplay &&
    arg.aliceReplay?.seed === arg_2.aliceReplay?.seed &&
    arg.aliceReplay?.revealed === arg_2.aliceReplay?.revealed &&
    arg.sourceContext === arg_2.sourceContext &&
    arg.aliceWaterStains === arg_2.aliceWaterStains,
);
function fn_e5029a77({
  tour: arg,
  source: arg_2,
  finish: arg_3,
  closing: arg_4,
}) {
  const [local, local_2] = imported(
    () => arg_2?.getState()?.posts.slice(0, 20) || [],
  );
  const [local_3, local_4] = imported(false);
  const local_5 = imported_28(() => {
    if (arg.theme === "alice") {
      return arg.ui.notebookParity(local, arg.seed);
    }
    return 0;
  }, [local, arg]);
  const local_6 = imported_28(() => {
    if (arg.theme === "alice") {
      return (arg) => arg.ui.schoolNickname(arg, arg.seed);
    }
    return null;
  }, [arg]);
  imported_2(() => {
    let local = true;
    function fn(arg) {
      if (arg.key === "Escape") {
        arg_3();
      }
    }
    const local_2 = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!local.length) {
      imported_67
        .getFeed("global", {
          limit: 20,
        })
        .then((arg) => {
          if (local) {
            local_2(arg.data);
          }
        })
        .catch(() => local_4(true));
    }
    addEventListener("keydown", fn);
    return () => {
      local = false;
      removeEventListener("keydown", fn);
      document.body.style.overflow = local_2;
    };
  }, []);
  imported_2(() => {
    if (local.length) {
      imported_98.setState({
        posts: local,
      });
    }
  }, [local]);
  return imported_3("div", {
    "data-recap-tour": arg_4 ? "leaving" : arg.theme,
    style:
      "position:fixed;inset:0;z-index:100;overflow-y:auto;overscroll-behavior:contain;background:var(--bg-primary,#090909)",
    children: [
      imported_3("div", {
        style:
          "margin:auto;max-width:650px;display:grid;gap:16px;padding:calc(72px + var(--top,0px)) 0 calc(120px + var(--bottom,0px));",
        children: [
          imported_3(local_dc634aac.Provider, {
            value: local_6,
            children: local.map((arg, arg_2) =>
              imported_3(
                local_b8e269f5,
                {
                  post: arg,
                  source: "feed_global",
                  isHighlighted: false,
                  halloweenReplay:
                    arg.theme === "halloween"
                      ? arg.ui.halloweenPostReplay(arg, arg, arg_2)
                      : undefined,
                  aliceReplay:
                    arg.theme === "alice" && arg_2 % 2 === local_5
                      ? arg.ui.alicePostReplay(arg, arg.id)
                      : undefined,
                },
                arg.id,
              ),
            ),
          }),
          !local.length &&
            imported_3("p", {
              children: local_3
                ? "Не удалось загрузить ленту"
                : "Загружаем ленту",
            }),
        ],
      }),
      imported_3(arg.ui.TourLayer, {
        tour: arg,
        onReturn: arg_3,
      }),
    ],
  });
}
const symbol_002 = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      Replay: fn_e5029a77,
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
  symbol_017,
  symbol_018,
  symbol_019,
  symbol_020,
  symbol_021,
  symbol_022,
  symbol_023,
  symbol_024,
  symbol_025,
  symbol_026,
  symbol_027,
  symbol_028,
  symbol_029,
  symbol_030,
  symbol_031,
};
