import {
  b as imported,
  symbol_028 as imported_2,
  symbol_031 as imported_3,
  symbol_035 as imported_4,
  symbol_021 as imported_5,
  symbol_029 as imported_6,
  a0 as imported_7,
  symbol_040 as imported_8,
  symbol_014 as imported_9,
  a7 as imported_10,
  symbol_038 as imported_11,
  a8 as imported_12,
  symbol_045 as imported_13,
  a3 as imported_14,
  symbol_034 as imported_15,
  symbol_003 as imported_16,
  a9 as imported_17,
} from "./anniversary-app.js";
import {
  symbol_018 as imported_18,
  r as imported_19,
  symbol_019 as imported_20,
  symbol_001 as imported_21,
} from "./contracts.js";
const local_1c164e3b = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      HttpClient: imported_10,
      MESSENGER_API_BASE: imported_9,
      authHeader: imported_14,
      authHttpClient: imported_7,
      authorizedFetch: imported_15,
      getAccessToken: imported_11,
      httpClient: imported_6,
      messengerHttpClient: imported_8,
      refreshAccessToken: imported_16,
      setAccessToken: imported_12,
      setRefreshHandler: imported_17,
      subscribeAccessToken: imported_13,
    },
    Symbol.toStringTag,
    {
      value: "Module",
    },
  ),
);
const local_e2a3198b = ({ size: arg = 8 }) =>
  imported("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    fill: "none",
    viewBox: "0 0 8 8",
    children: [
      imported("g", {
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        strokeWidth: "2",
        clipPath: "url(#af)",
        children: imported("path", {
          d: "M1 4h6M4 1v6",
        }),
      }),
      imported("defs", {
        children: imported("clipPath", {
          id: "af",
          children: imported("path", {
            fill: "#fff",
            d: "M0 0h8v8H0z",
          }),
        }),
      }),
    ],
  });
const local_327b00ca = ({ size: arg = 8 }) =>
  imported("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: arg,
    height: arg,
    fill: "none",
    viewBox: "0 0 8 8",
    children: imported("path", {
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "2",
      d: "M1 4h6",
    }),
  });
