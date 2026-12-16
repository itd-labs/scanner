import {
  symbol_025 as imported,
  symbol_049 as imported_2,
  symbol_031 as imported_3,
  symbol_035 as imported_4,
  symbol_007 as imported_5,
  symbol_024 as imported_6,
  v as imported_7,
  symbol_004 as imported_8,
  b as imported_9,
  symbol_033 as imported_10,
  symbol_047 as imported_11,
  symbol_029 as imported_12,
} from "./anniversary-app.js";
const symbol_007 = "/api";
const symbol_002 = {
  auth: {
    captchaPage: "/captcha/page",
    signUp: "/sign-up",
    signIn: "/sign-in",
    verifyOtp: "/verify-otp",
    resendEmailOtp: "/email/resend-otp",
    refresh: "/refresh",
    logout: "/logout",
    changePassword: "/change-password",
    forgotPassword: "/forgot-password",
    resetPassword: "/reset-password",
  },
  users: {
    me: "/users/me",
    profile: (arg) => `/users/${arg}`,
    updateProfile: "/users/me",
    privacy: "/users/me/privacy",
    follow: (arg) => `/users/${arg}/follow`,
    followers: (arg) => `/users/${arg}/followers`,
    following: (arg) => `/users/${arg}/following`,
    topClans: "/users/stats/top-clans",
    pins: "/users/me/pins",
    setPin: "/users/me/pin",
    followStatus: "/users/follow-status",
    block: (arg) => `/users/${arg}/block`,
    blocked: "/users/me/blocked",
    checkUsername: "/users/check-username",
    deleteAccount: "/users/me",
    restoreAccount: "/users/me/restore",
  },
  posts: {
    list: "/posts",
    single: (arg) => `/posts/${arg}`,
    create: "/posts",
    update: (arg) => `/posts/${arg}`,
    delete: (arg) => `/posts/${arg}`,
    restore: (arg) => `/posts/${arg}/restore`,
    like: (arg) => `/posts/${arg}/like`,
    repost: (arg) => `/posts/${arg}/repost`,
    dwellLog: "/v1/i",
    interactionLog: "/v1/x",
    pin: (arg) => `/posts/${arg}/pin`,
    pollVote: (arg) => `/posts/${arg}/poll/vote`,
    byUser: (arg) => `/posts/user/${arg}`,
    likedByUser: (arg) => `/posts/user/${arg}/liked`,
    comments: (arg) => `/posts/${arg}/comments`,
  },
  postNotebooks: {
    inventory: "/post-notebooks/inventory",
  },
  comments: {
    edit: (arg) => `/comments/${arg}`,
    delete: (arg) => `/comments/${arg}`,
    restore: (arg) => `/comments/${arg}/restore`,
    like: (arg) => `/comments/${arg}/like`,
    replies: (arg) => `/comments/${arg}/replies`,
  },
  notifications: {
    list: "/notifications/",
    count: "/notifications/count",
    markAllRead: "/notifications/read-all",
    stream: "/notifications/stream",
    settings: "/notifications/settings",
  },
  files: {
    upload: "/files/upload",
    uploadAvatar: "/files/avatar",
    delete: (arg) => `/files/${arg}`,
  },
  profileAvatar: {
    state: "/profile-avatar/",
  },
  reports: {
    create: "/reports",
  },
  hashtags: {
    trending: "/hashtags/trending",
    posts: (arg) => `/hashtags/${encodeURIComponent(arg)}/posts`,
  },
  search: {
    global: "/search",
  },
  subscription: {
    checkoutState: "/v1/subscription/checkout-state",
    checkoutRelease: "/v1/subscription/checkout-release",
    checkoutPayment: (arg) =>
      `/v1/subscription/payments/${encodeURIComponent(arg)}`,
    internationalCheckouts: "/v1/subscription/international-checkouts",
    gifts: "/v1/subscription/gifts",
    gift: (arg) => `/v1/subscription/gifts/${arg}`,
    status: "/v1/subscription/",
    pay: "/v1/subscription/pay",
    autoRenewal: "/v1/subscription/auto-renewal",
    bindCard: "/v1/subscription/bind-card",
    methods: "/v1/subscription/methods",
    methodDefault: (arg) => `/v1/subscription/methods/${arg}/default`,
    methodDelete: (arg) => `/v1/subscription/methods/${arg}`,
  },
  verification: {
    status: "/verification/status",
    submit: "/verification/submit",
  },
  platform: {
    changelog: "/platform/changelog",
    announcements: "/platform/announcements",
  },
  sessions: {
    list: "/v1/auth/sessions",
    revoke: (arg) => `/v1/auth/sessions/${arg}`,
    revokeOthers: "/v1/auth/sessions",
  },
};
const local_603ced16 = {};
function fn_be5cf4ce(arg, arg_2) {
  for (const local in arg_2) {
    arg[local] = arg_2[local];
  }
  return arg;
}
function fn_21ae854a(arg, arg_2, arg_3) {
  let local;
  const local_2 = /(?:\?([^#]*))?(#.*)?$/;
  const local_3 = arg.match(local_2);
  const local_4 = {};
  if (local_3 && local_3[1]) {
    for (
      let local = local_3[1].split("&"), local_2 = 0;
      local_2 < local.length;
      local_2++
    ) {
      const local = local[local_2].split("=");
      local_4[decodeURIComponent(local[0])] = decodeURIComponent(
        local.slice(1).join("="),
      );
    }
  }
  arg = fn_edcb1490(arg.replace(local_2, ""));
  arg_2 = fn_edcb1490(arg_2 || "");
  for (
    let local = Math.max(arg.length, arg_2.length), local_2 = 0;
    local_2 < local;
    local_2++
  ) {
    if (arg_2[local_2] && arg_2[local_2].charAt(0) === ":") {
      const local = arg_2[local_2].replace(/(^:|[+*?]+$)/g, "");
      const local_2 =
        (arg_2[local_2].match(/[+*?]+$/) || local_603ced16)[0] || "";
      const local_3 = ~local_2.indexOf("+");
      const local_4 = ~local_2.indexOf("*");
      const local_5 = arg[local_2] || "";
      if (!local_5 && !local_4 && (local_2.indexOf("?") < 0 || local_3)) {
        local = false;
        break;
      }
      local_4[local] = decodeURIComponent(local_5);
      if (local_3 || local_4) {
        local_4[local] = arg
          .slice(local_2)
          .map(decodeURIComponent)
          .join("../site/index.html");
        break;
      }
    } else if (arg_2[local_2] !== arg[local_2]) {
      local = false;
      break;
    }
  }
  return (arg_3.default === true || local !== false) && local_4;
}
function fn_686461a3(arg, arg_2) {
  if (arg.rank < arg_2.rank) {
    return 1;
  }
  if (arg.rank > arg_2.rank) {
    return -1;
  }
  return arg.index - arg_2.index;
}
function fn_6f0e1c15(arg, arg_2) {
  arg.index = arg_2;
  arg.rank = (function (arg) {
    if (arg.props.default) {
      return 0;
    }
    return fn_edcb1490(arg.props.path).map(fn_6da43139).join("");
  })(arg);
  return arg.props;
}
function fn_edcb1490(arg) {
  return arg.replace(/(^\/+|\/+$)/g, "").split("../site/index.html");
}
function fn_6da43139(arg) {
  if (arg.charAt(0) == ":") {
    return 1 + "*+?".indexOf(arg.charAt(arg.length - 1)) || 4;
  }
  return 5;
}
const local_603ced16_2 = {};
const local_0f018a95 = [];
const local_0f018a95_2 = [];
const local_2b32041e = {
  url: fn_f5d815fc(),
};
const local_d95e5548 = imported(local_2b32041e);
function symbol_013() {
  const local = imported_2(local_d95e5548);
  if (local === local_2b32041e) {
    const local = imported_3()[1];
    imported_4(function () {
      local_0f018a95_2.push(local);
      return function () {
        return local_0f018a95_2.splice(local_0f018a95_2.indexOf(local), 1);
      };
    }, []);
  }
  return [local, symbol_001];
}
function fn_f5d815fc() {
  let local;
  return (
    "" +
    ((local = typeof location !== "undefined" ? location : local_603ced16_2)
      .pathname || "") +
    (local.search || "")
  );
}
function symbol_001(arg, arg_2 = false) {
  if (typeof arg !== "string" && arg.url) {
    arg_2 = arg.replace;
    arg = arg.url;
  }
  if (
    (function (arg) {
      for (let local = local_0f018a95.length; local--;) {
        if (local_0f018a95[local].canRoute(arg)) {
          return true;
        }
      }
      return false;
    })(arg)
  ) {
    (function (arg, arg_2 = "push") {
      if (typeof history !== "undefined" && history[`${arg_2}State`]) {
        history[`${arg_2}State`](null, null, arg);
      }
    })(arg, arg_2 ? "replace" : "push");
  }
  return fn_8e6dbad8(arg);
}
function fn_8e6dbad8(arg) {
  let local = false;
  for (let local = 0; local < local_0f018a95.length; local++) {
    if (local_0f018a95[local].routeTo(arg)) {
      local = true;
    }
  }
  return local;
}
function fn_96a6df44(arg) {
  if (arg && arg.getAttribute) {
    const local = arg.getAttribute("href");
    const local_2 = arg.getAttribute("target");
    if (
      local &&
      local.match(/^\//g) &&
      (!local_2 || local_2.match(/^_?self$/i))
    ) {
      return symbol_001(local);
    }
  }
}
function fn_a6953c67(arg) {
  if (arg.stopImmediatePropagation) {
    arg.stopImmediatePropagation();
  }
  if (arg.stopPropagation) {
    arg.stopPropagation();
  }
  arg.preventDefault();
  return false;
}
function fn_f7a9e663(arg) {
  if (!(
    arg.ctrlKey ||
    arg.metaKey ||
    arg.altKey ||
    arg.shiftKey ||
    arg.button
  )) {
    let local = arg.target;
    do {
      if (local.localName === "a" && local.getAttribute("href")) {
        if (local.hasAttribute("data-native") || local.hasAttribute("native")) {
          return;
        }
        if (fn_96a6df44(local)) {
          return fn_a6953c67(arg);
        }
      }
    } while ((local = local.parentNode));
  }
}
let local_9b12006c = false;
fn_be5cf4ce(new imported_8(), {
  shouldComponentUpdate(arg) {
    return (
      arg.static !== true ||
      arg.url !== this.props.url ||
      arg.onChange !== this.props.onChange
    );
  },
  canRoute(arg) {
    const local = imported_5(this.props.children);
    return this.g(local, arg) !== undefined;
  },
  routeTo(arg) {
    this.setState({
      url: arg,
    });
    const local = this.canRoute(arg);
    if (!this.p) {
      this.forceUpdate();
    }
    return local;
  },
  componentWillMount() {
    this.p = true;
  },
  componentDidMount() {
    if (!local_9b12006c) {
      local_9b12006c = true;
      addEventListener("popstate", function () {
        fn_8e6dbad8(fn_f5d815fc());
      });
      addEventListener("click", fn_f7a9e663);
    }
    local_0f018a95.push(this);
    this.p = false;
  },
  componentWillUnmount() {
    if (typeof this.u === "function") {
      this.u();
    }
    local_0f018a95.splice(local_0f018a95.indexOf(this), 1);
  },
  componentWillUpdate() {
    this.p = true;
  },
  componentDidUpdate() {
    this.p = false;
  },
  g(arg, arg_2) {
    arg = arg.filter(fn_6f0e1c15).sort(fn_686461a3);
    for (let local = 0; local < arg.length; local++) {
      const local = arg[local];
      const local_2 = fn_21ae854a(arg_2, local.props.path, local.props);
      if (local_2) {
        return [local, local_2];
      }
    }
  },
  render(arg, arg_2) {
    let local;
    let local_2;
    const local_3 = arg.onChange;
    const local_4 = arg_2.url;
    let local_5 = this.c;
    const local_6 = this.g(imported_5(arg.children), local_4);
    if (local_6) {
      local_2 = imported_6(
        local_6[0],
        fn_be5cf4ce(
          fn_be5cf4ce(
            {
              url: local_4,
              matches: (local = local_6[1]),
            },
            local,
          ),
          {
            key: undefined,
            ref: undefined,
          },
        ),
      );
    }
    if (local_4 !== (local_5 && local_5.url)) {
      fn_be5cf4ce(
        local_2b32041e,
        (local_5 = this.c =
          {
            url: local_4,
            previous: local_5 && local_5.url,
            current: local_2,
            path: local_2 ? local_2.props.path : null,
            matches: local,
          }),
      );
      local_5.router = this;
      local_5.active = local_2 ? [local_2] : [];
      for (let local = local_0f018a95_2.length; local--;) {
        local_0f018a95_2[local]({});
      }
      if (typeof local_3 === "function") {
        local_3(local_5);
      }
    }
    return imported_7(
      local_d95e5548.Provider,
      {
        value: local_5,
      },
      local_2,
    );
  },
});
const local_5003aee4 = "https://cdn.xn--d1ah4a.com/public/assets/icons";
const local_85baf7a7 = "http://www.w3.org/2000/svg";
const local_8f79ac13 = new Set([
  "svg",
  "g",
  "path",
  "circle",
  "ellipse",
  "rect",
  "line",
  "polyline",
  "polygon",
  "defs",
  "linearGradient",
  "radialGradient",
  "stop",
  "clipPath",
  "mask",
  "title",
  "desc",
]);
const local_22bcd66f = new Set([
  "viewBox",
  "width",
  "height",
  "x",
  "y",
  "x1",
  "y1",
  "x2",
  "y2",
  "cx",
  "cy",
  "r",
  "rx",
  "ry",
  "d",
  "points",
  "fill",
  "stroke",
  "stroke-width",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "fill-rule",
  "clip-rule",
  "opacity",
  "fill-opacity",
  "stroke-opacity",
  "transform",
  "id",
  "clip-path",
  "mask",
  "offset",
  "stop-color",
  "stop-opacity",
  "gradientUnits",
  "gradientTransform",
  "spreadMethod",
  "fx",
  "fy",
  "fr",
  "preserveAspectRatio",
  "vector-effect",
  "stroke-dasharray",
  "stroke-dashoffset",
  "maskUnits",
  "maskContentUnits",
  "clipPathUnits",
]);
const local_2df61726 = new Set(["fill", "stroke", "stop-color"]);
const local_55826eeb = /^url\(\s*#[A-Za-z_][\w.-]*\s*\)$/;
function fn_9526006b(arg) {
  if (
    arg.length > 128 * 1024 ||
    typeof DOMParser === "undefined" ||
    typeof XMLSerializer === "undefined" ||
    /<!DOCTYPE|<!ENTITY/i.test(arg)
  ) {
    return null;
  }
  const local = new DOMParser().parseFromString(arg, "image/svg+xml");
  const local_2 = local.documentElement;
  if (local_2.localName !== "svg" || local.querySelector("parsererror")) {
    return null;
  }
  const local_3 = local.implementation.createDocument(
    local_85baf7a7,
    "svg",
    null,
  );
  let local_4 = 0;
  const local_5 = (arg, arg_2) => {
    if (
      ++local_4 > 2000 ||
      !local_8f79ac13.has(arg.localName) ||
      (arg.namespaceURI && arg.namespaceURI !== local_85baf7a7)
    ) {
      return false;
    }
    for (const local of arg.attributes) {
      if (/^on/i.test(local.localName)) {
        return false;
      }
      if (local.namespaceURI || !local_22bcd66f.has(local.name)) {
        continue;
      }
      const local = local.value;
      if (
        (local.name === "id" && !/^[A-Za-z_][\w.-]*$/.test(local)) ||
        ((local.name === "clip-path" || local.name === "mask") &&
          local !== "none" &&
          !local_55826eeb.test(local)) ||
        (local_2df61726.has(local.name) &&
          !/^(?:[A-Za-z]+|#[0-9A-Fa-f]{3,8}|rgba?\([\d\s.,%]+\)|hsla?\([\d\s.,%]+\))$/.test(
            local,
          ) &&
          !local_55826eeb.test(local))
      ) {
        return false;
      }
      arg_2.setAttribute(local.name, local);
    }
    for (const local of arg.childNodes) {
      if (local.nodeType === 1) {
        const local = local;
        const local_2 = local_3.createElementNS(
          local_85baf7a7,
          local.localName,
        );
        if (!local_5(local, local_2)) {
          return false;
        }
        arg_2.appendChild(local_2);
      } else {
        if (
          local.nodeType === 3 &&
          (arg.localName === "title" || arg.localName === "desc")
        ) {
          arg_2.appendChild(local_3.createTextNode(local.textContent ?? ""));
        }
      }
    }
    return true;
  };
  if (local_5(local_2, local_3.documentElement)) {
    return new XMLSerializer().serializeToString(local_3.documentElement);
  }
  return null;
}
const local_33611d03 = "itd:icons:checkedAt";
const local_aad0de78 = 1800 * 1000;
const local_a1e12a9e = new Map();
const local_a1e12a9e_2 = new Map();
const local_a1e12a9e_3 = new Map();
const local_af429aaf = (arg) => `${local_5003aee4}/${arg}.svg`;
const local_29589dcc = (() => {
  try {
    const local = Number(localStorage.getItem(local_33611d03) ?? 0);
    if (Date.now() - local < local_aad0de78) {
      return false;
    }
    return (localStorage.setItem(local_33611d03, String(Date.now())), true);
  } catch {
    return false;
  }
})();
const local_075b9498 = {
  liked: "--accent-liked",
};
const local_de0be5f5 = /fill\s*=\s*["'](#[0-9a-fA-F]{3,8})["']/;
const local_5878b077 = (arg, arg_2) => {
  const local = local_075b9498[arg];
  if (!local || typeof document === "undefined") {
    return;
  }
  const local_2 = local_de0be5f5.exec(arg_2)?.[1];
  if (local_2) {
    document.documentElement.style.setProperty(local, local_2);
  }
};
const local_39fff913 = (arg, arg_2) => {
  local_a1e12a9e.set(arg, arg_2);
  local_5878b077(arg, arg_2);
  local_a1e12a9e_3.get(arg)?.forEach((arg) => arg(arg_2));
};
const local_0573ee1e = (arg, arg_2 = false) => {
  if (!arg_2) {
    const local = local_a1e12a9e.get(arg);
    if (local) {
      return Promise.resolve(local);
    }
    const local_2 = local_a1e12a9e_2.get(arg);
    if (local_2) {
      return local_2;
    }
  }
  const local = arg_2 ? "reload" : local_29589dcc ? "no-cache" : "force-cache";
  const local_2 = fetch(local_af429aaf(arg), {
    cache: local,
  })
    .then(async (arg) => {
      if (!arg.ok) {
        return null;
      }
      const local = fn_9526006b(await arg.text());
      if (local) {
        return (local_39fff913(arg, local), local);
      }
      return null;
    })
    .catch(() => null)
    .finally(() => local_a1e12a9e_2.delete(arg));
  local_a1e12a9e_2.set(arg, local_2);
  return local_2;
};
const local_9797c43a = (arg, arg_2) =>
  arg.replace(/<svg\b([^>]*)>/i, (arg, arg_2) => {
    const local = /\bwidth\s*=\s*["']([^"']+)["']/i.exec(arg_2)?.[1];
    const local_2 = /\bheight\s*=\s*["']([^"']+)["']/i.exec(arg_2)?.[1];
    let local_3 = arg_2.replace(/\s(width|height)\s*=\s*["'][^"']*["']/gi, "");
    if (!/\bviewBox\s*=/i.test(local_3) && local && local_2) {
      local_3 += ` viewBox="0 0 ${local} ${local_2}"`;
    }
    return `<svg${local_3} width="${arg_2}" height="${arg_2}">`;
  });
const symbol_003 = ({ name: arg, size: arg_2 = 20, className: arg_3 }) => {
  const [local, local_2] = imported_3(() => local_a1e12a9e.get(arg) ?? null);
  imported_4(() => {
    local_2(local_a1e12a9e.get(arg) ?? null);
    const local = local_a1e12a9e_3.get(arg) ?? new Set();
    local.add(local_2);
    local_a1e12a9e_3.set(arg, local);
    local_0573ee1e(arg);
    return () => {
      local.delete(local_2);
      if (local.size === 0) {
        local_a1e12a9e_3.delete(arg);
      }
    };
  }, [arg]);
  const local_3 = typeof arg_2 === "number" ? `${arg_2}px` : arg_2;
  return imported_9("span", {
    "data-icon": arg,
    "aria-hidden": "true",
    className: arg_3,
    style: {
      display: "block",
      width: local_3,
      height: local_3,
      lineHeight: 0,
    },
    dangerouslySetInnerHTML: local
      ? {
          __html: local_9797c43a(local, arg_2),
        }
      : undefined,
  });
};
const symbol_005 = ({ size: arg = 20 }) =>
  imported_9(symbol_003, {
    name: "comment",
    size: arg,
  });
const symbol_009 = ({ size: arg = 20 }) =>
  imported_9(symbol_003, {
    name: "share",
    size: arg,
  });
const symbol_010 = ({ size: arg = 20 }) =>
  imported_9("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    fill: "none",
    viewBox: "0 0 20 20",
    children: [
      imported_9("path", {
        stroke: "currentColor",
        strokeWidth: "1.5",
        d: "M2 10s2.91-6 8-6 8 6 8 6-2.91 6-8 6-8-6-8-6Z",
      }),
      imported_9("path", {
        stroke: "currentColor",
        strokeWidth: "1.5",
        d: "M10 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
      }),
    ],
  });
let symbol_008 = "";
const symbol_018 = (arg) => `${symbol_008}/${arg}`;
const symbol_004 = imported(symbol_018);
const symbol_022 = () => imported_2(symbol_004);
const local_582a3b5a = matchMedia("(prefers-reduced-motion: reduce)");
export const local_3ac3d05c = () => local_582a3b5a.matches;
const symbol_006 = "cubic-bezier(.34,1.56,.64,1)";
const symbol_012 = (arg, arg_2, arg_3 = {}) =>
  arg.animate(arg_2, {
    duration: 420,
    easing: "cubic-bezier(.2,.8,.2,1)",
    fill: "forwards",
    ...arg_3,
    ...(local_3ac3d05c()
      ? {
          duration: 1,
          delay: 0,
        }
      : {}),
  }).finished;
const symbol_024 = (arg) =>
  new Promise((arg) => setTimeout(arg, local_3ac3d05c() ? 0 : arg));
function fn_700d9542() {
  const local = imported_10(() => ({
    status: "checking",
    enabled: false,
  }));
  let local_2 = 0;
  function fn(arg) {
    if (typeof arg !== "boolean") {
      return false;
    }
    return (
      local_2++,
      local.setState({
        status: arg ? "allowed" : "denied",
        enabled: arg,
      }),
      true
    );
  }
  return {
    store: local,
    applyPresence: fn,
    beginProbe: () => ++local_2,
    resolveProbe(arg, arg_2) {
      if (arg !== local_2) {
        return;
      }
      const local =
        arg_2 && typeof arg_2 === "object" ? arg_2.enabled : undefined;
      if (!fn(local)) {
        local.setState({
          status: "error",
        });
      }
    },
    rejectProbe(arg) {
      if (arg === local_2) {
        local.setState({
          status: "error",
        });
      }
    },
  };
}
const symbol_017 = fn_700d9542();
const local_2cae01a0 = symbol_017.store;
let local_0a9fda83 = null;
let local_f06debfc = 0;
let local_f06debfc_2 = 0;
let local_657db3b7;
let local_657db3b7_2;
let local_657db3b7_3;
function fn_5faaba93() {
  if (!local_657db3b7) {
    local_657db3b7 = setInterval(() => {
      if (!document.hidden) {
        fn_2f095d1b(true);
      }
    }, 15000);
    window.addEventListener("focus", () => {
      fn_2f095d1b(true);
    });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        fn_2f095d1b(true);
      }
    });
  }
}
function fn_2f095d1b(arg = false) {
  if (
    local_0a9fda83 ||
    (!arg && local_2cae01a0.getState().status !== "checking")
  ) {
    return local_0a9fda83;
  }
  const local = ++local_f06debfc;
  const local_2 = imported_12
    .get("/v1/event/status", {
      skipErrorToast: true,
    })
    .then((arg) => {
      if (local_f06debfc !== local) {
        return;
      }
      if (typeof arg?.enabled !== "boolean") {
        throw new Error("Invalid event status");
      }
      clearTimeout(local_657db3b7_2);
      local_657db3b7_2 = setTimeout(
        () =>
          local_2cae01a0.setState({
            status: "error",
            enabled: false,
          }),
        45000,
      );
      const local = arg.enabled;
      clearTimeout(local_657db3b7_3);
      if (
        local &&
        typeof arg.endsInSec === "number" &&
        Number.isFinite(arg.endsInSec) &&
        arg.endsInSec >= 0
      ) {
        local_657db3b7_3 = setTimeout(
          () =>
            local_2cae01a0.setState({
              status: "denied",
              enabled: false,
            }),
          Math.min(arg.endsInSec * 1000, 2147483647),
        );
      }
      local_2cae01a0.setState({
        status: local ? "allowed" : "denied",
        enabled: local,
      });
    })
    .catch(() => {
      if (local_f06debfc === local) {
        local_2cae01a0.setState({
          status: "error",
        });
      }
    })
    .finally(() => {
      if (local_0a9fda83 === local_2) {
        local_0a9fda83 = null;
      }
    });
  local_0a9fda83 = local_2;
  return local_2;
}
function fn_a3644b32() {
  if (!(
    local_2cae01a0.getState().status !== "error" ||
    Date.now() - local_f06debfc_2 < 15000
  )) {
    local_f06debfc_2 = Date.now();
    fn_2f095d1b(true);
  }
}
function symbol_015() {
  return local_2cae01a0.getState().enabled;
}
function symbol_019() {
  imported_4(() => {
    fn_5faaba93();
    fn_2f095d1b();
  }, []);
  return local_2cae01a0((arg) => arg.enabled);
}
function symbol_014() {
  fn_5faaba93();
  fn_2f095d1b();
}
function symbol_021(arg) {
  let local = local_2cae01a0.getState().enabled;
  return local_2cae01a0.subscribe((arg) => {
    if (arg.enabled !== local) {
      local = arg.enabled;
      arg(arg.enabled);
    }
  });
}
function symbol_011() {
  const local = imported_11((arg) => arg.status);
  const local_2 = local_2cae01a0((arg) => arg.status);
  const local_3 = local_2cae01a0((arg) => arg.enabled);
  imported_4(() => {
    fn_5faaba93();
    fn_2f095d1b();
  }, []);
  imported_4(() => {
    window.addEventListener("online", fn_a3644b32);
    window.addEventListener("focus", fn_a3644b32);
    return () => {
      window.removeEventListener("online", fn_a3644b32);
      window.removeEventListener("focus", fn_a3644b32);
    };
  }, []);
  return {
    status:
      local === "unauthenticated"
        ? "denied"
        : local !== "authenticated"
          ? "checking"
          : local_2 === "error" && local_3
            ? "allowed"
            : local_2,
    retry: () => {
      local_f06debfc_2 = Date.now();
      fn_2f095d1b(true);
    },
  };
}
const local_40cbf36e = {
  maxContours: 24,
  maxPointsPerContour: 96,
  maxTotalPoints: 720,
};
function fn_eb299f98(arg) {
  if (
    !Array.isArray(arg) ||
    arg.length < 1 ||
    arg.length > local_40cbf36e.maxContours
  ) {
    return null;
  }
  let local = 0;
  const local_2 = [];
  for (const local of arg) {
    if (
      !Array.isArray(local) ||
      local.length < 3 ||
      local.length > local_40cbf36e.maxPointsPerContour ||
      (local += local.length) > local_40cbf36e.maxTotalPoints
    ) {
      return null;
    }
    const local = [];
    for (const local of local) {
      if (
        !Array.isArray(local) ||
        local.length !== 2 ||
        ![local[0], local[1]].every(
          (arg) => Number.isInteger(arg) && arg >= 0 && arg <= 1000,
        )
      ) {
        return null;
      }
      const local = [
        local[0] === 0 ? 0 : local[0],
        local[1] === 0 ? 0 : local[1],
      ];
      const local_2 = local.at(-1);
      if (!local_2 || local_2[0] !== local[0] || local_2[1] !== local[1]) {
        local.push(local);
      }
    }
    const local_2 = local[0];
    const local_3 = local.at(-1);
    if (
      local_2 &&
      local_3 &&
      local_2[0] === local_3[0] &&
      local_2[1] === local_3[1]
    ) {
      local.pop();
    }
    if (
      local.length < 3 ||
      new Set(local.map((arg) => arg.join(","))).size < 3
    ) {
      return null;
    }
    const local_4 = local[0];
    const local_5 = local[1];
    if (
      !local.some(
        (arg) =>
          (local_5[0] - local_4[0]) * (arg[1] - local_4[1]) !==
          (local_5[1] - local_4[1]) * (arg[0] - local_4[0]),
      )
    ) {
      return null;
    }
    local_2.push(local);
  }
  return local_2;
}
function symbol_023(arg) {
  const local = fn_eb299f98(arg);
  return local !== null && JSON.stringify(local) === JSON.stringify(arg);
}
const local_d42d99ac = {
  pumpkin: [
    "halloween.pumpkin.grin",
    "halloween.pumpkin.wink",
    "halloween.pumpkin.cat",
    "halloween.pumpkin.custom",
  ],
  frame: ["halloween.frame.sweet-tooth"],
  pin: ["halloween.pin.full-jar", "halloween.pin.participant"],
};
function fn_2a30fc3b({ assetKey: arg, parameters: arg_2 }) {
  const local = Object.keys(arg_2).sort();
  const { glow: local_2, thanks: local_3, templateId: local_4 } = arg_2;
  const local_5 = local
    .filter((arg) => arg !== "glow" && arg !== "thanks")
    .join(",");
  if (
    (local.includes("glow") &&
      !(Number.isSafeInteger(local_2) && local_2 >= 0 && local_2 <= 5)) ||
    (local.includes("thanks") &&
      !(Number.isSafeInteger(local_3) && local_3 >= 0)) ||
    typeof local_4 !== "string"
  ) {
    return false;
  }
  if (local_4 === "custom") {
    return (
      arg === "halloween.pumpkin.custom" &&
      local_5 === "contours,templateId" &&
      symbol_023(arg_2.contours)
    );
  }
  return local_5 === "templateId" && arg === `halloween.pumpkin.${local_4}`;
}
function fn_dbe99fe3(arg) {
  if (arg.slot === "pumpkin") {
    return fn_2a30fc3b(arg);
  }
  return Object.keys(arg.parameters).length === 0;
}
function symbol_020(arg) {
  if (!arg || typeof arg !== "object") {
    return null;
  }
  const local = arg;
  if (
    typeof local.eventId !== "string" ||
    !/^[a-z0-9][a-z0-9_-]{0,99}$/.test(local.eventId) ||
    !Number.isSafeInteger(local.lifecycleEpoch) ||
    local.lifecycleEpoch < 1 ||
    !Number.isSafeInteger(local.revision) ||
    local.revision < 1 ||
    typeof local.expiresAt !== "string" ||
    !Number.isFinite(Date.parse(local.expiresAt)) ||
    !Array.isArray(local.effects) ||
    local.effects.length > 3
  ) {
    return null;
  }
  const local_2 = new Set();
  for (const local of local.effects) {
    if (
      !local ||
      typeof local !== "object" ||
      Array.isArray(local) ||
      Object.keys(local).sort().join(",") !== "assetKey,parameters,slot" ||
      typeof local.slot !== "string" ||
      typeof local.assetKey !== "string" ||
      !Object.hasOwn(local_d42d99ac, local.slot) ||
      local_2.has(local.slot) ||
      !local_d42d99ac[local.slot].includes(local.assetKey) ||
      !local.parameters ||
      typeof local.parameters !== "object" ||
      Array.isArray(local.parameters) ||
      !fn_dbe99fe3(local)
    ) {
      return null;
    }
    local_2.add(local.slot);
  }
  return {
    ...local,
    effects: local.effects.map((arg) => ({
      ...arg,
      parameters: structuredClone(arg.parameters),
    })),
  };
}
function symbol_016(arg, arg_2, arg_3) {
  const local = symbol_020(arg);
  if (
    !local ||
    !arg_2 ||
    arg_2.slug !== "halloween" ||
    !arg_2.visible ||
    arg_2.eventId !== local.eventId ||
    arg_2.lifecycleEpoch !== local.lifecycleEpoch ||
    !arg_2.startsAt ||
    !arg_2.displayUntil ||
    Date.parse(arg_2.startsAt) > arg_3 ||
    !Number.isFinite(Date.parse(arg_2.startsAt)) ||
    !Number.isFinite(Date.parse(arg_2.displayUntil)) ||
    Math.min(Date.parse(local.expiresAt), Date.parse(arg_2.displayUntil)) <=
      arg_3
  ) {
    return null;
  }
  return local;
}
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
};
