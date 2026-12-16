const local_080376f9 = (
  arg,
  arg_2 = local_080376f9,
  arg_3 = arg_2.f ||
    (arg_2.f = [
      "assets/YearRecapDialog.js",
      "assets/postsApi.js",
      "assets/contracts.js",
      "assets/postsApi.css",
      "assets/RecapStory.js",
      "assets/unresolved-001.js",
      "assets/unresolved-002.css",
      "assets/Events.module.js",
      "assets/Events.css",
      "assets/PostHeader.module.js",
      "assets/PostHeader.css",
      "assets/IconZoomIn.js",
      "assets/RecapStory.css",
      "assets/tourUI.js",
      "assets/werewolf.js",
      "assets/werewolf.css",
      "assets/assets.js",
      "assets/assets.css",
      "assets/store.js",
      "assets/subscriptionApi.js",
      "assets/tourUI.css",
      "assets/unresolved-003.js",
      "assets/postsStore.js",
      "assets/postsStore.css",
      "assets/unresolved-004.css",
      "assets/anniversary-replay.js",
      "assets/IconTrash.js",
      "assets/commentsStore.js",
      "assets/anniversary-replay.css",
    ]),
) => arg.map((arg) => arg_3[arg]);
const local_e454ea41 = "modulepreload";
const local_4ffc1ed8 = function (arg) {
  return `/anniversary26/r04/${arg}`;
};
const local_603ced16 = {};
const symbol_028 = function (arg, arg_2, arg_3) {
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
    const local_3 = local_2?.nonce || local_2?.getAttribute("nonce");
    local = local(
      arg_2.map((arg) => {
        arg = local_4ffc1ed8(arg);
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
let local_657db3b7;
let local_657db3b7_2;
let local_657db3b7_3;
let local_657db3b7_4;
let local_657db3b7_5;
let local_657db3b7_6;
let local_657db3b7_7;
let local_657db3b7_8;
let local_657db3b7_9;
let local_657db3b7_10;
let local_657db3b7_11;
let local_657db3b7_12;
let local_657db3b7_13;
let local_657db3b7_14;
let local_657db3b7_15;
const local_603ced16_2 = {};
const local_0f018a95 = [];
const local_ad6d7392 =
  /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;
const local_2cae01a0 = Array.isArray;
function fn_be5cf4ce(arg, arg_2) {
  for (const local in arg_2) {
    arg[local] = arg_2[local];
  }
  return arg;
}
function fn_c05b34ab(arg) {
  if (arg && arg.parentNode) {
    arg.parentNode.removeChild(arg);
  }
}
export function fn_ba0330ef(arg, arg_2, arg_3) {
  let local;
  let local_2;
  let local_3;
  const local_4 = {};
  for (local_3 in arg_2) {
    if (local_3 == "key") {
      local = arg_2[local_3];
    } else if (local_3 == "ref") {
      local_2 = arg_2[local_3];
    } else {
      local_4[local_3] = arg_2[local_3];
    }
  }
  if (arguments.length > 2) {
    local_4.children =
      arguments.length > 3 ? local_657db3b7.call(arguments, 2) : arg_3;
  }
  if (typeof arg === "function" && arg.defaultProps != null) {
    for (local_3 in arg.defaultProps) {
      if (local_4[local_3] === undefined) {
        local_4[local_3] = arg.defaultProps[local_3];
      }
    }
  }
  return fn_1d9cb373(arg, local_4, local, local_2, null);
}
function fn_1d9cb373(arg, arg_2, arg_3, arg_4, arg_5) {
  const local = {
    type: arg,
    props: arg_2,
    key: arg_3,
    ref: arg_4,
    __k: null,
    __: null,
    __b: 0,
    __e: null,
    __c: null,
    constructor: undefined,
    __v: arg_5 ?? ++local_657db3b7_3,
    __i: -1,
    __u: 0,
  };
  if (arg_5 == null && local_657db3b7_2.vnode != null) {
    local_657db3b7_2.vnode(local);
  }
  return local;
}
function fn_e91fa79b() {
  return {
    current: null,
  };
}
function symbol_020(arg) {
  return arg.children;
}
class symbol_004 {
  constructor(arg, arg_2) {
    this.props = arg;
    this.context = arg_2;
  }
  setState(arg, arg_2) {
    let local;
    local =
      this.__s != null && this.__s != this.state
        ? this.__s
        : (this.__s = fn_be5cf4ce({}, this.state));
    if (typeof arg === "function") {
      arg = arg(fn_be5cf4ce({}, local), this.props);
    }
    if (arg) {
      fn_be5cf4ce(local, arg);
    }
    if (arg != null && this.__v) {
      if (arg_2) {
        this._sb.push(arg_2);
      }
      fn_006034fa(this);
    }
  }
  forceUpdate(arg) {
    if (this.__v) {
      this.__e = true;
      if (arg) {
        this.__h.push(arg);
      }
      fn_006034fa(this);
    }
  }
}
function fn_f258c0a1(arg, arg_2) {
  if (arg_2 == null) {
    if (arg.__) {
      return fn_f258c0a1(arg.__, arg.__i + 1);
    }
    return null;
  }
  let local;
  for (; arg_2 < arg.__k.length; arg_2++) {
    if ((local = arg.__k[arg_2]) != null && local.__e != null) {
      return local.__e;
    }
  }
  if (typeof arg.type === "function") {
    return fn_f258c0a1(arg);
  }
  return null;
}
function fn_ca08eaad(arg) {
  if (arg.__P && arg.__d) {
    const local = arg.__v;
    const local_2 = local.__e;
    const local_3 = [];
    const local_4 = [];
    const local_5 = fn_be5cf4ce({}, local);
    local_5.__v = local.__v + 1;
    if (local_657db3b7_2.vnode) {
      local_657db3b7_2.vnode(local_5);
    }
    fn_e73fbda1(
      arg.__P,
      local_5,
      local,
      arg.__n,
      arg.__P.namespaceURI,
      32 & local.__u ? [local_2] : null,
      local_3,
      local_2 ?? fn_f258c0a1(local),
      !!(32 & local.__u),
      local_4,
    );
    local_5.__v = local.__v;
    local_5.__.__k[local_5.__i] = local_5;
    fn_863f0984(local_3, local_5, local_4);
    local.__e = null;
    local.__ = null;
    if (local_5.__e != local_2) {
      fn_d7134463(local_5);
    }
  }
}
function fn_d7134463(arg) {
  if ((arg = arg.__) != null && arg.__c != null) {
    arg.__e = null;
    arg.__c.base = null;
    arg.__k.some(function (arg) {
      if (arg != null && arg.__e != null) {
        return (arg.__e = arg.__c.base = arg.__e);
      }
    });
    return fn_d7134463(arg);
  }
}
function fn_006034fa(arg) {
  if (
    (!arg.__d &&
      (arg.__d = true) &&
      local_657db3b7_4.push(arg) &&
      !fn_7b6c3887.__r++) ||
    local_657db3b7_5 != local_657db3b7_2.debounceRendering
  ) {
    (
      (local_657db3b7_5 = local_657db3b7_2.debounceRendering) ||
      local_657db3b7_6
    )(fn_7b6c3887);
  }
}
function fn_7b6c3887() {
  try {
    let local;
    let local_2 = 1;
    while (local_657db3b7_4.length) {
      if (local_657db3b7_4.length > local_2) {
        local_657db3b7_4.sort(local_657db3b7_7);
      }
      local = local_657db3b7_4.shift();
      local_2 = local_657db3b7_4.length;
      fn_ca08eaad(local);
    }
  } finally {
    local_657db3b7_4.length = 0;
    fn_7b6c3887.__r = 0;
  }
}
function fn_aa0c93e7(
  arg,
  arg_2,
  arg_3,
  arg_4,
  arg_5,
  arg_6,
  arg_7,
  arg_8,
  arg_9,
  arg_10,
  arg_11,
) {
  let local;
  let local_2;
  let local_3;
  let local_4;
  let local_5;
  let local_6;
  const local_7 = (arg_4 && arg_4.__k) || local_0f018a95;
  const local_8 = arg_2.length;
  arg_9 = fn_fc873439(arg_3, arg_2, local_7, arg_9, local_8);
  for (local = 0; local < local_8; local++) {
    if ((local_3 = arg_3.__k[local]) != null) {
      local_2 = (local_3.__i != -1 && local_7[local_3.__i]) || local_603ced16_2;
      local_3.__i = local;
      local_6 = fn_e73fbda1(
        arg,
        local_3,
        local_2,
        arg_5,
        arg_6,
        arg_7,
        arg_8,
        arg_9,
        arg_10,
        arg_11,
      );
      local_4 = local_3.__e;
      if (local_3.ref && local_2.ref != local_3.ref) {
        if (local_2.ref) {
          fn_1e9bf172(local_2.ref, null, local_3);
        }
        arg_11.push(local_3.ref, local_3.__c || local_4, local_3);
      }
      if (local_5 == null && local_4 != null) {
        local_5 = local_4;
      }
      if (4 & local_3.__u) {
        arg_9 = fn_5aa516a7(local_3, arg_9, arg);
        if (local_2.__e) {
          local_2.__e = null;
        }
      } else if (typeof local_3.type === "function" && local_6 !== undefined) {
        arg_9 = local_6;
      } else if (local_4) {
        arg_9 = local_4.nextSibling;
      }
      local_3.__u &= -7;
    }
  }
  arg_3.__e = local_5;
  return arg_9;
}
function fn_fc873439(arg, arg_2, arg_3, arg_4, arg_5) {
  let local;
  let local_2;
  let local_3;
  let local_4;
  let local_5;
  const local_6 = arg_3.length;
  let local_7 = local_6;
  let local_8 = 0;
  arg.__k = new Array(arg_5);
  for (local = 0; local < arg_5; local++) {
    if (
      (local_2 = arg_2[local]) != null &&
      typeof local_2 !== "boolean" &&
      typeof local_2 !== "function"
    ) {
      if (
        typeof local_2 === "string" ||
        typeof local_2 === "number" ||
        typeof local_2 === "bigint" ||
        local_2.constructor == String
      ) {
        local_2 = arg.__k[local] = fn_1d9cb373(null, local_2, null, null, null);
      } else if (local_2cae01a0(local_2)) {
        local_2 = arg.__k[local] = fn_1d9cb373(
          symbol_020,
          {
            children: local_2,
          },
          null,
          null,
          null,
        );
      } else if (local_2.constructor === undefined && local_2.__b > 0) {
        local_2 = arg.__k[local] = fn_1d9cb373(
          local_2.type,
          local_2.props,
          local_2.key,
          local_2.ref ? local_2.ref : null,
          local_2.__v,
        );
      } else {
        arg.__k[local] = local_2;
      }
      local_4 = local + local_8;
      local_2.__ = arg;
      local_2.__b = arg.__b + 1;
      local_3 = null;
      (local_5 = local_2.__i = fn_c884de1f(local_2, arg_3, local_4, local_7)) !=
        -1 && (local_7--, (local_3 = arg_3[local_5]) && (local_3.__u |= 2));
      local_3 == null || local_3.__v == null
        ? (local_5 == -1 &&
            (arg_5 > local_6 ? local_8-- : arg_5 < local_6 && local_8++),
          typeof local_2.type !== "function" && (local_2.__u |= 4))
        : local_5 != local_4 &&
          (local_5 == local_4 - 1
            ? local_8--
            : local_5 == local_4 + 1
              ? local_8++
              : (local_5 > local_4 ? local_8-- : local_8++,
                (local_2.__u |= 4)));
    } else {
      arg.__k[local] = null;
    }
  }
  if (local_7) {
    for (local = 0; local < local_6; local++) {
      if ((local_3 = arg_3[local]) != null && (2 & local_3.__u) == 0) {
        if (local_3.__e == arg_4) {
          arg_4 = fn_f258c0a1(local_3);
        }
        fn_1ce07fc5(local_3, local_3);
      }
    }
  }
  return arg_4;
}
function fn_5aa516a7(arg, arg_2, arg_3) {
  let local;
  let local_2;
  if (typeof arg.type === "function") {
    local = arg.__k;
    for (local_2 = 0; local && local_2 < local.length; local_2++) {
      if (local[local_2]) {
        local[local_2].__ = arg;
        arg_2 = fn_5aa516a7(local[local_2], arg_2, arg_3);
      }
    }
    return arg_2;
  }
  if (arg.__e != arg_2) {
    if (arg_2 && arg.type && !arg_2.parentNode) {
      arg_2 = fn_f258c0a1(arg);
    }
    arg_2 = arg_3.insertBefore(arg.__e, arg_2 || null);
  }
  do {
    arg_2 = arg_2 && arg_2.nextSibling;
  } while (arg_2 != null && arg_2.nodeType == 8);
  return arg_2;
}
function symbol_007(arg, arg_2) {
  arg_2 = arg_2 || [];
  arg == null ||
    typeof arg === "boolean" ||
    (local_2cae01a0(arg)
      ? arg.some(function (arg) {
          symbol_007(arg, arg_2);
        })
      : arg_2.push(arg));
  return arg_2;
}
function fn_c884de1f(arg, arg_2, arg_3, arg_4) {
  let local;
  let local_2;
  let local_3;
  const local_4 = arg.key;
  const local_5 = arg.type;
  let local_6 = arg_2[arg_3];
  const local_7 = local_6 != null && (2 & local_6.__u) == 0;
  if (
    (local_6 === null && local_4 == null) ||
    (local_7 && local_4 == local_6.key && local_5 == local_6.type)
  ) {
    return arg_3;
  }
  if (arg_4 > (local_7 ? 1 : 0)) {
    local = arg_3 - 1;
    for (local_2 = arg_3 + 1; local >= 0 || local_2 < arg_2.length;) {
      if (
        (local_6 = arg_2[(local_3 = local >= 0 ? local-- : local_2++)]) !=
          null &&
        (2 & local_6.__u) == 0 &&
        local_4 == local_6.key &&
        local_5 == local_6.type
      ) {
        return local_3;
      }
    }
  }
  return -1;
}
function fn_9175ac3d(arg, arg_2, arg_3) {
  if (arg_2[0] == "-") {
    arg.setProperty(arg_2, arg_3 ?? "");
  } else {
    arg[arg_2] =
      arg_3 == null
        ? ""
        : typeof arg_3 !== "number" || local_ad6d7392.test(arg_2)
          ? arg_3
          : `${arg_3}px`;
  }
}
function fn_6e5269e1(arg, arg_2, arg_3, arg_4, arg_5) {
  let local;
  let local_2;
  e: if (arg_2 == "style") {
    if (typeof arg_3 === "string") {
      arg.style.cssText = arg_3;
    } else {
      if (typeof arg_4 === "string") {
        arg.style.cssText = arg_4 = "";
      }
      if (arg_4) {
        for (arg_2 in arg_4) {
          if (!(arg_3 && arg_2 in arg_3)) {
            fn_9175ac3d(arg.style, arg_2, "");
          }
        }
      }
      if (arg_3) {
        for (arg_2 in arg_3) {
          if (!(arg_4 && arg_3[arg_2] == arg_4[arg_2])) {
            fn_9175ac3d(arg.style, arg_2, arg_3[arg_2]);
          }
        }
      }
    }
  } else if (arg_2[0] == "o" && arg_2[1] == "n") {
    local = arg_2 != (arg_2 = arg_2.replace(local_657db3b7_11, "$1"));
    local_2 = arg_2.toLowerCase();
    arg_2 =
      local_2 in arg || arg_2 == "onFocusOut" || arg_2 == "onFocusIn"
        ? local_2.slice(2)
        : arg_2.slice(2);
    if (!arg.l) {
      arg.l = {};
    }
    arg.l[arg_2 + local] = arg_3;
    if (arg_3) {
      if (arg_4) {
        arg_3[local_657db3b7_10] = arg_4[local_657db3b7_10];
      } else {
        arg_3[local_657db3b7_10] = local_657db3b7_12;
        arg.addEventListener(
          arg_2,
          local ? local_657db3b7_14 : local_657db3b7_13,
          local,
        );
      }
    } else {
      arg.removeEventListener(
        arg_2,
        local ? local_657db3b7_14 : local_657db3b7_13,
        local,
      );
    }
  } else {
    if (arg_5 == "http://www.w3.org/2000/svg") {
      arg_2 = arg_2.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    } else if (
      arg_2 != "width" &&
      arg_2 != "height" &&
      arg_2 != "href" &&
      arg_2 != "list" &&
      arg_2 != "form" &&
      arg_2 != "tabIndex" &&
      arg_2 != "download" &&
      arg_2 != "rowSpan" &&
      arg_2 != "colSpan" &&
      arg_2 != "role" &&
      arg_2 != "popover" &&
      arg_2 in arg
    ) {
      try {
        arg[arg_2] = arg_3 ?? "";
        break e;
      } catch {}
    }
    typeof arg_3 === "function" ||
      (arg_3 == null || (arg_3 === false && arg_2[4] != "-")
        ? arg.removeAttribute(arg_2)
        : arg.setAttribute(
            arg_2,
            arg_2 == "popover" && arg_3 == 1 ? "" : arg_3,
          ));
  }
}
function fn_f71afd3b(arg) {
  return function (arg) {
    if (this.l) {
      const local = this.l[arg.type + arg];
      if (arg[local_657db3b7_9] == null) {
        arg[local_657db3b7_9] = local_657db3b7_12++;
      } else if (arg[local_657db3b7_9] < local[local_657db3b7_10]) {
        return;
      }
      return local(local_657db3b7_2.event ? local_657db3b7_2.event(arg) : arg);
    }
  };
}
function fn_e73fbda1(
  arg,
  arg_2,
  arg_3,
  arg_4,
  arg_5,
  arg_6,
  arg_7,
  arg_8,
  arg_9,
  arg_10,
) {
  let local;
  let local_2;
  let local_3;
  let local_4;
  let local_5;
  let local_6;
  let local_7;
  let local_8;
  let local_9;
  let local_10;
  let local_11;
  let local_12;
  let local_13;
  let local_14;
  let local_15;
  let local_16;
  const local_17 = arg_2.type;
  if (arg_2.constructor !== undefined) {
    return null;
  }
  if (128 & arg_3.__u) {
    arg_9 = !!(32 & arg_3.__u);
    arg_6 = [(arg_8 = arg_2.__e = arg_3.__e)];
  }
  if ((local = local_657db3b7_2.__b)) {
    local(arg_2);
  }
  e: if (typeof local_17 === "function") {
    local_2 = arg_7.length;
    try {
      local_9 = arg_2.props;
      local_10 = local_17.prototype && local_17.prototype.render;
      local_11 = (local = local_17.contextType) && arg_4[local.__c];
      local_12 = local ? (local_11 ? local_11.props.value : local.__) : arg_4;
      if (arg_3.__c) {
        local_8 = (local_3 = arg_2.__c = arg_3.__c).__ = local_3.__E;
      } else {
        if (local_10) {
          arg_2.__c = local_3 = new local_17(local_9, local_12);
        } else {
          arg_2.__c = local_3 = new symbol_004(local_9, local_12);
          local_3.constructor = local_17;
          local_3.render = fn_194ce442;
        }
        if (local_11) {
          local_11.sub(local_3);
        }
        if (!local_3.state) {
          local_3.state = {};
        }
        local_3.__n = arg_4;
        local_4 = local_3.__d = true;
        local_3.__h = [];
        local_3._sb = [];
      }
      if (local_10 && local_3.__s == null) {
        local_3.__s = local_3.state;
      }
      if (local_10 && local_17.getDerivedStateFromProps != null) {
        if (local_3.__s == local_3.state) {
          local_3.__s = fn_be5cf4ce({}, local_3.__s);
        }
        fn_be5cf4ce(
          local_3.__s,
          local_17.getDerivedStateFromProps(local_9, local_3.__s),
        );
      }
      local_5 = local_3.props;
      local_6 = local_3.state;
      local_3.__v = arg_2;
      if (local_4) {
        if (
          local_10 &&
          local_17.getDerivedStateFromProps == null &&
          local_3.componentWillMount != null
        ) {
          local_3.componentWillMount();
        }
        if (local_10 && local_3.componentDidMount != null) {
          local_3.__h.push(local_3.componentDidMount);
        }
      } else {
        if (
          local_10 &&
          local_17.getDerivedStateFromProps == null &&
          local_9 !== local_5 &&
          local_3.componentWillReceiveProps != null
        ) {
          local_3.componentWillReceiveProps(local_9, local_12);
        }
        if (
          arg_2.__v == arg_3.__v ||
          (!local_3.__e &&
            local_3.shouldComponentUpdate != null &&
            local_3.shouldComponentUpdate(local_9, local_3.__s, local_12) ===
              false)
        ) {
          if (arg_2.__v != arg_3.__v) {
            local_3.props = local_9;
            local_3.state = local_3.__s;
            local_3.__d = false;
          }
          arg_2.__e = arg_3.__e;
          arg_2.__k = arg_3.__k;
          arg_2.__k.some(function (arg) {
            if (arg) {
              arg.__ = arg_2;
            }
          });
          local_0f018a95.push.apply(local_3.__h, local_3._sb);
          local_3._sb = [];
          if (local_3.__h.length) {
            arg_7.push(local_3);
          }
          arg_8 = fn_f258c0a1(arg_3);
          break e;
        }
        if (local_3.componentWillUpdate != null) {
          local_3.componentWillUpdate(local_9, local_3.__s, local_12);
        }
        if (local_10 && local_3.componentDidUpdate != null) {
          local_3.__h.push(function () {
            local_3.componentDidUpdate(local_5, local_6, local_7);
          });
        }
      }
      local_3.context = local_12;
      local_3.props = local_9;
      local_3.__P = arg;
      local_3.__e = false;
      local_13 = local_657db3b7_2.__r;
      local_14 = 0;
      if (local_10) {
        local_3.state = local_3.__s;
        local_3.__d = false;
        if (local_13) {
          local_13(arg_2);
        }
        local = local_3.render(local_3.props, local_3.state, local_3.context);
        local_0f018a95.push.apply(local_3.__h, local_3._sb);
        local_3._sb = [];
      } else {
        do {
          local_3.__d = false;
          if (local_13) {
            local_13(arg_2);
          }
          local = local_3.render(local_3.props, local_3.state, local_3.context);
          local_3.state = local_3.__s;
        } while (local_3.__d && ++local_14 < 25);
      }
      local_3.state = local_3.__s;
      if (local_3.getChildContext != null) {
        arg_4 = fn_be5cf4ce(fn_be5cf4ce({}, arg_4), local_3.getChildContext());
      }
      if (local_10 && !local_4 && local_3.getSnapshotBeforeUpdate != null) {
        local_7 = local_3.getSnapshotBeforeUpdate(local_5, local_6);
      }
      local_15 =
        local != null && local.type === symbol_020 && local.key == null
          ? fn_1d345566(local.props.children)
          : local;
      arg_8 = fn_aa0c93e7(
        arg,
        local_2cae01a0(local_15) ? local_15 : [local_15],
        arg_2,
        arg_3,
        arg_4,
        arg_5,
        arg_6,
        arg_7,
        arg_8,
        arg_9,
        arg_10,
      );
      local_3.base = arg_2.__e;
      arg_2.__u &= -161;
      if (local_3.__h.length) {
        arg_7.push(local_3);
      }
      if (local_8) {
        local_3.__E = local_3.__ = null;
      }
    } catch (error) {
      arg_7.length = local_2;
      arg_2.__v = null;
      if (arg_9 || arg_6 != null) {
        if (error.then) {
          for (
            arg_2.__u |= arg_9 ? 160 : 128;
            arg_8 && arg_8.nodeType == 8 && arg_8.nextSibling;
          ) {
            arg_8 = arg_8.nextSibling;
          }
          if (arg_6 != null) {
            arg_6[arg_6.indexOf(arg_8)] = null;
          }
          arg_2.__e = arg_8;
        } else if (arg_6 != null) {
          for (local_16 = arg_6.length; local_16--;) {
            fn_c05b34ab(arg_6[local_16]);
          }
        }
      } else {
        arg_2.__e = arg_3.__e;
      }
      if (arg_2.__k == null) {
        arg_2.__k = arg_3.__k || [];
      }
      if (!error.then) {
        fn_5ae82f5a(arg_2);
      }
      local_657db3b7_2.__e(error, arg_2, arg_3);
    }
  } else {
    if (arg_6 == null && arg_2.__v == arg_3.__v) {
      arg_2.__k = arg_3.__k;
      arg_2.__e = arg_3.__e;
    } else {
      arg_8 = arg_2.__e = fn_a3f73b55(
        arg_3.__e,
        arg_2,
        arg_3,
        arg_4,
        arg_5,
        arg_6,
        arg_7,
        arg_9,
        arg_10,
      );
    }
  }
  if ((local = local_657db3b7_2.diffed)) {
    local(arg_2);
  }
  if (128 & arg_2.__u) {
    return undefined;
  }
  return arg_8;
}
function fn_5ae82f5a(arg) {
  arg &&
    (arg.__c && (arg.__c.__e = true), arg.__k && arg.__k.some(fn_5ae82f5a));
}
function fn_863f0984(arg, arg_2, arg_3) {
  for (let local = 0; local < arg_3.length; local++) {
    fn_1e9bf172(arg_3[local], arg_3[++local], arg_3[++local]);
  }
  if (local_657db3b7_2.__c) {
    local_657db3b7_2.__c(arg_2, arg);
  }
  arg.some(function (arg) {
    try {
      arg = arg.__h;
      arg.__h = [];
      arg.some(function (arg) {
        arg.call(arg);
      });
    } catch (error) {
      local_657db3b7_2.__e(error, arg.__v);
    }
  });
}
function fn_1d345566(arg) {
  if (typeof arg !== "object" || arg == null || arg.__b > 0) {
    return arg;
  }
  if (local_2cae01a0(arg)) {
    return arg.map(fn_1d345566);
  }
  if (arg.constructor !== undefined) {
    return null;
  }
  return fn_be5cf4ce({}, arg);
}
function fn_a3f73b55(
  arg,
  arg_2,
  arg_3,
  arg_4,
  arg_5,
  arg_6,
  arg_7,
  arg_8,
  arg_9,
) {
  let local;
  let local_2;
  let local_3;
  let local_4;
  let local_5;
  let local_6;
  let local_7;
  let local_8 = arg_3.props || local_603ced16_2;
  const local_9 = arg_2.props;
  const local_10 = arg_2.type;
  if (local_10 == "svg") {
    arg_5 = "http://www.w3.org/2000/svg";
  } else if (local_10 == "math") {
    arg_5 = "http://www.w3.org/1998/Math/MathML";
  } else if (!arg_5) {
    arg_5 = "http://www.w3.org/1999/xhtml";
  }
  if (arg_6 != null) {
    for (local = 0; local < arg_6.length; local++) {
      if (
        (local_5 = arg_6[local]) &&
        "setAttribute" in local_5 == !!local_10 &&
        (local_10 ? local_5.localName == local_10 : local_5.nodeType == 3)
      ) {
        arg = local_5;
        arg_6[local] = null;
        break;
      }
    }
  }
  if (arg == null) {
    if (local_10 == null) {
      return document.createTextNode(local_9);
    }
    arg = document.createElementNS(arg_5, local_10, local_9.is && local_9);
    if (arg_8) {
      if (local_657db3b7_2.__m) {
        local_657db3b7_2.__m(arg_2, arg_6);
      }
      arg_8 = false;
    }
    arg_6 = null;
  }
  if (local_10 == null) {
    if (!(local_8 === local_9 || (arg_8 && arg.data == local_9))) {
      arg.data = local_9;
    }
  } else {
    arg_6 =
      local_10 == "textarea" && local_9.defaultValue != null
        ? null
        : arg_6 && local_657db3b7.call(arg.childNodes);
    if (!arg_8 && arg_6 != null) {
      local_8 = {};
      for (local = 0; local < arg.attributes.length; local++) {
        local_8[(local_5 = arg.attributes[local]).name] = local_5.value;
      }
    }
    for (local in local_8) {
      local_5 = local_8[local];
      if (local == "dangerouslySetInnerHTML") {
        local_3 = local_5;
      } else if (!(
        local == "children" ||
        local in local_9 ||
        (local == "value" && "defaultValue" in local_9) ||
        (local == "checked" && "defaultChecked" in local_9)
      )) {
        fn_6e5269e1(arg, local, null, local_5, arg_5);
      }
    }
    for (local in local_9) {
      local_5 = local_9[local];
      if (local == "children") {
        local_4 = local_5;
      } else if (local == "dangerouslySetInnerHTML") {
        local_2 = local_5;
      } else if (local == "value") {
        local_6 = local_5;
      } else if (local == "checked") {
        local_7 = local_5;
      } else if (!(
        (arg_8 && typeof local_5 !== "function") ||
        local_8[local] === local_5
      )) {
        fn_6e5269e1(arg, local, local_5, local_8[local], arg_5);
      }
    }
    if (local_2) {
      if (!(
        arg_8 ||
        (local_3 &&
          (local_2.__html == local_3.__html || local_2.__html == arg.innerHTML))
      )) {
        arg.innerHTML = local_2.__html;
      }
      arg_2.__k = [];
    } else {
      if (local_3) {
        arg.innerHTML = "";
      }
      fn_aa0c93e7(
        arg_2.type == "template" ? arg.content : arg,
        local_2cae01a0(local_4) ? local_4 : [local_4],
        arg_2,
        arg_3,
        arg_4,
        local_10 == "foreignObject" ? "http://www.w3.org/1999/xhtml" : arg_5,
        arg_6,
        arg_7,
        arg_6 ? arg_6[0] : arg_3.__k && fn_f258c0a1(arg_3, 0),
        arg_8,
        arg_9,
      );
      if (arg_6 != null) {
        for (local = arg_6.length; local--;) {
          fn_c05b34ab(arg_6[local]);
        }
      }
    }
    if (!(arg_8 && local_10 != "textarea")) {
      local = "value";
      if (local_10 == "progress" && local_6 == null) {
        arg.removeAttribute("value");
      } else if (
        local_6 != null &&
        (local_6 !== arg[local] ||
          (local_10 == "progress" && !local_6) ||
          (local_10 == "option" && local_6 != local_8[local]))
      ) {
        fn_6e5269e1(arg, local, local_6, local_8[local], arg_5);
      }
      local = "checked";
      if (local_7 != null && local_7 != arg[local]) {
        fn_6e5269e1(arg, local, local_7, local_8[local], arg_5);
      }
    }
  }
  return arg;
}
function fn_1e9bf172(arg, arg_2, arg_3) {
  try {
    if (typeof arg === "function") {
      const local = typeof arg.__u === "function";
      if (local) {
        arg.__u();
      }
      if (!(local && arg_2 == null)) {
        arg.__u = arg(arg_2);
      }
    } else {
      arg.current = arg_2;
    }
  } catch (error) {
    local_657db3b7_2.__e(error, arg_3);
  }
}
function fn_1ce07fc5(arg, arg_2, arg_3) {
  let local;
  let local_2;
  if (local_657db3b7_2.unmount) {
    local_657db3b7_2.unmount(arg);
  }
  (local = arg.ref) &&
    ((local.current && local.current != arg.__e) ||
      fn_1e9bf172(local, null, arg_2));
  if ((local = arg.__c) != null) {
    if (local.componentWillUnmount) {
      try {
        local.componentWillUnmount();
      } catch (error) {
        local_657db3b7_2.__e(error, arg_2);
      }
    }
    local.base = null;
    local.__P = null;
    local.__n = null;
  }
  if ((local = arg.__k)) {
    for (local_2 = 0; local_2 < local.length; local_2++) {
      if (local[local_2]) {
        fn_1ce07fc5(
          local[local_2],
          arg_2,
          arg_3 || typeof arg.type !== "function",
        );
      }
    }
  }
  if (!arg_3) {
    fn_c05b34ab(arg.__e);
  }
  arg.__c = undefined;
  arg.__ = undefined;
  arg.__e = undefined;
}
function fn_194ce442(arg, arg_2, arg_3) {
  return this.constructor(arg, arg_3);
}
function fn_5297d6e7(arg, arg_2, arg_3) {
  let local;
  let local_2;
  let local_3;
  let local_4;
  if (arg_2 == document) {
    arg_2 = document.documentElement;
  }
  if (local_657db3b7_2.__) {
    local_657db3b7_2.__(arg, arg_2);
  }
  local_2 = (local = typeof arg_3 === "function")
    ? null
    : (arg_3 && arg_3.__k) || arg_2.__k;
  local_3 = [];
  local_4 = [];
  fn_e73fbda1(
    arg_2,
    (arg = ((!local && arg_3) || arg_2).__k =
      fn_ba0330ef(symbol_020, null, [arg])),
    local_2 || local_603ced16_2,
    local_603ced16_2,
    arg_2.namespaceURI,
    !local && arg_3
      ? [arg_3]
      : local_2
        ? null
        : arg_2.firstChild
          ? local_657db3b7.call(arg_2.childNodes)
          : null,
    local_3,
    !local && arg_3 ? arg_3 : local_2 ? local_2.__e : arg_2.firstChild,
    local,
    local_4,
  );
  fn_863f0984(local_3, arg, local_4);
  arg.props.children = null;
}
function fn_73211618(arg, arg_2) {
  fn_5297d6e7(arg, arg_2, fn_73211618);
}
function symbol_024(arg, arg_2, arg_3) {
  let local;
  let local_2;
  let local_3;
  let local_4;
  const local_5 = fn_be5cf4ce({}, arg.props);
  if (arg.type && arg.type.defaultProps) {
    local_4 = arg.type.defaultProps;
  }
  for (local_3 in arg_2) {
    if (local_3 == "key") {
      local = arg_2[local_3];
    } else if (local_3 == "ref") {
      local_2 = arg_2[local_3];
    } else {
      local_5[local_3] =
        arg_2[local_3] === undefined && local_4 != null
          ? local_4[local_3]
          : arg_2[local_3];
    }
  }
  if (arguments.length > 2) {
    local_5.children =
      arguments.length > 3 ? local_657db3b7.call(arguments, 2) : arg_3;
  }
  return fn_1d9cb373(
    arg.type,
    local_5,
    local || arg.key,
    local_2 || arg.ref,
    null,
  );
}
function symbol_025(arg) {
  function fn(arg) {
    let local;
    let local_2;
    if (!this.getChildContext) {
      local = new Set();
      (local_2 = {})[fn.__c] = this;
      this.getChildContext = function () {
        return local_2;
      };
      this.componentWillUnmount = function () {
        local = null;
      };
      this.shouldComponentUpdate = function (arg) {
        if (this.props.value != arg.value) {
          local.forEach(function (arg) {
            arg.__e = true;
            fn_006034fa(arg);
          });
        }
      };
      this.sub = function (arg) {
        local.add(arg);
        const local = arg.componentWillUnmount;
        arg.componentWillUnmount = function () {
          if (local) {
            local.delete(arg);
          }
          if (local) {
            local.call(arg);
          }
        };
      };
    }
    return arg.children;
  }
  fn.__c = `__cC${local_657db3b7_15++}`;
  fn.__ = arg;
  fn.Provider = fn;
  fn.__l = fn;
  (fn.Consumer = function (arg, arg_2) {
    return arg.children(arg_2);
  }).contextType = fn;
  return fn;
}
local_657db3b7 = local_0f018a95.slice;
local_657db3b7_2 = {
  __e(arg, arg_2, arg_3, arg_4) {
    let local;
    let local_2;
    let local_3;
    while ((arg_2 = arg_2.__)) {
      if ((local = arg_2.__c) && !local.__) {
        try {
          if (
            (local_2 = local.constructor) &&
            local_2.getDerivedStateFromError != null
          ) {
            local.setState(local_2.getDerivedStateFromError(arg));
            local_3 = local.__d;
          }
          if (local.componentDidCatch != null) {
            local.componentDidCatch(arg, arg_4 || {});
            local_3 = local.__d;
          }
          if (local_3) {
            return (local.__E = local);
          }
        } catch (error) {
          arg = error;
        }
      }
    }
    throw arg;
  },
};
local_657db3b7_3 = 0;
symbol_004.prototype.render = symbol_020;
local_657db3b7_4 = [];
local_657db3b7_6 =
  typeof Promise === "function"
    ? Promise.prototype.then.bind(Promise.resolve())
    : setTimeout;
local_657db3b7_7 = function (arg, arg_2) {
  return arg.__v.__b - arg_2.__v.__b;
};
fn_7b6c3887.__r = 0;
local_657db3b7_8 = Math.random().toString(8);
local_657db3b7_9 = `__d${local_657db3b7_8}`;
local_657db3b7_10 = `__a${local_657db3b7_8}`;
local_657db3b7_11 = /(PointerCapture)$|Capture$/i;
local_657db3b7_12 = 0;
local_657db3b7_13 = fn_f71afd3b(false);
local_657db3b7_14 = fn_f71afd3b(true);
local_657db3b7_15 = 0;
let local_f06debfc = 0;
export function fn_b2d54215(arg, arg_2, arg_3, arg_4, arg_5, arg_6) {
  if (!arg_2) {
    arg_2 = {};
  }
  let local;
  let local_2;
  let local_3 = arg_2;
  if ("ref" in local_3) {
    local_3 = {};
    for (local_2 in arg_2) {
      if (local_2 == "ref") {
        local = arg_2[local_2];
      } else {
        local_3[local_2] = arg_2[local_2];
      }
    }
  }
  const local_4 = {
    type: arg,
    props: local_3,
    key: arg_3,
    ref: local,
    __k: null,
    __: null,
    __b: 0,
    __e: null,
    __c: null,
    constructor: undefined,
    __v: --local_f06debfc,
    __i: -1,
    __u: 0,
    __source: arg_5,
    __self: arg_6,
  };
  if (typeof arg === "function" && (local = arg.defaultProps)) {
    for (local_2 in local) {
      if (local_3[local_2] === undefined) {
        local_3[local_2] = local[local_2];
      }
    }
  }
  if (local_657db3b7_2.vnode) {
    local_657db3b7_2.vnode(local_4);
  }
  return local_4;
}
let local_657db3b7_16;
let local_657db3b7_17;
let local_657db3b7_18;
let local_657db3b7_19;
let local_f06debfc_2 = 0;
const local_0f018a95_2 = [];
const local_f090a36f = local_657db3b7_2;
const local_2cae01a0_2 = local_f090a36f.__b;
const local_2cae01a0_3 = local_f090a36f.__r;
const local_2cae01a0_4 = local_f090a36f.diffed;
const local_2cae01a0_5 = local_f090a36f.__c;
const local_2cae01a0_6 = local_f090a36f.unmount;
const local_2cae01a0_7 = local_f090a36f.__;
function fn_8de7da45(arg, arg_2) {
  if (local_f090a36f.__h) {
    local_f090a36f.__h(local_657db3b7_17, arg, local_f06debfc_2 || arg_2);
  }
  local_f06debfc_2 = 0;
  const local =
    local_657db3b7_17.__H ||
    (local_657db3b7_17.__H = {
      __: [],
      __h: [],
    });
  if (arg >= local.__.length) {
    local.__.push({});
  }
  return local.__[arg];
}
function symbol_031(arg) {
  local_f06debfc_2 = 1;
  return symbol_019(fn_bd290b6f, arg);
}
function symbol_019(arg, arg_2, arg_3) {
  const local = fn_8de7da45(local_657db3b7_16++, 2);
  local.t = arg;
  if (
    !local.__c &&
    ((local.__ = [
      arg_3 ? arg_3(arg_2) : fn_bd290b6f(undefined, arg_2),
      function (arg) {
        const local = local.__N ? local.__N[0] : local.__[0];
        const local_2 = local.t(local, arg);
        if (local !== local_2) {
          local.__N = [local_2, local.__[1]];
          local.__c.setState({});
        }
      },
    ]),
    (local.__c = local_657db3b7_17),
    !local_657db3b7_17.__f)
  ) {
    const local = function (arg, arg_2, arg_3) {
      if (!local.__c.__H) {
        return true;
      }
      let local = false;
      let local_2 = local.__c.props !== arg;
      local.__c.__H.__.some(function (arg) {
        if (arg.__N) {
          local = true;
          const local = arg.__[0];
          arg.__ = arg.__N;
          arg.__N = undefined;
          if (local !== arg.__[0]) {
            local_2 = true;
          }
        }
      });
      if (local_2) {
        const local = local_2.call(this, arg, arg_2, arg_3);
        if (local) {
          return local || local_2;
        }
        return local;
      }
      return !local || local_2;
    };
    local_657db3b7_17.__f = true;
    var local_2 = local_657db3b7_17.shouldComponentUpdate;
    const local_2 = local_657db3b7_17.componentWillUpdate;
    local_657db3b7_17.componentWillUpdate = function (arg, arg_2, arg_3) {
      if (this.__e) {
        const local = local_2;
        local_2 = undefined;
        local(arg, arg_2, arg_3);
        local_2 = local;
      }
      if (local_2) {
        local_2.call(this, arg, arg_2, arg_3);
      }
    };
    local_657db3b7_17.shouldComponentUpdate = local;
  }
  return local.__N || local.__;
}
function symbol_035(arg, arg_2) {
  const local = fn_8de7da45(local_657db3b7_16++, 3);
  if (!local_f090a36f.__s && fn_3a986a6c(local.__H, arg_2)) {
    local.__ = arg;
    local.u = arg_2;
    local_657db3b7_17.__H.__h.push(local);
  }
}
function symbol_042(arg, arg_2) {
  const local = fn_8de7da45(local_657db3b7_16++, 4);
  if (!local_f090a36f.__s && fn_3a986a6c(local.__H, arg_2)) {
    local.__ = arg;
    local.u = arg_2;
    local_657db3b7_17.__h.push(local);
  }
}
function symbol_002(arg) {
  local_f06debfc_2 = 5;
  return symbol_021(function () {
    return {
      current: arg,
    };
  }, []);
}
function symbol_048(arg, arg_2, arg_3) {
  local_f06debfc_2 = 6;
  symbol_042(
    function () {
      if (typeof arg === "function") {
        const local = arg(arg_2());
        return function () {
          arg(null);
          if (local && typeof local === "function") {
            local();
          }
        };
      }
      if (arg) {
        arg.current = arg_2();
        return function () {
          return (arg.current = null);
        };
      }
    },
    arg_3 == null ? arg_3 : arg_3.concat(arg),
  );
}
function symbol_021(arg, arg_2) {
  const local = fn_8de7da45(local_657db3b7_16++, 7);
  if (fn_3a986a6c(local.__H, arg_2)) {
    local.__ = arg();
    local.__H = arg_2;
    local.__h = arg;
  }
  return local.__;
}
export function fn_24f752e7(arg, arg_2) {
  local_f06debfc_2 = 8;
  return symbol_021(function () {
    return arg;
  }, arg_2);
}
function symbol_049(arg) {
  const local = local_657db3b7_17.context[arg.__c];
  const local_2 = fn_8de7da45(local_657db3b7_16++, 9);
  local_2.c = arg;
  if (local) {
    return (
      local_2.__ == null && ((local_2.__ = true), local.sub(local_657db3b7_17)),
      local.props.value
    );
  }
  return arg.__;
}
function fn_b0431071(arg, arg_2) {
  if (local_f090a36f.useDebugValue) {
    local_f090a36f.useDebugValue(arg_2 ? arg_2(arg) : arg);
  }
}
function symbol_039() {
  const local = fn_8de7da45(local_657db3b7_16++, 11);
  if (!local.__) {
    for (
      var local_2 = local_657db3b7_17.__v;
      local_2 !== null && !local_2.__m && local_2.__ !== null;
    ) {
      local_2 = local_2.__;
    }
    const local = local_2.__m || (local_2.__m = [0, 0]);
    local.__ = `P${local[0]}-${local[1]++}`;
  }
  return local.__;
}
function fn_fe4607d4() {
  let local;
  while ((local = local_0f018a95_2.shift())) {
    const local = local.__H;
    if (local.__P && local) {
      try {
        local.__h.some(fn_ec371939);
        local.__h.some(fn_f8b704f8);
        local.__h = [];
      } catch (error) {
        local.__h = [];
        local_f090a36f.__e(error, local.__v);
      }
    }
  }
}
local_f090a36f.__b = function (arg) {
  local_657db3b7_17 = null;
  if (local_2cae01a0_2) {
    local_2cae01a0_2(arg);
  }
};
local_f090a36f.__ = function (arg, arg_2) {
  if (arg && arg_2.__k && arg_2.__k.__m) {
    arg.__m = arg_2.__k.__m;
  }
  if (local_2cae01a0_7) {
    local_2cae01a0_7(arg, arg_2);
  }
};
local_f090a36f.__r = function (arg) {
  if (local_2cae01a0_3) {
    local_2cae01a0_3(arg);
  }
  local_657db3b7_16 = 0;
  const local = (local_657db3b7_17 = arg.__c).__H;
  local &&
    (local_657db3b7_18 === local_657db3b7_17
      ? ((local.__h = []),
        (local_657db3b7_17.__h = []),
        local.__.some(function (arg) {
          if (arg.__N) {
            arg.__ = arg.__N;
          }
          arg.u = undefined;
          arg.__N = undefined;
        }))
      : (local.__h.some(fn_ec371939),
        local.__h.some(fn_f8b704f8),
        (local.__h = []),
        (local_657db3b7_16 = 0)));
  local_657db3b7_18 = local_657db3b7_17;
};
local_f090a36f.diffed = function (arg) {
  if (local_2cae01a0_4) {
    local_2cae01a0_4(arg);
  }
  const local = arg.__c;
  if (local && local.__H) {
    local.__H.__h.length &&
      ((local_0f018a95_2.push(local) !== 1 &&
        local_657db3b7_19 === local_f090a36f.requestAnimationFrame) ||
        (
          (local_657db3b7_19 = local_f090a36f.requestAnimationFrame) ||
          fn_c3d22614
        )(fn_fe4607d4));
    local.__H.__.some(function (arg) {
      if (arg.u) {
        arg.__H = arg.u;
        arg.u = undefined;
      }
    });
  }
  local_657db3b7_18 = null;
  local_657db3b7_17 = null;
};
local_f090a36f.__c = function (arg, arg_2) {
  arg_2.some(function (arg) {
    try {
      arg.__h.some(fn_ec371939);
      arg.__h = arg.__h.filter(function (arg) {
        return !arg.__ || fn_f8b704f8(arg);
      });
    } catch (error) {
      arg_2.some(function (arg) {
        if (arg.__h) {
          arg.__h = [];
        }
      });
      arg_2 = [];
      local_f090a36f.__e(error, arg.__v);
    }
  });
  if (local_2cae01a0_5) {
    local_2cae01a0_5(arg, arg_2);
  }
};
local_f090a36f.unmount = function (arg) {
  if (local_2cae01a0_6) {
    local_2cae01a0_6(arg);
  }
  let local;
  const local_2 = arg.__c;
  if (local_2 && local_2.__H) {
    local_2.__H.__.some(function (arg) {
      try {
        fn_ec371939(arg);
      } catch (error) {
        local = error;
      }
    });
    local_2.__H = undefined;
    if (local) {
      local_f090a36f.__e(local, local_2.__v);
    }
  }
};
const local_ba3befec = typeof requestAnimationFrame === "function";
function fn_c3d22614(arg) {
  let local;
  const local_2 = function () {
    clearTimeout(local_3);
    if (local_ba3befec) {
      cancelAnimationFrame(local);
    }
    setTimeout(arg);
  };
  var local_3 = setTimeout(local_2, 35);
  if (local_ba3befec) {
    local = requestAnimationFrame(local_2);
  }
}
function fn_ec371939(arg) {
  const local = local_657db3b7_17;
  const local_2 = arg.__c;
  if (typeof local_2 === "function") {
    arg.__c = undefined;
    local_2();
  }
  local_657db3b7_17 = local;
}
function fn_f8b704f8(arg) {
  const local = local_657db3b7_17;
  arg.__c = arg.__();
  local_657db3b7_17 = local;
}
function fn_3a986a6c(arg, arg_2) {
  return (
    !arg ||
    arg.length !== arg_2.length ||
    arg_2.some(function (arg, arg_2) {
      return arg !== arg[arg_2];
    })
  );
}
function fn_bd290b6f(arg, arg_2) {
  if (typeof arg_2 === "function") {
    return arg_2(arg);
  }
  return arg_2;
}
function fn_be5cf4ce_2(arg, arg_2) {
  for (const local in arg_2) {
    arg[local] = arg_2[local];
  }
  return arg;
}
function fn_6364a171(arg, arg_2) {
  for (const local in arg) {
    if (local !== "__source" && !(local in arg_2)) {
      return true;
    }
  }
  for (const local in arg_2) {
    if (local !== "__source" && arg[local] !== arg_2[local]) {
      return true;
    }
  }
  return false;
}
function fn_fa7edb97(arg, arg_2) {
  const local = arg_2();
  const local_2 = symbol_031({
    t: {
      __: local,
      u: arg_2,
    },
  });
  const local_3 = local_2[0].t;
  const local_4 = local_2[1];
  symbol_042(
    function () {
      local_3.__ = local;
      local_3.u = arg_2;
      if (fn_785d9263(local_3)) {
        local_4({
          t: local_3,
        });
      }
    },
    [arg, local, arg_2],
  );
  symbol_035(
    function () {
      if (fn_785d9263(local_3)) {
        local_4({
          t: local_3,
        });
      }
      return arg(function () {
        if (fn_785d9263(local_3)) {
          local_4({
            t: local_3,
          });
        }
      });
    },
    [arg],
  );
  return local;
}
function fn_785d9263(arg) {
  try {
    return !(
      ((local = arg.__) === (local_2 = arg.u()) &&
        (local !== 0 || 1 / local == 1 / local_2)) ||
      (local != local && local_2 != local_2)
    );
  } catch {
    return true;
  }
  var local;
  var local_2;
}
function fn_bd7bb893(arg) {
  arg();
}
function fn_f354ee7e(arg) {
  return arg;
}
function fn_aba1f681() {
  return [false, fn_bd7bb893];
}
const local_f090a36f_2 = symbol_042;
function fn_183ac9a7(arg, arg_2) {
  this.props = arg;
  this.context = arg_2;
}
function symbol_015(arg, arg_2) {
  function fn(arg) {
    const local = this.props.ref;
    local != arg.ref &&
      local &&
      (typeof local === "function" ? local(null) : (local.current = null));
    if (arg_2) {
      return !arg_2(this.props, arg) || local != arg.ref;
    }
    return fn_6364a171(this.props, arg);
  }
  function fn_2(arg) {
    this.shouldComponentUpdate = fn;
    return fn_ba0330ef(arg, arg);
  }
  fn_2.displayName = `Memo(${arg.displayName || arg.name})`;
  fn_2.__f = true;
  fn_2.prototype.isReactComponent = true;
  fn_2.type = arg;
  return fn_2;
}
(fn_183ac9a7.prototype = new symbol_004()).isPureReactComponent = true;
fn_183ac9a7.prototype.shouldComponentUpdate = function (arg, arg_2) {
  return fn_6364a171(this.props, arg) || fn_6364a171(this.state, arg_2);
};
const local_2cae01a0_8 = local_657db3b7_2.__b;
local_657db3b7_2.__b = function (arg) {
  if (arg.type && arg.type.__f && arg.ref) {
    arg.props.ref = arg.ref;
    arg.ref = null;
  }
  if (local_2cae01a0_8) {
    local_2cae01a0_8(arg);
  }
};
const local_090e3b51 =
  (typeof Symbol !== "undefined" &&
    Symbol.for &&
    Symbol.for("react.forward_ref")) ||
  3911;
function symbol_005(arg) {
  function fn(arg) {
    const local = fn_be5cf4ce_2({}, arg);
    delete local.ref;
    return arg(local, arg.ref || null);
  }
  fn.$$typeof = local_090e3b51;
  fn.render = arg;
  fn.prototype.isReactComponent = true;
  fn.__f = true;
  fn.displayName = `ForwardRef(${arg.displayName || arg.name})`;
  return fn;
}
const local_22cd1784 = function (arg, arg_2) {
  if (arg == null) {
    return null;
  }
  return symbol_007(symbol_007(arg).map(arg_2));
};
const local_46ff30d2 = {
  map: local_22cd1784,
  forEach: local_22cd1784,
  count(arg) {
    if (arg) {
      return symbol_007(arg).length;
    }
    return 0;
  },
  only(arg) {
    const local = symbol_007(arg);
    if (local.length !== 1) {
      throw "Children.only";
    }
    return local[0];
  },
  toArray: symbol_007,
};
const local_2cae01a0_9 = local_657db3b7_2.__e;
local_657db3b7_2.__e = function (arg, arg_2, arg_3, arg_4) {
  if (arg.then) {
    let local;
    for (let local = arg_2; (local = local.__);) {
      if ((local = local.__c) && local.__c) {
        if (arg_2.__e == null) {
          arg_2.__e = arg_3.__e;
          arg_2.__k = arg_3.__k || [];
        }
        return local.__c(arg, arg_2);
      }
    }
  }
  local_2cae01a0_9(arg, arg_2, arg_3, arg_4);
};
const local_2cae01a0_10 = local_657db3b7_2.unmount;
function fn_55832ef8(arg, arg_2, arg_3) {
  if (arg) {
    if (arg.__c && arg.__c.__H) {
      arg.__c.__H.__.forEach(function (arg) {
        if (typeof arg.__c === "function") {
          arg.__c();
        }
      });
      arg.__c.__H = null;
    }
    if ((arg = fn_be5cf4ce_2({}, arg)).__c != null) {
      if (arg.__c.__P === arg_3) {
        arg.__c.__P = arg_2;
      }
      arg.__c.__e = true;
      arg.__c = null;
    }
    arg.__k =
      arg.__k &&
      arg.__k.map(function (arg) {
        return fn_55832ef8(arg, arg_2, arg_3);
      });
  }
  return arg;
}
function fn_66173163(arg, arg_2, arg_3) {
  if (arg && arg_3) {
    arg.__v = null;
    arg.__k =
      arg.__k &&
      arg.__k.map(function (arg) {
        return fn_66173163(arg, arg_2, arg_3);
      });
    if (arg.__c && arg.__c.__P === arg_2) {
      if (arg.__e) {
        arg_3.appendChild(arg.__e);
      }
      arg.__c.__e = true;
      arg.__c.__P = arg_3;
    }
  }
  return arg;
}
function symbol_017() {
  this.__u = 0;
  this.o = null;
  this.__b = null;
}
function fn_8da64650(arg) {
  const local = arg.__ && arg.__.__c;
  return local && local.__a && local.__a(arg);
}
function symbol_051(arg) {
  let local;
  let local_2;
  let local_3;
  let local_4 = null;
  function fn(arg) {
    if (!local) {
      (local = arg()).then(
        function (arg) {
          if (arg) {
            local_4 = arg.default || arg;
          }
          local_3 = true;
        },
        function (arg) {
          local_2 = arg;
          local_3 = true;
        },
      );
    }
    if (local_2) {
      throw local_2;
    }
    if (!local_3) {
      throw local;
    }
    if (local_4) {
      return fn_ba0330ef(local_4, arg);
    }
    return null;
  }
  fn.displayName = "Lazy";
  fn.__f = true;
  return fn;
}
function fn_d3fcfea0() {
  this.i = null;
  this.l = null;
}
local_657db3b7_2.unmount = function (arg) {
  const local = arg.__c;
  if (local) {
    local.__z = true;
  }
  if (local && local.__R) {
    local.__R();
  }
  if (local && 32 & arg.__u) {
    arg.type = null;
  }
  if (local_2cae01a0_10) {
    local_2cae01a0_10(arg);
  }
};
(symbol_017.prototype = new symbol_004()).__c = function (arg, arg_2) {
  const local = arg_2.__c;
  const local_2 = this;
  if (local_2.o == null) {
    local_2.o = [];
  }
  local_2.o.push(local);
  const local_3 = fn_8da64650(local_2.__v);
  let local_4 = false;
  const local_5 = function () {
    if (!(local_4 || local_2.__z)) {
      local_4 = true;
      local.__R = null;
      if (local_3) {
        local_3(local_7);
      } else {
        local_7();
      }
    }
  };
  local.__R = local_5;
  const local_6 = local.__P;
  local.__P = null;
  var local_7 = function () {
    if (!--local_2.__u) {
      if (local_2.state.__a) {
        const local = local_2.state.__a;
        local_2.__v.__k[0] = fn_66173163(local, local.__c.__P, local.__c.__O);
      }
      let local;
      for (
        local_2.setState({
          __a: (local_2.__b = null),
        });
        (local = local_2.o.pop());
      ) {
        local.__P = local_6;
        local.forceUpdate();
      }
    }
  };
  if (!(local_2.__u++ || 32 & arg_2.__u)) {
    local_2.setState({
      __a: (local_2.__b = local_2.__v.__k[0]),
    });
  }
  arg.then(local_5, local_5);
};
symbol_017.prototype.componentWillUnmount = function () {
  this.o = [];
};
symbol_017.prototype.render = function (arg, arg_2) {
  if (this.__b) {
    if (this.__v.__k) {
      const local = document.createElement("div");
      const local_2 = this.__v.__k[0].__c;
      this.__v.__k[0] = fn_55832ef8(
        this.__b,
        local,
        (local_2.__O = local_2.__P),
      );
    }
    this.__b = null;
  }
  const local = arg_2.__a && fn_ba0330ef(symbol_020, null, arg.fallback);
  if (local) {
    local.__u &= -33;
  }
  return [
    fn_ba0330ef(symbol_020, null, arg_2.__a ? null : arg.children),
    local,
  ];
};
const local_742546a5 = function (arg, arg_2, arg_3) {
  if (++arg_3[1] === arg_3[0]) {
    arg.l.delete(arg_2);
  }
  if (
    arg.props.revealOrder &&
    (arg.props.revealOrder[0] !== "t" || !arg.l.size)
  ) {
    for (arg_3 = arg.i; arg_3;) {
      while (arg_3.length > 3) {
        arg_3.pop()();
      }
      if (arg_3[1] < arg_3[0]) {
        break;
      }
      arg.i = arg_3 = arg_3[2];
    }
  }
};
function fn_9401c323(arg) {
  this.getChildContext = function () {
    return arg.context;
  };
  return arg.children;
}
function fn_36a62d06(arg) {
  const local = this;
  const local_2 = arg.h;
  local.componentWillUnmount = function () {
    fn_5297d6e7(null, local.v);
    local.v = null;
    local.h = null;
  };
  if (local.h && local.h !== local_2) {
    local.componentWillUnmount();
  }
  if (!local.v) {
    for (
      var local_3 = local.__v;
      local_3 !== null && !local_3.__m && local_3.__ !== null;
    ) {
      local_3 = local_3.__;
    }
    local.h = local_2;
    local.v = {
      nodeType: 1,
      parentNode: local_2,
      childNodes: [],
      __k: {
        __m: local_3.__m,
      },
      contains() {
        return true;
      },
      namespaceURI: local_2.namespaceURI,
      insertBefore(arg, arg_2) {
        this.childNodes.push(arg);
        local.h.insertBefore(arg, arg_2);
      },
      removeChild(arg) {
        this.childNodes.splice(this.childNodes.indexOf(arg) >>> 1, 1);
        local.h.removeChild(arg);
      },
    };
  }
  fn_5297d6e7(
    fn_ba0330ef(
      fn_9401c323,
      {
        context: local.context,
      },
      arg.__v,
    ),
    local.v,
  );
}
function symbol_001(arg, arg_2) {
  const local = fn_ba0330ef(fn_36a62d06, {
    __v: arg,
    h: arg_2,
  });
  local.containerInfo = arg_2;
  return local;
}
(fn_d3fcfea0.prototype = new symbol_004()).__a = function (arg) {
  const local = this;
  const local_2 = fn_8da64650(local.__v);
  const local_3 = local.l.get(arg);
  local_3[0]++;
  return function (arg) {
    const local = function () {
      if (local.props.revealOrder) {
        local_3.push(arg);
        local_742546a5(local, arg, local_3);
      } else {
        arg();
      }
    };
    if (local_2) {
      local_2(local);
    } else {
      local();
    }
  };
};
fn_d3fcfea0.prototype.render = function (arg) {
  this.i = null;
  this.l = new Map();
  const local = symbol_007(arg.children);
  if (arg.revealOrder && arg.revealOrder[0] === "b") {
    local.reverse();
  }
  for (let local = local.length; local--;) {
    this.l.set(local[local], (this.i = [1, 0, this.i]));
  }
  return arg.children;
};
fn_d3fcfea0.prototype.componentDidUpdate =
  fn_d3fcfea0.prototype.componentDidMount = function () {
    const local = this;
    this.l.forEach(function (arg, arg_2) {
      local_742546a5(local, arg_2, arg);
    });
  };
const local_04d34787 =
  (typeof Symbol !== "undefined" &&
    Symbol.for &&
    Symbol.for("react.element")) ||
  60103;
const local_967d76b0 =
  /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/;
const local_3e372c83 = /^on(Ani|Tra|Tou|BeforeInp|Compo)/;
const local_a6071b18 = /[A-Z0-9]/g;
const local_378539c9 = typeof document !== "undefined";
const local_550a1b14 = function (arg) {
  return (
    typeof Symbol !== "undefined" && typeof Symbol() === "symbol"
      ? /fil|che|rad/
      : /fil|che|ra/
  ).test(arg);
};
function fn_826376a5(arg, arg_2, arg_3) {
  if (arg_2.__k == null) {
    arg_2.textContent = "";
  }
  fn_5297d6e7(arg, arg_2);
  if (typeof arg_3 === "function") {
    arg_3();
  }
  if (arg) {
    return arg.__c;
  }
  return null;
}
function fn_618cc22a(arg, arg_2, arg_3) {
  fn_73211618(arg, arg_2);
  if (typeof arg_3 === "function") {
    arg_3();
  }
  if (arg) {
    return arg.__c;
  }
  return null;
}
symbol_004.prototype.isReactComponent = true;
[
  "componentWillMount",
  "componentWillReceiveProps",
  "componentWillUpdate",
].forEach(function (arg) {
  Object.defineProperty(symbol_004.prototype, arg, {
    configurable: true,
    get() {
      return this[`UNSAFE_${arg}`];
    },
    set(arg) {
      Object.defineProperty(this, arg, {
        configurable: true,
        writable: true,
        value: arg,
      });
    },
  });
});
const local_2cae01a0_11 = local_657db3b7_2.event;
local_657db3b7_2.event = function (arg) {
  if (local_2cae01a0_11) {
    arg = local_2cae01a0_11(arg);
  }
  arg.persist = function () {};
  arg.isPropagationStopped = function () {
    return this.cancelBubble;
  };
  arg.isDefaultPrevented = function () {
    return this.defaultPrevented;
  };
  return (arg.nativeEvent = arg);
};
let local_657db3b7_20;
const local_ab7ab68b = {
  configurable: true,
  get() {
    return this.class;
  },
};
const local_2cae01a0_12 = local_657db3b7_2.vnode;
local_657db3b7_2.vnode = function (arg) {
  if (typeof arg.type === "string") {
    (function (arg) {
      const local = arg.props;
      const local_2 = arg.type;
      const local_3 = {};
      const local_4 = local_2.indexOf("-") == -1;
      for (let local in local) {
        let local = local[local];
        if (!(
          (local === "value" && "defaultValue" in local && local == null) ||
          (local_378539c9 && local === "children" && local_2 === "noscript") ||
          local === "class" ||
          local === "className"
        )) {
          let local = local.toLowerCase();
          if (
            local === "defaultValue" &&
            "value" in local &&
            local.value == null
          ) {
            local = "value";
          } else if (local === "download" && local === true) {
            local = "";
          } else if (local === "translate" && local === "no") {
            local = false;
          } else if (local[0] === "o" && local[1] === "n") {
            if (local === "ondoubleclick") {
              local = "ondblclick";
            } else if (
              local !== "onchange" ||
              (local_2 !== "input" && local_2 !== "textarea") ||
              local_550a1b14(local.type)
            ) {
              if (local === "onfocus") {
                local = "onfocusin";
              } else if (local === "onblur") {
                local = "onfocusout";
              } else if (local_3e372c83.test(local)) {
                local = local;
              }
            } else {
              local = local = "oninput";
            }
          } else if (local_4 && local_967d76b0.test(local)) {
            local = local.replace(local_a6071b18, "-$&").toLowerCase();
          } else if (local === null) {
            local = undefined;
          }
          if (local === "oninput" && local_3[(local = local)]) {
            local = "oninputCapture";
          }
          local_3[local] = local;
        }
      }
      local_2 == "select" &&
        (local_3.multiple &&
          Array.isArray(local_3.value) &&
          (local_3.value = symbol_007(local.children).forEach(function (arg) {
            arg.props.selected = local_3.value.indexOf(arg.props.value) != -1;
          })),
        local_3.defaultValue != null &&
          (local_3.value = symbol_007(local.children).forEach(function (arg) {
            arg.props.selected = local_3.multiple
              ? local_3.defaultValue.indexOf(arg.props.value) != -1
              : local_3.defaultValue == arg.props.value;
          })));
      if (local.class && !local.className) {
        local_3.class = local.class;
        Object.defineProperty(local_3, "className", local_ab7ab68b);
      } else if (local.className) {
        local_3.class = local_3.className = local.className;
      }
      arg.props = local_3;
    })(arg);
  }
  arg.$$typeof = local_04d34787;
  if (local_2cae01a0_12) {
    local_2cae01a0_12(arg);
  }
};
const local_2cae01a0_13 = local_657db3b7_2.__r;
local_657db3b7_2.__r = function (arg) {
  if (local_2cae01a0_13) {
    local_2cae01a0_13(arg);
  }
  local_657db3b7_20 = arg.__c;
};
const local_2cae01a0_14 = local_657db3b7_2.diffed;
local_657db3b7_2.diffed = function (arg) {
  if (local_2cae01a0_14) {
    local_2cae01a0_14(arg);
  }
  const local = arg.props;
  const local_2 = arg.__e;
  if (
    local_2 != null &&
    arg.type === "textarea" &&
    "value" in local &&
    local.value !== local_2.value
  ) {
    local_2.value = local.value == null ? "" : local.value;
  }
  local_657db3b7_20 = null;
};
const local_7b73947b = {
  ReactCurrentDispatcher: {
    current: {
      readContext(arg) {
        return local_657db3b7_20.__n[arg.__c].props.value;
      },
      useCallback: fn_24f752e7,
      useContext: symbol_049,
      useDebugValue: fn_b0431071,
      useDeferredValue: fn_f354ee7e,
      useEffect: symbol_035,
      useId: symbol_039,
      useImperativeHandle: symbol_048,
      useInsertionEffect: local_f090a36f_2,
      useLayoutEffect: symbol_042,
      useMemo: symbol_021,
      useReducer: symbol_019,
      useRef: symbol_002,
      useState: symbol_031,
      useSyncExternalStore: fn_fa7edb97,
      useTransition: fn_aba1f681,
    },
  },
};
function fn_d0081f84(arg) {
  return fn_ba0330ef.bind(null, arg);
}
function fn_86fd8a5a(arg) {
  return !!arg && arg.$$typeof === local_04d34787;
}
function fn_49de1e8b(arg) {
  return fn_86fd8a5a(arg) && arg.type === symbol_020;
}
function fn_04b27806(arg) {
  return (
    !!arg &&
    typeof arg.displayName === "string" &&
    arg.displayName.indexOf("Memo(") == 0
  );
}
function fn_4c6054db(arg) {
  if (fn_86fd8a5a(arg)) {
    return symbol_024.apply(null, arguments);
  }
  return arg;
}
function fn_150723fa(arg) {
  return !!arg.__k && (fn_5297d6e7(null, arg), true);
}
function fn_33a67bf0(arg) {
  return (arg && (arg.base || (arg.nodeType === 1 && arg))) || null;
}
const local_0d71927e = function (arg, arg_2) {
  return arg(arg_2);
};
const local_d2bfadb8 = function (arg, arg_2) {
  let local;
  const local_2 = local_657db3b7_2.debounceRendering;
  local_657db3b7_2.debounceRendering = function (arg) {
    local = arg;
  };
  try {
    const local = arg(arg_2);
    if (local) {
      local();
    }
    return local;
  } finally {
    local_657db3b7_2.debounceRendering = local_2;
  }
};
const local_f090a36f_3 = fn_86fd8a5a;
export var local_8cbc8f8c = {
  useState: symbol_031,
  useId: symbol_039,
  useReducer: symbol_019,
  useEffect: symbol_035,
  useLayoutEffect: symbol_042,
  useInsertionEffect: local_f090a36f_2,
  useTransition: fn_aba1f681,
  useDeferredValue: fn_f354ee7e,
  useSyncExternalStore: fn_fa7edb97,
  startTransition: fn_bd7bb893,
  useRef: symbol_002,
  useImperativeHandle: symbol_048,
  useMemo: symbol_021,
  useCallback: fn_24f752e7,
  useContext: symbol_049,
  useDebugValue: fn_b0431071,
  version: "18.3.1",
  Children: local_46ff30d2,
  render: fn_826376a5,
  hydrate: fn_618cc22a,
  unmountComponentAtNode: fn_150723fa,
  createPortal: symbol_001,
  createElement: fn_ba0330ef,
  createContext: symbol_025,
  createFactory: fn_d0081f84,
  cloneElement: fn_4c6054db,
  createRef: fn_e91fa79b,
  Fragment: symbol_020,
  isValidElement: fn_86fd8a5a,
  isElement: local_f090a36f_3,
  isFragment: fn_49de1e8b,
  isMemo: fn_04b27806,
  findDOMNode: fn_33a67bf0,
  Component: symbol_004,
  PureComponent: fn_183ac9a7,
  memo: symbol_015,
  forwardRef: symbol_005,
  flushSync: local_d2bfadb8,
  unstable_batchedUpdates: local_0d71927e,
  StrictMode: symbol_020,
  Suspense: symbol_017,
  SuspenseList: fn_d3fcfea0,
  lazy: symbol_051,
  __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: local_7b73947b,
};
const symbol_013 = {
  native: location.pathname === "/recap",
};
const local_dc634aac = symbol_025(null);
let local_f06debfc_3 = 0;
function fn_4bdfccbb({ children: arg }) {
  const [local, local_2] = symbol_031([]);
  const local_3 = fn_24f752e7((arg) => {
    local_2((arg) => {
      if (arg) {
        return arg.filter((arg) => arg.id !== arg);
      }
      return arg.slice(0, -1);
    });
  }, []);
  const local_4 = fn_24f752e7(
    (arg) => {
      const local = `modal-${++local_f06debfc_3}`;
      const local_2 =
        typeof arg === "function" ? arg(() => local_3(local)) : arg;
      local_2((arg) => [
        ...arg,
        {
          id: local,
          component: local_2,
        },
      ]);
      return local;
    },
    [local_3],
  );
  const local_5 = fn_24f752e7(() => {
    local_2([]);
  }, []);
  symbol_035(() => {
    let local = window.location.pathname + window.location.search;
    const local_2 = () => {
      const local = window.location.pathname + window.location.search;
      if (local !== local) {
        local = local;
        local_2([]);
      }
    };
    window.addEventListener("popstate", local_2);
    const local_3 = history.pushState;
    history.pushState = function (...arg) {
      local_3.apply(this, arg);
      local_2();
    };
    const local_4 = history.replaceState;
    history.replaceState = function (...arg) {
      local_4.apply(this, arg);
      local_2();
    };
    return () => {
      window.removeEventListener("popstate", local_2);
      history.pushState = local_3;
      history.replaceState = local_4;
    };
  }, []);
  return fn_b2d54215(local_dc634aac.Provider, {
    value: {
      openModal: local_4,
      closeModal: local_3,
      closeAllModals: local_5,
    },
    children: [
      arg,
      local.length > 0 &&
        fn_b2d54215(fn_1348a3fa, {
          modals: local,
        }),
    ],
  });
}
function fn_1348a3fa({ modals: arg }) {
  return symbol_001(
    fn_b2d54215(symbol_020, {
      children: arg.map(({ id: arg, component: arg_2 }) =>
        fn_b2d54215(
          symbol_017,
          {
            fallback: null,
            children: arg_2,
          },
          arg,
        ),
      ),
    }),
    document.body,
  );
}
function symbol_030() {
  const local = symbol_049(local_dc634aac);
  if (!local) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return local;
}
const local_dc634aac_2 = symbol_025(null);
const symbol_041 = () => symbol_049(local_dc634aac_2);
function fn_38738337({ children: arg }) {
  const [local, local_2] = symbol_031(null);
  const local_3 = symbol_002(0);
  const local_4 = fn_24f752e7(() => {
    clearTimeout(local_3.current);
    local_2(null);
  }, []);
  const local_5 = fn_24f752e7(
    (arg) =>
      local_2((arg) => {
        if (arg?.id === arg) {
          return null;
        }
        return arg;
      }),
    [],
  );
  const local_6 = fn_24f752e7((arg) => {
    clearTimeout(local_3.current);
    const local = crypto.randomUUID();
    local_2({
      id: local,
      message: arg.message,
    });
    local_3.current = window.setTimeout(
      () => local_2(null),
      arg.autoDismissMs || 4000,
    );
    return local;
  }, []);
  symbol_035(() => () => clearTimeout(local_3.current), []);
  return fn_b2d54215(local_dc634aac_2.Provider, {
    value: {
      addToast: local_6,
      removeToast: local_5,
      clearAll: local_4,
      toasts: local ? [local] : [],
    },
    children: [
      arg,
      local?.message &&
        symbol_001(
          fn_b2d54215("div", {
            role: "status",
            style:
              "position:fixed;z-index:99999;top:calc(54px + var(--top,0px));left:50%;transform:translateX(-50%);background:var(--text-primary);color:var(--bg-primary);padding:14px 20px;border-radius:30px;font-weight:600;max-width:82vw;text-align:center;pointer-events:none",
            children: local.message,
          }),
          document.body,
        ),
    ],
  });
}
const local_54474213 = (arg) => {
  let local;
  const local_2 = new Set();
  const local_3 = (arg, arg_2) => {
    const local = typeof arg === "function" ? arg(local) : arg;
    if (!Object.is(local, local)) {
      const local = local;
      local =
        (arg_2 ?? (typeof local !== "object" || local === null))
          ? local
          : {
              ...local,
              ...local,
            };
      local_2.forEach((arg) => arg(local, local));
    }
  };
  const local_4 = () => local;
  const local_5 = {
    setState: local_3,
    getState: local_4,
    getInitialState: () => local_6,
    subscribe: (arg) => {
      local_2.add(arg);
      return () => local_2.delete(arg);
    },
  };
  const local_6 = (local = arg(local_3, local_4, local_5));
  return local_5;
};
const local_7d651640 = (arg) => {
  if (arg) {
    return local_54474213(arg);
  }
  return local_54474213;
};
const local_63a20886 = (arg) => arg;
function fn_9c3e714b(arg, arg_2 = local_63a20886) {
  const local = local_8cbc8f8c.useSyncExternalStore(
    arg.subscribe,
    local_8cbc8f8c.useCallback(() => arg_2(arg.getState()), [arg, arg_2]),
    local_8cbc8f8c.useCallback(
      () => arg_2(arg.getInitialState()),
      [arg, arg_2],
    ),
  );
  local_8cbc8f8c.useDebugValue(local);
  return local;
}
const local_f5cbdd13 = (arg) => {
  const local = local_7d651640(arg);
  const local_2 = (arg) => fn_9c3e714b(local, arg);
  Object.assign(local_2, local);
  return local_2;
};
const symbol_033 = (arg) => {
  if (arg) {
    return local_f5cbdd13(arg);
  }
  return local_f5cbdd13;
};
const symbol_047 = symbol_033(() => ({
  profile: null,
  status: "unauthenticated",
  isAuthenticated: false,
}));
const symbol_044 = () => symbol_047((arg) => arg.profile);
const symbol_009 = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
};
function symbol_036(arg) {
  return (
    arg instanceof Error &&
    "status" in arg &&
    "code" in arg &&
    arg.name === "ApiError"
  );
}
export const local_b9926dd3 = {
  BAD_REQUEST: "BAD_REQUEST",
  UNAUTHORIZED: "UNAUTHORIZED",
  ACCESS_DENIED: "ACCESS_DENIED",
  ENTITY_NOT_FOUND: "ENTITY_NOT_FOUND",
  ENTITY_ALREADY_EXISTS: "ENTITY_ALREADY_EXISTS",
  VALIDATION_ERROR: "VALIDATION_ERROR",
  BUSINESS_RULE_VIOLATION: "BUSINESS_RULE_VIOLATION",
  RATE_LIMIT_EXCEEDED: "RATE_LIMIT_EXCEEDED",
  UNKNOWN_ERROR: "UNKNOWN_ERROR",
  NETWORK_ERROR: "NETWORK_ERROR",
  TIMEOUT: "TIMEOUT",
  CAPTCHA_FAILED: "CAPTCHA_FAILED",
  OTP_INVALID: "OTP_INVALID",
  ACCOUNT_DEACTIVATED: "ACCOUNT_DEACTIVATED",
  ACCOUNT_EMAIL_DOMAIN_NOT_ALLOWED: "ACCOUNT_EMAIL_DOMAIN_NOT_ALLOWED",
  ACCOUNT_INVALID_CREDENTIALS: "ACCOUNT_INVALID_CREDENTIALS",
  ACCOUNT_TEMPORARILY_LOCKED: "ACCOUNT_TEMPORARILY_LOCKED",
  ACCOUNT_CURRENT_PASSWORD_INCORRECT: "ACCOUNT_CURRENT_PASSWORD_INCORRECT",
  SESSION_EXPIRED: "SESSION_EXPIRED",
  SESSION_REVOKED: "SESSION_REVOKED",
  SESSION_INVALID_REFRESH_TOKEN: "SESSION_INVALID_REFRESH_TOKEN",
  MISSING_FLOW_TOKEN: "MISSING_FLOW_TOKEN",
  PROFILE_USERNAME_TAKEN: "PROFILE_USERNAME_TAKEN",
  PROFILE_USERNAME_RESERVED: "PROFILE_USERNAME_RESERVED",
  PROFILE_RESTRICTION_ACTIVE: "PROFILE_RESTRICTION_ACTIVE",
  PROFILE_MODIFICATION_RESTRICTED: "PROFILE_MODIFICATION_RESTRICTED",
  CONTENT_MODERATION_FAILED: "CONTENT_MODERATION_FAILED",
  FILE_TOO_LARGE: "FILE_TOO_LARGE",
  UNSUPPORTED_FILE_TYPE: "UNSUPPORTED_FILE_TYPE",
  UPLOAD_FAILED: "UPLOAD_FAILED",
  VIDEO_REQUIRES_VERIFICATION: "VIDEO_REQUIRES_VERIFICATION",
};
const local_f06debfc_4 = 4000;
const local_bd344a75 = symbol_033((arg, arg_2) => ({
  toasts: [],
  addToast: (arg) => {
    const local = arg_2().toasts.find(
      (arg) =>
        arg.type === arg.type &&
        (arg.message === arg.message ||
          (arg.category === "network" && arg.category === "network")),
    );
    if (local) {
      return local.id;
    }
    const local_2 = `toast-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const local_3 = arg.duration ?? local_f06debfc_4;
    arg((arg) => ({
      toasts: [
        ...arg.toasts,
        {
          ...arg,
          id: local_2,
          duration: local_3,
        },
      ].slice(-3),
    }));
    if (local_3 > 0) {
      setTimeout(() => {
        arg_2().removeToast(local_2);
      }, local_3);
    }
    return local_2;
  },
  removeToast: (arg) => {
    arg((arg) => ({
      toasts: arg.toasts.filter((arg) => arg.id !== arg),
    }));
  },
  clearNetworkErrors: () =>
    arg((arg) => ({
      toasts: arg.toasts.filter((arg) => arg.category !== "network"),
    })),
}));
const symbol_046 = {
  success: (arg, arg_2) =>
    local_bd344a75.getState().addToast({
      type: "success",
      message: arg,
      duration: arg_2,
    }),
  error: (arg, arg_2, arg_3) =>
    local_bd344a75.getState().addToast({
      type: "error",
      message: arg,
      duration: arg_2,
      category: arg_3,
    }),
};
const local_27022603 = {
  [local_b9926dd3.CONTENT_MODERATION_FAILED]:
    "Изображение содержит запрещённый контент",
  [local_b9926dd3.FILE_TOO_LARGE]: "Файл слишком большой",
  [local_b9926dd3.UNSUPPORTED_FILE_TYPE]: "Неподдерживаемый формат файла",
  [local_b9926dd3.UPLOAD_FAILED]: "Не удалось загрузить файл",
  [local_b9926dd3.VIDEO_REQUIRES_VERIFICATION]:
    "Видео — только для верифицированных пользователей",
  [local_b9926dd3.RATE_LIMIT_EXCEEDED]:
    "Слишком много запросов. Попробуйте позже",
  [local_b9926dd3.UNAUTHORIZED]: "Требуется авторизация",
  [local_b9926dd3.ACCESS_DENIED]: "Доступ запрещён",
  [local_b9926dd3.NETWORK_ERROR]: "Ошибка сети. Проверьте подключение",
  [local_b9926dd3.TIMEOUT]: "Превышено время ожидания",
  [local_b9926dd3.VALIDATION_ERROR]: "Проверьте правильность введённых данных",
  [local_b9926dd3.ENTITY_NOT_FOUND]: "Запрошенные данные не найдены",
  [local_b9926dd3.ENTITY_ALREADY_EXISTS]: "Такая запись уже существует",
  [local_b9926dd3.CAPTCHA_FAILED]:
    "Проверка captcha не пройдена. Попробуйте снова",
  [local_b9926dd3.OTP_INVALID]: "Неверный код. Попробуйте снова",
  [local_b9926dd3.ACCOUNT_DEACTIVATED]: "Аккаунт деактивирован",
  [local_b9926dd3.ACCOUNT_EMAIL_DOMAIN_NOT_ALLOWED]:
    "Почта этого домена не поддерживается",
  [local_b9926dd3.ACCOUNT_INVALID_CREDENTIALS]: "Неверный email или пароль",
  [local_b9926dd3.ACCOUNT_TEMPORARILY_LOCKED]:
    "Аккаунт временно заблокирован. Попробуйте позже",
  [local_b9926dd3.ACCOUNT_CURRENT_PASSWORD_INCORRECT]:
    "Неверный текущий пароль",
  [local_b9926dd3.MISSING_FLOW_TOKEN]: "Сессия истекла. Начните заново",
  [local_b9926dd3.PROFILE_USERNAME_TAKEN]: "Этот username уже занят",
  [local_b9926dd3.PROFILE_USERNAME_RESERVED]:
    "Этот username зарезервирован системой",
  EMAIL_SIGNUP_DISABLED:
    "Регистрация по почте больше недоступна. Зарегистрируйтесь по номеру телефона.",
};
const local_f9f1cff7 = {
  "message data must be at most 131072 UTF-8 bytes":
    "В сообщении слишком много данных. Сократите текст или число ссылок",
  "edit window expired":
    "Это сообщение уже нельзя редактировать. Текст остался в поле ввода",
  sender_unverified: "Подтвердите номер телефона, чтобы отправлять сообщения",
  messages_closed: "Пользователь ограничил отправку сообщений",
  blocked: "Действие недоступно из-за блокировки",
  forwarded_message_read_only: "Пересланное сообщение нельзя редактировать",
  rate_limited: "Слишком много действий. Попробуйте позже",
  "client_message_id is stale or clock is incorrect":
    "Проверьте дату и время на устройстве и попробуйте отправить сообщение снова",
  "This username is reserved by the system":
    "Этот username зарезервирован системой",
  "Username is already taken": "Этот username уже занят",
  "Profile not found. Please create your profile first.":
    "Сначала создайте профиль",
  "Please create your profile first": "Сначала создайте профиль",
  "Profile not found": "Профиль не найден",
  "User not found": "Пользователь не найден",
  "Banner file not found": "Файл обложки не найден",
  "You can only use your own files as banner":
    "Можно использовать только свои файлы",
  "Cannot follow yourself": "Нельзя подписаться на себя",
  "Cannot follow this user": "Подписка на пользователя недоступна",
  "Already following this user": "Вы уже подписаны",
  "Cannot block yourself": "Нельзя заблокировать себя",
  "User already blocked": "Пользователь уже заблокирован",
  "User is not blocked": "Пользователь не заблокирован",
  "You do not own this pin": "Этот значок вам не принадлежит",
  "Bio too long": "Описание профиля слишком длинное",
  "Username is required": "Укажите username",
  "Username cannot be empty": "Username не может быть пустым",
  "Username must start with a letter": "Username должен начинаться с буквы",
  "Display name is required": "Укажите отображаемое имя",
  "Display name cannot be empty": "Отображаемое имя не может быть пустым",
  "Display name is too complex": "Отображаемое имя слишком сложное",
  "Display name must contain letters, numbers, or emoji":
    "Имя должно содержать буквы, цифры или эмодзи",
  "Name contains invalid characters": "Имя содержит недопустимые символы",
  "Name contains invalid invisible characters":
    "Имя содержит недопустимые невидимые символы",
  "Avatar cannot be empty": "Выберите аватар",
  "Avatar must be a single valid emoji":
    "Аватар должен состоять из одного эмодзи",
  "This symbol is not allowed": "Этот символ нельзя использовать",
  "Banner cannot be NSFW content": "Обложка содержит недопустимый контент",
  "Banner must be an image": "Обложка должна быть изображением",
  "Post not found": "Пост не найден",
  "Comment not found": "Комментарий не найден",
  "Repost not found": "Репост не найден",
  "Wall recipient not found": "Владелец стены не найден",
  "Post contains prohibited content": "Пост содержит запрещённый контент",
  "Comment contains prohibited content":
    "Комментарий содержит запрещённый контент",
  "Not allowed to edit this post": "Нельзя редактировать этот пост",
  "Not allowed to delete this post": "Нельзя удалить этот пост",
  "Not allowed to restore this post": "Нельзя восстановить этот пост",
  "Not allowed to edit this comment": "Нельзя редактировать этот комментарий",
  "Not allowed to delete this comment": "Нельзя удалить этот комментарий",
  "Not allowed to restore this comment": "Нельзя восстановить этот комментарий",
  "Content cannot be empty": "Текст не может быть пустым",
  "Content or attachments required": "Добавьте текст или вложение",
  "Content, attachments or poll required": "Добавьте текст, вложение или опрос",
  "Maximum 10 attachments allowed per post": "Максимум 10 файлов в посте",
  "Cannot write on this wall": "Публикация на этой стене недоступна",
  "Cannot write on your own wall": "Создайте обычный пост",
  "This account is private": "Это закрытый аккаунт",
  "This user has closed their wall": "Стена пользователя закрыта",
  "You do not have permission to write on this wall":
    "Нельзя публиковать на этой стене",
  "Can only pin your own posts or posts on your wall":
    "Можно закреплять только свои посты",
  "This post is not pinned": "Этот пост не закреплён",
};
const local_a003bf7e = [
  {
    pattern: /^text must be at most (\d+) characters$/i,
    translate: (arg) => `Максимум ${arg[1]} символов`,
  },
  {
    pattern: /^max (\d+) attachments per message$/i,
    translate: (arg) => `Максимум ${arg[1]} файлов в сообщении`,
  },
  {
    pattern: /^file not found(?:: .+)?$/i,
    translate: () => "Вложение не найдено",
  },
  {
    pattern: /^file .+ not owned by sender$/i,
    translate: () => "Можно отправлять только свои файлы",
  },
  {
    pattern: /^Username must be at least (\d+) characters$/i,
    translate: (arg) => `Username: минимум ${arg[1]} символов`,
  },
  {
    pattern: /^Username must be at most (\d+) characters$/i,
    translate: (arg) => `Username: максимум ${arg[1]} символов`,
  },
  {
    pattern: /^Display name must be between (\d+) and (\d+) characters$/i,
    translate: (arg) => `Имя: от ${arg[1]} до ${arg[2]} символов`,
  },
];
const local_e973c722 = {
  INVALID_EMAIL: local_b9926dd3.VALIDATION_ERROR,
  INVALID_PASSWORD: local_b9926dd3.VALIDATION_ERROR,
  EMAIL_DOMAIN_NOT_ALLOWED: local_b9926dd3.ACCOUNT_EMAIL_DOMAIN_NOT_ALLOWED,
  CONFLICT: local_b9926dd3.ENTITY_ALREADY_EXISTS,
  INVALID_CREDENTIALS: local_b9926dd3.ACCOUNT_INVALID_CREDENTIALS,
  USER_INACTIVE: local_b9926dd3.ACCOUNT_DEACTIVATED,
  TURNSTILE_TOKEN_MISSING: local_b9926dd3.CAPTCHA_FAILED,
  TURNSTILE_API_ERROR: local_b9926dd3.CAPTCHA_FAILED,
  TURNSTILE_ERROR: local_b9926dd3.CAPTCHA_FAILED,
  TURNSTILE_VERIFICATION_FAILED: local_b9926dd3.CAPTCHA_FAILED,
  INVALID_FLOW_TOKEN: local_b9926dd3.MISSING_FLOW_TOKEN,
  NO_PENDING_OTP: local_b9926dd3.MISSING_FLOW_TOKEN,
  INVALID_OTP_FORMAT: local_b9926dd3.OTP_INVALID,
  ACCOUNT_NOT_FOUND: local_b9926dd3.ENTITY_NOT_FOUND,
  CURRENT_PASSWORD_INCORRECT: local_b9926dd3.ACCOUNT_CURRENT_PASSWORD_INCORRECT,
  INVALID_OLD_PASSWORD: local_b9926dd3.ACCOUNT_CURRENT_PASSWORD_INCORRECT,
  USERNAME_TAKEN: local_b9926dd3.PROFILE_USERNAME_TAKEN,
  USERNAME_RESERVED: local_b9926dd3.PROFILE_USERNAME_RESERVED,
  PROFILE_NOT_FOUND: local_b9926dd3.ENTITY_NOT_FOUND,
  USER_NOT_FOUND: local_b9926dd3.ENTITY_NOT_FOUND,
  FILE_NOT_FOUND: local_b9926dd3.ENTITY_NOT_FOUND,
  NOT_FOUND: local_b9926dd3.ENTITY_NOT_FOUND,
  FORBIDDEN: local_b9926dd3.ACCESS_DENIED,
  TOO_MANY_REQUESTS: local_b9926dd3.RATE_LIMIT_EXCEEDED,
};
function fn_bedfa411(arg) {
  return local_e973c722[arg] ?? arg;
}
export function fn_237a5c98(arg) {
  const local = local_f9f1cff7[arg];
  if (local) {
    return local;
  }
  for (const { pattern: local, translate: local_2 } of local_a003bf7e) {
    const local = arg.match(local);
    if (local) {
      return local_2(local);
    }
  }
  return arg;
}
function symbol_050(arg, arg_2 = "Произошла ошибка") {
  const local = fn_237a5c98(arg_2);
  if (local !== arg_2 || /[А-Яа-яЁё]/.test(local) || !arg) {
    return local;
  }
  return local_27022603[fn_bedfa411(arg)] ?? local;
}
class clazz_5458b07b {
  generation = 0;
  allowed = true;
  start() {
    this.generation++;
    this.allowed = true;
  }
  invalidate() {
    this.generation++;
    this.allowed = false;
  }
  capture() {
    const local = this.generation;
    return () => this.allowed && this.generation === local;
  }
  captureRequest() {
    const local = this.generation;
    return () => this.generation === local;
  }
}
const symbol_032 = new clazz_5458b07b();
let local_0a9fda83 = null;
const local_a1e12a9e = new Set();
function symbol_038() {
  return local_0a9fda83;
}
export function fn_80d21980(arg) {
  if (!(local_0a9fda83 === arg && arg !== null)) {
    local_0a9fda83 = arg;
    for (const local of local_a1e12a9e) {
      local(arg);
    }
  }
}
function symbol_045(arg) {
  local_a1e12a9e.add(arg);
  return () => {
    local_a1e12a9e.delete(arg);
  };
}
export function fn_68a136f7() {
  if (local_0a9fda83) {
    return {
      Authorization: `Bearer ${local_0a9fda83}`,
    };
  }
  return {};
}
let local_0a9fda83_2 = null;
let local_0a9fda83_3 = null;
let local_0a9fda83_4 = null;
export function fn_bdc7aa48(arg) {
  local_0a9fda83_2 = arg;
}
async function fn_bae0277e(arg) {
  const local = typeof navigator === "undefined" ? undefined : navigator.locks;
  if (local?.request) {
    return await local.request("auth:refresh", arg);
  }
  return arg();
}
async function symbol_003() {
  if (!local_0a9fda83_2) {
    return null;
  }
  if (local_0a9fda83_3 && local_0a9fda83_4?.()) {
    return local_0a9fda83_3;
  }
  const local = local_0a9fda83_2;
  const local_2 = symbol_032.captureRequest();
  const local_3 = fn_bae0277e(() => {
    if (local_2()) {
      return local();
    }
    return Promise.resolve(null);
  }).finally(() => {
    if (local_0a9fda83_3 === local_3) {
      local_0a9fda83_3 = null;
      local_0a9fda83_4 = null;
    }
  });
  local_0a9fda83_3 = local_3;
  local_0a9fda83_4 = local_2;
  return local_0a9fda83_3;
}
async function symbol_034(arg, arg_2 = {}) {
  const local = symbol_032.captureRequest();
  const local_2 = () => {
    const local = new Headers(arg_2.headers);
    const local_2 = symbol_038();
    if (local_2) {
      local.set("Authorization", `Bearer ${local_2}`);
    }
    return fetch(arg, {
      credentials: "include",
      ...arg_2,
      headers: local,
    });
  };
  const local_3 = await local_2();
  if (!local()) {
    throw new DOMException("Session changed", "AbortError");
  }
  if (local_3.status !== 401) {
    return local_3;
  }
  const local_4 = await symbol_003();
  if (!local()) {
    throw new DOMException("Session changed", "AbortError");
  }
  if (!local_4) {
    return local_3;
  }
  const local_5 = await local_2();
  if (!local()) {
    throw new DOMException("Session changed", "AbortError");
  }
  return local_5;
}
function fn_af72aa2a(arg, arg_2 = Date.now(), arg_3 = 30) {
  if (arg && /^\d+(\.\d+)?$/.test(arg.trim())) {
    const local = Number(arg);
    if (Number.isFinite(local)) {
      return Math.max(1, Math.ceil(local));
    }
  }
  const local = arg ? Date.parse(arg) : NaN;
  if (Number.isFinite(local)) {
    return Math.max(1, Math.ceil((local - arg_2) / 1000));
  }
  return arg_3;
}
function fn_9b8ee9ab(arg) {
  const local = (arg, arg_2, arg_3, arg_4) => {
    if (arg % 100 >= 11 && arg % 100 <= 14) {
      return arg_4;
    }
    if (arg % 10 === 1) {
      return arg_2;
    }
    if (arg % 10 >= 2 && arg % 10 <= 4) {
      return arg_3;
    }
    return arg_4;
  };
  if (arg < 60) {
    return `${arg} ${local(arg, "секунду", "секунды", "секунд")}`;
  }
  const local_2 = Math.ceil(arg / 60);
  if (local_2 < 60) {
    return `${local_2} ${local(local_2, "минуту", "минуты", "минут")}`;
  }
  const local_3 = Math.floor(local_2 / 60);
  const local_4 = local_2 % 60;
  return `${local_3} ${local(local_3, "час", "часа", "часов")}${local_4 ? ` ${local_4} ${local(local_4, "минуту", "минуты", "минут")}` : ""}`;
}
function fn_00ab0637(arg, arg_2) {
  const local = arg.split("?")[0];
  return `${arg_2}:${local}`;
}
class clazz_36a3d1fb {
  deadlines = new Map();
  generation = 0;
  now;
  constructor(arg = Date.now) {
    this.now = arg;
  }
  clear() {
    this.deadlines.clear();
    this.generation++;
  }
  blocked(arg, arg_2) {
    const local = fn_00ab0637(arg, arg_2);
    const local_2 = this.deadlines.get(local);
    const local_3 = this.deadlines.get("*");
    const local_4 =
      local_3 && (!local_2 || local_3.until > local_2.until)
        ? local_3
        : local_2;
    if (!local_4 || local_4.until <= this.now()) {
      return (this.deadlines.delete(local), null);
    }
    return this.error(
      Math.ceil((local_4.until - this.now()) / 1000),
      local_4.scope,
    );
  }
  observe(arg, arg_2, arg_3, arg_4) {
    const local =
      arg_3 === "POST" &&
      /\/messenger\/(chats|users)\/[^/?]+\/messages(?:\?|$)/.test(arg_2);
    const local_2 = fn_af72aa2a(
      arg.headers.get("Retry-After"),
      this.now(),
      local ? 2 : 30,
    );
    const local_3 = arg.headers.get("X-RateLimit-Scope");
    if (arg_4 === this.generation) {
      for (const [local, local_2] of this.deadlines) {
        if (local_2.until <= this.now()) {
          this.deadlines.delete(local);
        }
      }
      if (this.deadlines.size >= 256) {
        this.deadlines.delete(this.deadlines.keys().next().value);
      }
      const local =
        local_3 === "ip_flood" || local_3 === "global_flood"
          ? "*"
          : fn_00ab0637(arg_2, arg_3);
      const local_2 = this.deadlines.get(local);
      const local_3 = this.now() + local_2 * 1000;
      if (!local_2 || local_3 >= local_2.until) {
        this.deadlines.set(local, {
          until: local_3,
          scope: local_3,
        });
      }
    }
    return this.error(local_2, local_3);
  }
  error(arg, arg_2) {
    const local =
      arg_2 === "new_recipients_hour" || arg_2 === "new_recipients_day"
        ? `Вы начали много новых диалогов. Следующий можно начать через ${fn_9b8ee9ab(arg)}. В уже открытых чатах писать можно.`
        : `Слишком много запросов. Повторите через ${fn_9b8ee9ab(arg)}.`;
    return Object.assign(new Error(local), {
      name: "ApiError",
      status: 429,
      code: "RATE_LIMIT_EXCEEDED",
      retryAfterSeconds: arg,
    });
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
export function fn_ec062882(arg) {
  const local = fn_98d2f946(symbol_038());
  return symbol_045((arg) => {
    if (local(arg)) {
      arg();
    }
  });
}
const local_a1e12a9e_2 = new Map();
const symbol_043 = {
  getItem(arg) {
    if (local_a1e12a9e_2.has(arg)) {
      return local_a1e12a9e_2.get(arg);
    }
    try {
      return localStorage.getItem(arg);
    } catch {
      return local_a1e12a9e_2.get(arg) ?? null;
    }
  },
  setItem(arg, arg_2) {
    local_a1e12a9e_2.set(arg, arg_2);
    try {
      localStorage.setItem(arg, arg_2);
    } catch {}
  },
  removeItem(arg) {
    local_a1e12a9e_2.set(arg, null);
    try {
      localStorage.removeItem(arg);
    } catch {}
  },
};
class clazz_707e0bb0 {
  sample = null;
  monotonic;
  local;
  constructor(arg = () => performance.now(), arg_2 = () => Date.now()) {
    this.monotonic = arg;
    this.local = arg_2;
  }
  observe(arg, arg_2, arg_3) {
    const local = this.monotonic();
    const local_2 = local - arg_2;
    if (
      !arg.ok ||
      local_2 < 0 ||
      local_2 > 10000 ||
      (this.sample && arg_2 < this.sample.startedAt) ||
      Number(arg.headers.get("age") ?? "0") > 0 ||
      (arg.url &&
        new URL(arg.url).origin !==
          new URL(arg_3, "http://local.invalid").origin)
    ) {
      return;
    }
    const local_3 = arg.headers.get("date");
    if (!local_3) {
      return;
    }
    const local_4 = Date.parse(local_3);
    if (Number.isFinite(local_4)) {
      this.sample = {
        serverAtReceipt: local_4 + local_2 / 2 + 500,
        receivedAt: local,
        startedAt: arg_2,
      };
    }
  }
  now() {
    if (this.sample) {
      return Math.floor(
        this.sample.serverAtReceipt +
          Math.max(0, this.monotonic() - this.sample.receivedAt),
      );
    }
    return this.local();
  }
}
export const local_a1e12a9e_3 = new clazz_707e0bb0();
const local_a1e12a9e_4 = new clazz_36a3d1fb();
fn_ec062882(() => local_a1e12a9e_4.clear());
function fn_b9979219() {
  const local = "device_id";
  let local_2 = symbol_043.getItem(local);
  if (!local_2) {
    local_2 = crypto.randomUUID();
    symbol_043.setItem(local, local_2);
  }
  return local_2;
}
const local_ce9f9c1f = fn_b9979219();
function fn_3c33c24f(arg, arg_2) {
  const local = new AbortController();
  let local_2 = false;
  const local_3 = () => local.abort(arg_2?.reason);
  if (arg_2?.aborted) {
    local_3();
  } else {
    arg_2?.addEventListener("abort", local_3, {
      once: true,
    });
  }
  const local_4 = setTimeout(() => {
    local_2 = true;
    local.abort();
  }, arg);
  return {
    signal: local.signal,
    didTimeout: () => local_2,
    cleanup: () => {
      clearTimeout(local_4);
      arg_2?.removeEventListener("abort", local_3);
    },
  };
}
export class clazz_e4dbf77e {
  baseURL;
  defaultTimeout;
  defaultHeaders;
  onUnauthorizedCallback = null;
  constructor(arg) {
    this.baseURL = arg.baseURL;
    this.defaultTimeout = arg.timeout ?? 30000;
    this.defaultHeaders = {
      "Content-Type": "application/json",
      "X-Requested-With": "XMLHttpRequest",
      ...arg.headers,
    };
  }
  setOnUnauthorizedCallback(arg) {
    this.onUnauthorizedCallback = arg;
  }
  isToastSkipped(arg, arg_2) {
    if (arg) {
      return arg === true || arg.includes(arg_2);
    }
    return false;
  }
  notifyError(arg) {
    if (arg.status === symbol_009.UNAUTHORIZED) {
      return;
    }
    if (arg.code === "PHONE_VERIFICATION_REQUIRED") {
      window.dispatchEvent(new Event("phone-verification-required"));
      return;
    }
    if (arg.code === "WRITE_ACCESS_RESTRICTED") {
      symbol_046.error("Вы не можете сделать это сегодня. Попробуйте завтра.");
      return;
    }
    const local = symbol_050(arg.code, arg.message || "Произошла ошибка");
    symbol_046.error(
      /[А-Яа-яЁё]/.test(local)
        ? local
        : "Не удалось выполнить действие. Попробуйте снова",
      undefined,
      arg.status === 0 ? "network" : undefined,
    );
  }
  buildUrl(arg) {
    const local = this.baseURL.replace(/\/$/, "");
    const local_2 = arg.startsWith("../site/index.html") ? arg : `/${arg}`;
    return `${local}${local_2}`;
  }
  buildHeaders(arg) {
    const local = new Headers({
      ...this.defaultHeaders,
      ...arg,
      ...fn_68a136f7(),
    });
    local.set("X-Device-Id", symbol_013.device || local_ce9f9c1f);
    return local;
  }
  async handleResponse(arg) {
    if (arg.status === symbol_009.NO_CONTENT) {
      return null;
    }
    let local;
    try {
      local = await arg.json();
    } catch {
      if (!arg.ok) {
        throw this.createApiError(
          arg.status,
          "Invalid response format",
          "INVALID_RESPONSE",
        );
      }
      return null;
    }
    if (!arg.ok) {
      const local = local;
      const local_2 = local.error;
      const local_3 = local_2 && typeof local_2 === "object" ? local_2 : local;
      let local_4 = local_3.errors;
      if (local_3.violations && Array.isArray(local_3.violations)) {
        local_4 = {};
        for (const local of local_3.violations) {
          if (!local_4[local.field]) {
            local_4[local.field] = [];
          }
          local_4[local.field].push(local.message);
        }
      }
      throw this.createApiError(
        arg.status,
        local_3.detail || local_3.message || local_3.title || "Request failed",
        local_3.code || this.mapStatusToErrorCode(arg.status),
        local_4,
      );
    }
    return local;
  }
  mapStatusToErrorCode(arg) {
    switch (arg) {
      case symbol_009.BAD_REQUEST:
        return local_b9926dd3.BAD_REQUEST;
      case symbol_009.UNAUTHORIZED:
        return local_b9926dd3.UNAUTHORIZED;
      case symbol_009.FORBIDDEN:
        return local_b9926dd3.ACCESS_DENIED;
      case symbol_009.NOT_FOUND:
        return local_b9926dd3.ENTITY_NOT_FOUND;
      case symbol_009.CONFLICT:
        return local_b9926dd3.ENTITY_ALREADY_EXISTS;
      case symbol_009.UNPROCESSABLE_ENTITY:
        return local_b9926dd3.VALIDATION_ERROR;
      case symbol_009.TOO_MANY_REQUESTS:
        return local_b9926dd3.RATE_LIMIT_EXCEEDED;
      default:
        return local_b9926dd3.UNKNOWN_ERROR;
    }
  }
  createApiError(arg, arg_2, arg_3, arg_4) {
    const local = new Error(arg_2);
    local.status = arg;
    local.code = fn_bedfa411(arg_3);
    local.errors = arg_4;
    local.name = "ApiError";
    return local;
  }
  async executeRequest(arg, arg_2, arg_3, arg_4, arg_5 = false) {
    const local = symbol_032.captureRequest();
    const local_2 = this.buildUrl(arg_2);
    const local_3 = this.buildHeaders(arg_4?.headers);
    const local_4 = local_a1e12a9e_4.generation;
    const local_5 = arg_4?.timeout ?? this.defaultTimeout;
    const local_6 = fn_3c33c24f(local_5, arg_4?.signal);
    try {
      const local = local_a1e12a9e_4.blocked(local_2, arg);
      if (local) {
        throw local;
      }
      const local_2 =
        arg_3 instanceof ArrayBuffer ||
        (typeof Uint8Array !== "undefined" && arg_3 instanceof Uint8Array) ||
        (typeof Blob !== "undefined" && arg_3 instanceof Blob)
          ? arg_3
          : arg_3 != null
            ? JSON.stringify(arg_3)
            : undefined;
      const local_3 = {
        ...(arg_4 ?? {}),
      };
      delete local_3.headers;
      delete local_3.skipErrorToast;
      delete local_3.signal;
      const local_4 = performance.now();
      const local_5 = await fetch(local_2, {
        method: arg,
        body: local_2,
        signal: local_6.signal,
        credentials: symbol_013.native ? "omit" : "include",
        ...local_3,
        headers: local_3,
      });
      local_6.cleanup();
      if (!local()) {
        throw new DOMException("Session changed", "AbortError");
      }
      local_a1e12a9e_3.observe(
        local_5,
        local_4,
        new URL(
          local_2,
          typeof location === "undefined"
            ? "http://local.invalid"
            : location.origin,
        ).href,
      );
      if (local_5.status === 429) {
        throw local_a1e12a9e_4.observe(local_5, local_2, arg, local_4);
      }
      const local_6 =
        arg_2.startsWith("/auth/") ||
        arg_2.startsWith("/sign-") ||
        arg_2.startsWith("/verify-") ||
        arg_2.startsWith("/resend-") ||
        arg_2.startsWith("/refresh") ||
        arg_2.startsWith("/forgot-") ||
        arg_2.startsWith("/reset-") ||
        arg_2.startsWith("/login/") ||
        arg_2 === "/logout" ||
        arg_2 === "/logout-all";
      if (
        local_5.status === symbol_009.UNAUTHORIZED &&
        !arg_5 &&
        !local_6 &&
        symbol_038()
      ) {
        const local = await symbol_003();
        if (!local()) {
          throw new DOMException("Session changed", "AbortError");
        }
        if (local) {
          return this.executeRequest(arg, arg_2, arg_3, arg_4, true);
        }
        this.onUnauthorizedCallback?.();
        throw this.createApiError(
          symbol_009.UNAUTHORIZED,
          "Session expired",
          local_b9926dd3.UNAUTHORIZED,
        );
      }
      const local_7 = await this.handleResponse(local_5);
      if (!local()) {
        throw new DOMException("Session changed", "AbortError");
      }
      return local_7;
    } catch (error) {
      local_6.cleanup();
      if (error instanceof Error) {
        const local = (arg) =>
          !arg_5 && !this.isToastSkipped(arg_4?.skipErrorToast, arg.status);
        if (error.name === "AbortError") {
          if (!local_6.didTimeout()) {
            throw error;
          }
          const local = this.createApiError(
            0,
            "Request timeout",
            local_b9926dd3.TIMEOUT,
          );
          if (local(local)) {
            this.notifyError(local);
          }
          throw local;
        }
        if (error.name === "ApiError") {
          const local = error;
          if (local(local)) {
            this.notifyError(local);
          }
          throw error;
        }
        const local_2 = this.createApiError(
          0,
          error.message || "Network error",
          local_b9926dd3.NETWORK_ERROR,
        );
        if (local(local_2)) {
          this.notifyError(local_2);
        }
        throw local_2;
      }
      throw error;
    }
  }
  async get(arg, arg_2) {
    return this.executeRequest("GET", arg, undefined, arg_2);
  }
  async post(arg, arg_2, arg_3) {
    return this.executeRequest("POST", arg, arg_2, arg_3);
  }
  async put(arg, arg_2, arg_3) {
    return this.executeRequest("PUT", arg, arg_2, arg_3);
  }
  async patch(arg, arg_2, arg_3) {
    return this.executeRequest("PATCH", arg, arg_2, arg_3);
  }
  async delete(arg, arg_2) {
    return this.executeRequest("DELETE", arg, undefined, arg_2);
  }
  async uploadFormData(arg, arg_2, arg_3, arg_4 = false) {
    const local = symbol_032.captureRequest();
    const local_2 = this.buildUrl(arg);
    const local_3 = local_a1e12a9e_4.generation;
    const local_4 = {
      "X-Requested-With": "XMLHttpRequest",
      "X-Device-Id": symbol_013.device || local_ce9f9c1f,
      ...fn_68a136f7(),
    };
    const local_5 = arg_3?.timeout ?? this.defaultTimeout;
    const local_6 = fn_3c33c24f(local_5, arg_3?.signal);
    try {
      const local = local_a1e12a9e_4.blocked(local_2, "POST");
      if (local) {
        throw local;
      }
      const local_2 = performance.now();
      const local_3 = await fetch(local_2, {
        method: "POST",
        headers: local_4,
        body: arg_2,
        signal: local_6.signal,
        credentials: symbol_013.native ? "omit" : "include",
      });
      local_6.cleanup();
      if (!local()) {
        throw new DOMException("Session changed", "AbortError");
      }
      local_a1e12a9e_3.observe(
        local_3,
        local_2,
        new URL(
          local_2,
          typeof location === "undefined"
            ? "http://local.invalid"
            : location.origin,
        ).href,
      );
      if (local_3.status === 429) {
        throw local_a1e12a9e_4.observe(local_3, local_2, "POST", local_3);
      }
      if (
        local_3.status === symbol_009.UNAUTHORIZED &&
        !arg_4 &&
        symbol_038()
      ) {
        const local = await symbol_003();
        if (!local()) {
          throw new DOMException("Session changed", "AbortError");
        }
        if (local) {
          return this.uploadFormData(arg, arg_2, arg_3, true);
        }
        this.onUnauthorizedCallback?.();
        throw this.createApiError(
          symbol_009.UNAUTHORIZED,
          "Session expired",
          local_b9926dd3.UNAUTHORIZED,
        );
      }
      const local_4 = await this.handleResponse(local_3);
      if (!local()) {
        throw new DOMException("Session changed", "AbortError");
      }
      return local_4;
    } catch (error) {
      local_6.cleanup();
      if (error instanceof Error) {
        if (error.name === "AbortError") {
          if (!local_6.didTimeout()) {
            throw error;
          }
          const local = this.createApiError(
            0,
            "Request timeout",
            local_b9926dd3.TIMEOUT,
          );
          if (!arg_4) {
            this.notifyError(local);
          }
          throw local;
        }
        if (error.name === "ApiError") {
          if (!arg_4) {
            this.notifyError(error);
          }
          throw error;
        }
        const local = this.createApiError(
          0,
          error.message || "Network error",
          local_b9926dd3.NETWORK_ERROR,
        );
        if (!arg_4) {
          this.notifyError(local);
        }
        throw local;
      }
      throw error;
    }
  }
}
const local_1c641230 = new clazz_e4dbf77e({
  baseURL: "/api",
  timeout: 30000,
});
export const local_8b3b0704 = new clazz_e4dbf77e({
  baseURL: "/api/v1/auth",
  timeout: 30000,
});
const symbol_014 = "/api/v1/messenger";
const symbol_040 = new clazz_e4dbf77e({
  baseURL: symbol_014,
  timeout: 30000,
});
const symbol_029 = new Proxy(local_1c641230, {
  get: (arg, arg_2) => {
    const local = symbol_013.client || local_1c641230;
    const local_2 = local[arg_2];
    if (typeof local_2 === "function") {
      return local_2.bind(local);
    }
    return local_2;
  },
});
function fn_2f6b3bda(arg) {
  const [local, local_2] = symbol_031(false);
  symbol_035(() => {
    if (!arg) {
      local_2(false);
      return;
    }
    const local = new AbortController();
    let local_2 = 0;
    let local_3 = 0;
    let local_4 = false;
    let local_5 = -Infinity;
    let local_6 = 15000;
    function fn(arg) {
      window.clearTimeout(local_2);
      local_2 = window.setTimeout(fn_2, arg);
    }
    async function fn_2() {
      if (!(local_4 || document.hidden || local.signal.aborted)) {
        local_4 = true;
        local_5 = performance.now();
        try {
          const { opensAt: local, serverTime: local_2 } = await symbol_029.get(
            "/year-recap/status",
            {
              signal: local.signal,
              timeout: 5000,
              skipErrorToast: true,
            },
          );
          if (local.signal.aborted) {
            return;
          }
          const local_3 =
            local === null ? Infinity : Date.parse(local) - Date.parse(local_2);
          if (Number.isNaN(local_3)) {
            throw new Error("Invalid year recap schedule");
          }
          window.clearTimeout(local_2);
          window.clearTimeout(local_3);
          local_6 = 15000;
          local_2(local_3 <= 0);
          if (local_3 <= 0) {
            return;
          }
          if (local_3 <= 2 ** 31 - 1) {
            local_3 = window.setTimeout(() => {
              if (!document.hidden) {
                local_2(true);
              }
            }, local_3);
          }
          const local_4 = (5 + Math.random() * 5) * 60000;
          if (local_3 > local_4) {
            fn(local_4);
          }
        } catch {
          if (!local.signal.aborted) {
            fn(local_6 * (1 + Math.random()));
            local_6 = Math.min(local_6 * 2, 150000);
          }
        } finally {
          local_4 = false;
        }
      }
    }
    function fn_3() {
      if (document.hidden) {
        return;
      }
      const local = 15000 - (performance.now() - local_5);
      if (local > 0) {
        fn(local);
      } else {
        fn_2();
      }
    }
    fn_2();
    document.addEventListener("visibilitychange", fn_3);
    window.addEventListener("online", fn_3);
    return () => {
      local.abort();
      window.clearTimeout(local_2);
      window.clearTimeout(local_3);
      document.removeEventListener("visibilitychange", fn_3);
      window.removeEventListener("online", fn_3);
    };
  }, [arg]);
  return arg && local;
}
const local_cefc7c15 = "/anniversary26/r04/assets/recap-sounds-D2VeJHd3.mp3";
const local_f06debfc_5 = 2.42;
function fn_d0c3d0c5() {
  let local;
  let local_2;
  let local_3;
  let local_4 = 0;
  const local_5 = new Set();
  function fn(arg, arg_2) {
    arg.level.gain.setTargetAtTime(0, arg_2, 0.012);
    arg.source.stop(arg_2 + 0.065);
  }
  function fn_2() {
    const local = local;
    if (!local || document.hidden) {
      return;
    }
    if (!local_2 || local.state !== "running") {
      local_4 = performance.now() + 950;
      return;
    }
    const local_2 = local.createBufferSource();
    const local_3 = local.createGain();
    const local_4 = {
      source: local_2,
      level: local_3,
    };
    local_2.buffer = local_2;
    local_2.connect(local_3).connect(local.destination);
    local_5.add(local_4);
    local_2.onended = () => {
      local_5.delete(local_4);
      local_2.disconnect();
      local_3.disconnect();
    };
    local_2.start(local.currentTime, 0, local_f06debfc_5);
  }
  function fn_3() {
    if (!(local?.state !== "running" || !local_2 || document.hidden)) {
      if (local_4 > performance.now()) {
        fn_2();
      }
      local_4 = 0;
    }
  }
  function fn_4() {
    local_4 = 0;
    if (local) {
      for (const local of local_5) {
        fn(local, local.currentTime);
      }
    }
    local_5.clear();
  }
  function fn_5(arg) {
    if (arg.state === "running") {
      fn_3();
    } else if (arg.state !== "closed") {
      arg
        .resume()
        .then(() => {
          if (arg === local) {
            if (document.hidden) {
              return arg.suspend();
            }
            fn_3();
          }
        })
        .catch(() => {});
    }
  }
  function fn_6() {
    const local = local;
    if (local) {
      if (!document.hidden) {
        return fn_5(local);
      }
      fn_4();
      window.setTimeout(() => {
        if (local === local && document.hidden && local.state === "running") {
          local
            .suspend()
            .then(() => {
              if (local === local && !document.hidden) {
                fn_5(local);
              }
            })
            .catch(() => {});
        }
      }, 80);
    }
  }
  function fn_7() {
    if (!(document.hidden || typeof AudioContext === "undefined")) {
      try {
        if (!local) {
          local = new AudioContext();
          document.addEventListener("visibilitychange", fn_6);
        }
        const local = local;
        fn_5(local);
        if (local_3 || local_2) {
          return;
        }
        const local_2 = new AbortController();
        local_3 = local_2;
        fetch(local_cefc7c15, {
          signal: local_2.signal,
          credentials: "omit",
        })
          .then((arg) => {
            if (!arg.ok) {
              throw new Error("Audio unavailable");
            }
            return arg.arrayBuffer();
          })
          .then((arg) => local.decodeAudioData(arg))
          .then((arg) => {
            if (!(local !== local || local_2.signal.aborted)) {
              local_2 = arg;
              fn_3();
            }
          })
          .catch(() => {})
          .finally(() => {
            if (local_3 === local_2) {
              local_3 = undefined;
            }
          });
      } catch {}
    }
  }
  return {
    activate: fn_7,
    play: fn_2,
    dispose() {
      local_3?.abort();
      local_3 = undefined;
      fn_4();
      document.removeEventListener("visibilitychange", fn_6);
      local_2 = undefined;
      const local = local;
      local = undefined;
      if (local && local.state !== "closed") {
        window.setTimeout(() => {
          local.close().catch(() => {});
        }, 90);
      }
    },
  };
}
const symbol_022 = [
  {
    kind: "pixels",
    title: "PixelBattle",
    cue: "19 713 820 пикселей",
    date: "С 18 по 24 марта",
    color: 3,
  },
  {
    kind: "exam",
    title: "ЕПЭПЮ",
    cue: "65 155 работ",
    date: "С 4 по 8 мая",
    color: 0,
  },
  {
    kind: "alice",
    title: "Алиса AI",
    cue: "168 979 диалогов",
    date: "С 29 сентября по 26 октября",
    color: 1,
  },
  {
    kind: "halloween",
    title: "Хеллоуин",
    cue: "7 058 ночных постов",
    date: "С 28 октября по 2 ноября",
    color: 2,
  },
];
function symbol_010(arg, arg_2) {
  if (arg.quiz.order.length) {
    return arg.quiz.order;
  }
  const local = fn_108f8fb9(
    Array.from(
      {
        length: arg_2,
      },
      (arg, arg_2) => arg_2,
    ),
  );
  arg.quiz.order = local;
  return local;
}
const local_8b597094 = () => ({
  sound: fn_d0c3d0c5(),
  pixels: new Map(),
  ink: 0,
  quiz: {
    order: [],
    index: 0,
    answers: [],
  },
});
function symbol_008(arg, arg_2, arg_3) {
  arg.quiz.answers[arg_2] = arg_3;
}
function symbol_006(arg, arg_2) {
  arg.quiz.index = arg_2;
}
function symbol_023(arg, arg_2) {
  arg.bookmark = arg_2;
}
const local_0fb3c3f7 = [
  "ИТД 1 год",
  "16 декабря",
  "Первый пост",
  "Первый мем",
  "Рисовалка",
  "Кланы",
  "1 млн постов",
  "Google Play",
  "App Store",
  "Личные чаты",
  "8 510 тыкв",
  symbol_022[1].cue,
  ...symbol_022.map((arg) => arg.title),
];
[...local_0fb3c3f7, ...symbol_022.map((arg) => arg.cue)];
function fn_108f8fb9(arg) {
  const local = arg.slice();
  for (let local = local.length - 1; local > 0; local--) {
    const local = Math.floor(Math.random() * (local + 1));
    [local[local], local[local]] = [local[local], local[local]];
  }
  return local;
}
const local_f06debfc_6 = 1174;
function symbol_037() {
  const [local, local_2] = symbol_031(() => {
    if (typeof window === "undefined") {
      return false;
    }
    return window.innerWidth < local_f06debfc_6;
  });
  symbol_035(() => {
    const local = window.matchMedia(`(max-width: ${local_f06debfc_6 - 1}px)`);
    const local_2 = (arg) => {
      local_2(arg.matches);
    };
    local_2(local.matches);
    local.addEventListener("change", local_2);
    return () => {
      local.removeEventListener("change", local_2);
    };
  }, []);
  return local;
}
const symbol_018 = [
  "M12 3V0h12v3h-4v11h-4V3h-4Z",
  "M12 3V0h12v3h-4v11h-4V3h-4ZM9 0 3 9V0H0v14h3l6-9v9h3V0H9Z",
  "M34 11h2v7h-3v-4h-9v4h-3v-7c3 0 3-4 3-11h10v11Zm-7-8v8h4V3h-4Z",
];
const symbol_012 = () =>
  fn_b2d54215("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "36",
    height: "18",
    viewBox: "0 0 36 18",
    fill: "none",
    children: [
      fn_b2d54215("path", {
        fill: "currentColor",
        d: symbol_018[0],
      }),
      fn_b2d54215("path", {
        fill: "currentColor",
        d: symbol_018[1],
      }),
      fn_b2d54215("path", {
        fill: "currentColor",
        "fill-rule": "evenodd",
        d: symbol_018[2],
        "clip-rule": "evenodd",
      }),
    ],
  });
const symbol_011 = ({ size: arg = 24 }) =>
  fn_b2d54215("svg", {
    width: arg,
    height: arg,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: fn_b2d54215("path", {
      d: "M9 18L15 12L9 6",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    }),
  });
const local_f2d0c794 = [
  "#cbbad2",
  "#8f7a9c",
  "#c4384d",
  "#f3c552",
  "#9fd8ef",
  "#ffffff",
];
const local_f06debfc_7 = 80;
const local_f06debfc_8 = 64;
const local_f06debfc_9 = 2;
function fn_22e40bb5(arg) {
  const local = arg.getContext("2d");
  if (!local) {
    return null;
  }
  let local_2 = [];
  let local_3 = 0;
  const local_4 = () => {
    local.clearRect(0, 0, arg.width, arg.height);
    local_2 = local_2.filter((arg) => arg.y < arg.height + 2 && arg.life > 0);
    for (const local of local_2) {
      local.vy = (local.vy + 0.13) * 0.97;
      local.vx *= 0.95;
      local.x += local.vx + Math.sin(local.life * 0.5) * 0.3;
      local.y += local.vy;
      local.life--;
      local.flipped = !local.flipped;
      if (!(local.life < 8 && local.flipped)) {
        local.fillStyle = local.color;
        local.fillRect(
          Math.round(local.x),
          Math.round(local.y),
          local.flipped ? local.long : local.short,
          local.flipped ? local.short : local.long,
        );
      }
    }
    if (!local_2.length) {
      clearInterval(local_3);
      local_3 = 0;
    }
  };
  return {
    burst(arg, arg_2) {
      arg.width = Math.round(arg.clientWidth / local_f06debfc_9);
      arg.height = Math.round(arg.clientHeight / local_f06debfc_9);
      for (let local = 0; local < local_f06debfc_8; local++) {
        const local = -Math.PI * (0.02 + Math.random() * 0.27);
        const local_2 = 1.4 + Math.random() * 3.2;
        local_2.push({
          x: arg / local_f06debfc_9,
          y: arg_2 / local_f06debfc_9,
          vx: Math.cos(local) * local_2 * 1.5,
          vy: Math.sin(local) * local_2,
          long: 1 + Math.floor(Math.random() * 2),
          short: Math.random() < 0.35 ? 2 : 1,
          color:
            local_f2d0c794[Math.floor(Math.random() * local_f2d0c794.length)],
          life: 34 + Math.floor(Math.random() * 30),
          flipped: false,
        });
      }
      if (!local_3) {
        local_3 = window.setInterval(local_4, local_f06debfc_7);
      }
    },
    dispose() {
      clearInterval(local_3);
    },
  };
}
function symbol_016(arg, arg_2, arg_3, arg_4) {
  let local = null;
  let local_2;
  let local_3 = false;
  let local_4 = false;
  let local_5 = 0;
  const local_6 = () => {
    if (local_4 || !local_3 || local) {
      return;
    }
    const local = arg.getContext("webgl", {
      antialias: false,
      powerPreference: "low-power",
      failIfMajorPerformanceCaveat: true,
    });
    if (!local) {
      return;
    }
    local = local;
    const local_2 = local.createProgram();
    if (!local_2) {
      return;
    }
    const local_3 = local.getExtension("KHR_parallel_shader_compile");
    for (const [local, local_2] of [
      [local.VERTEX_SHADER, arg_2],
      [local.FRAGMENT_SHADER, arg_3],
    ]) {
      const local = local.createShader(local);
      if (!local) {
        return;
      }
      local.shaderSource(local, local_2);
      local.compileShader(local);
      local.attachShader(local_2, local);
      local.deleteShader(local);
    }
    local.linkProgram(local_2);
    const local_4 = () => {
      if (!(local_4 || local.isContextLost())) {
        if (
          local_3 &&
          !local.getProgramParameter(local_2, local_3.COMPLETION_STATUS_KHR)
        ) {
          local_5 = requestAnimationFrame(local_4);
          return;
        }
        if (local.getProgramParameter(local_2, local.LINK_STATUS)) {
          local_2 = arg_4(local, local_2);
          local_2.setRunning(local_3);
        }
      }
    };
    local_5 = requestAnimationFrame(local_4);
  };
  return {
    active: () => local_2,
    setRunning(arg) {
      local_3 = arg;
      if (local_2) {
        local_2.setRunning(arg);
      } else if (!local) {
        cancelAnimationFrame(local_5);
        if (arg) {
          local_5 = requestAnimationFrame(local_6);
        }
      }
    },
    dispose() {
      local_4 = true;
      cancelAnimationFrame(local_5);
      local_2?.dispose();
      local?.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
const local_e304c571 = "attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}";
const local_653b98d3 = `precision highp float;uniform vec2 r;uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec2 p=gl_FragCoord.xy/r.y*.55+vec2(3.7,1.9);
 vec2 q=vec2(n(p*1.3+t*.06),n(p*1.3+vec2(4.1,2.7)-t*.05));
 float f=n(p*1.6+q*1.8+vec2(t*.04,-t*.03));float g=n(p*2.4-q+t*.05);
 vec3 c=mix(vec3(0.,.24,.7),vec3(0.,.5,1.),smoothstep(.0,.4,f));
 c=mix(c,vec3(.35,.78,1.),smoothstep(.5,.85,f*g*1.6));
 c=mix(c,vec3(.86,.94,1.),smoothstep(.78,1.,g)*.5);
 gl_FragColor=vec4(c,1);}`;
const local_f06debfc_10 = 33;
function fn_5f148f78(arg) {
  return symbol_016(arg, local_e304c571, local_653b98d3, (arg, arg_2) =>
    fn_6454a0d7(arg, arg_2, arg),
  );
}
function fn_6454a0d7(arg, arg_2, arg_3) {
  arg.useProgram(arg_2);
  arg.bindBuffer(arg.ARRAY_BUFFER, arg.createBuffer());
  arg.bufferData(
    arg.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    arg.STATIC_DRAW,
  );
  const local = arg.getAttribLocation(arg_2, "p");
  arg.enableVertexAttribArray(local);
  arg.vertexAttribPointer(local, 2, arg.FLOAT, false, 0, 0);
  const local_2 = arg.getUniformLocation(arg_2, "r");
  const local_3 = arg.getUniformLocation(arg_2, "t");
  let local_4 = 0;
  let local_5 = 0;
  let local_6 = 8;
  const local_7 = (arg) => {
    local_4 = requestAnimationFrame(local_7);
    if (!(arg - local_5 < local_f06debfc_10)) {
      if (local_5) {
        local_6 += (arg - local_5) / 1000;
      }
      local_5 = arg;
      local_8();
    }
  };
  const local_8 = () => {
    const local = Math.min(1, 520 / Math.max(1, arg_3.clientHeight));
    const local_2 = Math.max(1, Math.round(arg_3.clientWidth * local));
    const local_3 = Math.max(1, Math.round(arg_3.clientHeight * local));
    if (arg_3.width !== local_2 || arg_3.height !== local_3) {
      arg_3.width = local_2;
      arg_3.height = local_3;
      arg.viewport(0, 0, local_2, local_3);
    }
    arg.uniform2f(local_2, local_2, local_3);
    arg.uniform1f(local_3, local_6);
    arg.drawArrays(arg.TRIANGLES, 0, 3);
  };
  local_8();
  return {
    setRunning(arg) {
      cancelAnimationFrame(local_4);
      local_5 = 0;
      if (arg) {
        local_4 = requestAnimationFrame(local_7);
      }
    },
    dispose() {
      cancelAnimationFrame(local_4);
    },
  };
}
const local_f06debfc_11 = 365;
const local_43d0f7d2 = [
  ["walk", 500],
  ["push", 1400],
  ["adjust", 2500],
  ["dust", 3500],
  ["wait", 4300],
];
const local_f06debfc_12 = 400;
const local_f06debfc_13 = 4100;
const local_f06debfc_14 = 1600;
const local_f06debfc_15 = 640;
const local_16468f59 = {
  x: 28,
  y: 10,
};
function fn_698e0f74({
  banner: arg,
  shaderCanvas: arg_2,
  confettiCanvas: arg_3,
  digits: arg_4,
  chechik: arg_5,
  onStep: arg_6,
}) {
  const local = fn_5f148f78(arg_2);
  const local_2 = fn_22e40bb5(arg_3);
  const local_3 = [];
  let local_4;
  let local_5 = 0;
  let local_6 = false;
  let local_7 = false;
  const local_8 = (arg, arg_2) => {
    local_3.push(window.setTimeout(arg, arg_2));
  };
  const local_9 = (arg) => {
    local_4 = arg;
    arg_6(arg);
  };
  const local_10 = () => {
    if (!(local_7 || (local_4 !== "wait" && local_4 !== "idle"))) {
      local_9("pop");
      local_8(() => {
        const local = arg_5.getBoundingClientRect();
        const local_2 = arg.getBoundingClientRect();
        local_2?.burst(
          local.left - local_2.left + local_16468f59.x * local_f06debfc_9,
          local.top - local_2.top + local_16468f59.y * local_f06debfc_9,
        );
      }, local_f06debfc_15);
      local_8(() => local_9("idle"), local_f06debfc_14);
    }
  };
  const local_11 = () => {
    for (const [local, local_2] of local_43d0f7d2) {
      local_8(() => local_9(local), local_2);
    }
    const local = performance.now() + local_f06debfc_12;
    const local_2 = (arg) => {
      const local = Math.min(1, Math.max(0, (arg - local) / local_f06debfc_13));
      arg_4.textContent = String(
        Math.round(local_f06debfc_11 * (1 - (1 - local) ** 4)),
      );
      if (local < 1) {
        local_5 = requestAnimationFrame(local_2);
      } else {
        local_10();
      }
    };
    local_5 = requestAnimationFrame(local_2);
  };
  let local_12 = false;
  const local_13 = () =>
    local?.setRunning(local_6 && !local_7 && !document.hidden);
  document.addEventListener("visibilitychange", local_13);
  const local_14 = new IntersectionObserver(
    ([arg]) => {
      local_6 = arg.isIntersecting;
      local_13();
      local_6 &&
        (local_12
          ? matchMedia("(hover: none)").matches && local_10()
          : ((local_12 = true), local_11()));
    },
    {
      threshold: 0.5,
    },
  );
  local_14.observe(arg);
  return {
    pop: local_10,
    setPaused(arg) {
      local_7 = arg;
      local_13();
    },
    dispose() {
      document.removeEventListener("visibilitychange", local_13);
      local_14.disconnect();
      local?.dispose();
      local_2?.dispose();
      cancelAnimationFrame(local_5);
      local_3.forEach(clearTimeout);
    },
  };
}
function fn_97f7f77a(arg) {
  const local = symbol_002(null);
  const local_2 = symbol_002(null);
  const local_3 = symbol_002(null);
  const local_4 = symbol_002(null);
  const local_5 = symbol_002(null);
  const [local_6] = symbol_031(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [local_7, local_8] = symbol_031(local_6 ? "idle" : undefined);
  const [local_9, local_10] = symbol_031();
  symbol_035(() => {
    if (
      local_6 ||
      !local.current ||
      !local_2.current ||
      !local_3.current ||
      !local_4.current ||
      !local_5.current
    ) {
      return;
    }
    const local = fn_698e0f74({
      banner: local.current,
      shaderCanvas: local_2.current,
      confettiCanvas: local_3.current,
      digits: local_4.current,
      chechik: local_5.current,
      onStep: local_8,
    });
    local_10(local);
    return () => local.dispose();
  }, [local_6]);
  symbol_035(() => local_9?.setPaused(arg), [local_9, arg]);
  return {
    banner: local,
    shaderCanvas: local_2,
    confettiCanvas: local_3,
    digits: local_4,
    chechik: local_5,
    step: local_7,
    still: local_6,
    pop: local_9?.pop,
  };
}
const local_ed5c22c6 = "../assets/story-chechik-b-sv-uc1.png";
let local_657db3b7_21;
const symbol_027 = local_ed5c22c6;
function symbol_026() {
  if (!local_657db3b7_21) {
    local_657db3b7_21 = new Image();
    local_657db3b7_21.src = local_ed5c22c6;
  }
  if (local_657db3b7_21.complete) {
    return Promise.resolve();
  }
  return local_657db3b7_21.decode().catch(() => {});
}
const local_dace9026 = "yr26_ml3faygc";
const local_335c6a84 = "yr26_uhfhvkb0";
const local_fd688e17 = "yr26_IO-iZJdY";
const local_ef65b0c4 = "yr26_qoPyddP4";
const local_74bd9a00 = "yr26_iEN0iDrm";
const local_40986282 = "yr26_reLNXGDM";
const local_58c335c8 = "yr26_Dm0NvXj1";
const local_fc6fcfd6 = "yr26_dwD2LH11";
const local_d09e7891 = "yr26_KOfS6XLQ";
const local_50ed0b16 = {
  banner: local_dace9026,
  shader: local_335c6a84,
  digits: local_fd688e17,
  confetti: local_ef65b0c4,
  button: local_74bd9a00,
  action: local_40986282,
  title: local_58c335c8,
  word: local_fc6fcfd6,
  chechik: local_d09e7891,
};
const local_aad051c1 = () =>
  symbol_028(
    () => import("./year-recap-dialog.js"),
    local_080376f9([
      0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
    ]),
  );
const local_cd0798fb = () => {
  local_aad051c1().catch(() => {});
  symbol_026();
};
const local_d95e5548 = symbol_051(local_aad051c1);
const local_938054eb = symbol_051(() =>
  symbol_028(
    () => import("./chunk-340c4740bdc7.js"),
    local_080376f9([21, 1, 2, 3, 22, 14, 15, 23, 24]),
  ).then((arg) => ({
    default: arg.CreatePostModal,
  })),
);
function fn_1b8bcab5({ onTour: arg, onReturn: arg_2, away: arg_3, ...arg_4 }) {
  const { openModal: local } = symbol_030();
  const local_2 = symbol_037();
  const [local_3, local_4] = symbol_031(false);
  const {
    banner: local_5,
    shaderCanvas: local_6,
    confettiCanvas: local_7,
    digits: local_8,
    chechik: local_9,
    step: local_10,
    still: local_11,
    pop: local_12,
  } = fn_97f7f77a(local_3);
  const local_13 = symbol_039();
  symbol_035(() => {
    if (location.hash === "#recap") {
      history.replaceState(
        history.state,
        "",
        location.pathname + location.search,
      );
      local_16();
    }
  }, []);
  const local_14 = arg_3 && !local_2 ? "Вернуться в итоги" : "Смотреть итоги";
  const [local_15] = symbol_031(local_8b597094);
  symbol_035(() => {
    symbol_026();
  }, []);
  const local_16 = (arg, arg_2) => {
    if (!arg_2) {
      local_cd0798fb();
    }
    const local = arg_2 ? undefined : new AbortController();
    const local_2 =
      local &&
      symbol_029
        .get("/year-recap/me", {
          signal: local.signal,
          skipErrorToast: true,
        })
        .catch(() => {});
    local_15.sound.activate();
    if (arg === undefined) {
      local_15.sound.play();
    }
    local((arg) =>
      fn_b2d54215(local_d95e5548, {
        pending: local_2,
        request: local,
        identity: arg_4,
        onVisible: local_4,
        initialIndex: arg,
        snapshot: arg_2,
        book: local_15,
        onTour: (arg, arg_2, arg_3, arg_4) => {
          const local = arg === "alice" ? arg_4.playSchoolBell() : undefined;
          arg();
          arg({
            theme: arg,
            ui: arg_4,
            stopBell: local,
            revealed: new Set(),
            seed: Math.floor(Math.random() * 4294967295),
            ghostHolds: new Map(),
            returnToStory: () => local_16(arg_2, arg_3),
          });
        },
        onClose: arg,
        onShare: (arg) => {
          local(
            fn_b2d54215(local_938054eb, {
              initialAttachment: arg,
            }),
          );
        },
      }),
    );
  };
  return fn_b2d54215("div", {
    ref: local_5,
    className: local_50ed0b16.banner,
    "data-step": local_10,
    "data-year-recap-banner": true,
    onMouseEnter: local_12,
    children: [
      fn_b2d54215("canvas", {
        ref: local_6,
        className: local_50ed0b16.shader,
        "aria-hidden": "true",
      }),
      fn_b2d54215("svg", {
        className: local_50ed0b16.digits,
        "aria-hidden": "true",
        children: [
          fn_b2d54215("mask", {
            id: local_13,
            children: [
              fn_b2d54215("rect", {
                width: "100%",
                height: "100%",
                fill: "#fff",
              }),
              fn_b2d54215("text", {
                ref: local_8,
                x: "100%",
                y: "100%",
                "text-anchor": "end",
                children: local_11 ? local_f06debfc_11 : 0,
              }),
            ],
          }),
          fn_b2d54215("rect", {
            width: "100%",
            height: "100%",
            mask: `url(#${local_13})`,
          }),
        ],
      }),
      fn_b2d54215("button", {
        className: local_50ed0b16.button,
        type: "button",
        onPointerDown: local_cd0798fb,
        onFocus: local_cd0798fb,
        "aria-label": `ИТД уже год, ${local_14}`,
        onClick: () => {
          if (arg_3) {
            return arg_2();
          }
          return local_16();
        },
        disabled: arg_3 && local_2,
        children: [
          fn_b2d54215("span", {
            className: local_50ed0b16.title,
            children: [
              fn_b2d54215("i", {
                ref: local_9,
                className: local_50ed0b16.chechik,
              }),
              fn_b2d54215("span", {
                className: local_50ed0b16.word,
                children: [
                  fn_b2d54215(symbol_012, {}),
                  fn_b2d54215("em", {
                    children: "уже год",
                  }),
                ],
              }),
            ],
          }),
          fn_b2d54215("span", {
            className: local_50ed0b16.action,
            children: [
              local_14,
              "./anniversary-app.js",
              fn_b2d54215(symbol_011, {
                size: 14,
              }),
            ],
          }),
        ],
      }),
      fn_b2d54215("canvas", {
        ref: local_7,
        className: local_50ed0b16.confetti,
        "aria-hidden": "true",
      }),
    ],
  });
}
const local_61ee3f0e = symbol_051(() =>
  symbol_028(
    () => import("./recap-story.js").then((arg) => arg.a),
    local_080376f9([4, 1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12]),
  ).then((arg) => ({
    default: arg.RecapStory,
  })),
);
const local_0765ddd3 = symbol_051(() =>
  symbol_028(
    () => import("./anniversary-replay.js").then((arg) => arg.B),
    local_080376f9([
      25, 2, 5, 6, 1, 3, 9, 10, 16, 14, 15, 17, 26, 22, 23, 27, 28,
    ]),
  ).then((arg) => ({
    default: arg.Replay,
  })),
);
const local_938054eb_2 = symbol_051(() =>
  symbol_028(
    () => import("./chunk-340c4740bdc7.js"),
    local_080376f9([21, 1, 2, 3, 22, 14, 15, 23, 24]),
  ).then((arg) => ({
    default: arg.CreatePostModal,
  })),
);
const local_f090a36f_4 = window;
let local_f06debfc_16 = 0;
function fn_91f11fcc({
  profile: arg,
  content: arg_2,
  source: arg_3,
  loaded: arg_4,
}) {
  const local = !!arg_2;
  const local_2 = fn_2f6b3bda(!local);
  const { openModal: local_3 } = symbol_030();
  const [local_4] = symbol_031(local_8b597094);
  const [local_5, local_6] = symbol_031();
  const [local_7, local_8] = symbol_031();
  const [local_9, local_10] = symbol_031(false);
  const [local_11] = symbol_031({
    accountId: arg.id,
    displayName: arg.displayName || arg.username,
    username: arg.username,
    avatar: arg.avatar,
    baseAvatar: arg.baseAvatar,
  });
  const local_12 = symbol_002(0);
  const local_13 = () => {
    if (!(!local_5 || local_12.current)) {
      local_10(true);
      local_5.stopBell?.();
      local_12.current = window.setTimeout(
        () => {
          local_6(undefined);
          local_10(false);
          local_12.current = 0;
          local_5.returnToStory();
        },
        matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 260,
      );
    }
  };
  symbol_042(
    () => () => {
      local_5?.stopBell?.();
      clearTimeout(local_12.current);
    },
    [local_5],
  );
  symbol_035(
    () => () => {
      local_4.sound.dispose();
    },
    [local_4],
  );
  const local_14 = async (arg, arg_2) => {
    const local = local_f06debfc_16;
    const local_2 = await symbol_028(
      () => import("./tour-ui.js").then((arg) => arg.t),
      local_080376f9([13, 14, 2, 15, 7, 8, 16, 5, 6, 17, 18, 19, 20]),
    );
    if (local_f06debfc_16 === local) {
      local_6({
        theme: arg,
        ui: local_2,
        stopBell: arg === "alice" ? local_2.playSchoolBell() : undefined,
        seed: Math.floor(Math.random() * 4294967295),
        revealed: new Set(),
        ghostHolds: new Map(),
        returnToStory: () => local_8(arg_2),
      });
    }
  };
  const local_15 = (arg) =>
    local_3(
      fn_b2d54215(local_938054eb_2, {
        initialAttachment: arg,
      }),
    );
  return fn_b2d54215(symbol_020, {
    children: [
      !local &&
        local_2 &&
        fn_b2d54215(fn_1b8bcab5, {
          ...local_11,
          onTour: local_6,
          away: !!local_5,
          onReturn: local_13,
        }),
      local &&
        !local_5 &&
        fn_b2d54215(symbol_017, {
          fallback: fn_b2d54215("span", {
            children: "Открываем итоги",
          }),
          children: fn_b2d54215(local_61ee3f0e, {
            recap: arg_2,
            identity: local_11,
            onTour: local_14,
            book: local_4,
            initialIndex: local_7,
            onShare: local_15,
          }),
        }),
      local_5 &&
        symbol_001(
          fn_b2d54215(symbol_017, {
            fallback: fn_b2d54215("button", {
              onClick: local_13,
              children: "Вернуться в итоги",
            }),
            children: fn_b2d54215(local_0765ddd3, {
              tour: local_5,
              finish: local_13,
              closing: local_9,
              source: arg_3,
            }),
          }),
          document.body,
        ),
    ],
  });
}
function fn_be28bd05(arg, arg_2, arg_3, arg_4) {
  symbol_047.setState({
    status: "authenticated",
    profile: arg_2,
    isAuthenticated: true,
  });
  fn_5297d6e7(
    fn_b2d54215(fn_38738337, {
      children: fn_b2d54215(fn_4bdfccbb, {
        children: fn_b2d54215(fn_91f11fcc, {
          profile: arg_2,
          content: arg_3,
          source: arg_4,
        }),
      }),
    }),
    arg,
  );
}
export function fn_b5a17d0a(arg, arg_2, arg_3, arg_4) {
  const local = arg_2.getState().profile;
  if (!local?.id || symbol_013.native) {
    return;
  }
  const local_2 = ++local_f06debfc_16;
  symbol_013.client = new Proxy(arg_3, {
    get: (arg, arg_2) => {
      const local = arg[arg_2];
      if (typeof local !== "function") {
        return local;
      }
      return (...arg) => {
        const local = () =>
          local_2 === local_f06debfc_16 &&
          arg_2.getState()?.profile?.id === local.id &&
          arg_2.getState()?.status === "authenticated";
        if (local()) {
          return Promise.resolve(local.apply(arg, arg)).then((arg) => {
            if (!local()) {
              throw Error("closed");
            }
            return arg;
          });
        }
        return Promise.reject(new Error("closed"));
      };
    },
  });
  fn_be28bd05(arg, local, undefined, arg_4);
  return () => {
    local_f06debfc_16++;
    fn_5297d6e7(null, arg);
    symbol_047.setState({
      profile: null,
      status: "unauthenticated",
      isAuthenticated: false,
    });
    symbol_013.client = undefined;
  };
}
if (symbol_013.native) {
  const local = document.querySelector("#page");
  const local_2 = document.getElementById("close");
  let local_3 = false;
  let local_4 = false;
  let local_5 = true;
  let local_6 = 0;
  const local_7 = (arg) => {
    const local = local_f090a36f_4.webkit?.messageHandlers?.iosBridge;
    if (local) {
      local.postMessage(arg);
    } else {
      local_f090a36f_4.AndroidBridge?.[arg]?.();
    }
  };
  const local_8 = (arg) => {
    local_f06debfc_16++;
    clearTimeout(local_6);
    fn_5297d6e7(null, local);
    local.replaceChildren();
    fn_80d21980(null);
    symbol_047.setState({
      profile: null,
      status: "unauthenticated",
      isAuthenticated: false,
    });
    local.textContent = arg;
  };
  const local_9 = (arg) => {
    local_8("Открываем итоги");
    local_6 = window.setTimeout(() => local_8("Не удалось войти"), 12500);
    local_7(arg);
  };
  local_2.onclick = () => {
    if (local_3 && !local_4) {
      local_4 = true;
      local_8("");
      local_7("closeEvent");
    }
  };
  local_f090a36f_4.setNativeInsets = ({
    top: arg = 0,
    bottom: arg_2 = 0,
    left: arg_3 = 0,
    right: arg_4 = 0,
  }) => {
    for (const [local, local_2] of Object.entries({
      top: arg,
      bottom: arg_2,
      left: arg_3,
      right: arg_4,
    })) {
      document.documentElement.style.setProperty(
        `--${local}`,
        `${Math.max(0, Number(local_2) || 0)}px`,
      );
    }
  };
  if (local_f090a36f_4.__itd26Insets) {
    local_f090a36f_4.setNativeInsets(local_f090a36f_4.__itd26Insets);
  }
  const local_10 = async () => {
    if (!local_4 && local_5) {
      local_5 = false;
      local_9("onTokenExpired");
    } else if (!local_4) {
      local_8("Не удалось войти");
    }
    return null;
  };
  fn_bdc7aa48(local_10);
  local_f090a36f_4.setNativeAuth = async (arg) => {
    if (local_4) {
      return;
    }
    local_8("Открываем итоги");
    if (arg?.canClose === true && !local_3) {
      local_2.hidden = false;
      local_3 = true;
      local_7("ownsClose");
    }
    if (!arg?.token) {
      return local_8("Не удалось войти");
    }
    const local = local_f06debfc_16;
    symbol_013.device =
      typeof arg.deviceId === "string" ? arg.deviceId : undefined;
    fn_80d21980(arg.token);
    local_6 = window.setTimeout(
      () => local_8("Не удалось загрузить итоги"),
      17000,
    );
    const local_2 = new AbortController();
    const local_3 = {
      signal: local_2.signal,
      skipErrorToast: true,
    };
    try {
      const [local, { data: local_2 }] = await Promise.all([
        symbol_029.get("/users/me", local_3),
        symbol_029.get("/year-recap/me", local_3),
      ]);
      if (local_f06debfc_16 !== local) {
        return;
      }
      clearTimeout(local_6);
      if (!local_2 || !local?.id) {
        return local_8("Итоги пока недоступны");
      }
      local.textContent = "";
      fn_be28bd05(local, local, local_2);
    } catch (error) {
      local_f06debfc_16 === local &&
        (error.status === 401
          ? await local_10()
          : local_8("Не удалось загрузить итоги"));
    }
  };
  window.addEventListener("pagehide", () => {
    local_4 = true;
    local_8("");
  });
  if (
    local_f090a36f_4.AndroidBridge?.requestAuth ||
    local_f090a36f_4.webkit?.messageHandlers?.iosBridge
  ) {
    local_9("requestAuth");
  } else {
    location.replace("/#recap");
  }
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
  symbol_025,
  symbol_026,
  symbol_027,
  symbol_028,
  symbol_029,
  symbol_030,
  symbol_031,
  symbol_032,
  symbol_033,
  symbol_034,
  symbol_035,
  symbol_036,
  symbol_037,
  symbol_038,
  symbol_039,
  symbol_040,
  symbol_041,
  symbol_042,
  symbol_043,
  symbol_044,
  symbol_045,
  symbol_046,
  symbol_047,
  symbol_048,
  symbol_049,
  symbol_050,
  symbol_051,
};