const local_e2a6eff6 = {
  idle: {
    face: "smirk",
    amp: 6,
    speed: 2.4,
    shake: 0,
    sx: 1,
    sy: 1,
    tilt: 0,
    sway: 2.5,
    op: 1,
    armL: 0,
    armR: 0,
    armSwing: 5,
  },
  strain: {
    face: "strain",
    amp: 1.5,
    speed: 5,
    shake: 1.6,
    sx: 1.06,
    sy: 0.93,
    tilt: 0,
    sway: 0,
    op: 1,
    armL: 5,
    armR: 5,
    armSwing: 1,
  },
  weak: {
    face: "weak",
    amp: 3,
    speed: 1.3,
    shake: 0,
    sx: 0.97,
    sy: 0.97,
    tilt: -5,
    sway: 5,
    op: 0.72,
    armL: -5,
    armR: -5,
    armSwing: 1.5,
  },
  angry: {
    face: "smirk",
    amp: 4,
    speed: 3.6,
    shake: 0.5,
    sx: 1,
    sy: 1,
    tilt: 0,
    sway: 4,
    op: 1,
    armL: 0,
    armR: 0,
    armSwing: 0,
  },
  rage: {
    face: "smirk",
    amp: 3,
    speed: 6,
    shake: 1.3,
    sx: 1.03,
    sy: 0.98,
    tilt: 0,
    sway: 6,
    op: 1,
    armL: 0,
    armR: 0,
    armSwing: 0,
  },
  poof: {
    face: "surprised",
    amp: 2,
    speed: 3,
    shake: 0,
    sx: 1,
    sy: 1,
    tilt: 0,
    sway: 0,
    op: 1,
    armL: 6,
    armR: 6,
    armSwing: 0,
  },
  sit: {
    face: "smirk",
    amp: 1.2,
    speed: 1.6,
    shake: 0,
    sx: 1.03,
    sy: 0.97,
    tilt: 0,
    sway: 2,
    op: 1,
    armL: -2,
    armR: -2,
    armSwing: 3,
  },
};
const local_e34e7576 = [
  "amp",
  "speed",
  "shake",
  "sx",
  "sy",
  "tilt",
  "sway",
  "op",
  "armL",
  "armR",
  "armSwing",
];
const local_a1e12a9e = new Map();
let local_f06debfc = 0;
let local_f06debfc_2 = 0;
const local_fdf659df = new IntersectionObserver(
  (arg) => {
    for (const local of arg) {
      const local = local_a1e12a9e.get(local.target);
      if (local) {
        local.visible = local.isIntersecting;
      }
    }
  },
  {
    rootMargin: "120px",
  },
);
function symbol_004(arg, arg_2 = imported_18) {
  const local = document.createElement("div");
  local.className = "hw-ghost";
  local.style.setProperty("--gw", arg);
  local.innerHTML =
    '<span class="hw-shadow"></span><div class="hw-rig"><img class="hw-body" data-image="g-body.webp" alt=""><img class="hw-arm hw-l" data-image="g-arm-l.webp" alt=""><img class="hw-arm hw-r" data-image="g-arm-r.webp" alt=""><img class="hw-face" data-image="g-face-smirk.webp" alt=""></div>';
  for (const local of local.querySelectorAll("img")) {
    local.src = arg_2(local.dataset.image);
  }
  const local_2 = (arg) => local.querySelector(arg);
  local_a1e12a9e.set(local, {
    image: arg_2,
    el: local_2(".hw-rig"),
    shadow: local_2(".hw-shadow"),
    face: local_2(".hw-face"),
    armL: local_2(".hw-arm.hw-l"),
    armR: local_2(".hw-arm.hw-r"),
    state: "idle",
    tgt: local_e2a6eff6.idle,
    cur: {
      ...local_e2a6eff6.idle,
    },
    phase: Math.random() * 6,
    prevY: 0,
    blinkAt: performance.now() + 2000,
    visible: false,
  });
  local_fdf659df.observe(local);
  if (!local_f06debfc) {
    local_f06debfc_2 = performance.now();
    local_f06debfc = requestAnimationFrame(fn_feb2e299);
  }
  return local;
}
function symbol_005(arg) {
  local_a1e12a9e.delete(arg);
  local_fdf659df.unobserve(arg);
}
function symbol_007(arg, arg_2) {
  const local = local_a1e12a9e.get(arg);
  if (!(!local || local.state === arg_2)) {
    local.state = arg_2;
    local.tgt = local_e2a6eff6[arg_2];
    local.face.src = local.image(`g-face-${local_e2a6eff6[arg_2].face}.webp`);
  }
}
function fn_feb2e299(arg) {
  if (!local_a1e12a9e.size) {
    local_f06debfc = 0;
    return;
  }
  const local = Math.min(0.05, (arg - local_f06debfc_2) / 1000);
  local_f06debfc_2 = arg;
  const local_2 = imported_19() ? 0 : 1;
  for (const local of local_a1e12a9e.values()) {
    if (!local.visible || !local.el.isConnected) {
      continue;
    }
    const local = local.cur;
    const local_2 = 1 - Math.exp(-local * 6);
    for (const local of local_e34e7576) {
      local[local] += (local.tgt[local] - local[local]) * local_2;
    }
    local.phase += local * local.speed * local_2;
    const local_3 = -Math.sin(local.phase) * local.amp * local_2;
    const local_4 = (local_3 - local.prevY) / Math.max(local, 0.001);
    local.prevY = local_3;
    const local_5 = Math.max(-0.035, Math.min(0.035, -local_4 * 0.002));
    const local_6 =
      local.shake *
      local_2 *
      (Math.sin(arg * 0.055) + 0.6 * Math.sin(arg * 0.089));
    const local_7 =
      local.tilt + Math.sin(local.phase * 0.5) * local.sway * local_2;
    local.el.style.transform = `translate3d(${local_6.toFixed(2)}px, ${local_3.toFixed(2)}px, 0) rotate(${local_7.toFixed(2)}deg) scale(${(local.sx * (1 - local_5 * 0.6)).toFixed(4)}, ${(local.sy * (1 + local_5)).toFixed(4)})`;
    local.el.style.opacity = local.op.toFixed(3);
    const local_8 = Math.sin(local.phase * 2 + 0.9) * local.armSwing * local_2;
    const local_9 = (arg) => Math.max(-6, Math.min(6, arg));
    local.armL.style.transform = `rotate(${local_9(local.armL + local_8).toFixed(2)}deg)`;
    local.armR.style.transform = `rotate(${local_9(-local.armR + local_8).toFixed(2)}deg)`;
    const local_10 = Math.max(0, -local_3) / 14;
    local.shadow.style.transform = `scale(${(1 - local_10 * 0.25).toFixed(3)})`;
    local.shadow.style.opacity = (1 - local_10 * 0.4).toFixed(3);
    if (local.state === "idle" && local_2 && arg > local.blinkAt) {
      local.face.src = local.image("../assets/g-face-blink.webp");
      setTimeout(() => {
        if (local.state === "idle") {
          local.face.src = local.image("../assets/g-face-smirk.webp");
        }
      }, 130);
      local.blinkAt = arg + 2500 + Math.random() * 3000;
    }
  }
  local_f06debfc = requestAnimationFrame(fn_feb2e299);
}
const local_a1e12a9e_2 = new Map();
let local_f06debfc_3 = 0;
const local_0f018a95 = [];
function fn_07d5c56f(arg) {
  const local = arg.toLowerCase();
  const local_2 = local_a1e12a9e_2.get(local);
  if (local_2) {
    return local_2;
  }
  const local_3 = (async () => {
    if (local_f06debfc_3 >= 2) {
      await new Promise((arg) => local_0f018a95.push(arg));
    } else {
      local_f06debfc_3++;
    }
    try {
      const { httpClient: local } = await imported_2(async () => {
        const { httpClient: local } = await Promise.resolve().then(
          () => local_1c164e3b,
        );
        return {
          httpClient: local,
        };
      }, undefined);
      const local_2 = await local.get(`/users/${encodeURIComponent(arg)}`, {
        skipErrorToast: true,
      });
      const local_3 = local_2.clanAvatar ?? local_2.avatar ?? null;
      if (typeof local_3 === "string" && !/^(?:https?:|\/)/.test(local_3)) {
        return local_3;
      }
      return null;
    } catch {
      local_a1e12a9e_2.delete(local);
      return null;
    } finally {
      const local = local_0f018a95.shift();
      if (local) {
        local();
      } else {
        local_f06debfc_3--;
      }
    }
  })();
  local_a1e12a9e_2.set(local, local_3);
  if (local_a1e12a9e_2.size > 512) {
    local_a1e12a9e_2.delete(local_a1e12a9e_2.keys().next().value);
  }
  return local_3;
}
const local_1131367a = "yr26_pMlMoMln";
const local_585c5169 = "yr26_HEMoJiaR";
const local_ccc4741e = "yr26_9WvK5VmJ";
const local_8b05255b = "yr26_DvWoNEPW";
const local_ff5cac73 = "yr26_ifAc3Wjl";
const local_5b8138e3 = "yr26_4jtA34EE";
const local_e24d5451 = "yr26_XE1PRdrf";
const local_6af37dde = "yr26_IzhXOaq4";
const local_ea5cb69e = "yr26_KioG0tpF";
const local_68b82553 = "yr26_osheEaBK";
const local_28a789f6 = "yr26_LxSXY1Hp";
const local_5a962404 = "yr26_ewCbCDxZ";
const local_ef2e066d = {
  avatar: local_1131367a,
  xs: local_585c5169,
  emoji: local_ccc4741e,
  onlineDot: local_8b05255b,
  sm: local_ff5cac73,
  md: local_5b8138e3,
  lg: local_e24d5451,
  xl: local_6af37dde,
  badge: local_ea5cb69e,
  followBadge: local_68b82553,
  notFollowing: local_28a789f6,
  following: local_5a962404,
};
function fn_3fbdaeb5(arg) {
  return (
    arg.startsWith("http://") ||
    arg.startsWith("https://") ||
    arg.startsWith("../site/index.html")
  );
}
function symbol_001({
  src: arg,
  username: arg_2,
  fallback: arg_3,
  baseAvatar: arg_4,
  alt: arg_5,
  size: arg_6 = "md",
  badge: arg_7,
  online: arg_8,
  followBadge: arg_9,
  onFollowBadgeClick: arg_10,
  className: arg_11,
}) {
  arg_3 ??= arg_4;
  const local = imported_20();
  const [local_2, local_3] = imported_3(null);
  const local_4 = !!arg?.includes("/images/avatars/");
  const local_5 = arg;
  imported_4(() => {
    let local = true;
    if (!local && local_4 && local_5 && arg_2 && !arg_3) {
      const local = local_5;
      fn_07d5c56f(arg_2).then((arg) => {
        if (local) {
          local_3({
            src: local,
            value: arg,
          });
        }
      });
    }
    return () => {
      local = false;
    };
  }, [local, local_4, local_5, arg_2, arg_3]);
  if (!local && local_4) {
    arg = arg_3 ?? (local_2?.arg === arg ? local_2.value : null);
  }
  const local_6 = arg ? fn_3fbdaeb5(arg) : false;
  return imported("div", {
    className: `${local_ef2e066d.avatar} ${local_ef2e066d[arg_6]} ${arg_11 || ""}`,
    children: [
      local_6 && arg
        ? imported("img", {
            src: arg,
            alt: arg_5 || "",
          })
        : imported("span", {
            className: local_ef2e066d.emoji,
            children: arg || "👤",
          }),
      arg_7 &&
        imported("div", {
          className: local_ef2e066d.badge,
          children: arg_7,
        }),
      arg_9 !== undefined
        ? imported("button", {
            type: "button",
            className: `${local_ef2e066d.followBadge} ${arg_9 ? local_ef2e066d.following : local_ef2e066d.notFollowing}`,
            onClick: (arg) => {
              arg.preventDefault();
              arg.stopPropagation();
              arg_10?.(arg);
            },
            children: arg_9
              ? imported(local_327b00ca, {
                  size: 8,
                })
              : imported(local_e2a3198b, {
                  size: 8,
                }),
          })
        : arg_8 &&
          imported("span", {
            className: local_ef2e066d.onlineDot,
          }),
    ],
  });
}
const local_24a56f2b = [
  [
    "M1 5L9 3 18 4 27 2 40 3 53 1 65 3 82 2 95 3 109 1 118 3 117 9 120 16 117 23 103 24 92 26 76 24 64 26 48 24 33 26 20 24 8 26 2 23 3 15Z",
    "M7 9Q40 6 113 8M5 19Q60 16 113 19M18 23L88 22",
  ],
  [
    "M2 8Q4 4 15 5L37 3 58 4 81 2 108 4Q116 3 119 8L116 14 118 20Q114 25 105 23L83 25 66 23 45 25 21 23 5 24 1 20 4 14Z",
    "M10 8L44 7 80 6 109 8M8 17Q58 20 111 16M22 22L69 22",
  ],
  [
    "M1 9L13 6 24 7 32 4 49 5 63 2 78 4 94 2 114 3 119 6 117 11 119 19 110 21 94 20 81 24 68 23 55 26 39 24 23 26 8 24 2 21 4 15Z",
    "M8 12Q51 5 111 7M12 21Q68 19 108 15M28 24L72 21",
  ],
  [
    "M2 4L17 2 28 4 39 3 50 5 67 3 78 5 96 4 116 7 119 12 116 16 118 23 109 25 92 23 77 25 61 22 49 24 33 22 19 24 3 21 1 16 4 11Z",
    "M9 7Q60 8 112 11M6 17L38 18 66 17 110 21M20 21L76 23",
  ],
  [
    "M2 7Q4 2 12 4Q17 1 26 4Q33 2 41 4Q48 1 58 3Q69 1 77 4Q85 2 94 4Q105 1 115 5Q121 7 117 13Q121 18 115 24Q105 27 97 24Q87 27 78 24Q67 27 57 24Q47 27 37 24Q23 27 17 24Q7 27 2 22L4 15Z",
    "M9 10Q39 6 65 9T112 9M8 20Q40 24 65 20T112 21",
  ],
  [
    "M1 6L8 4 34 3 58 5 87 3 111 4 119 8 115 13 118 22 113 25 86 23 62 25 36 23 10 25 2 21 5 15Z",
    "M8 8L33 6 59 8 86 6 112 9M7 18L35 20 65 18 93 21 113 19M11 23L47 22M74 23L105 24",
  ],
  [
    "M3 5L15 2 21 4 29 2 37 5 48 3 57 5 70 2 79 4 90 2 99 4 115 3 118 7 116 12 120 19 116 24 103 23 92 26 81 24 68 26 58 23 45 25 33 23 24 26 12 24 1 23 3 17 1 11Z",
    "M8 8L24 7M31 7L63 8M73 6L112 7M6 13L41 12M53 13L111 11M10 21L54 22M66 22L111 21",
  ],
  [
    "M1 11Q7 4 18 5L35 3 52 4 70 2 88 4 106 3Q117 2 119 8L116 14 120 20Q115 25 104 24L87 26 69 24 51 26 34 23 16 25Q3 25 2 20L4 15Z",
    "M7 11Q42 5 77 8T112 7M8 17Q50 21 84 18T113 18M16 23L48 24M91 23L108 22",
  ],
];
const symbol_002 = local_24a56f2b.map(([arg, arg_2]) => {
  const local = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="28" viewBox="0 0 120 28" preserveAspectRatio="none"><path d="${arg}" fill="#fffef7" stroke="#cecbbc" stroke-width=".6" vector-effect="non-scaling-stroke"/><path d="${arg_2}" fill="none" stroke="#e6e2d4" stroke-width=".55"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(local)}`;
});
function fn_a1f974c2(arg) {
  let local = 2166136261;
  for (let local = 0; local < arg.length; local++) {
    local = Math.imul(local ^ arg.charCodeAt(local), 16777619);
  }
  return local >>> 0;
}
function fn_4403a718(arg) {
  const local = new Map();
  const local_2 = new Set();
  let local_3 = -1;
  for (const local of arg) {
    if (local.has(local.id)) {
      continue;
    }
    if (local_2.size === symbol_002.length) {
      local_2.clear();
    }
    let local = fn_a1f974c2(local.id) % symbol_002.length;
    while (local_2.has(local) || (!local_2.size && local === local_3)) {
      local = (local + 1) % symbol_002.length;
    }
    local.set(local.id, local);
    local_2.add(local);
    local_3 = local;
  }
  return local;
}
const local_5598c1ea = "yr26_-HP8cvd8";
const local_0bdd6f1a = "yr26_JK1XNqzZ";
const local_6e0b9c15 = "yr26_FeakSNzO";
const local_3cd889ac = "yr26_lhyUSFxR";
const local_15bbfcef = "yr26_Z81Q8BNH";
const local_da510ded = "yr26_vK-7-6rp";
const local_b5376916 = "yr26_5Cr5LsEV";
const local_949c5680 = "yr26_hCEDmbmT";
const local_74aa9583 = "yr26_I92m1SI6";
const symbol_006 = {
  underline: local_5598c1ea,
  monospace: local_0bdd6f1a,
  quote: local_6e0b9c15,
  spoiler: local_3cd889ac,
  revealed: local_15bbfcef,
  link: local_da510ded,
  mention: local_b5376916,
  hashtag: local_949c5680,
  corrector: local_74aa9583,
};
function fn_a829af61(arg) {
  try {
    const local = new URL(arg);
    return (
      local.protocol === "http:" || local.protocol === "./chunk-3d909e8e2e2e.js"
    );
  } catch {
    return false;
  }
}
function fn_92862374(arg) {
  if (!fn_a829af61(arg)) {
    return "#";
  }
  const local = new TextEncoder().encode(arg);
  const local_2 = String.fromCharCode(...local);
  const local_3 = btoa(local_2);
  return `/external?url=${encodeURIComponent(local_3)}`;
}
function symbol_003({
  text: arg,
  spans: arg_2 = [],
  className: arg_3 = "",
  correctorMarks: arg_4 = [],
  renderCorrectorMark: arg_5,
}) {
  const local = imported_5(() => fn_4403a718(arg_4), [arg_4]);
  const [local_2, local_3] = imported_3(new Set());
  const local_4 = imported_5(() => {
    if (arg_2.length === 0) {
      return [
        {
          text: arg,
          offset: 0,
          styles: new Set(),
        },
      ];
    }
    const local = [];
    arg_2.forEach((arg, arg_2) => {
      local.push({
        pos: arg.offset,
        type: "start",
        span: arg,
        index: arg_2,
      });
      local.push({
        pos: arg.offset + arg.length,
        type: "end",
        span: arg,
        index: arg_2,
      });
    });
    local.sort((arg, arg_2) => {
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
    const local_2 = [];
    let local_3 = 0;
    const local_4 = new Map();
    for (const local of local) {
      if (local.pos > local_3) {
        const local = arg.substring(local_3, local.pos);
        const local_2 = new Set();
        let local_3;
        let local_4;
        let local_5;
        local_4.forEach((arg) => {
          local_2.add(arg.type);
          if (arg.type === "link" && arg.url) {
            local_3 = arg.url;
          }
          if (arg.type === "mention" && (arg.username || arg.id)) {
            local_4 = arg.username || arg.id;
          }
          if (arg.type === "hashtag" && arg.tag) {
            local_5 = arg.tag;
          }
        });
        local_2.push({
          text: local,
          offset: local_3,
          styles: local_2,
          url: local_3,
          mentionId: local_4,
          hashtag: local_5,
        });
      }
      if (local.type === "start") {
        local_4.set(local.index, local.span);
      } else {
        local_4.delete(local.index);
      }
      local_3 = local.pos;
    }
    if (local_3 < arg.length) {
      local_2.push({
        text: arg.substring(local_3),
        offset: local_3,
        styles: new Set(),
      });
    }
    return local_2;
  }, [arg, arg_2]);
  const local_5 = (arg, arg_2) => {
    arg.stopPropagation();
    local_3((arg) => {
      const local = new Set(arg);
      if (local.has(arg_2)) {
        local.delete(arg_2);
      } else {
        local.add(arg_2);
      }
      return local;
    });
  };
  const local_6 = (arg, arg_2) => {
    let local = arg.text;
    const local_2 = arg_4.filter(
      (arg) => arg.start < arg.offset + arg.text.length && arg.end > arg.offset,
    );
    if (local_2.length) {
      const local = new Set([0, arg.text.length]);
      for (const local of local_2) {
        local.add(Math.max(0, local.start - arg.offset));
        local.add(Math.min(arg.text.length, local.end - arg.offset));
      }
      const local_2 = [...local].sort((arg, arg_2) => arg - arg_2);
      local = local_2.slice(0, -1).map((arg, arg_2) => {
        const local = arg.text.slice(arg, local_2[arg_2 + 1]);
        const local_2 = local_2.find(
          (arg) => arg.start <= arg + arg.offset && arg.end > arg + arg.offset,
        );
        const local_3 = local_2 ? local.get(local_2.id) : 0;
        if (local_2 && arg_5) {
          return arg_5(local_2.id, local, local_3, arg + arg.offset);
        }
        if (local_2) {
          return imported(
            "span",
            {
              className: symbol_006.corrector,
              "data-corrector-mark": true,
              "data-corrector-id": local_2.id,
              "data-corrector-variant": local_3,
              style: {
                backgroundImage: `url("${symbol_002[local_3]}")`,
              },
              "aria-label": "Текст замазан дежурным",
              onClick: (arg) => {
                arg.preventDefault();
                arg.stopPropagation();
              },
              children: imported("span", {
                "aria-hidden": "true",
                children: local,
              }),
            },
            arg,
          );
        }
        return local;
      });
    }
    if (arg.styles.has("bold")) {
      local = imported("strong", {
        children: local,
      });
    }
    if (arg.styles.has("italic")) {
      local = imported("em", {
        children: local,
      });
    }
    if (arg.styles.has("underline")) {
      local = imported("span", {
        className: symbol_006.underline,
        children: local,
      });
    }
    if (arg.styles.has("strike")) {
      local = imported("s", {
        children: local,
      });
    }
    if (arg.styles.has("monospace")) {
      local = imported("code", {
        className: symbol_006.monospace,
        children: local,
      });
    }
    if (arg.styles.has("quote")) {
      local = imported("span", {
        className: symbol_006.quote,
        children: local,
      });
    }
    if (arg.styles.has("spoiler")) {
      const local = local_2.has(arg_2);
      local = imported("span", {
        className: `${symbol_006.spoiler} ${local ? symbol_006.revealed : ""}`,
        onClick: (arg) => local_5(arg, arg_2),
        children: local,
      });
    }
    if (arg.styles.has("link") && arg.url) {
      const local = fn_92862374(arg.url);
      local = imported("a", {
        href: local,
        target: "_blank",
        rel: "noopener noreferrer",
        className: symbol_006.link,
        onClick: (arg) => arg.stopPropagation(),
        children: local,
      });
    }
    if (arg.styles.has("mention") && arg.mentionId) {
      const local = `/@${arg.mentionId}`;
      local = imported("a", {
        href: local,
        className: symbol_006.mention,
        onClick: (arg) => {
          arg.preventDefault();
          arg.stopPropagation();
          imported_21(local);
        },
        children: local,
      });
    }
    if (arg.styles.has("hashtag") && arg.hashtag) {
      const local = `/hashtag/${encodeURIComponent(arg.hashtag)}`;
      local = imported("a", {
        href: local,
        className: symbol_006.hashtag,
        onClick: (arg) => {
          arg.preventDefault();
          arg.stopPropagation();
          imported_21(local);
        },
        children: local,
      });
    }
    return imported(
      "span",
      {
        children: local,
      },
      arg_2,
    );
  };
  return imported("span", {
    className: arg_3,
    children: local_4.map((arg, arg_2) => local_6(arg, arg_2)),
  });
}
export {
  symbol_001,
  symbol_002,
  symbol_003,
  symbol_004,
  symbol_005,
  symbol_006,
  symbol_007,
};
