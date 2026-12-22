const local_df46cc27 = (
  arg,
  arg_2 = local_df46cc27,
  arg_3 = arg_2.f ||
    (arg_2.f = [
      "./shared/steps-bdbc53123b664e.js",
      "./shared/button.js",
      "./entry.css",
      "./shared/search-field.js",
      "./shared/telemetry.js",
      "./entry-2.css",
      "./styles/steps-94deece79efd82.css",
      "./shared/pictures.js",
      "./shared/canvas.js",
      "./shared/yatz-white-nov22.js",
      "./shared/blackletter.js",
      "./routes/meme-calendar.js",
      "./shared/curtain-end.js",
      "./entry-3.css",
      "./styles/meme-calendar.css",
    ]),
) => arg.map((arg) => arg_3[arg]);
import "./shared/modulepreload-polyfill.js";
import {
  symbol_018 as imported,
  symbol_006 as imported_2,
  symbol_017 as imported_3,
  symbol_030 as imported_4,
  symbol_003 as imported_5,
  symbol_040 as imported_6,
  symbol_020 as imported_7,
  symbol_039 as imported_8,
  symbol_001 as imported_9,
  symbol_027 as imported_10,
  symbol_016 as imported_11,
  symbol_009 as imported_12,
  symbol_021 as imported_13,
  symbol_023 as imported_14,
  symbol_022 as imported_15,
  symbol_026 as imported_16,
  symbol_024 as imported_17,
  symbol_025 as imported_18,
  symbol_014 as imported_19,
  symbol_038 as imported_20,
  symbol_028 as imported_21,
  symbol_029 as imported_22,
  symbol_031 as imported_23,
  symbol_002 as imported_24,
  symbol_032 as imported_25,
  symbol_033 as imported_26,
  symbol_034 as imported_27,
  symbol_035 as imported_28,
  symbol_012 as imported_29,
  symbol_045 as imported_30,
  symbol_036 as imported_31,
  symbol_011 as imported_32,
  symbol_037 as imported_33,
  symbol_041 as imported_34,
  symbol_042 as imported_35,
  symbol_043 as imported_36,
  symbol_044 as imported_37,
  symbol_004 as imported_38,
  symbol_013 as imported_39,
} from "./shared/button.js";
import {
  symbol_008 as imported_40,
  symbol_002 as imported_41,
  symbol_009 as imported_42,
  symbol_007 as imported_43,
  symbol_001 as imported_44,
  symbol_004 as imported_45,
  symbol_003 as imported_46,
  symbol_005 as imported_47,
} from "./shared/telemetry.js";
import {
  symbol_013 as imported_48,
  symbol_003 as imported_49,
  symbol_004 as imported_50,
  symbol_012 as imported_51,
  symbol_008 as imported_52,
  symbol_001 as imported_53,
  symbol_006 as imported_54,
  c as imported_55,
  symbol_016 as imported_56,
  symbol_019 as imported_57,
  symbol_005 as imported_58,
  e as imported_59,
  symbol_007 as imported_60,
  symbol_009 as imported_61,
  symbol_010 as imported_62,
  symbol_011 as imported_63,
  symbol_014 as imported_64,
  symbol_015 as imported_65,
  symbol_002 as imported_66,
} from "./shared/search-field.js";
import { b as imported_67 } from "./shared/blackletter.js";
import {
  _ as imported_68,
  s as imported_69,
  symbol_002 as imported_70,
  symbol_004 as imported_71,
  c as imported_72,
  symbol_003 as imported_73,
  symbol_006 as imported_74,
  P as imported_75,
  symbol_008 as imported_76,
  symbol_001 as imported_77,
  h as imported_78,
  symbol_007 as imported_79,
} from "./shared/curtain-end.js";
import {
  symbol_001 as imported_80,
  symbol_002 as imported_81,
  l as imported_82,
} from "./shared/yatz-white-nov22.js";
function fn_f46a6e0c(arg) {
  if (arg.length > 1024) {
    return null;
  }
  const local = JSON.parse(arg);
  if (!Array.isArray(local) || local.length !== 6) {
    return null;
  }
  const [local_2, local_3, local_4, local_5, local_6, local_7] = local;
  const local_8 = (arg) =>
    typeof arg === "string" && /^#[0-9a-f]{6}$/.test(arg);
  const local_9 = (arg, arg_2) =>
    arg.length === arg_2 &&
    arg.every(
      (arg) =>
        typeof arg === "number" && Number.isFinite(arg) && Math.abs(arg) <= 64,
    );
  if (
    !Array.isArray(local_2) ||
    local_2.length !== 2 ||
    !local_2.every(local_8) ||
    !Array.isArray(local_3) ||
    !local_8(local_3[0]) ||
    !local_9(local_3.slice(1), 4) ||
    !Array.isArray(local_4) ||
    !local_8(local_4[0]) ||
    !local_9(local_4.slice(1), 4) ||
    local_4[3] <= 0 ||
    local_4[4] <= 0 ||
    !Array.isArray(local_5) ||
    !local_9(local_5, 3) ||
    (local_6 !== "multiply" && local_6 !== "screen") ||
    typeof local_7 !== "string" ||
    local_7.length > 64
  ) {
    return null;
  }
  return local;
}
function fn_3f6f0f1e(arg) {
  if (typeof document !== "undefined") {
    const local = document.createElement("canvas");
    local.width = arg;
    local.height = arg;
    const local_2 = local.getContext("2d", {
      willReadFrequently: true,
    });
    if (local_2) {
      return local_2;
    }
  }
  if (typeof OffscreenCanvas === "undefined") {
    return null;
  }
  return new OffscreenCanvas(arg, arg).getContext("2d", {
    willReadFrequently: true,
  });
}
function fn_b8a9fd10(arg, arg_2) {
  const local = fn_3f6f0f1e(arg_2);
  if (!local) {
    return null;
  }
  const [local_2, local_3, local_4, local_5, local_6, local_7] = arg;
  const local_8 = local.createLinearGradient(0, 0, arg_2, arg_2);
  local_8.addColorStop(0, local_2[0]);
  local_8.addColorStop(1, local_2[1]);
  local.fillStyle = local_8;
  local.fillRect(0, 0, arg_2, arg_2);
  local.translate(local_5[0], local_5[1]);
  local.rotate(local_5[2]);
  local.globalCompositeOperation = local_6;
  local.fillStyle = local_3[0];
  local.fillRect(local_3[1], local_3[2], local_3[3], local_3[4]);
  local.fillStyle = local_4[0];
  local.beginPath();
  local.ellipse(
    local_4[1],
    local_4[2],
    local_4[3],
    local_4[4],
    0.3,
    0,
    Math.PI * 2,
  );
  local.fill();
  local.globalCompositeOperation = "source-over";
  local.textBaseline = "top";
  local.font = "12px sans-serif";
  local.fillStyle = "#ffffff";
  local.fillText(local_7, 1, 2);
  const local_9 = local.getImageData(0, 0, arg_2, arg_2).data;
  return Array.from(
    imported_40(
      new Uint8Array(local_9.buffer, local_9.byteOffset, local_9.byteLength),
    ),
    (arg) => arg.toString(16).padStart(8, "0"),
  ).join("");
}
async function fn_9c92ae8b(arg) {
  try {
    if (
      (typeof navigator !== "undefined" && "brave" in navigator) ||
      arg.size !== 64
    ) {
      return null;
    }
    const local = fn_f46a6e0c(arg.v);
    const local_2 = fn_f46a6e0c(arg.n);
    if (!local || !local_2) {
      return null;
    }
    const local_3 = fn_b8a9fd10(local, arg.size);
    const local_4 = fn_b8a9fd10(local_2, arg.size);
    if (
      local_3 &&
      local_4 &&
      local_3 !== local_4 &&
      local_3 === fn_b8a9fd10(local, arg.size) &&
      local_4 === fn_b8a9fd10(local_2, arg.size)
    ) {
      return {
        v: local_3,
        n: local_4,
      };
    }
    return null;
  } catch {
    return null;
  }
}
function fn_905edd00(arg) {
  return {
    read(arg, arg_2) {
      try {
        if (arg === "picasso") {
          return arg(arg_2).then(
            (arg) => {
              if (arg === null) {
                return null;
              }
              return `${arg.v}.${arg.n}`;
            },
            () => null,
          );
        }
        switch (arg) {
          case "userAgent":
            return navigator.userAgent ?? null;
          case "platform":
            return navigator.platform ?? null;
          case "webdriver":
            return navigator.webdriver ?? null;
          case "hardwareConcurrency":
            return navigator.hardwareConcurrency ?? null;
          case "maxTouchPoints":
            return navigator.maxTouchPoints ?? null;
          case "domNodes":
            return document.getElementsByTagName("*").length;
          case "documentState":
            return document.readyState;
          case "timingStart":
          case "timingEnd":
            return performance.now();
          default:
            return null;
        }
      } catch {
        return null;
      }
    },
  };
}
function fn_11a262f2(arg, arg_2, arg_3) {
  let local;
  const local_2 = new Promise((arg) => {
    local = setTimeout(() => arg(arg_3), arg_2);
  });
  return Promise.race([arg, local_2]).finally(() => clearTimeout(local));
}
function fn_70e33fa3(arg, arg_2) {
  let local = (arg_2 ^ 839818005) | 0;
  let local_2 = (arg_2 ^ 789485148) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local + local_2) | 0;
    local_2 = (local_2 ^ local) | 0;
    local = (local << 7) | (local >>> 25);
    local_2 = (local_2 + 806262767) | 0;
    local_3 += String.fromCharCode(arg[local] ^ (local ^ (local_2 & 65535)));
  }
  return local_3;
}
function fn_b1effe16(arg, arg_2) {
  let local = (arg_2 ^ -1768104458) | 0;
  let local_2 = (arg_2 ^ -1784882077) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local ^ local_2) | 0;
    local_2 = (local_2 + local) | 0;
    local = (Math.imul(local, 2728194267) + -1801659696) | 0;
    local_2 = (local_2 << 8) | (local_2 >>> 24);
    local_3 += String.fromCharCode(arg[local] ^ ((local + local_2) & 65535));
  }
  return local_3;
}
function fn_ec55596c(arg, arg_2) {
  let local = (arg_2 ^ 410090439) | 0;
  let local_2 = (arg_2 ^ 426868058) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local + local_2) | 0;
    local_2 = (local_2 ^ ((local << 7) | (local >>> 25))) | 0;
    local = Math.imul(local, 208759011) | 0;
    local_3 += String.fromCharCode(arg[local] ^ (local ^ (local_2 & 65535)));
  }
  return local_3;
}
const local_d6c84b68 = /Android|iPhone|iPad|iPod|Mobile/i;
const local_f06debfc = 512;
const local_f06debfc_2 = 20;
const local_f06debfc_3 = 250;
const local_f06debfc_4 = 1000;
const local_f06debfc_5 = 500;
const local_58f0e77b = /SwiftShader|llvmpipe|Software/i;
function fn_7b377c08() {
  try {
    const local = document
      .createElement(
        fn_70e33fa3([51520, 45622, 3399, 32310, 4859, 4680], 540820009),
      )
      .getContext(fn_b1effe16([28579, 13411, 37944, 61969, 65324], 524042390));
    if (!local) {
      return;
    }
    const local_2 = local.getParameter(local.MAX_VIEWPORT_DIMS);
    const local_3 = local.getShaderPrecisionFormat(
      local.FRAGMENT_SHADER,
      local.MEDIUM_FLOAT,
    );
    const local_4 = local_3
      ? [local_3.precision, local_3.rangeMin, local_3.rangeMax]
      : [0, 0, 0];
    return {
      maxTexture: Number(local.getParameter(local.MAX_TEXTURE_SIZE)),
      maxViewport: local_2
        ? Math.max(Number(local_2[0] ?? 0), Number(local_2[1] ?? 0))
        : 0,
      maxVertexUniforms: Number(
        local.getParameter(local.MAX_VERTEX_UNIFORM_VECTORS),
      ),
      mediump: local_4,
      blendFuncExtended: !!local.getExtension(
        fn_ec55596c(
          [
            23103, 14792, 22764, 3406, 6685, 31225, 37659, 30181, 29320, 20074,
            10752, 24902, 62437, 16288, 24938, 22021, 44491, 31121, 54428, 6513,
            14050, 61130, 44046, 53337, 54842,
          ],
          507264771,
        ),
      ),
    };
  } catch {
    return;
  }
}
function fn_9642a30e() {
  try {
    if (local_d6c84b68.test(navigator.userAgent) || document.hidden) {
      return;
    }
    const local = document.createElement(
      fn_70e33fa3([23167, 53157, 64268, 22686, 61025, 29139], 490487152),
    );
    local.width = local_f06debfc;
    local.height = local_f06debfc;
    const local_2 = local.getContext(
      fn_b1effe16([37004, 56444, 1715, 43018, 53877], 607930485),
    );
    if (!local_2) {
      return;
    }
    const local_3 = local_2.getExtension(
      fn_ec55596c(
        [
          42658, 62807, 63707, 4114, 20351, 4862, 6910, 2678, 52629, 56500,
          22610, 47726, 2562, 32984, 21878, 48625, 15876, 13451, 42843, 53036,
          3857, 13963, 2465, 16480, 27739,
        ],
        591152866,
      ),
    );
    if (
      local_3 &&
      local_58f0e77b.test(
        String(local_2.getParameter(local_3.UNMASKED_RENDERER_WEBGL)),
      )
    ) {
      return;
    }
    const local_4 = local_2.createShader(local_2.VERTEX_SHADER);
    const local_5 = local_2.createShader(local_2.FRAGMENT_SHADER);
    if (!local_4 || !local_5) {
      return;
    }
    local_2.shaderSource(
      local_4,
      fn_70e33fa3(
        [
          19586, 40712, 9695, 52539, 39653, 49689, 55417, 42125, 8761, 55100,
          26369, 4952, 1208, 46260, 64643, 45337, 17963, 51942, 34697, 58525,
          7733, 12366, 48333, 52031, 27207, 51031, 3270, 40875, 39556, 6430,
          53197, 50149, 41032, 24625, 49951, 18510, 1834, 11404, 53246, 1542,
          19510, 15974, 38999, 52263, 55889, 14795, 50685, 37576, 36556, 58117,
          54559, 57671, 36573, 58797, 1606, 17722, 41187,
        ],
        574375247,
      ),
    );
    local_2.compileShader(local_4);
    local_2.shaderSource(
      local_5,
      `precision highp float; void main(){vec2 u=gl_FragCoord.xy*0.01;float s=0.0;for(int i=0;i<${local_f06debfc_3};i++){s+=sin(u.x*float(i))+cos(u.y*float(i));}gl_FragColor=vec4(abs(s)*0.001,0.,0.,1.);}`,
    );
    local_2.compileShader(local_5);
    const local_6 = local_2.createProgram();
    if (!local_6) {
      return;
    }
    local_2.attachShader(local_6, local_4);
    local_2.attachShader(local_6, local_5);
    local_2.linkProgram(local_6);
    local_2.useProgram(local_6);
    const local_7 = local_2.createBuffer();
    local_2.bindBuffer(local_2.ARRAY_BUFFER, local_7);
    local_2.bufferData(
      local_2.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      local_2.STATIC_DRAW,
    );
    const local_8 = local_2.getAttribLocation(
      local_6,
      fn_b1effe16([22926], 557597628),
    );
    local_2.enableVertexAttribArray(local_8);
    local_2.vertexAttribPointer(local_8, 2, local_2.FLOAT, false, 0, 0);
    local_2.viewport(0, 0, local_f06debfc, local_f06debfc);
    const local_9 = new Uint8Array(4);
    const local_10 = () => {
      const local = performance.now();
      for (let local = 0; local < local_f06debfc_2; local++) {
        local_2.drawArrays(local_2.TRIANGLES, 0, 6);
      }
      local_2.readPixels(
        0,
        0,
        1,
        1,
        local_2.RGBA,
        local_2.UNSIGNED_BYTE,
        local_9,
      );
      return performance.now() - local;
    };
    local_10();
    return Math.round(local_10());
  } catch {
    return;
  }
}
async function fn_4f3b86b7() {
  try {
    const local = navigator.userAgentData;
    if (!local) {
      return;
    }
    const local_2 = await fn_11a262f2(
      local.getHighEntropyValues([
        fn_ec55596c(
          [
            19849, 33325, 4592, 39239, 7079, 62435, 62907, 36984, 25056, 47228,
            16903, 8151,
          ],
          675040961,
        ),
        fn_70e33fa3([54306, 56724, 5273, 57946, 33434, 713, 17520], 658263342),
        fn_b1effe16([44003, 4951, 56326, 31237, 11963], 3520709970),
        fn_ec55596c(
          [
            23687, 43403, 40126, 44895, 5284, 1354, 39546, 44715, 61408, 14666,
            50266, 38440, 26700, 31321, 62030,
          ],
          3537487589,
        ),
      ]),
      local_f06debfc_4,
      undefined,
    );
    if (local_2) {
      return {
        architecture: local_2.architecture,
        bitness: local_2.bitness,
        model: local_2.model,
        platformVersion: local_2.platformVersion,
      };
    }
    return undefined;
  } catch {
    return;
  }
}
let local_657db3b7;
let local_657db3b7_2;
function fn_bfab57b0() {
  local_657db3b7_2 ??= fn_4f3b86b7();
  local_657db3b7 ??= new Promise((arg) => {
    const local = () =>
      arg({
        webgl: fn_7b377c08(),
        ms: fn_9642a30e(),
      });
    if (
      typeof requestIdleCallback ===
      fn_70e33fa3(
        [17729, 54521, 21542, 47531, 26850, 53868, 26340, 58032],
        3487154732,
      )
    ) {
      requestIdleCallback(local, {
        timeout: 5000,
      });
    } else {
      setTimeout(local, 1000);
    }
  });
  return {
    hints: local_657db3b7_2,
    probes: local_657db3b7,
  };
}
async function fn_00a4c16e() {
  const local = fn_bfab57b0();
  const [local_2, { webgl: local_3, ms: local_4 }] = await Promise.all([
    local.hints,
    fn_11a262f2(local.probes, local_f06debfc_5, {}),
  ]);
  if (!(!local_3 && !local_2 && local_4 === undefined)) {
    return {
      ...(local_3
        ? {
            webgl: local_3,
          }
        : {}),
      ...(local_2
        ? {
            ua: local_2,
          }
        : {}),
      ...(local_4 === undefined
        ? {}
        : {
            ms: local_4,
          }),
    };
  }
}
const local_f06debfc_6 = 2;
const local_e1a96628 = "awards-chunk-reload";
const local_24a0abdd = (arg) =>
  arg.origin === location.origin && /\/(assets|mock)\//.test(arg.pathname);
function fn_9f31384b(arg, arg_2) {
  const local = new URL(arg, location.href);
  local.searchParams.set("retry", String(arg_2));
  return local.pathname + local.search;
}
const local_78d9c70d = (arg, arg_2) =>
  arg
    .split(",")
    .map((arg) => {
      const [local, local_2 = ""] = arg.trim().split(/\s+/);
      return `${fn_9f31384b(local, arg_2)} ${local_2}`.trim();
    })
    .join(", ");
function fn_beff9d86(arg) {
  const local = arg.target;
  if (!(local instanceof HTMLImageElement) || !local.src) {
    return;
  }
  const local_2 = Number(local.dataset.retry ?? 0) + 1;
  if (!(
    local_2 > local_f06debfc_6 ||
    !local_24a0abdd(new URL(local.currentSrc || local.src, location.href))
  )) {
    local.dataset.retry = String(local_2);
    setTimeout(() => {
      const local =
        local.parentElement instanceof HTMLPictureElement
          ? [...local.parentElement.querySelectorAll("source")]
          : [];
      for (const local of [...local, local]) {
        if (local.srcset) {
          local.srcset = local_78d9c70d(local.srcset, local_2);
        }
      }
      local.src = fn_9f31384b(local.src, local_2);
    }, 800 * local_2);
  }
}
function fn_d1f01c6d(arg) {
  try {
    if (
      Date.now() - Number(sessionStorage.getItem(local_e1a96628) ?? 0) <
      60000
    ) {
      return;
    }
    sessionStorage.setItem(local_e1a96628, String(Date.now()));
  } catch {
    return;
  }
  arg.preventDefault();
  location.reload();
}
function fn_71dcbc3f() {
  addEventListener("error", fn_beff9d86, true);
  addEventListener("vite:preloadError", fn_d1f01c6d);
}
const local_bee732c0 = "_tip_14vo8_1";
const local_e3cffaad = {
  tip: local_bee732c0,
};
const local_f06debfc_7 = 150;
const local_f06debfc_8 = 8;
const local_f06debfc_9 = 8;
function fn_dfffd556() {
  if (
    typeof HTMLElement === "undefined" ||
    !("popover" in HTMLElement.prototype)
  ) {
    return;
  }
  const local = document.createElement("div");
  local.className = local_e3cffaad.tip;
  local.popover = "manual";
  local.setAttribute("aria-hidden", "true");
  document.body.append(local);
  let local_2 = 0;
  let local_3 = null;
  const local_4 = matchMedia("(hover: hover) and (pointer: fine)");
  const local_5 = () => {
    clearTimeout(local_2);
    local_3 = null;
    if (local.matches(":popover-open")) {
      local.hidePopover();
    }
  };
  const local_6 = (arg) => {
    const local = arg.getBoundingClientRect();
    const local_2 = local.getBoundingClientRect();
    const local_3 = Math.min(
      innerWidth - local_2.width - local_f06debfc_9,
      Math.max(
        local_f06debfc_9,
        local.left + local.width / 2 - local_2.width / 2,
      ),
    );
    const local_4 = local.top - local_2.height - local_f06debfc_8;
    local.style.left = `${local_3}px`;
    local.style.top = `${local_4 >= local_f06debfc_9 ? local_4 : local.bottom + local_f06debfc_8}px`;
  };
  const local_7 = (arg) => {
    clearTimeout(local_2);
    local_3 = arg;
    local_2 = window.setTimeout(() => {
      const local = arg.dataset.tip;
      if (!(
        local_3 !== arg ||
        !local ||
        !arg.isConnected ||
        arg.innerText.trim() === local
      )) {
        local.textContent = local;
        if (local.matches(":popover-open")) {
          local.hidePopover();
        }
        local.showPopover();
        local_6(arg);
      }
    }, local_f06debfc_7);
  };
  const local_8 = (arg) => {
    if (arg.target instanceof Element) {
      return arg.target.closest("[data-tip]");
    }
    return null;
  };
  document.addEventListener("pointerover", (arg) => {
    if (arg.pointerType !== "mouse" || !local_4.matches) {
      return;
    }
    const local = local_8(arg);
    local !== local_3 && (local ? local_7(local) : local_5());
  });
  document.addEventListener("focusin", (arg) => {
    const local = local_8(arg);
    if (local != null && local.matches(":focus-visible")) {
      local_7(local);
    } else {
      local_5();
    }
  });
  document.addEventListener("focusout", local_5);
  document.addEventListener("pointerdown", local_5);
  document.addEventListener(
    "keydown",
    (arg) => arg.key === "Escape" && local_5(),
  );
  addEventListener(
    "scroll",
    () => local_3 && local.matches(":popover-open") && local_6(local_3),
    {
      capture: true,
      passive: true,
    },
  );
}
const local_603ced16 = {};
function fn_be5cf4ce(arg, arg_2) {
  for (const local in arg_2) {
    arg[local] = arg_2[local];
  }
  return arg;
}
function fn_df383351(arg, arg_2, arg_3) {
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
  arg = fn_82f230d6(arg.replace(local_2, ""));
  arg_2 = fn_82f230d6(arg_2 || "");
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
          .join("./site/index.html");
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
    return fn_82f230d6(arg.props.path).map(fn_6da43139).join("");
  })(arg);
  return arg.props;
}
function fn_82f230d6(arg) {
  return arg.replace(/(^\/+|\/+$)/g, "").split("./site/index.html");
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
let local_0a9fda83 = null;
const local_2b32041e = {
  url: fn_744ccf64(),
};
const local_d95e5548 = imported(local_2b32041e);
function fn_744ccf64() {
  let local;
  return (
    "" +
    ((local =
      local_0a9fda83 && local_0a9fda83.location
        ? local_0a9fda83.location
        : local_0a9fda83 && local_0a9fda83.getCurrentLocation
          ? local_0a9fda83.getCurrentLocation()
          : typeof location !== "undefined"
            ? location
            : local_603ced16_2).pathname || "") +
    (local.search || "")
  );
}
function fn_744fb1a9(arg, arg_2 = false) {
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
      if (local_0a9fda83 && local_0a9fda83[arg_2]) {
        local_0a9fda83[arg_2](arg);
      } else if (typeof history !== "undefined" && history[`${arg_2}State`]) {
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
      return fn_744fb1a9(local);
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
function fn_1889606d(arg) {
  if (arg.history) {
    local_0a9fda83 = arg.history;
  }
  this.state = {
    url: arg.url || fn_744ccf64(),
  };
}
fn_be5cf4ce((fn_1889606d.prototype = new imported_5()), {
  shouldComponentUpdate(arg) {
    return (
      arg.static !== true ||
      arg.url !== this.props.url ||
      arg.onChange !== this.props.onChange
    );
  },
  canRoute(arg) {
    const local = imported_2(this.props.children);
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
    const local = this;
    if (!local_9b12006c) {
      local_9b12006c = true;
      if (!local_0a9fda83) {
        addEventListener("popstate", function () {
          fn_8e6dbad8(fn_744ccf64());
        });
      }
      addEventListener("click", fn_f7a9e663);
    }
    local_0f018a95.push(this);
    if (local_0a9fda83) {
      this.u = local_0a9fda83.listen(function (arg) {
        const local = arg.location || arg;
        local.routeTo("" + (local.pathname || "") + (local.search || ""));
      });
    }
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
      const local_2 = fn_df383351(arg_2, local.props.path, local.props);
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
    const local_6 = this.g(imported_2(arg.children), local_4);
    if (local_6) {
      local_2 = imported_3(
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
    return imported_4(
      local_d95e5548.Provider,
      {
        value: local_5,
      },
      local_2,
    );
  },
});
const local_11cb3c7c = ({ height: arg = 18 }) =>
  imported_6("svg", {
    width: arg * 2,
    height: arg,
    viewBox: "0 0 36 18",
    fill: "none",
    role: "img",
    "aria-label": "ИТД",
    children: [
      imported_6("path", {
        fill: "currentColor",
        d: "M12 3V0h12v3h-4v11h-4V3h-4ZM9 0 3 9V0H0v14h3l6-9v9h3V0H9Z",
      }),
      imported_6("path", {
        fill: "currentColor",
        fillRule: "evenodd",
        clipRule: "evenodd",
        d: "M34 11h2v7h-3v-4h-9v4h-3v-7c3 0 3-4 3-11h10v11Zm-7-8v8h4V3h-4Z",
      }),
    ],
  });
const local_df871c51 = ({ height: arg = 18 }) =>
  imported_6("svg", {
    width: arg * (24 / 17),
    height: arg,
    viewBox: "0 3.5 24 17",
    role: "img",
    "aria-label": "YouTube",
    children: [
      imported_6("path", {
        fill: "#ff0033",
        d: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8Z",
      }),
      imported_6("path", {
        fill: "#fff",
        d: "m9.6 15.6 6.2-3.6-6.2-3.6v7.2Z",
      }),
    ],
  });
const local_446a7908 = "_region_1ih0u_1";
const local_839731f0 = "_toast_1ih0u_21";
const local_39855928 = "_badge_1ih0u_41";
const local_59d35209 = "_ring_1ih0u_54";
const local_0c478985 = "_text_1ih0u_67";
const local_604a8c50 = {
  region: local_446a7908,
  toast: local_839731f0,
  badge: local_39855928,
  ring: local_59d35209,
  text: local_0c478985,
};
function fn_bf3da9e5() {
  const local = imported_7(imported_8, (arg) => arg);
  const local_2 = imported_9(null);
  imported_10(() => {
    const local = local_2.current;
    if (!(!local || !(local != null && local.showPopover))) {
      if (local.matches(":popover-open")) {
        local.hidePopover();
      }
      local.showPopover();
    }
  }, [local == null ? undefined : local.id]);
  return imported_6("div", {
    ref: local_2,
    popover: "manual",
    class: local_604a8c50.region,
    role: "status",
    "aria-live": "polite",
    children:
      local &&
      imported_6(
        "div",
        {
          class: local_604a8c50.toast,
          "data-tone": local.tone,
          "data-leaving": local.isLeaving || undefined,
          style: {
            "--life": `${imported_11}ms`,
          },
          children: [
            imported_6("span", {
              class: local_604a8c50.badge,
              children: [
                imported_6("svg", {
                  class: local_604a8c50.ring,
                  viewBox: "0 0 36 36",
                  "aria-hidden": "true",
                  children: imported_6("circle", {
                    cx: "18",
                    cy: "18",
                    r: "16.5",
                    pathLength: "100",
                  }),
                }),
                local.tone === "error"
                  ? imported_6(imported_12, {
                      size: 20,
                      trigger: true,
                    })
                  : imported_6(imported_13, {
                      size: 20,
                      trigger: true,
                    }),
              ],
            }),
            imported_6("span", {
              class: local_604a8c50.text,
              children: local.text,
            }),
          ],
        },
        local.id,
      ),
  });
}
const local_ba0e943e = (arg) => arg.kind === "channel";
const local_daf20e8e = (arg) => {
  if (arg.kind === "show" || arg.kind === "item") {
    return "video";
  }
  if (arg.kind === "soon" || arg.kind === "custom") {
    return "channel";
  }
  return arg.kind;
};
const local_bc304dab = (arg) =>
  [...arg].sort(
    (arg, arg_2) =>
      +(arg.nominees.length === 0) - +(arg_2.nominees.length === 0),
  );
function fn_4398ebdc(arg, arg_2) {
  if (!arg_2.trim() || imported_48(arg.title, arg_2)) {
    return arg.nominees;
  }
  return arg.nominees.filter((arg) => {
    var local;
    var local_2;
    return [
      arg.name,
      arg.host,
      (local = arg.channel) == null ? undefined : local.title,
      (local_2 = arg.channel) == null ? undefined : local_2.handle,
    ].some((arg) => arg && imported_48(arg, arg_2));
  });
}
const local_b2166b90 = "_avatar_1e6h0_1";
const local_afff42a8 = "_fallback_1e6h0_9";
const local_0082c1b5 = "_fill_1e6h0_16";
const local_1f6fa318 = "_emblem_1e6h0_22";
const local_760f4793 = {
  avatar: local_b2166b90,
  fallback: local_afff42a8,
  fill: local_0082c1b5,
  emblem: local_1f6fa318,
};
function fn_7137b97e({
  src: arg,
  name: arg_2,
  size: arg_3 = 40,
  isEmblem: arg_4,
  class: arg_5,
}) {
  let local;
  let local_2;
  const [local_3, local_4] = imported_14(false);
  const [local_5, local_6] = imported_14(false);
  const local_7 = arg_3 === "fill";
  const local_8 = arg !== undefined && !/^(https?:|\/)/.test(arg);
  const local_9 = local_7
    ? undefined
    : {
        width: arg_3,
        height: arg_3,
        fontSize: Math.round(arg_3 * (local_8 ? 0.6 : arg_4 ? 0.5 : 0.4)),
      };
  const local_10 = imported_15(
    local_760f4793.avatar,
    local_7 && local_760f4793.fill,
    arg_5,
  );
  if (arg_4) {
    return imported_6("span", {
      class: imported_15(local_10, local_760f4793.emblem),
      style: local_9,
      "aria-hidden": "true",
      children:
        (local = arg_2.trim()[0]) == null ? undefined : local.toUpperCase(),
    });
  }
  if (!arg || local_3 || local_8) {
    return imported_6("span", {
      class: imported_15(local_10, local_760f4793.fallback),
      style: local_9,
      "aria-hidden": "true",
      children: local_8
        ? arg
        : (local_2 = arg_2.trim()[0]) == null
          ? undefined
          : local_2.toUpperCase(),
    });
  }
  return imported_6("img", {
    class: local_10,
    style: local_9,
    loading: "lazy",
    decoding: "async",
    src: local_5 ? arg : imported_80(arg, local_7 ? 512 : arg_3 * 2),
    alt: "",
    referrerPolicy: "no-referrer",
    onError: () => {
      if (local_5 || imported_80(arg, 1) === arg) {
        return local_4(true);
      }
      return local_6(true);
    },
  });
}
const local_d9dca4de = "Europe/Moscow";
const local_150587d1 = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  timeZone: local_d9dca4de,
});
const local_f9777d44 = new Intl.DateTimeFormat("ru-RU", {
  month: "numeric",
  timeZone: local_d9dca4de,
});
const local_763dad94 = [
  "январе",
  "феврале",
  "марте",
  "апреле",
  "мае",
  "июне",
  "июле",
  "августе",
  "сентябре",
  "октябре",
  "ноябре",
  "декабре",
];
const local_c2e45dd9 = (arg) =>
  new Intl.DateTimeFormat("sv-SE", {
    timeZone: local_d9dca4de,
  }).format(new Date(arg));
const local_72151d15 = (arg) => local_150587d1.format(new Date(arg));
const local_3f8e7d5d = (arg) =>
  `в ${local_763dad94[Number(local_f9777d44.format(new Date(arg))) - 1]}`;
const local_1b24bb94 = "./site/index.html";
function fn_6feed6ac(arg, arg_2) {
  const local = Object.assign(document.createElement(arg), arg_2);
  document.head.append(local);
  return () => local.remove();
}
function fn_aed3607d({
  title: arg,
  isIndexed: arg_2 = true,
  data: arg_3,
} = {}) {
  const local = arg_3 && JSON.stringify(arg_3);
  imported_10(() => {
    const local = document.title;
    if (arg) {
      document.title = arg;
    }
    const local_2 = imported_49(location.pathname).replace(/\/+$/, "");
    const local_3 = [
      arg_2
        ? fn_6feed6ac("link", {
            rel: "canonical",
            href: `${local_1b24bb94}${local_2 || "./site/index.html"}`,
          })
        : fn_6feed6ac("meta", {
            name: "robots",
            content: "noindex",
          }),
      ...(local
        ? [
            fn_6feed6ac("script", {
              type: "application/ld+json",
              text: local,
            }),
          ]
        : []),
    ];
    return () => {
      document.title = local;
      local_3.forEach((arg) => arg());
    };
  }, [arg, arg_2, local]);
}
const local_c3fb88ed = "https://www.youtube.com/@nowkie";
function fn_106e4721(arg) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `Церемония награждения: ${arg.title}`,
    description:
      "Объявление победителей зрительского голосования за лучших YouTube-авторов года.",
    startDate: local_c2e45dd9(arg.resultsAt),
    eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "VirtualLocation",
      url: local_c3fb88ed,
    },
    image: `${local_1b24bb94}/og.jpg`,
    url: `${local_1b24bb94}/`,
  };
}
const local_632bf674 = "_slot_1ncel_1";
const local_2ff186a6 = "_muted_1ncel_8";
const local_c2f5475c = "_channel_1ncel_15";
const local_8991d8a4 = "_appear_1ncel_1";
const local_d2bf52e2 = "_tile_1ncel_46";
const local_db3cff68 = "_media_1ncel_60";
const local_f01e39bd = "_frameBox_1ncel_65";
const local_983df369 = "_photo_1ncel_81";
const local_18562b2d = "_wide_1ncel_85";
const local_f82637de = "_tall_1ncel_89";
const local_5429941b = "_cover_1ncel_108";
const local_e3f1a862 = "_wordMedia_1ncel_124";
const local_3d100f43 = "_word_1ncel_124";
const local_622ef6e8 = "_share_1ncel_148";
const local_2cb195b1 = "_frame_1ncel_65";
const local_29bad4dd = "_name_1ncel_189";
const local_2a1b5353 = "_meta_1ncel_200";
const local_fac69578 = "_label_1ncel_211";
const local_d264fb25 = "_chosen_1ncel_216";
const local_3a2a0111 = "_voted_1ncel_217";
const local_82da1a02 = "_locked_1ncel_221";
const local_f3614386 = {
  slot: local_632bf674,
  muted: local_2ff186a6,
  channel: local_c2f5475c,
  appear: local_8991d8a4,
  tile: local_d2bf52e2,
  media: local_db3cff68,
  frameBox: local_f01e39bd,
  photo: local_983df369,
  wide: local_18562b2d,
  tall: local_f82637de,
  cover: local_5429941b,
  wordMedia: local_e3f1a862,
  word: local_3d100f43,
  share: local_622ef6e8,
  frame: local_2cb195b1,
  "frame-in": "_frame-in_1ncel_1",
  name: local_29bad4dd,
  meta: local_2a1b5353,
  label: local_fac69578,
  chosen: local_d264fb25,
  voted: local_3a2a0111,
  locked: local_82da1a02,
};
function fn_f0b865d4({
  name: arg,
  meta: arg_2,
  hint: arg_3,
  avatar: arg_4,
  cover: arg_5,
  shape: arg_6 = "square",
  share: arg_7,
  state: arg_8,
  label: arg_9,
  href: arg_10,
  isVideo: arg_11,
  tip: arg_12,
  isMuted: arg_13,
  onClick: arg_14,
}) {
  const local = arg_8 === "chosen" || arg_8 === "voted";
  return imported_6("div", {
    class: imported_15(local_f3614386.slot, arg_13 && local_f3614386.muted),
    "data-tip": arg_12 ?? arg_3,
    children: [
      imported_6("button", {
        type: "button",
        role: "radio",
        "aria-checked": local,
        class: imported_15(
          local_f3614386.tile,
          local_f3614386[arg_8],
          local_f3614386[arg_6],
        ),
        disabled: arg_8 !== "idle" && arg_8 !== "chosen",
        onClick: arg_14,
        children: [
          imported_6("span", {
            class: local_f3614386.frameBox,
            children: [
              imported_6("span", {
                class: imported_15(
                  local_f3614386.media,
                  !arg_5 && !arg_4 && local_f3614386.wordMedia,
                ),
                children: [
                  arg_5
                    ? imported_6("img", {
                        loading: "lazy",
                        decoding: "async",
                        src: imported_80(arg_5, 512),
                        onError: imported_81(arg_5),
                        alt: "",
                        class: imported_15(
                          local_f3614386.photo,
                          local_f3614386.cover,
                        ),
                      })
                    : arg_4
                      ? imported_6(fn_7137b97e, {
                          src: arg_4.src,
                          name: arg_4.name,
                          size: "fill",
                          class: local_f3614386.photo,
                        })
                      : imported_6("span", {
                          class: local_f3614386.word,
                          children: arg,
                        }),
                  arg_7 !== null &&
                    imported_6("span", {
                      class: local_f3614386.share,
                      children: [arg_7, "%"],
                    }),
                ],
              }),
              local &&
                imported_6("span", {
                  class: local_f3614386.frame,
                  "aria-hidden": "true",
                }),
            ],
          }),
          (arg_5 || arg_4) &&
            imported_6("span", {
              class: local_f3614386.name,
              children: arg,
            }),
          (arg_9 || arg_2) &&
            imported_6("span", {
              class: imported_15(
                local_f3614386.meta,
                !!arg_9 && local_f3614386.label,
              ),
              children: arg_9 ?? arg_2,
            }),
        ],
      }),
      local &&
        arg_10 &&
        imported_6("a", {
          class: local_f3614386.channel,
          href: arg_10,
          target: "_blank",
          rel: "noopener noreferrer",
          "data-tip": arg_11
            ? "Открыть видео на YouTube"
            : "Открыть канал на YouTube",
          children: [
            imported_6(local_df871c51, {
              height: 12,
            }),
            arg_11 ? "Видео" : "Канал",
          ],
        }),
    ],
  });
}
const local_3f64b5ed = (arg) => arg.replace(/^@/, "").toLowerCase();
const local_c27b6b50 = (arg) => !arg.handle.startsWith("@");
const local_c6a059cb = (arg) => {
  if (local_c27b6b50(arg)) {
    return arg.id;
  }
  return local_3f64b5ed(arg.handle);
};
const local_bc6cecb9 = (arg) => imported_50(`/vote/${local_c6a059cb(arg)}`);
const local_93a75f4b = ({ handle: arg }) =>
  `https://www.youtube.com/${arg.startsWith("@") ? arg : `@${arg}`}`;
const local_c8c6fc82 = ({ id: arg }) =>
  `https://www.youtube.com/watch?v=${arg}`;
const local_1396e184 = (arg) => {
  if (local_c27b6b50(arg)) {
    return local_c8c6fc82(arg);
  }
  return local_93a75f4b(arg);
};
const local_1578a650 = (arg, arg_2) =>
  local_3f64b5ed(arg.handle) === local_3f64b5ed(arg_2) || arg.id === arg_2;
function fn_ee7d4b9d(arg, arg_2) {
  return arg.flatMap((arg) =>
    arg.nominees
      .filter((arg) => arg.channel && local_1578a650(arg.channel, arg_2))
      .map((arg) => ({
        nomination: arg,
        nominee: arg,
      })),
  );
}
const local_8e4a05e0 = (arg, arg_2) => {
  var local;
  return (
    ((local = fn_ee7d4b9d(arg, arg_2.handle).find(
      (arg) => arg.nomination.kind === "channel",
    )) == null
      ? undefined
      : local.nominee.name) ?? arg_2.title
  );
};
function fn_96b3e092({ nominations: arg }) {
  const local = arg.flatMap((arg) =>
    arg.nominees.flatMap((arg) => {
      var local;
      if ((local = arg.channel) != null && local.handle.startsWith("@")) {
        return [arg.channel];
      }
      return [];
    }),
  );
  return [
    ...new Map(local.map((arg) => [local_3f64b5ed(arg.handle), arg])).values(),
  ];
}
const local_11604d7d = "_trigger_x2gom_1";
const local_e3cf425a = "_phone_x2gom_16";
const local_4c179d4e = "_name_x2gom_26";
const local_18d4e1b6 = "_menu_x2gom_38";
const local_24389c05 = "_caption_x2gom_70";
const local_6ae7e13c = "_who_x2gom_81";
const local_cffd290e = "_item_x2gom_89";
const local_78cf0046 = {
  trigger: local_11604d7d,
  phone: local_e3cf425a,
  name: local_4c179d4e,
  menu: local_18d4e1b6,
  caption: local_24389c05,
  who: local_6ae7e13c,
  item: local_cffd290e,
};
const local_f7cb19e3 =
  typeof HTMLElement !== "undefined" && "popover" in HTMLElement.prototype;
function fn_27d68773({ user: arg, onLogout: arg_2 }) {
  const local = imported_16();
  const local_2 = arg.via === "phone";
  const local_3 = async () => {
    try {
      await imported_51();
    } catch {
      return imported_20("Не получилось выйти. Попробуйте ещё раз.", {
        tone: "error",
      });
    }
    if (!(arg_2 == null)) {
      arg_2();
    }
  };
  if (local_f7cb19e3) {
    return imported_6(imported_19, {
      children: [
        imported_6("button", {
          type: "button",
          class: local_78cf0046.trigger,
          popoverTarget: local,
          "aria-label": "Меню профиля",
          children: [
            local_2 && !arg.avatar
              ? imported_6("span", {
                  class: local_78cf0046.phone,
                  children: imported_6(imported_18, {
                    size: 18,
                  }),
                })
              : imported_6(fn_7137b97e, {
                  src: arg.avatar,
                  name: arg.name,
                  size: 32,
                }),
            imported_6("span", {
              class: local_78cf0046.name,
              children: local_2 ? "Мой аккаунт" : arg.name,
            }),
          ],
        }),
        imported_6("div", {
          id: local,
          popover: "auto",
          class: local_78cf0046.menu,
          children: [
            imported_6("p", {
              class: local_78cf0046.caption,
              children: [
                local_2 ? "Вы вошли по номеру" : "Вы вошли через ИТД",
                !local_2 &&
                  imported_6("b", {
                    class: local_78cf0046.who,
                    children: arg.name,
                  }),
              ],
            }),
            imported_6("button", {
              type: "button",
              class: local_78cf0046.item,
              onClick: local_3,
              children: [
                imported_6(imported_17, {
                  size: 20,
                }),
                "Выйти",
              ],
            }),
          ],
        }),
      ],
    });
  }
  return imported_6("button", {
    type: "button",
    class: local_78cf0046.trigger,
    onClick: local_3,
    "aria-label": "Выйти",
    children: [
      imported_6(imported_17, {
        size: 20,
      }),
      imported_6("span", {
        class: local_78cf0046.name,
        children: "Выйти",
      }),
    ],
  });
}
const local_2971d39d = (arg) =>
  Object.entries(arg).map(([arg, arg_2]) => {
    if (arg_2.kind === "nominee") {
      return {
        nominationId: arg,
        nomineeId: arg_2.nomineeId,
      };
    }
    if (arg_2.kind === "name") {
      return {
        nominationId: arg,
        note: arg_2.note,
      };
    }
    return {
      nominationId: arg,
      channelId: arg_2.channel.id,
      ...(arg_2.note
        ? {
            note: arg_2.note,
          }
        : {}),
    };
  });
const local_1ea4f2fe = {
  get: () => imported_52.get("/ballot").then((arg) => arg.votes),
  challenge: () => imported_52.get("/ballot/challenge"),
  submit: (arg) => imported_52.post("/ballot", arg),
};
const local_19d784d6 = imported_21({});
let local_f06debfc_10 = 0;
function fn_74ea6517(arg) {
  local_f06debfc_10++;
  local_19d784d6.set(arg);
}
async function fn_48e4aeb1() {
  const local = ++local_f06debfc_10;
  const local_2 = await local_1ea4f2fe.get();
  if (local === local_f06debfc_10) {
    local_19d784d6.set(local_2);
  }
}
const local_762404e4 = () => fn_74ea6517({});
function fn_06595304(arg, arg_2) {
  try {
    const local = localStorage.getItem(arg);
    if (!local) {
      return null;
    }
    const local_2 = JSON.parse(local);
    if (arg_2(local_2)) {
      return local_2;
    }
    return null;
  } catch {
    return null;
  }
}
function fn_fc4ce788(arg, arg_2) {
  try {
    localStorage.setItem(arg, JSON.stringify(arg_2));
  } catch {}
}
const local_9c3016a9 = "awards-draft";
function fn_5944049c(arg) {
  if (typeof arg !== "object" || arg === null) {
    return false;
  }
  const local = arg;
  if (local.kind === "nominee") {
    return typeof local.nomineeId === "string";
  }
  if (local.kind === "name") {
    return typeof local.note === "string";
  }
  const local_2 = local.channel;
  return (
    local.kind === "suggestion" &&
    typeof (local_2 == null ? undefined : local_2.id) === "string" &&
    typeof local_2.title === "string"
  );
}
const local_2b2085b9 = (arg) =>
  typeof arg === "object" &&
  arg !== null &&
  !Array.isArray(arg) &&
  Object.values(arg).every(fn_5944049c);
const local_07e94bcf = imported_21(
  fn_06595304(local_9c3016a9, local_2b2085b9) ?? {},
);
local_07e94bcf.subscribe(() =>
  fn_fc4ce788(local_9c3016a9, local_07e94bcf.get()),
);
addEventListener("storage", (arg) => {
  if (arg.key !== local_9c3016a9) {
    return;
  }
  const local =
    arg.newValue === null ? {} : fn_06595304(local_9c3016a9, local_2b2085b9);
  if (local) {
    local_07e94bcf.set(local);
  }
});
function fn_500615b2(arg, arg_2) {
  local_07e94bcf.set((arg) => {
    const { [arg]: local, ...local_2 } = arg;
    if (
      (local == null ? undefined : local.kind) === "nominee" &&
      arg_2.kind === "nominee" &&
      local.nomineeId === arg_2.nomineeId
    ) {
      return local_2;
    }
    return {
      ...local_2,
      [arg]: arg_2,
    };
  });
}
const local_a8aabb99 = (arg) =>
  local_07e94bcf.set(({ [arg]: arg, ...arg_2 }) => arg_2);
const local_f9e86f20 = () => local_07e94bcf.set({});
const local_e4d4ebe1 = (arg) =>
  local_07e94bcf.set((arg) =>
    Object.fromEntries(
      Object.entries(arg).filter(([arg]) => !arg.includes(arg)),
    ),
  );
function fn_50cbe317(arg, arg_2) {
  if (arg.kind === "nominee") {
    return arg_2.kind === "nominee" && arg_2.nomineeId === arg.nomineeId;
  }
  if (arg.kind === "name") {
    return arg_2.kind === "name" && arg_2.note === arg.note;
  }
  return (
    arg_2.kind === "suggestion" &&
    arg_2.channel.id === arg.channel.id &&
    (arg_2.note ?? "") === (arg.note ?? "")
  );
}
const local_63f58d13 = (arg, arg_2) =>
  Object.fromEntries(
    Object.entries(arg).filter(
      ([arg, arg_2]) => !arg_2[arg] || !fn_50cbe317(arg_2, arg_2[arg]),
    ),
  );
const local_4768b598 = {
  PHONE_REQUIRED: "Сначала подтвердите номер телефона, выбор сохранён.",
  VOTING_CLOSED: "Голосование уже закончилось.",
  UNAUTHORIZED: "Сессия закончилась. Войдите ещё раз.",
  TOO_MANY_REQUESTS:
    "Слишком часто. Подождите минуту и отправьте снова, выбор сохранён.",
  TEMPORARILY_UNAVAILABLE:
    "Сервис ненадолго недоступен. Попробуйте через пару минут, выбор сохранён.",
  INVALID_BALLOT:
    "Не отправилось. Обновите страницу и попробуйте ещё раз, выбор сохранён.",
  ACCOUNT_BANNED: "Этот аккаунт отключён, голосовать с него нельзя.",
  TIMEOUT:
    "Ответ не пришёл. Проверьте интернет и отправьте ещё раз, выбор сохранён.",
  CHALLENGE_REQUIRED:
    "Не удалось подтвердить голос. Нажмите «Отправить» ещё раз, выбор сохранён.",
};
function fn_bd571e8d(arg) {
  if (
    arg instanceof imported_53 &&
    arg.code === "TOO_MANY_REQUESTS" &&
    arg.retryIn > 0
  ) {
    return `Слишком часто. Отправьте снова через ${imported_54(arg.retryIn)}, выбор сохранён.`;
  }
  return (
    local_4768b598[arg instanceof imported_53 ? arg.code : ""] ??
    "Не отправилось. Попробуйте ещё раз, выбор сохранён."
  );
}
function fn_a90ad2fa(arg, arg_2, arg_3) {
  let local;
  const local_2 =
    (arg_2 == null ? undefined : arg_2.kind) === "nominee"
      ? arg_2.nomineeId
      : null;
  const local_3 =
    !arg_2 && (arg_3 == null ? undefined : arg_3.kind) === "nominee"
      ? arg_3.nomineeId
      : null;
  const local_4 =
    (arg_2 == null ? undefined : arg_2.kind) === "suggestion"
      ? arg_2
      : !arg_2 && (arg_3 == null ? undefined : arg_3.kind) === "suggestion"
        ? arg_3
        : null;
  const local_5 = (local_4 == null ? undefined : local_4.channel) ?? null;
  const local_6 = local_3
    ? arg.nominees.find((arg) => arg.id === local_3)
    : undefined;
  const local_7 = local_6
    ? {
        name: local_6.name,
        src:
          ((local = local_6.channel) == null ? undefined : local.avatar) ??
          local_6.cover,
      }
    : !arg_2 && local_4
      ? {
          name: local_4.note ?? local_4.channel.title,
          src: local_4.channel.avatar,
        }
      : !arg_2 && (arg_3 == null ? undefined : arg_3.kind) === "name"
        ? {
            name: arg_3.note,
          }
        : null;
  return {
    votedId: local_2,
    chosenId: local_3,
    suggestion: local_5,
    picked: local_7,
  };
}
const local_06e42364 = (arg, arg_2, arg_3) => {
  if (arg_2 === arg.votedId) {
    return "voted";
  }
  if (arg_3) {
    if (arg_2 === arg.chosenId) {
      return "chosen";
    }
    return "idle";
  }
  return "readonly";
};
function fn_ba813239(arg, arg_2, arg_3) {
  const local = [...Object.entries(arg), ...Object.entries(arg_2)].flatMap(
    ([arg, arg_2]) => {
      if (arg_3.has(arg) && arg_2.kind === "suggestion") {
        return [arg_2.channel.id];
      }
      return [];
    },
  );
  return [...new Set(local)].sort().join("./entry.js");
}
const local_dc634aac = imported_21(null);
function fn_3b3ee241() {
  const local = imported_55.get();
  const local_2 =
    local.status === "ready" ? local.award.settings.checkpointPage : undefined;
  if (local_2) {
    return new Promise((arg) => {
      local_dc634aac.set({
        page: local_2,
        finish(arg) {
          local_dc634aac.set(null);
          arg(arg);
        },
      });
    });
  }
  return Promise.resolve({});
}
const local_0422e947 = "_dialog_c0t1k_1";
const local_389a4c00 = "_wide_c0t1k_70";
const local_addbbc6e = "_body_c0t1k_79";
const local_240487c5 = "_withTab_c0t1k_83";
const local_784db038 = "_header_c0t1k_161";
const local_b571dd34 = "_title_c0t1k_168";
const local_1ea1428e = "_back_c0t1k_178";
const local_00421a6a = "_close_c0t1k_193";
const local_754f4496 = "_intro_c0t1k_223";
const local_f46a603b = "_description_c0t1k_228";
const local_58478fef = "_tab_c0t1k_310";
const local_c011e1a3 = {
  dialog: local_0422e947,
  wide: local_389a4c00,
  body: local_addbbc6e,
  withTab: local_240487c5,
  header: local_784db038,
  title: local_b571dd34,
  back: local_1ea1428e,
  close: local_00421a6a,
  intro: local_754f4496,
  description: local_f46a603b,
  tab: local_58478fef,
};
function fn_e3636dd6({
  isOpen: arg,
  onClose: arg_2,
  title: arg_3,
  description: arg_4,
  tab: arg_5,
  isDismissable: arg_6 = true,
  onBack: arg_7,
  isWide: arg_8,
  children: arg_9,
}) {
  const local = imported_9(null);
  const local_2 = imported_16();
  imported_10(() => {
    const local = local.current;
    local &&
      (arg &&
        !local.open &&
        (local.showModal(),
        local.querySelector("[autofocus]") || local.focus()),
      !arg && local.open && local.close());
  }, [arg]);
  const local_3 = imported_9(null);
  imported_10(() => {
    const local = local.current;
    if (
      !arg ||
      !(local != null && local.open) ||
      !local_3.current ||
      local.contains(local_3.current)
    ) {
      return;
    }
    local_3.current = null;
    const local_2 =
      local.querySelector("[autofocus], input:not([type=checkbox])") ??
      local.querySelector('button:not(:disabled):not([aria-label="Закрыть"])');
    if (!(local_2 == null)) {
      local_2.focus();
    }
  });
  const local_4 = (arg) => {
    if (arg_6 && arg.target === local.current) {
      arg_2();
    }
  };
  return imported_6("dialog", {
    ref: local,
    class: imported_15(
      local_c011e1a3.dialog,
      arg_5 ? local_c011e1a3.withTab : null,
      arg_8 && local_c011e1a3.wide,
    ),
    tabIndex: -1,
    "aria-labelledby": local_2,
    onCancel: (arg) => {
      arg.preventDefault();
      arg_2();
    },
    onClick: local_4,
    onFocusIn: (arg) => {
      local_3.current = arg.target;
    },
    children: [
      arg &&
        arg_5 &&
        imported_6("div", {
          class: local_c011e1a3.tab,
          children: arg_5,
        }),
      arg &&
        imported_6("div", {
          class: local_c011e1a3.body,
          children: [
            imported_6("div", {
              class: local_c011e1a3.intro,
              children: [
                imported_6("header", {
                  class: local_c011e1a3.header,
                  children: [
                    arg_7 &&
                      imported_6("button", {
                        type: "button",
                        class: local_c011e1a3.back,
                        onClick: arg_7,
                        "aria-label": "Назад",
                        children: imported_6(imported_22, {
                          size: 20,
                        }),
                      }),
                    imported_6("h2", {
                      id: local_2,
                      class: local_c011e1a3.title,
                      children: imported_67(arg_3),
                    }),
                  ],
                }),
                arg_4 &&
                  imported_6("p", {
                    class: local_c011e1a3.description,
                    children: arg_4,
                  }),
              ],
            }),
            arg_9,
          ],
        }),
      arg &&
        imported_6("button", {
          type: "button",
          class: local_c011e1a3.close,
          onClick: arg_2,
          "aria-label": "Закрыть",
          "data-tip": "Закрыть",
          children: imported_6(imported_23, {
            size: 18,
          }),
        }),
    ],
  });
}
function fn_76d8a0b4(arg) {
  if (typeof arg !== "string") {
    return null;
  }
  try {
    const local = JSON.parse(arg);
    if (typeof local !== "object" || local === null) {
      return null;
    }
    const { type: local_2, height: local_3, token: local_4 } = local;
    if (local_2 === "size") {
      if (typeof local_3 === "number" && Number.isFinite(local_3)) {
        return {
          type: local_2,
          height: local_3,
        };
      }
      return null;
    }
    if (local_2 === "token") {
      if (typeof local_4 === "string" && local_4) {
        return {
          type: local_2,
          token: local_4,
        };
      }
      return null;
    }
    if (local_2 === "error") {
      return {
        type: local_2,
      };
    }
    if (typeof local_2 === "string") {
      return {
        type: "other",
      };
    }
    return null;
  } catch {
    return null;
  }
}
const local_00253150 = "_stage_9y85b_1";
const local_0a702176 = "_page_9y85b_16";
const local_e73c29ef = "_shown_9y85b_24";
const local_bbe39ec0 = "_silent_9y85b_28";
const local_c410054d = {
  stage: local_00253150,
  page: local_0a702176,
  shown: local_e73c29ef,
  silent: local_bbe39ec0,
};
const local_f06debfc_11 = 115;
const local_f06debfc_12 = 200;
const local_f06debfc_13 = 15000;
const local_f06debfc_14 = 900;
function fn_e903bbd1() {
  const local = imported_7(local_dc634aac, (arg) => arg);
  if (local) {
    return imported_6(fn_fe98b630, {
      page: local.page,
      onFinish: local.finish,
    });
  }
  return null;
}
function fn_fe98b630({ page: arg, onFinish: arg_2 }) {
  const local = imported_9(null);
  const [local_2, local_3] = imported_14(local_f06debfc_11);
  const [local_4, local_5] = imported_14(false);
  const [local_6, local_7] = imported_14(false);
  const [local_8, local_9] = imported_14(0);
  const [local_10] = imported_14(() => {
    const local = new URL(arg);
    local.searchParams.set("theme", "dark");
    return local.toString();
  });
  imported_10(() => {
    const { origin: local } = new URL(arg);
    let local_2 = 0;
    const local_3 = setTimeout(() => local_7(true), local_f06debfc_13);
    const local_4 = (arg) => {
      var local;
      if (
        arg.origin !== local ||
        arg.source !==
          ((local = local.current) == null ? undefined : local.contentWindow)
      ) {
        return;
      }
      const local_2 = fn_76d8a0b4(arg.data);
      if (local_2) {
        clearTimeout(local_3);
        local_5(true);
        if (local_2.type === "size") {
          local_3(Math.min(local_f06debfc_12, Math.ceil(local_2.height)));
        }
        if (local_2.type === "token" && !local_2) {
          local_2 = window.setTimeout(
            () =>
              arg_2({
                token: local_2.token,
              }),
            local_f06debfc_14,
          );
        }
      }
    };
    addEventListener("message", local_4);
    return () => {
      removeEventListener("message", local_4);
      clearTimeout(local_3);
      clearTimeout(local_2);
    };
  }, [arg, arg_2, local_8]);
  const local_11 = () => {
    local_7(false);
    local_9((arg) => arg + 1);
  };
  return imported_6(fn_e3636dd6, {
    isOpen: true,
    onClose: () => arg_2("cancelled"),
    title: "Последний шаг",
    description: "Проверим, что голосует человек, и отправим ваши голоса.",
    isDismissable: false,
    children: [
      local_6 &&
        !local_4 &&
        imported_6("div", {
          class: local_c410054d.silent,
          role: "alert",
          children: [
            imported_6("p", {
              children: "Не получилось загрузить проверку. Попробуйте ещё раз.",
            }),
            imported_6(imported_24, {
              variant: "secondary",
              onClick: local_11,
              children: "Повторить",
            }),
          ],
        }),
      imported_6("div", {
        class: local_c410054d.stage,
        style: {
          height: `${local_2}px`,
        },
        "aria-busy": !local_4,
        hidden: local_6 && !local_4,
        children: imported_6(
          "iframe",
          {
            ref: local,
            class: imported_15(
              local_c410054d.page,
              local_4 && local_c410054d.shown,
            ),
            src: local_10,
            title: "Проверка, что вы не робот",
          },
          local_8,
        ),
      }),
    ],
  });
}
const local_efc70b7f = () => {
  var local;
  return (
    ((local = crypto.randomUUID) == null ? undefined : local.call(crypto)) ??
    Array.from(crypto.getRandomValues(new Uint8Array(16)), (arg) =>
      arg.toString(16).padStart(2, "0"),
    ).join("")
  );
};
const local_f06debfc_15 = 10000;
const local_42641be7 = (arg) =>
  fn_11a262f2(fn_5967b73e(arg), local_f06debfc_15, null);
async function fn_5967b73e(arg) {
  const local = arg.variant;
  if (!local) {
    return null;
  }
  let local_2 = null;
  try {
    local_2 = URL.createObjectURL(
      new Blob([local.runtime], {
        type: "text/javascript",
      }),
    );
    const local = await (
      await import(local_2)
    ).run(
      {
        nonce: arg.challenge,
        bytecode: local.bytecode,
        picasso: local.picasso,
      },
      fn_905edd00(fn_9c92ae8b),
    );
    const local_2 =
      typeof local.measurements.picasso === "string"
        ? local.measurements.picasso
        : undefined;
    return {
      id: local.id,
      answer: local.answer,
      measurements: local.measurements,
      ...(local_2 === undefined
        ? {}
        : {
            picasso: local_2,
          }),
    };
  } catch {
    return null;
  } finally {
    if (local_2) {
      URL.revokeObjectURL(local_2);
    }
  }
}
async function fn_687bb6c9(arg) {
  if (arg.variant) {
    return local_42641be7(arg);
  }
  return null;
}
function fn_d292fe02(arg) {
  const local = new Uint8Array(256);
  for (let local = 0; local < 256; local++) {
    local[local] = local;
  }
  let local_2 = 505760882;
  for (let local = 255; local > 0; local--) {
    local_2 = (Math.imul(local_2, 925201357) + 723869929) | 0;
    local_2 = local_2 ^ (local_2 >>> 15);
    local_2 = (local_2 + Math.imul(local_2, 625341585)) | 0;
    const local = (local_2 >>> 0) % (local + 1);
    const local_2 = local[local];
    local[local] = local[local];
    local[local] = local_2;
  }
  const local_3 = new Uint8Array(256);
  for (let local = 0; local < 256; local++) {
    local_3[local[local]] = local;
  }
  const local_4 = new Uint8Array(arg.length);
  let local_5 = 421872787;
  for (let local = 0; local < arg.length; local++) {
    local_5 =
      (Math.imul(local_5 ^ (local_5 >>> 16), 774202787) + 690314691) | 0;
    local_5 = local_5 ^ (local_5 >>> 13);
    local_4[local] = (local_3[arg[local] ^ (local_5 & 255)] - local) & 255;
  }
  return local_4;
}
function fn_26f7bd5e(arg, arg_2) {
  let local = (arg_2 ^ -1925679736) | 0;
  let local_2 = (arg_2 ^ -1875346879) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local + local_2) | 0;
    local_2 = (local_2 ^ local) | 0;
    local = (local << 6) | (local >>> 26);
    local_2 = (local_2 + -1892124498) | 0;
    local_3 += String.fromCharCode(arg[local] ^ (local ^ (local_2 & 65535)));
  }
  return local_3;
}
function fn_df71f83b(arg, arg_2) {
  let local = (arg_2 ^ 415183919) | 0;
  let local_2 = (arg_2 ^ 431961538) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local ^ local_2) | 0;
    local_2 = (local_2 + local) | 0;
    local = (Math.imul(local, 482294395) + 448739157) | 0;
    local_2 = (local_2 << 7) | (local_2 >>> 25);
    local_3 += String.fromCharCode(arg[local] ^ ((local + local_2) & 65535));
  }
  return local_3;
}
function fn_dd07a33b(arg, arg_2) {
  let local = (arg_2 ^ -1742222626) | 0;
  let local_2 = (arg_2 ^ -1759000245) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local + local_2) | 0;
    local_2 = (local_2 ^ ((local << 8) | (local >>> 24))) | 0;
    local = Math.imul(local, 2485634195) | 0;
    local_3 += String.fromCharCode(arg[local] ^ (local ^ (local_2 & 65535)));
  }
  return local_3;
}
const local_69c82f80 = fn_d292fe02([
  122, 185, 142, 213, 38, 0, 152, 98, 160, 176, 196, 222, 182, 155, 124, 150,
  50, 207, 173, 196, 30, 225, 55, 241, 239, 80, 54, 223, 10, 57, 214, 248, 233,
  238, 88, 152, 135, 157, 156, 202, 214, 135, 237, 30, 66, 136, 122, 245, 96,
  172, 51, 187, 66, 181, 250, 26, 141, 147, 25, 33, 35, 216, 124, 219,
]);
const local_9b12006c_2 = false;
const local_a1e12a9e = new TextEncoder();
function fn_3dbddbee(arg) {
  const local = local_a1e12a9e.encode(`${arg}:`);
  const local_2 =
    typeof local_69c82f80 ===
    fn_df71f83b([52219, 20614, 61879, 38277, 31134, 49635], 3189230655)
      ? local_a1e12a9e.encode(local_69c82f80)
      : local_69c82f80;
  const local_3 = new Uint8Array(local.length + local_2.length);
  local_3.set(local);
  local_3.set(local_2, local.length);
  return local_3;
}
const local_21a4d3b8 = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(32)), (arg) =>
    arg.toString(16).padStart(2, fn_dd07a33b([41561], 3206008274)),
  ).join("");
function fn_b1241e42() {
  return (
    typeof navigator !==
      fn_26f7bd5e(
        [14833, 27284, 11587, 61530, 56480, 13550, 8060, 62952, 51023],
        3222785893,
      ) && navigator.webdriver === true
  );
}
const local_e50744da = (arg, arg_2, arg_3) =>
  [
    arg,
    [...arg_2]
      .sort((arg, arg_2) => imported_41(arg.nominationId, arg_2.nominationId))
      .map(
        (arg) =>
          `${arg.nominationId}:${arg.nomineeId ?? ""}:${arg.channelId ?? ""}`,
      )
      .join(fn_df71f83b([40511], 3105342560)),
    ...(arg_3 === undefined ? [] : [arg_3]),
  ].join(fn_dd07a33b([45556], 3122120179));
const local_42a65c01 = (
  arg,
  {
    clientKey: arg_2,
    ticket: arg_3,
    answer: arg_4,
    idempotencyKey: arg_5,
    votes: arg_6,
    challenge: arg_7,
  },
) => {
  const local = imported_42(arg, local_e50744da(arg_5, arg_6, arg_7));
  const local_2 =
    arg_3 === undefined
      ? undefined
      : arg_4 === undefined
        ? arg_3
        : imported_43(arg_3, arg_4);
  if (fn_b1241e42()) {
    return local_21a4d3b8();
  }
  return imported_44(
    local_2 === undefined ? fn_3dbddbee(arg_2) : local_a1e12a9e.encode(local_2),
    local,
  );
};
const local_fde36742 = new Intl.NumberFormat("ru-RU");
const local_2293605f = (arg) => local_fde36742.format(arg);
const local_fd19c222 = (arg) =>
  `${local_2293605f(arg)} ${imported_56(arg, ["голос", "голоса", "голосов"])}`;
const local_290fba31 = (arg, arg_2) => {
  if (arg_2 > 0) {
    return Math.round((arg / arg_2) * 100);
  }
  return 0;
};
const local_0cd6f1d4 = imported_21(false);
const local_dc634aac_2 = imported_21(null);
const local_5c0524c7 = "send";
let local_0a9fda83_2 = null;
function fn_78e3f22b(arg) {
  const local = [...arg].sort().join(",");
  if ((local_0a9fda83_2 == null ? undefined : local_0a9fda83_2.ids) !== local) {
    local_0a9fda83_2 = {
      ids: local,
      key: local_efc70b7f(),
    };
  }
  return local_0a9fda83_2.key;
}
function fn_a38837e4(arg) {
  const local = (arg) => arg.filter((arg) => arg.result === arg).length;
  const local_2 = local("already_voted");
  const local_3 = local("invalid");
  const local_4 = [
    local_2 > 0
      ? `В ${local_2} ${imported_56(local_2, ["номинации", "номинациях", "номинациях"])} выбор не изменился`
      : "",
    local_3 > 0
      ? `${local_fd19c222(local_3)} не приняли, выберите там заново`
      : "",
  ].filter(Boolean);
  if (local_4.length) {
    return `${local_4.join(". ")}.`;
  }
  return null;
}
const local_19127185 = () => {
  const local = imported_55.get();
  if (local.status === "ready") {
    return local.award.clientKey;
  }
  return "";
};
function fn_92450579(arg, arg_2, arg_3, arg_4, arg_5, arg_6, arg_7, arg_8) {
  try {
    const local = {
      ...imported_46(),
      ...(arg_7
        ? {
            caps: arg_7,
          }
        : {}),
    };
    if (
      !arg_8 ||
      (!local_9b12006c_2 && !arg_4) ||
      (arg_4 !== undefined && arg_5 === undefined && arg_6)
    ) {
      return local;
    }
    return {
      ...local,
      sig: local_42a65c01(local, {
        clientKey: arg_8,
        ticket: arg_4,
        answer: arg_5,
        idempotencyKey: arg_2,
        votes: arg,
        challenge: arg_3,
      }),
    };
  } catch {
    return;
  }
}
async function fn_0b456989(arg, arg_2, arg_3, arg_4) {
  try {
    if (arg) {
      return (
        (await imported_62(
          imported_45(arg, local_e50744da(arg_3, arg_2, arg_4)),
        )) ?? undefined
      );
    }
    return undefined;
  } catch {
    return;
  }
}
const local_c75665f9 = (arg) =>
  arg instanceof imported_53 &&
  (arg.status === 429 || arg.status === 401 || arg.code === "TIMEOUT");
const local_da66231c = async () => {
  for (let local = 0; local < 3; local++) {
    const local = await local_1ea4f2fe.challenge().catch((arg) => {
      if (local_c75665f9(arg)) {
        throw arg;
      }
    });
    if (local) {
      return local;
    }
    await new Promise((arg) => setTimeout(arg, 300));
  }
};
const local_f06debfc_16 = 2;
async function fn_9ae32e28(arg, arg_2) {
  for (let local = 1; ; local++) {
    const local = await local_da66231c();
    if (!local) {
      throw new Error("CHALLENGE_UNAVAILABLE");
    }
    const local_2 = local.challenge;
    const local_3 = local.clientKey ?? local_19127185();
    if (!local_3) {
      throw new Error("CLIENT_KEY_UNAVAILABLE");
    }
    const [local_4, local_5, local_6] = await Promise.all([
      local.variant ? fn_687bb6c9(local) : Promise.resolve(null),
      fn_0b456989(local_3, arg, arg_2, local_2),
      fn_00a4c16e(),
    ]);
    if (local.variant && !local_4 && local < local_f06debfc_16) {
      continue;
    }
    const local_7 = fn_92450579(
      arg,
      arg_2,
      local_2,
      local.ticket,
      local_4 == null ? undefined : local_4.answer,
      local.variant !== undefined,
      local_6,
      local_3,
    );
    return {
      challenge: local_2,
      variant: local_4 ?? undefined,
      telemetry: local_7,
      device: local_5,
    };
  }
}
const local_5248befb = () =>
  local_63f58d13(local_07e94bcf.get(), local_19d784d6.get());
const local_f1db276a = () =>
  !local_0cd6f1d4.get() && Object.keys(local_5248befb()).length > 0;
async function fn_cf4b15a7(arg) {
  if (!local_f1db276a()) {
    return "failed";
  }
  const local = local_5248befb();
  const local_2 = Object.keys(local);
  const local_3 = new Set(Object.keys(local_19d784d6.get()));
  local_0cd6f1d4.set(true);
  try {
    const local = local_2971d39d(local);
    const local_2 = fn_78e3f22b(local_2);
    const local_3 = await local_1ea4f2fe.submit({
      votes: local,
      ...(await fn_9ae32e28(local, local_2)),
      ...(arg
        ? {
            checkpoint: arg,
          }
        : {}),
      idempotencyKey: local_2,
    });
    local_0a9fda83_2 = null;
    fn_74ea6517(local_3.votes);
    imported_57(local_3.results);
    const local_4 = local_07e94bcf.get();
    local_e4d4ebe1(local_2.filter((arg) => local_4[arg] === local[arg]));
    const local_5 = local_3.items
      .filter((arg) => arg.result === "accepted")
      .map((arg) => arg.nominationId);
    const local_6 = local_5.length;
    const local_7 = local_5.filter((arg) => local_3.has(arg)).length;
    if (local_6 > local_7) {
      local_dc634aac_2.set({
        id: Date.now(),
        count: local_6 - local_7,
      });
    }
    const local_8 = [
      local_7 > 0
        ? local_7 === 1
          ? "Голос поменяли."
          : `Поменяли ${local_fd19c222(local_7)}.`
        : "",
      fn_a38837e4(local_3.items) ?? "",
    ].filter(Boolean);
    if (local_8.length) {
      imported_20(local_8.join("./entry.js"), {
        tone: local_6 > 0 ? "success" : "error",
      });
    }
    return "sent";
  } catch (error) {
    imported_20(fn_bd571e8d(error), {
      tone: "error",
    });
    return await fn_20dab5d9(error);
  } finally {
    local_0cd6f1d4.set(false);
  }
}
async function fn_20dab5d9(arg) {
  const local = arg instanceof imported_53 ? arg.code : "";
  if (local === "VOTING_CLOSED") {
    imported_58();
  }
  if (local === "UNAUTHORIZED") {
    imported_59(null);
    return "auth";
  }
  if (local === "PHONE_REQUIRED") {
    await imported_60();
    const local = imported_61.get();
    if (local.status === "user" && !local.user.phone) {
      return "auth";
    }
    return "failed";
  }
  return "failed";
}
function fn_da567a65() {
  const local = local_efc70b7f();
  try {
    sessionStorage.setItem(local_5c0524c7, local);
  } catch {}
  const local_2 = new URL(location.href);
  local_2.searchParams.set(local_5c0524c7, local);
  return local_2.pathname + local_2.search;
}
function fn_06de928a() {
  const local = new URL(location.href);
  const local_2 = local.searchParams.get(local_5c0524c7);
  if (local_2 === null) {
    return false;
  }
  let local_3 = null;
  try {
    local_3 = sessionStorage.getItem(local_5c0524c7);
    sessionStorage.removeItem(local_5c0524c7);
  } catch {}
  local.searchParams.delete(local_5c0524c7);
  history.replaceState(
    history.state,
    "",
    local.pathname + local.search + local.hash,
  );
  return local_3 !== null && local_3 === local_2;
}
const local_4ce0e27a = "_checkbox_89kbo_1";
const local_ff172046 = "_native_89kbo_8";
const local_fb3b5bb4 = "_box_89kbo_15";
const local_4db35685 = "_text_89kbo_46";
const local_1e25a435 = {
  checkbox: local_4ce0e27a,
  native: local_ff172046,
  box: local_fb3b5bb4,
  text: local_4db35685,
};
function fn_6dd90d65({ isChecked: arg, onChange: arg_2, children: arg_3 }) {
  return imported_6("label", {
    class: local_1e25a435.checkbox,
    children: [
      imported_6("input", {
        class: local_1e25a435.native,
        type: "checkbox",
        checked: arg,
        onChange: (arg) => arg_2(arg.currentTarget.checked),
      }),
      imported_6("span", {
        class: local_1e25a435.box,
        "aria-hidden": "true",
        children: imported_6("svg", {
          viewBox: "0 0 16 16",
          width: "14",
          height: "14",
          children: imported_6("path", {
            d: "M3.5 8.5l3 3 6-7",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2.2",
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
          }),
        }),
      }),
      imported_6("span", {
        class: local_1e25a435.text,
        children: arg_3,
      }),
    ],
  });
}
const local_58c5d365 = "_skeleton_11aa8_1";
const local_c2837da0 = {
  skeleton: local_58c5d365,
};
const local_8f07c4e6 = ({ class: arg }) =>
  imported_6("span", {
    class: imported_15(local_c2837da0.skeleton, arg),
    "aria-hidden": "true",
  });
const local_2f758710 = {
  isOpen: false,
  reason: null,
  afterLogin: null,
  isLinkingPhone: false,
};
const local_d95e5548_2 = imported_21(local_2f758710);
const local_c3778431 = () => {
  const local = imported_61.get();
  return local.status === "user" && !local.user.phone;
};
function fn_57d1268e(arg, arg_2) {
  const local = imported_61.get();
  if (local.status === "loading") {
    const local = imported_61.subscribe(() => {
      if (imported_61.get().status !== "loading") {
        local();
        fn_57d1268e(arg, arg_2);
      }
    });
    return;
  }
  if (local.status === "user" && local.user.phone) {
    return arg();
  }
  local_d95e5548_2.set({
    isOpen: true,
    reason: arg_2,
    afterLogin: arg,
    isLinkingPhone: local_c3778431(),
  });
}
const local_332f5ebc = () =>
  local_d95e5548_2.set({
    ...local_2f758710,
    isOpen: true,
  });
const local_f426818b = () => local_d95e5548_2.set(local_2f758710);
const local_886b2738 = "awards-login-pending";
function fn_99f11acb() {
  const local = imported_61.get();
  if (local.status === "user") {
    imported_20(
      local.user.via === "phone"
        ? "Вы вошли"
        : `Вы вошли как ${local.user.name}`,
    );
  }
}
function fn_cf8a2188() {
  try {
    sessionStorage.setItem(local_886b2738, "1");
  } catch {}
}
function fn_e11be3e2() {
  try {
    if (!sessionStorage.getItem(local_886b2738)) {
      return;
    }
    sessionStorage.removeItem(local_886b2738);
  } catch {
    return;
  }
  if (local_c3778431()) {
    return local_d95e5548_2.set((arg) => ({
      ...arg,
      isOpen: true,
      isLinkingPhone: true,
    }));
  }
  fn_99f11acb();
}
function fn_f8d0a9a7() {
  const local = new URL(location.href);
  if (local.searchParams.get("login") === "failed") {
    local.searchParams.delete("login");
    history.replaceState(
      history.state,
      "",
      local.pathname + local.search + local.hash,
    );
    try {
      sessionStorage.removeItem(local_886b2738);
    } catch {}
    imported_20(
      "Не получилось войти через ИТД. Попробуйте ещё раз или войдите по номеру.",
      {
        tone: "error",
      },
    );
  }
}
function fn_7a5ca00d() {
  const { afterLogin: local } = local_d95e5548_2.get();
  if (local_c3778431()) {
    return local_d95e5548_2.set((arg) => ({
      ...arg,
      isLinkingPhone: true,
    }));
  }
  local_f426818b();
  if (local) {
    local();
  } else {
    fn_99f11acb();
  }
}
function fn_0d289eaf({ onClick: arg, isDisabled: arg_2 }) {
  const [local, local_2] = imported_14(false);
  return imported_6(imported_24, {
    size: "lg",
    fullWidth: true,
    isLoading: local,
    disabled: arg_2,
    onClick: async () => {
      local_2(true);
      try {
        await arg();
      } finally {
        local_2(false);
      }
    },
    children: [
      "Войти через ",
      imported_6(local_11cb3c7c, {
        height: 14,
      }),
    ],
  });
}
const local_7f1b49b3 = "_picks_1pvx5_1";
const local_6877cdcb = "_head_1pvx5_6";
const local_919b4dcd = "_title_1pvx5_13";
const local_4bb4bd4c = "_count_1pvx5_18";
const local_92ee307c = "_row_1pvx5_23";
const local_f3cebbf1 = "_stack_1pvx5_30";
const local_01b983e5 = "_face_1pvx5_35";
const local_1dc98474 = "_names_1pvx5_42";
const local_c18fc5cd = "_note_1pvx5_51";
const local_6a7b263d = {
  picks: local_7f1b49b3,
  head: local_6877cdcb,
  title: local_919b4dcd,
  count: local_4bb4bd4c,
  row: local_92ee307c,
  stack: local_f3cebbf1,
  face: local_01b983e5,
  names: local_1dc98474,
  note: local_c18fc5cd,
};
const local_f06debfc_17 = 5;
function fn_08e3e95f({ picks: arg, note: arg_2 }) {
  const local = arg.length;
  const local_2 = arg
    .slice(0, 2)
    .map((arg) => arg.name)
    .join(", ");
  return imported_6("section", {
    class: local_6a7b263d.picks,
    children: [
      imported_6("header", {
        class: local_6a7b263d.head,
        children: [
          imported_6("h3", {
            class: local_6a7b263d.title,
            children: "Ваш выбор",
          }),
          imported_6("span", {
            class: local_6a7b263d.count,
            children: [
              local,
              "./entry.js",
              imported_56(local, ["голос", "голоса", "голосов"]),
            ],
          }),
        ],
      }),
      imported_6("div", {
        class: local_6a7b263d.row,
        children: [
          imported_6("span", {
            class: local_6a7b263d.stack,
            "aria-hidden": "true",
            children: arg.slice(0, local_f06debfc_17).map((arg) =>
              imported_6(
                fn_7137b97e,
                {
                  src: arg.src,
                  name: arg.name,
                  isEmblem: arg.isEmblem,
                  size: 36,
                  class: local_6a7b263d.face,
                },
                arg.key,
              ),
            ),
          }),
          imported_6("p", {
            class: local_6a7b263d.names,
            children: local > 2 ? `${local_2} и ещё ${local - 2}` : local_2,
          }),
        ],
      }),
      imported_6("p", {
        class: local_6a7b263d.note,
        children: arg_2,
      }),
    ],
  });
}
const local_3ee75dd9 = "_choices_181xe_1";
const local_51ded9c0 = "_or_181xe_6";
const local_7260551c = "_lockup_181xe_12";
const local_433021f2 = "_wordmark_181xe_19";
const local_19aee777 = "_times_181xe_28";
const local_24c9ba9f = "_account_181xe_33";
const local_8ec17b5b = "_who_181xe_39";
const local_a591d142 = "_name_181xe_46";
const local_19c1ef11 = "_via_181xe_54";
const local_452ac17c = "_consent_181xe_72";
const local_3667a35b = "_error_181xe_78";
const local_614fc03c = "_loading_181xe_83";
const local_d7e9d8a9 = "_failed_181xe_88";
const local_36a986b9 = {
  choices: local_3ee75dd9,
  or: local_51ded9c0,
  lockup: local_7260551c,
  wordmark: local_433021f2,
  times: local_19aee777,
  account: local_24c9ba9f,
  who: local_8ec17b5b,
  name: local_a591d142,
  via: local_19c1ef11,
  switch: "_switch_181xe_59",
  consent: local_452ac17c,
  error: local_3667a35b,
  loading: local_614fc03c,
  failed: local_d7e9d8a9,
};
let local_0a9fda83_3 = null;
const local_09804d02 = () =>
  imported_68(
    () => import("./shared/steps-bdbc53123b664e.js"),
    local_df46cc27([0, 1, 2, 3, 4, 5, 6]),
  ).then((arg) => (local_0a9fda83_3 = arg));
const local_f06debfc_18 = 3000;
const local_4a9db2a6 =
  "С одного номера в каждой номинации один голос. Подтвердим его кодом и запомним, больше спрашивать не будем.";
function fn_c7d38f12() {
  let local;
  let local_2;
  const {
    isOpen: local_3,
    reason: local_4,
    isLinkingPhone: local_5,
  } = imported_7(local_d95e5548_2, (arg) => arg);
  const [local_6, local_7] = imported_14(null);
  const [local_8, local_9] = imported_14(null);
  const [local_10, local_11] = imported_14(false);
  const [local_12, local_13] = imported_14(null);
  const local_14 = imported_7(imported_61, (arg) => {
    if (arg.status === "user") {
      return arg.user;
    }
    return null;
  });
  const local_15 = local_14 !== null;
  const local_16 = imported_7(
    imported_55,
    (arg) => arg.status === "ready" && arg.award.settings.itdLogin,
  );
  const local_17 = imported_9(0);
  const [local_18, local_19] = imported_14(local_0a9fda83_3);
  const [local_20, local_21] = imported_14(false);
  imported_10(() => {
    const local = setTimeout(
      () => local_09804d02().then(local_19, () => {}),
      local_f06debfc_18,
    );
    return () => clearTimeout(local);
  }, []);
  imported_10(() => {
    if (local_3 && !local_18) {
      local_09804d02().then(local_19, () => local_21(true));
    }
  }, [local_3]);
  imported_10(() => {
    if (local_15) {
      fn_e11be3e2();
    }
  }, [local_15]);
  imported_10(() => {
    if (!local_3 || !local_6) {
      return;
    }
    const local = Math.max(
      0,
      Math.ceil((local_17.current - Date.now()) / 1000),
    );
    const local_2 =
      local_6.reverseCall &&
      local_6.reverseIssuedAt &&
      Date.now() <
        local_6.reverseIssuedAt + local_6.reverseCall.expiresIn * 1000;
    local_7(
      local > 0 || local_2
        ? {
            ...local_6,
            retryIn: local,
          }
        : null,
    );
  }, [local_3]);
  const local_22 = (arg) => {
    if (local_d95e5548_2.get().isOpen) {
      local_17.current = Date.now() + arg.retryIn * 1000;
      local_7(arg);
    }
  };
  const local_23 = () => {
    local_9(null);
    local_f426818b();
  };
  const local_24 = async () => {
    fn_cf8a2188();
    return location.assign(
      imported_64.itdLoginUrl(
        (local_4 == null ? undefined : local_4.returnTo) ?? location.pathname,
      ),
    );
  };
  const local_25 = async () => {
    try {
      await imported_51();
    } catch {
      return imported_20("Не получилось выйти. Попробуйте ещё раз.", {
        tone: "error",
      });
    }
    local_7(null);
    local_9(null);
    local_d95e5548_2.set((arg) => ({
      ...arg,
      isLinkingPhone: false,
    }));
  };
  const local_26 = imported_6(imported_19, {
    children: [
      imported_6(fn_6dd90d65, {
        isChecked: local_10,
        onChange: local_11,
        children: [
          "Принимаю ",
          imported_6("a", {
            href: "https://xn--d1ah4a.com/terms",
            target: "_blank",
            rel: "noopener noreferrer",
            children: "Пользовательское соглашение",
          }),
          " и подтверждаю, что ознакомлен с ",
          imported_6("a", {
            href: "https://xn--d1ah4a.com/privacy",
            target: "_blank",
            rel: "noopener noreferrer",
            children: "Политикой конфиденциальности",
          }),
        ],
      }),
      !local_10 &&
        imported_6("p", {
          class: local_36a986b9.consent,
          children: "Отметьте галочку, чтобы продолжить",
        }),
    ],
  });
  const local_27 = () => {
    local_7(null);
    local_9(null);
    fn_7a5ca00d();
  };
  return imported_6(fn_e3636dd6, {
    isOpen: local_3,
    onClose: local_23,
    isDismissable: false,
    title: local_6
      ? local_6.reverseOnly
        ? "Позвоните сами"
        : imported_63(local_6.delivery)
      : local_5
        ? "Остался номер телефона"
        : ((local_4 == null ? undefined : local_4.title) ?? "Вход"),
    description: local_6
      ? undefined
      : local_5
        ? local_4a9db2a6
        : local_4
          ? local_4.description
          : "Войдите с номера, с которого голосовали, и увидите свой выбор",
    tab: imported_6("span", {
      class: local_36a986b9.lockup,
      "aria-hidden": "true",
      children: [
        imported_6("img", {
          class: local_36a986b9.wordmark,
          src: imported_82,
          alt: "",
          width: 64,
          height: 15,
        }),
        imported_6("span", {
          class: local_36a986b9.times,
          children: "×",
        }),
        imported_6(local_11cb3c7c, {
          height: 19,
        }),
      ],
    }),
    children: local_18
      ? local_6
        ? imported_6(local_18.CodeStep, {
            flow: local_6,
            onResent: local_22,
            onBack: (arg) => {
              local_9({
                phone: local_6.phone,
                error: arg,
              });
              local_7(null);
            },
            onDone: local_27,
          })
        : local_5
          ? imported_6(imported_19, {
              children: [
                local_14 &&
                  imported_6("section", {
                    class: local_36a986b9.account,
                    children: [
                      imported_6(fn_7137b97e, {
                        src: local_14.avatar,
                        name: local_14.name,
                        size: 40,
                      }),
                      imported_6("span", {
                        class: local_36a986b9.who,
                        children: [
                          imported_6("span", {
                            class: local_36a986b9.name,
                            children: local_14.name,
                          }),
                          imported_6("span", {
                            class: local_36a986b9.via,
                            children: "Вы вошли через ИТД",
                          }),
                        ],
                      }),
                      imported_6("button", {
                        type: "button",
                        class: local_36a986b9.switch,
                        onClick: local_25,
                        children: "Другой аккаунт",
                      }),
                    ],
                  }),
                (local = local_4 == null ? undefined : local_4.picks) != null &&
                local.length
                  ? imported_6(fn_08e3e95f, {
                      picks: local_4.picks,
                      note: "Отправим, как только номер подтвердится",
                    })
                  : null,
                imported_6("div", {
                  class: local_36a986b9.choices,
                  children: imported_6(local_18.PhoneStep, {
                    onCodeSent: local_22,
                    isDisabled: false,
                    returned: local_8,
                  }),
                }),
              ],
            })
          : imported_6(imported_19, {
              children: [
                (local_2 = local_4 == null ? undefined : local_4.picks) !=
                  null && local_2.length
                  ? imported_6(fn_08e3e95f, {
                      picks: local_4.picks,
                      note: "Отправим сразу после входа, ничего не потеряется",
                    })
                  : null,
                imported_6("div", {
                  class: local_36a986b9.choices,
                  children: local_16
                    ? imported_6(imported_19, {
                        children: [
                          local_26,
                          imported_6(fn_0d289eaf, {
                            onClick: local_24,
                            isDisabled: !local_10,
                          }),
                          local_12 &&
                            imported_6("p", {
                              class: local_36a986b9.error,
                              role: "alert",
                              children: local_12,
                            }),
                          imported_6("p", {
                            class: local_36a986b9.or,
                            children: "или по номеру телефона",
                          }),
                          imported_6(local_18.PhoneStep, {
                            onCodeSent: local_22,
                            isDisabled: !local_10,
                            returned: local_8,
                          }),
                        ],
                      })
                    : imported_6(local_18.PhoneStep, {
                        onCodeSent: local_22,
                        isDisabled: !local_10,
                        returned: local_8,
                        children: local_26,
                      }),
                }),
              ],
            })
      : local_20
        ? imported_6("div", {
            class: local_36a986b9.failed,
            children: [
              imported_6("p", {
                class: local_36a986b9.error,
                role: "alert",
                children: "Не получилось загрузить вход. Обновите страницу.",
              }),
              imported_6(imported_24, {
                variant: "secondary",
                fullWidth: true,
                onClick: () => location.reload(),
                children: "Обновить страницу",
              }),
            ],
          })
        : imported_6(local_8f07c4e6, {
            class: local_36a986b9.loading,
          }),
  });
}
function fn_065c7a2e(arg) {
  const [local, local_2] = imported_14(() => scrollY > arg);
  imported_10(() => {
    const local = () => local_2(scrollY > arg);
    local();
    addEventListener("scroll", local, {
      passive: true,
    });
    return () => removeEventListener("scroll", local);
  }, [arg]);
  return local;
}
const local_2753dda1 = "_header_1eg3w_1";
const local_683cfc73 = "_inner_1eg3w_14";
const local_c082a719 = "_brand_1eg3w_53";
const local_da4709b8 = "_lockup_1eg3w_60";
const local_e18ed1d0 = "_wordmark_1eg3w_67";
const local_72aa512e = "_times_1eg3w_76";
const local_bf4ab01e = "_actions_1eg3w_87";
const local_12ebe3e0 = "_invite_1eg3w_93";
const local_2f33f821 = "_inviteLabel_1eg3w_104";
const local_fb222094 = "_skeleton_1eg3w_109";
const local_2999308a = "_signIn_1eg3w_115";
const local_2e002a0b = {
  header: local_2753dda1,
  inner: local_683cfc73,
  brand: local_c082a719,
  lockup: local_da4709b8,
  wordmark: local_e18ed1d0,
  times: local_72aa512e,
  actions: local_bf4ab01e,
  invite: local_12ebe3e0,
  inviteLabel: local_2f33f821,
  skeleton: local_fb222094,
  signIn: local_2999308a,
};
const local_f06debfc_19 = 24;
function fn_9e5bce36({
  title: arg,
  isOverHero: arg_2,
  canLogin: arg_3,
  onCalendar: arg_4,
}) {
  const local = imported_7(imported_61, (arg) => arg);
  const local_2 = fn_065c7a2e(local_f06debfc_19);
  return imported_6("header", {
    class: local_2e002a0b.header,
    "data-over-hero": (arg_2 && !local_2) || undefined,
    children: imported_6("div", {
      class: local_2e002a0b.inner,
      children: [
        imported_6("a", {
          href: imported_50("./site/index.html"),
          class: local_2e002a0b.brand,
          children: [
            imported_6("span", {
              class: local_2e002a0b.lockup,
              children: [
                imported_6("img", {
                  class: local_2e002a0b.wordmark,
                  src: imported_82,
                  alt: "YATZ",
                  width: 64,
                  height: 15,
                }),
                imported_6("span", {
                  class: local_2e002a0b.times,
                  "aria-hidden": "true",
                  children: "×",
                }),
                imported_6(local_11cb3c7c, {
                  height: 19,
                }),
              ],
            }),
            arg &&
              imported_6("span", {
                class: "sr-only",
                children: arg,
              }),
          ],
        }),
        imported_6("div", {
          class: local_2e002a0b.actions,
          children: [
            arg_4 &&
              imported_6(imported_24, {
                variant: "ghost",
                class: local_2e002a0b.invite,
                onClick: arg_4,
                "aria-label": "Календарь мемов",
                "data-tip": "Календарь мемов 2026",
                children: [
                  imported_6(imported_25, {
                    size: 18,
                    isHoverPlay: true,
                  }),
                  imported_6("span", {
                    class: local_2e002a0b.inviteLabel,
                    children: "Календарь мемов",
                  }),
                ],
              }),
            local.status === "loading" &&
              imported_6(local_8f07c4e6, {
                class: local_2e002a0b.skeleton,
              }),
            local.status === "guest" &&
              arg_3 &&
              imported_6("button", {
                type: "button",
                class: local_2e002a0b.signIn,
                onClick: local_332f5ebc,
                children: "Я уже голосовал",
              }),
            local.status === "user" &&
              imported_6(fn_27d68773, {
                user: local.user,
                onLogout: local_f9e86f20,
              }),
          ],
        }),
      ],
    }),
  });
}
function fn_2f24c0c4(arg, arg_2) {
  const [local, local_2] = imported_14(arg);
  imported_10(() => {
    const local = setTimeout(() => local_2(arg), arg_2);
    return () => clearTimeout(local);
  }, [arg, arg_2]);
  return local;
}
const local_f06debfc_20 = 2;
const local_f06debfc_21 = 3;
const local_f06debfc_22 = 600;
const local_1c755c80 = /^@[\w.-]{3,30}$/;
const local_a1e12a9e_2 = new Map();
function fn_b41e0f40(arg, arg_2, arg_3 = "channel") {
  const local = arg_2 ? arg.trim() : "";
  const local_2 = fn_2f24c0c4(local, 200);
  const [local_3, local_4] = imported_14("");
  const local_5 = local_3 !== "" && local_3 === local_2;
  const local_6 = `${arg_3}:${local_5 ? "deep" : "index"}:${local_2.toLowerCase()}`;
  const [local_7, local_8] = imported_14(null);
  const [local_9, local_10] = imported_14(0);
  const local_11 = imported_7(
    imported_55,
    (arg) =>
      arg.status !== "ready" || arg.award.settings.youtubeSearch !== false,
  );
  imported_10(() => {
    if (local_2.length < local_f06debfc_20) {
      return local_8(null);
    }
    const local = local_a1e12a9e_2.get(local_6);
    if (local) {
      return local_8({
        key: local_6,
        ...local,
      });
    }
    let local_2 = true;
    local_8((arg) => {
      if (arg === "error") {
        return null;
      }
      return arg;
    });
    imported_65
      .searchChannels(local_2, {
        deep: local_5,
        kind: arg_3,
      })
      .then((arg) => {
        if (!arg.isYouTubeMissed) {
          local_a1e12a9e_2.set(local_6, arg);
        }
        if (local_2) {
          local_8({
            key: local_6,
            ...arg,
          });
        }
      })
      .catch(() => local_2 && local_8("error"));
    return () => {
      local_2 = false;
    };
  }, [local_6, local_9]);
  const local_12 =
    local_7 !== null &&
    local_7 !== "error" &&
    local_7.key === local_6 &&
    local_2 === local;
  const local_13 = local_12 && local_7.isTooOld === true;
  const local_14 = local_12 ? local_7.channels : [];
  const local_15 =
    local_11 &&
    local_12 &&
    !local_5 &&
    local_14.length === 0 &&
    local_1c755c80.test(local);
  imported_10(() => {
    if (!local_15) {
      return;
    }
    const local = setTimeout(() => local_4(local), local_f06debfc_22);
    return () => clearTimeout(local);
  }, [local_15, local]);
  return {
    kind: arg_3,
    channels: local_14,
    isSearching:
      (local.length >= local_f06debfc_20 && local_7 !== "error" && !local_12) ||
      local_15,
    isError: local_7 === "error",
    isAskingYouTube: (local_5 && !local_12 && local_7 !== "error") || local_15,
    canAskYouTube:
      local_11 &&
      local_12 &&
      !local_5 &&
      !local_15 &&
      !local_13 &&
      local_14.length < 3 &&
      local.length >= local_f06debfc_21,
    isLink: /youtu\.?be|^@/i.test(local),
    isTooOld: local_13,
    isYouTubeMissed: local_12 && local_7.isYouTubeMissed === true,
    isAskedYouTube: local_12 && local_5,
    askYouTube: () => local_4(local),
    retry: () => local_10((arg) => arg + 1),
  };
}
const local_f06debfc_23 = 8;
function fn_676d659c(arg, { vote: arg_2, choice: arg_3, isOpen: arg_4 }) {
  const [local, local_2] = imported_14("");
  const local_3 = local_daf20e8e(arg);
  const local_4 = arg_4 && !arg_2;
  const { suggestion: local_5 } = fn_a90ad2fa(arg, arg_2, arg_3);
  const local_6 = fn_4398ebdc(arg, local);
  const local_7 = fn_b41e0f40(local, local_4, local_3);
  const local_8 = new Set([
    ...arg.nominees.flatMap((arg) => {
      if (arg.channel) {
        return [arg.channel.id];
      }
      return [];
    }),
    local_5 == null ? undefined : local_5.id,
  ]);
  const local_9 = local_7.channels
    .filter((arg) => !local_8.has(arg.id))
    .slice(0, local_f06debfc_23);
  const local_10 = imported_7(local_19d784d6, (arg) => arg);
  const local_11 = imported_7(imported_55, (arg) => {
    if (arg.status === "ready") {
      return arg.award.nominations;
    }
    return [];
  });
  const local_12 = new Set(
    local_11
      .filter((arg) => arg.kind === "channel" && arg.id !== arg.id)
      .map((arg) => arg.id),
  );
  const local_13 = imported_7(local_07e94bcf, (arg) =>
    fn_ba813239(local_10, arg, local_12),
  );
  const local_14 = new Set(
    local_3 === "channel" ? local_13.split("./entry.js") : [],
  );
  const local_15 =
    local.trim().length > 0 &&
    local_6.length === 0 &&
    local_9.length === 0 &&
    !local_7.isSearching;
  return {
    kind: local_3,
    query: local,
    setQuery: local_2,
    shown: local_6,
    extra: local_9,
    usedIds: local_14,
    canSuggest: local_4,
    isSearching: local_7.isSearching,
    isNothingFound: local_15,
    channelSearch: local_4 ? local_7 : null,
  };
}
const local_ae3dbe31 = "_ghost_1qice_1";
const local_d5bf18b1 = "_ghostMedia_1qice_7";
const local_1b58c458 = "_wide_1qice_13";
const local_332d5f9c = "_tall_1qice_17";
const local_92ffb474 = "_ghostLine_1qice_21";
const local_a1cb7d72 = {
  ghost: local_ae3dbe31,
  ghostMedia: local_d5bf18b1,
  wide: local_1b58c458,
  tall: local_332d5f9c,
  ghostLine: local_92ffb474,
};
const local_f06debfc_24 = 3;
function fn_c3b91e3f({
  nomination: arg,
  results: arg_2,
  vote: arg_3,
  choice: arg_4,
  isOpen: arg_5,
  shape: arg_6,
  search: arg_7,
  previous: arg_8,
}) {
  let local;
  const local_2 = fn_a90ad2fa(arg, arg_3, arg_4);
  const { votedId: local_3, suggestion: local_4 } = local_2;
  const local_5 = arg_3 ?? arg_4;
  const local_6 =
    (local_5 == null ? undefined : local_5.kind) === "suggestion"
      ? local_5.note
      : undefined;
  const {
    query: local_7,
    shown: local_8,
    extra: local_9,
    usedIds: local_10,
    isSearching: local_11,
  } = arg_7;
  const local_12 = arg_7.kind === "video";
  const local_13 = (arg) => {
    if (local_12) {
      return {
        cover: arg.avatar,
        meta: arg.handle,
        href: local_c8c6fc82(arg),
      };
    }
    return {
      avatar: {
        src: arg.avatar,
        name: arg.title,
      },
      meta: arg.handle,
      href: local_93a75f4b(arg),
    };
  };
  const local_14 =
    (arg_8 == null ? undefined : arg_8.vote.kind) === "nominee"
      ? arg_8.vote.nomineeId
      : undefined;
  const local_15 = local_3 ?? local_14;
  const local_16 =
    (arg_8 == null ? undefined : arg_8.vote.kind) === "suggestion" &&
    arg_8.vote.channel.id !== (local_4 == null ? undefined : local_4.id)
      ? arg_8.vote
      : undefined;
  const local_17 = !arg_5 && arg_2 !== null;
  const local_18 = (arg) => (arg_2 == null ? undefined : arg_2[arg]) ?? 0;
  const local_19 = local_17
    ? [...local_8].sort((arg, arg_2) => local_18(arg_2.id) - local_18(arg.id))
    : local_15
      ? [
          ...local_8.filter((arg) => arg.id === local_15),
          ...local_8.filter((arg) => arg.id !== local_15),
        ]
      : local_8;
  const local_20 = local_17
    ? (local = [...arg.nominees].sort(
        (arg, arg_2) => local_18(arg_2.id) - local_18(arg.id),
      )[0]) == null
      ? undefined
      : local.id
    : undefined;
  const local_21 = arg_2
    ? arg.nominees.reduce((arg, arg_2) => arg + local_18(arg_2.id), 0)
    : 0;
  const local_22 = !!(local_3 || local_4 || arg_4);
  const local_23 = (arg, arg_2) => {
    if (arg === local_3) {
      if (arg === local_20) {
        return "Ваш выбор лидирует";
      }
      return "Ваш голос";
    }
    if (arg_2) {
      return "Ваш выбор";
    }
    if (arg === local_14) {
      return "Прежний голос";
    }
    if (arg === local_20) {
      return "Лидер голосования";
    }
  };
  return imported_6(imported_19, {
    children: [
      !local_7 &&
        local_4 &&
        imported_6(fn_f0b865d4, {
          name: local_6 ?? local_4.title,
          ...local_13(local_4),
          meta: local_6 ? local_4.title : local_4.handle,
          isVideo: local_12,
          share: null,
          shape: arg_6,
          state: arg_3 ? "voted" : "chosen",
          label: arg_3 ? "Ваш голос" : "Ваш вариант",
          onClick: () => local_a8aabb99(arg.id),
        }),
      !local_7 &&
        local_16 &&
        arg_8 &&
        imported_6(fn_f0b865d4, {
          name: local_16.note ?? local_16.channel.title,
          ...local_13(local_16.channel),
          meta: local_16.note
            ? local_16.channel.title
            : local_16.channel.handle,
          isVideo: local_12,
          share: null,
          shape: arg_6,
          state: "idle",
          label: "Прежний голос",
          isMuted: local_22,
          onClick: arg_8.keep,
        }),
      local_19.map((arg) => {
        var local;
        var local_2;
        const local_3 = local_06e42364(local_2, arg.id, arg_5);
        return imported_6(
          fn_f0b865d4,
          {
            name: arg.name,
            meta:
              arg.host ??
              ((local = arg.channel) == null ? undefined : local.handle) ??
              null,
            cover: arg_6 === "square" ? undefined : arg.cover,
            shape: arg_6,
            avatar:
              arg.channel || arg.host
                ? {
                    src:
                      (local_2 = arg.channel) == null
                        ? undefined
                        : local_2.avatar,
                    name: arg.host ?? arg.name,
                  }
                : undefined,
            share: arg_2 ? local_290fba31(local_18(arg.id), local_21) : null,
            state: local_3,
            label: local_23(arg.id, local_3 === "chosen"),
            tip:
              local_3 && local_3 === "idle"
                ? "Переголосовать за этот вариант"
                : undefined,
            href:
              arg.channel && arg_7.kind !== "product"
                ? local_1396e184(arg.channel)
                : undefined,
            isVideo: arg.channel && local_c27b6b50(arg.channel),
            isMuted: local_22 && local_3 === "idle",
            onClick: () => {
              if (arg.id === local_14 && arg_8) {
                return arg_8.keep();
              }
              return fn_500615b2(arg.id, {
                kind: "nominee",
                nomineeId: arg.id,
              });
            },
          },
          arg.id,
        );
      }),
      local_11 &&
        Array.from(
          {
            length: local_f06debfc_24,
          },
          (arg, arg_2) =>
            imported_6(
              "div",
              {
                class: local_a1cb7d72.ghost,
                "aria-hidden": "true",
                children: [
                  imported_6(local_8f07c4e6, {
                    class: imported_15(
                      local_a1cb7d72.ghostMedia,
                      local_a1cb7d72[arg_6],
                    ),
                  }),
                  imported_6(local_8f07c4e6, {
                    class: local_a1cb7d72.ghostLine,
                  }),
                ],
              },
              `skeleton-${arg_2}`,
            ),
        ),
      local_9.map((arg) =>
        imported_6(
          fn_f0b865d4,
          {
            name: arg.title,
            ...local_13(arg),
            href: undefined,
            hint: local_12 ? undefined : arg.handle,
            share: null,
            shape: arg_6,
            state: local_10.has(arg.id) ? "locked" : "idle",
            isMuted: local_22,
            label: local_10.has(arg.id) ? "Уже в другой номинации" : undefined,
            tip: local_10.has(arg.id)
              ? "Этот канал вы уже предложили в другой номинации"
              : undefined,
            onClick: () => {
              fn_500615b2(arg.id, {
                kind: "suggestion",
                channel: arg,
              });
            },
          },
          arg.id,
        ),
      ),
    ],
  });
}
const local_0238abb9 = {
  channel: {
    action: "Свой блогер",
    actionHint: "Найти канал",
    describe: (arg) =>
      `Номинация «${arg}». Найдите канал по названию, @нику или ссылке.`,
    field: "Название канала, @ник или ссылка",
    inlineField: "Название канала или ссылка",
    fieldLabel: "Найти канал",
    promptTitle: "Нет блогера, за которого хотите проголосовать?",
    promptText: "Нажмите и впишите название канала или ссылку",
    empty: "Список составляют зрители: предложите канал",
    notFound: "Никого не нашли. Попробуйте написать иначе или вставьте @ник.",
    notOnYouTube:
      "На YouTube тоже не нашли. Проверьте название или вставьте ссылку на канал.",
    youtubeMissed:
      "Поиск по YouTube сейчас недоступен. Вставьте ссылку на канал, так найдём сразу.",
    linkNotFound:
      "По этой ссылке канал не нашёлся. Проверьте её или найдите канал по названию.",
  },
  video: {
    action: "Своё видео",
    actionHint: "Ссылка на YouTube",
    describe: (arg) =>
      `Номинация «${arg}». Вставьте ссылку на ролик с YouTube, вышедший в 2026 году.`,
    field: "Ссылка на ролик с YouTube",
    inlineField: "Ссылка на видео или название",
    fieldLabel: "Найти видео",
    promptTitle: "Нет видео, за которое хотите проголосовать?",
    promptText: "Нажмите и вставьте ссылку на ролик 2026 года с YouTube",
    empty: "Список составляют зрители: предложите видео",
    notFound:
      "Такого ролика ещё не предлагали. Вставьте ссылку на него с YouTube.",
    notOnYouTube:
      "На YouTube тоже не нашли. Проверьте название или вставьте ссылку на ролик.",
    youtubeMissed:
      "Поиск по YouTube сейчас недоступен. Вставьте ссылку на ролик, так найдём сразу.",
    linkNotFound:
      "По этой ссылке ролик не нашёлся. Проверьте, что он открыт для всех.",
  },
  product: {
    action: "Свой бренд",
    actionHint: "Найти блогера",
    describe: (arg) =>
      `Номинация «${arg}». Найдите блогера, чей это бренд, и напишите его название.`,
    field: "Канал блогера, @ник или ссылка",
    inlineField: "Канал блогера или ссылка",
    fieldLabel: "Найти блогера",
    promptTitle: "Нет бренда, за который хотите проголосовать?",
    promptText: "Найдите блогера и напишите название его бренда",
    empty: "Список составляют зрители: предложите бренд",
    notFound:
      "Никого не нашли. Попробуйте написать иначе или вставьте @ник блогера.",
    notOnYouTube:
      "На YouTube тоже не нашли. Проверьте название или вставьте ссылку на канал блогера.",
    youtubeMissed:
      "Поиск по YouTube сейчас недоступен. Вставьте ссылку на канал блогера, так найдём сразу.",
    linkNotFound:
      "По этой ссылке канал не нашёлся. Проверьте её или найдите блогера по названию.",
  },
};
function fn_22155229(arg, arg_2 = false) {
  if (!arg) {
    if (arg_2) {
      return "Среди номинантов такого нет, а после голоса своего варианта уже не добавить.";
    }
    return "Среди номинантов такого нет. Попробуйте написать иначе.";
  }
  if (arg.isError) {
    return "Поиск сейчас не отвечает.";
  }
  const local = local_0238abb9[arg.kind];
  if (arg.isTooOld) {
    return "Этот ролик вышел раньше 2026 года, а в премии участвуют только видео этого года.";
  }
  if (arg.isYouTubeMissed) {
    return local.youtubeMissed;
  }
  if (arg.isLink) {
    return local.linkNotFound;
  }
  if (arg.isAskedYouTube) {
    return local.notOnYouTube;
  }
  return local.notFound;
}
function fn_bcc4f5a4({ search: arg, isVoted: arg_2, class: arg_3 }) {
  return imported_6("div", {
    class: arg_3,
    children: [
      imported_6("p", {
        children: fn_22155229(arg, arg_2),
      }),
      (arg == null ? undefined : arg.isError) &&
        imported_6(imported_24, {
          variant: "secondary",
          onClick: arg.retry,
          children: "Ещё раз",
        }),
      (arg == null ? undefined : arg.canAskYouTube) &&
        imported_6(imported_24, {
          variant: "secondary",
          onClick: arg.askYouTube,
          children: [
            imported_6("span", {
              "aria-hidden": "true",
              children: imported_6(local_df871c51, {
                height: 14,
              }),
            }),
            "Поискать на YouTube",
          ],
        }),
    ],
  });
}
const local_33f0f40d = "_finder_1ke5k_1";
const local_28143667 = "_ghosts_1ke5k_7";
const local_e5c5fd31 = "_ghost_1ke5k_7";
const local_cf400cdb = "_asking_1ke5k_17";
const local_50e7928c = "_list_1ke5k_23";
const local_6dd79e2e = "_row_1ke5k_29";
const local_2782d58e = "_who_1ke5k_47";
const local_03c173fc = "_name_1ke5k_54";
const local_64149176 = "_meta_1ke5k_63";
const local_ad79d2f0 = "_empty_1ke5k_67";
const local_3bb0bdd5 = "_ask_1ke5k_17";
const local_8b050694 = {
  finder: local_33f0f40d,
  ghosts: local_28143667,
  ghost: local_e5c5fd31,
  asking: local_cf400cdb,
  list: local_50e7928c,
  row: local_6dd79e2e,
  who: local_2782d58e,
  name: local_03c173fc,
  meta: local_64149176,
  empty: local_ad79d2f0,
  ask: local_3bb0bdd5,
};
function fn_fd3c6d91({ isYouTube: arg }) {
  return imported_6("div", {
    class: local_8b050694.ghosts,
    role: "status",
    children: [
      arg &&
        imported_6("p", {
          class: local_8b050694.asking,
          children: "Ищем на YouTube…",
        }),
      [0, 1, 2].map((arg) =>
        imported_6(
          local_8f07c4e6,
          {
            class: local_8b050694.ghost,
          },
          arg,
        ),
      ),
    ],
  });
}
const local_f06debfc_25 = 6;
function fn_d9b62f58({ award: arg, onPick: arg_2, isAutoFocus: arg_3 }) {
  const [local, local_2] = imported_14("");
  const local_3 = fn_96b3e092(arg);
  const local_4 = (arg) => local_8e4a05e0(arg.nominations, arg);
  const local_5 = local.trim().length > 0;
  const local_6 = local_5
    ? local_3.filter(
        (arg) =>
          imported_48(arg.title, local) ||
          imported_48(local_4(arg), local) ||
          imported_48(arg.handle, local),
      )
    : [];
  const local_7 = fn_b41e0f40(local, local_6.length < local_f06debfc_25);
  const local_8 = local_5
    ? [
        ...local_6,
        ...local_7.channels.filter(
          (arg) => !local_6.some((arg) => local_1578a650(arg, arg.handle)),
        ),
      ].slice(0, local_f06debfc_25)
    : [];
  const local_9 =
    local.trim().length >= 2 && !local_7.isSearching && local_8.length === 0;
  const local_10 = local_5 && local_7.canAskYouTube && local_6.length < 3;
  return imported_6("div", {
    class: local_8b050694.finder,
    onKeyDown: (arg) => {
      if (arg.key !== "ArrowDown" && arg.key !== "ArrowUp") {
        return;
      }
      const local = [...arg.currentTarget.querySelectorAll("input, li button")];
      const local_2 =
        local[
          local.indexOf(document.activeElement) +
            (arg.key === "ArrowDown" ? 1 : -1)
        ];
      if (local_2) {
        arg.preventDefault();
        local_2.focus();
      }
    },
    children: [
      imported_6("form", {
        role: "search",
        onSubmit: (arg) => {
          arg.preventDefault();
          if (local_8[0]) {
            arg_2(local_8[0]);
          }
        },
        children: imported_6(imported_66, {
          value: local,
          onChange: local_2,
          placeholder: "Название канала или @ник",
          label: "Найти канал",
          isAutoFocus: arg_3,
        }),
      }),
      local_8.length > 0 &&
        imported_6("ul", {
          class: local_8b050694.list,
          children: local_8.map((arg) =>
            imported_6(
              "li",
              {
                children: imported_6("button", {
                  type: "button",
                  class: local_8b050694.row,
                  onClick: () => arg_2(arg),
                  children: [
                    imported_6(fn_7137b97e, {
                      src: arg.avatar,
                      name: local_4(arg),
                      size: 40,
                    }),
                    imported_6("span", {
                      class: local_8b050694.who,
                      children: [
                        imported_6("span", {
                          class: local_8b050694.name,
                          children: local_4(arg),
                        }),
                        imported_6("span", {
                          class: local_8b050694.meta,
                          children: arg.handle,
                        }),
                      ],
                    }),
                    imported_6(imported_26, {
                      size: 20,
                    }),
                  ],
                }),
              },
              arg.id,
            ),
          ),
        }),
      local_7.isSearching &&
        local_5 &&
        imported_6(fn_fd3c6d91, {
          isYouTube: local_7.isAskingYouTube,
        }),
      local_9
        ? imported_6(fn_bcc4f5a4, {
            search: local_7,
            class: local_8b050694.empty,
          })
        : local_10 &&
          imported_6(imported_24, {
            variant: "secondary",
            class: local_8b050694.ask,
            onClick: local_7.askYouTube,
            children: "Нет нужного? Поискать на YouTube",
          }),
    ],
  });
}
const local_59e60799 = "_form_nqubr_1";
const local_9c46e5b2 = "_blogger_nqubr_6";
const local_1369d420 = "_who_nqubr_12";
const local_df65a73d = "_name_nqubr_18";
const local_39fd0513 = "_meta_nqubr_25";
const local_bbcb48d1 = "_change_nqubr_33";
const local_50d4cd8c = "_field_nqubr_50";
const local_35b1bd7e = "_label_nqubr_55";
const local_89edefe5 = "_input_nqubr_60";
const local_138f8c31 = {
  form: local_59e60799,
  blogger: local_9c46e5b2,
  who: local_1369d420,
  name: local_df65a73d,
  meta: local_39fd0513,
  change: local_bbcb48d1,
  field: local_50d4cd8c,
  label: local_35b1bd7e,
  input: local_89edefe5,
};
const local_f06debfc_26 = 60;
function fn_8381e6b3({ channel: arg, onBack: arg_2, onDone: arg_3 }) {
  const [local, local_2] = imported_14("");
  const local_3 = imported_16();
  return imported_6("form", {
    class: local_138f8c31.form,
    onSubmit: (arg) => {
      arg.preventDefault();
      arg_3(local.trim() || undefined);
    },
    children: [
      imported_6("div", {
        class: local_138f8c31.blogger,
        children: [
          imported_6(fn_7137b97e, {
            src: arg.avatar,
            name: arg.title,
            size: 40,
          }),
          imported_6("span", {
            class: local_138f8c31.who,
            children: [
              imported_6("span", {
                class: local_138f8c31.name,
                children: arg.title,
              }),
              imported_6("span", {
                class: local_138f8c31.meta,
                children: arg.handle,
              }),
            ],
          }),
          imported_6("button", {
            type: "button",
            class: local_138f8c31.change,
            onClick: arg_2,
            children: "Другой блогер",
          }),
        ],
      }),
      imported_6("div", {
        class: local_138f8c31.field,
        children: [
          imported_6("label", {
            class: local_138f8c31.label,
            for: local_3,
            children: "Как называется бренд",
          }),
          imported_6("input", {
            id: local_3,
            class: local_138f8c31.input,
            value: local,
            maxLength: local_f06debfc_26,
            placeholder: "Название бренда или продукта",
            autoComplete: "off",
            onInput: (arg) => local_2(arg.currentTarget.value),
            autoFocus: true,
          }),
        ],
      }),
      imported_6(imported_24, {
        type: "submit",
        size: "lg",
        fullWidth: true,
        children: "Предложить",
      }),
    ],
  });
}
const local_4c32c291 = "_thumb_2ojcv_1";
const local_c2837da0_2 = {
  thumb: local_4c32c291,
};
function fn_750919b0({
  nomination: arg,
  isDialogOpen: arg_2,
  onClose: arg_3,
  ...arg_4
}) {
  const local = local_0238abb9[local_daf20e8e(arg)];
  return imported_6(fn_e3636dd6, {
    isOpen: arg_2,
    onClose: arg_3,
    title: local.action,
    description: local.describe(arg.title),
    children: imported_6(
      fn_d8fd28a2,
      {
        nomination: arg,
        onPicked: arg_3,
        ...arg_4,
      },
      String(arg_2),
    ),
  });
}
function fn_d8fd28a2({
  nomination: arg,
  vote: arg_2,
  choice: arg_3,
  isOpen: arg_4,
  onPicked: arg_5,
  onChannel: arg_6,
}) {
  let local;
  const local_2 = fn_676d659c(arg, {
    vote: arg_2,
    choice: arg_3,
    isOpen: arg_4,
  });
  const {
    query: local_3,
    setQuery: local_4,
    extra: local_5,
    usedIds: local_6,
    isSearching: local_7,
    isNothingFound: local_8,
  } = local_2;
  const local_9 = local_2.kind === "video";
  const local_10 = local_0238abb9[local_2.kind];
  const local_11 = local_3.trim() ? local_2.shown : [];
  const [local_12, local_13] = imported_14(null);
  const local_14 = (arg) => {
    fn_500615b2(arg.id, arg);
    arg_5();
  };
  const local_15 = (arg) => {
    if (arg.kind !== "suggestion") {
      return local_14(arg);
    }
    if (arg_6) {
      return (arg_6(arg.channel), arg_5());
    }
    if (local_2.kind === "product") {
      return local_13(arg.channel);
    }
    return local_14(arg);
  };
  if (local_12) {
    return imported_6(fn_8381e6b3, {
      channel: local_12,
      onBack: () => local_13(null),
      onDone: (arg) =>
        local_14({
          kind: "suggestion",
          channel: local_12,
          ...(arg
            ? {
                note: arg,
              }
            : {}),
        }),
    });
  }
  return imported_6("div", {
    class: local_8b050694.finder,
    children: [
      imported_6("form", {
        role: "search",
        onSubmit: (arg) => arg.preventDefault(),
        children: imported_6(imported_66, {
          value: local_3,
          onChange: local_4,
          placeholder: local_10.field,
          label: local_10.fieldLabel,
          isAutoFocus: true,
        }),
      }),
      (local_11.length > 0 || local_5.length > 0) &&
        imported_6("ul", {
          class: local_8b050694.list,
          children: [
            local_11.map((arg) => {
              var local;
              return imported_6(
                "li",
                {
                  children: imported_6("button", {
                    type: "button",
                    class: local_8b050694.row,
                    onClick: () =>
                      local_15({
                        kind: "nominee",
                        nomineeId: arg.id,
                      }),
                    children: [
                      imported_6(fn_7137b97e, {
                        src:
                          (local = arg.channel) == null
                            ? undefined
                            : local.avatar,
                        name: arg.name,
                        size: 40,
                      }),
                      imported_6("span", {
                        class: local_8b050694.who,
                        children: [
                          imported_6("span", {
                            class: local_8b050694.name,
                            children: arg.name,
                          }),
                          imported_6("span", {
                            class: local_8b050694.meta,
                            children: "Уже в номинантах",
                          }),
                        ],
                      }),
                      imported_6(imported_26, {
                        size: 20,
                      }),
                    ],
                  }),
                },
                arg.id,
              );
            }),
            local_5.map((arg) => {
              const local = local_6.has(arg.id);
              return imported_6(
                "li",
                {
                  children: imported_6("button", {
                    type: "button",
                    class: local_8b050694.row,
                    disabled: local,
                    onClick: () =>
                      local_15({
                        kind: "suggestion",
                        channel: arg,
                      }),
                    children: [
                      local_9
                        ? imported_6("img", {
                            loading: "lazy",
                            class: local_c2837da0_2.thumb,
                            src: imported_80(arg.avatar, 256),
                            onError: imported_81(arg.avatar),
                            alt: "",
                          })
                        : imported_6(fn_7137b97e, {
                            src: arg.avatar,
                            name: arg.title,
                            size: 40,
                          }),
                      imported_6("span", {
                        class: local_8b050694.who,
                        children: [
                          imported_6("span", {
                            class: local_8b050694.name,
                            children: arg.title,
                          }),
                          imported_6("span", {
                            class: local_8b050694.meta,
                            children: local
                              ? "Уже предложен в другой номинации"
                              : arg.handle,
                          }),
                        ],
                      }),
                      !local &&
                        imported_6(imported_26, {
                          size: 20,
                        }),
                    ],
                  }),
                },
                arg.id,
              );
            }),
          ],
        }),
      local_7 &&
        imported_6(fn_fd3c6d91, {
          isYouTube:
            ((local = local_2.channelSearch) == null
              ? undefined
              : local.isAskingYouTube) === true,
        }),
      local_8 &&
        imported_6(fn_bcc4f5a4, {
          search: local_2.channelSearch,
          class: local_8b050694.empty,
        }),
    ],
  });
}
function fn_c8701640(arg, arg_2) {
  const local = fn_2f24c0c4(arg_2.trim(), 250);
  const [local_2, local_3] = imported_14([]);
  imported_10(() => {
    if (local.length === 1) {
      local_3([]);
      return;
    }
    let local = true;
    imported_65.nominationNames(arg, local).then(
      (arg) => local && local_3(arg),
      () => local && local_3([]),
    );
    return () => {
      local = false;
    };
  }, [arg, local]);
  return local_2;
}
const local_db788574 = "_plaque_8pyur_1";
const local_afb631da = "_label_8pyur_8";
const local_78fe5274 = "_hint_8pyur_13";
const local_c9ab4678 = "_title_8pyur_20";
const local_98bb811a = "_names_8pyur_58";
const local_e5d478d1 = "_list_8pyur_64";
const local_2f5c655b = "_name_8pyur_58";
const local_f4943b65 = {
  plaque: local_db788574,
  label: local_afb631da,
  hint: local_78fe5274,
  title: local_c9ab4678,
  names: local_98bb811a,
  list: local_e5d478d1,
  name: local_2f5c655b,
};
const local_f06debfc_27 = 2;
const local_f06debfc_28 = 60;
const local_4a6d36fe = (arg) => arg.trim().replace(/\s+/g, "./entry.js");
function fn_f815283a({
  nomination: arg,
  vote: arg_2,
  choice: arg_3,
  isOpen: arg_4,
  previous: arg_5,
}) {
  const local = (arg) => {
    if (
      (arg == null ? undefined : arg.kind) === "name" ||
      (arg == null ? undefined : arg.kind) === "suggestion"
    ) {
      return arg.note;
    }
  };
  const local_2 = local(arg_2) ?? local(arg_3) ?? "";
  const [local_3, local_4] = imported_14(local_2);
  const local_5 = imported_16();
  imported_10(() => {
    const local = local(arg_5);
    if (local && !arg_3) {
      local_4(local);
    }
  }, [arg_5]);
  const local_6 = !!arg_2 || !arg_4;
  const local_7 = fn_c8701640(arg.id, local_6 ? "" : local_3)
    .filter(
      (arg) => arg.toLowerCase() !== local_4a6d36fe(local_3).toLowerCase(),
    )
    .slice(0, 6);
  const local_8 = (arg) => {
    local_4(arg);
    const local = local_4a6d36fe(arg);
    if (local.length >= local_f06debfc_27) {
      fn_500615b2(arg.id, {
        kind: "name",
        note: local,
      });
    } else if (arg_3) {
      local_a8aabb99(arg.id);
    }
  };
  return imported_6("div", {
    class: local_f4943b65.plaque,
    children: [
      imported_6("label", {
        class: local_f4943b65.label,
        for: local_5,
        children: "Ваша номинация",
      }),
      local_6
        ? imported_6("p", {
            class: local_f4943b65.title,
            children: imported_67(local_2),
          })
        : imported_6("input", {
            id: local_5,
            class: local_f4943b65.title,
            value: local_3,
            maxLength: local_f06debfc_28,
            placeholder: "Придумайте название",
            autoComplete: "off",
            enterKeyHint: "done",
            onInput: (arg) => local_8(arg.currentTarget.value),
          }),
      !local_6 &&
        local_7.length > 0 &&
        imported_6("div", {
          class: local_f4943b65.names,
          children: [
            imported_6("span", {
              class: local_f4943b65.hint,
              children: local_4a6d36fe(local_3)
                ? "Похожие уже придумали"
                : "Часто предлагают",
            }),
            imported_6("ul", {
              class: local_f4943b65.list,
              children: local_7.map((arg) =>
                imported_6(
                  "li",
                  {
                    children: imported_6("button", {
                      type: "button",
                      class: local_f4943b65.name,
                      onClick: () => local_8(arg),
                      children: arg,
                    }),
                  },
                  arg,
                ),
              ),
            }),
          ],
        }),
      !local_6 &&
        imported_6("p", {
          class: local_f4943b65.hint,
          children:
            "Название увидят другие, только если его придумают несколько человек",
        }),
    ],
  });
}
const local_edd8fd70 = () =>
  imported_68(
    () => import("./shared/pictures.js"),
    local_df46cc27([7, 8, 9, 10]),
  );
const local_4519de12 = (arg) =>
  local_edd8fd70().then((arg) => arg.qrPicture(arg));
const local_4519de12_2 = (arg) =>
  local_edd8fd70().then((arg) => arg.storyPicture(arg));
function fn_1d91ef3e(arg, arg_2, arg_3) {
  const [local, local_2] = imported_14(null);
  imported_10(() => {
    if (!arg) {
      return;
    }
    let local = "";
    let local_2 = true;
    local_2(null);
    arg_3()
      .then((arg) => {
        if (local_2) {
          local = URL.createObjectURL(arg);
          local_2({
            blob: arg,
            src: local,
          });
        }
      })
      .catch(() => local_2 && local_2(null));
    return () => {
      local_2 = false;
      if (local) {
        URL.revokeObjectURL(local);
      }
    };
  }, [arg, arg_2]);
  return local;
}
function fn_43aa6c84({
  isOpen: arg,
  onClose: arg_2,
  channel: arg_3,
  awardTitle: arg_4,
  targets: arg_5,
  allLabel: arg_6,
  allTitles: arg_7,
  baseUrl: arg_8,
  initialId: arg_9,
  onBack: arg_10,
}) {
  const [local, local_2] = imported_14(arg_9);
  const local_3 = arg_5.find((arg) => arg.id === local);
  const local_4 = local_3 ? `${arg_8}?n=${local_3.id}` : arg_8;
  const local_5 = [
    arg_3.handle.replace(/^@/, ""),
    local_3 == null ? undefined : local_3.id,
  ]
    .filter(Boolean)
    .join("-");
  const local_6 = fn_1d91ef3e(arg, `${arg_3.id} ${local_4}`, () =>
    local_4519de12_2({
      channel: arg_3,
      awardTitle: arg_4,
      nominations: local_3 ? [local_3.title] : arg_7,
      url: local_4,
    }),
  );
  const local_7 = fn_1d91ef3e(arg, local_4, () => local_4519de12(local_4));
  return imported_6(fn_e3636dd6, {
    isOpen: arg,
    onClose: arg_2,
    onBack: arg_10,
    title: "Позвать голосовать",
    description: imported_6(imported_19, {
      children: [
        imported_6("b", {
          class: imported_69.name,
          children: arg_3.title,
        }),
        " Ссылка откроет выбранную номинацию.",
      ],
    }),
    tab: imported_6(fn_7137b97e, {
      src: arg_3.avatar,
      name: arg_3.title,
      size: 40,
    }),
    children: [
      imported_6("section", {
        class: imported_69.link,
        children: [
          imported_6("div", {
            class: imported_69.targets,
            role: "radiogroup",
            "aria-label": "Куда ведёт ссылка",
            children: [
              {
                id: undefined,
                title: arg_6,
              },
              ...arg_5,
            ].map((arg) =>
              imported_6(
                "button",
                {
                  type: "button",
                  role: "radio",
                  "aria-checked": arg.id === local,
                  class: imported_69.target,
                  onClick: () => local_2(arg.id),
                  children: arg.title,
                },
                arg.id ?? "all",
              ),
            ),
          }),
          imported_6(imported_70, {
            url: local_4,
            title: `Голосуйте за ${arg_3.title}`,
          }),
        ],
      }),
      imported_6("section", {
        class: imported_69.pictures,
        children: [
          imported_6("figure", {
            class: imported_69.picture,
            children: [
              imported_6("div", {
                class: imported_69.preview,
                children: local_6
                  ? imported_6("img", {
                      src: local_6.src,
                      alt: "",
                      class: imported_69.story,
                    })
                  : imported_6("span", {
                      class: imported_69.story,
                      "aria-busy": "true",
                    }),
              }),
              imported_6("figcaption", {
                class: imported_69.caption,
                children: "Для сторис",
              }),
              imported_6(imported_24, {
                variant: "secondary",
                fullWidth: true,
                disabled: !local_6,
                onClick: () =>
                  local_6 &&
                  imported_71(local_6.blob, `${local_5}-stories.png`),
                children: [
                  imported_6(imported_27, {
                    size: 18,
                  }),
                  "Скачать",
                ],
              }),
            ],
          }),
          imported_6("figure", {
            class: imported_69.picture,
            children: [
              imported_6("div", {
                class: imported_69.preview,
                children: local_7
                  ? imported_6("img", {
                      src: local_7.src,
                      alt: "QR-код ссылки",
                      class: imported_69.qr,
                    })
                  : imported_6("span", {
                      class: imported_69.qr,
                      "aria-busy": "true",
                    }),
              }),
              imported_6("figcaption", {
                class: imported_69.caption,
                children: "QR для стрима",
              }),
              imported_6(imported_24, {
                variant: "secondary",
                fullWidth: true,
                disabled: !local_7,
                onClick: () =>
                  local_7 && imported_71(local_7.blob, `${local_5}-qr.png`),
                children: [
                  imported_6(imported_27, {
                    size: 18,
                  }),
                  "Скачать",
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function fn_6214a044(arg, arg_2) {
  const local = fn_ee7d4b9d(arg.nominations, arg_2.handle);
  const local_2 = local.length > 0;
  const local_3 = local_2
    ? [
        ...new Map(
          local.map((arg) => [
            arg.nomination.id,
            {
              id: arg.nomination.id,
              title: arg.nomination.title,
            },
          ]),
        ).values(),
      ]
    : arg.nominations
        .filter(local_ba0e943e)
        .map(({ id: arg, title: arg_2 }) => ({
          id: arg,
          title: arg_2,
        }));
  return {
    channel: {
      ...arg_2,
      title: local_8e4a05e0(arg.nominations, arg_2),
    },
    awardTitle: arg.settings.title,
    targets: local_3,
    allLabel: local_2 ? "Все номинации канала" : "Без номинации",
    allTitles: local_2 ? local_3.map((arg) => arg.title) : [],
    baseUrl: `${location.origin}${local_bc6cecb9(arg_2)}`,
  };
}
const local_09555abf = "_link_eww6v_1";
const local_50dd9449 = "_channels_eww6v_6";
const local_40c19b0f = "_heading_eww6v_12";
const local_1019f609 = {
  link: local_09555abf,
  channels: local_50dd9449,
  heading: local_40c19b0f,
};
function fn_4d21e664({ award: arg, isOpen: arg_2, onClose: arg_3 }) {
  const [local, local_2] = imported_14(null);
  const local_3 = location.origin + imported_50("./site/index.html");
  const local_4 = () => {
    local_2(null);
    arg_3();
  };
  return imported_6(imported_19, {
    children: [
      imported_6(fn_e3636dd6, {
        isOpen: arg_2 && !local,
        onClose: arg_3,
        title: "Позвать голосовать",
        description:
          "Отправьте ссылку на премию. Или найдите канал: ссылка сразу откроет его номинации.",
        children: [
          imported_6("section", {
            class: local_1019f609.link,
            children: imported_6(imported_70, {
              url: local_3,
              title: arg.settings.title,
              children: imported_6(imported_24, {
                size: "lg",
                variant: "secondary",
                isIcon: true,
                onClick: () =>
                  local_4519de12(local_3).then((arg) =>
                    imported_71(arg, "award-qr.png"),
                  ),
                "aria-label": "Скачать QR-код",
                "data-tip": "Скачать QR-код",
                children: imported_6(imported_28, {
                  size: 20,
                }),
              }),
            }),
          }),
          imported_6("section", {
            class: local_1019f609.channels,
            children: [
              imported_6("h3", {
                class: local_1019f609.heading,
                children: "Позвать голосовать за канал",
              }),
              imported_6(fn_d9b62f58, {
                award: arg,
                onPick: local_2,
              }),
            ],
          }),
        ],
      }),
      local &&
        imported_6(
          fn_43aa6c84,
          {
            isOpen: true,
            onClose: local_4,
            onBack: () => local_2(null),
            ...fn_6214a044(arg, local),
          },
          local.id,
        ),
    ],
  });
}
const local_0cd6f1d4_2 = imported_21(false);
const local_dcbdbd28 = () => local_0cd6f1d4_2.set(true);
const local_384e502f = () => local_0cd6f1d4_2.set(false);
const local_555d47f5 = () =>
  imported_68(
    () => import("./routes/meme-calendar.js").then((arg) => arg.b),
    local_df46cc27([11, 1, 2, 10, 12, 13, 4, 14]),
  );
const local_1534205e = imported_30(() =>
  local_555d47f5().then((arg) => ({
    default: arg.MemeCalendar,
  })),
);
function fn_1635b5da() {
  const local = imported_7(imported_72, (arg) => arg);
  const [local_2, local_3] = imported_14(local);
  imported_10(() => {
    if (local) {
      local_3(true);
    }
  }, [local]);
  imported_10(() => {
    const local = setTimeout(() => local_555d47f5().catch(() => {}), 4000);
    return () => clearTimeout(local);
  }, []);
  if (local_2) {
    return imported_6(imported_29, {
      fallback: null,
      children: imported_6(local_1534205e, {}),
    });
  }
  return null;
}
const local_cfa7270e = "_state_tq9bf_1";
const local_233cb404 = "_icon_tq9bf_62";
const local_a79136bf = "_title_tq9bf_67";
const local_e2971d44 = "_text_tq9bf_75";
const local_075148dd = {
  state: local_cfa7270e,
  icon: local_233cb404,
  title: local_a79136bf,
  text: local_e2971d44,
};
function fn_b7618a8a({ icon: arg, title: arg_2, text: arg_3, action: arg_4 }) {
  return imported_6("div", {
    class: local_075148dd.state,
    children: [
      arg &&
        imported_6("span", {
          class: local_075148dd.icon,
          children: arg,
        }),
      imported_6("h2", {
        class: local_075148dd.title,
        children: imported_67(arg_2),
      }),
      arg_3 &&
        imported_6("p", {
          class: local_075148dd.text,
          children: arg_3,
        }),
      arg_4,
    ],
  });
}
function fn_36f5b3ee(arg, arg_2 = 0) {
  imported_10(() => {
    const local = arg.current;
    if (!local || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    let local_2 = 0;
    const local_3 = () => {
      local_2 = 0;
      const { top: local, height: local_2 } = local.getBoundingClientRect();
      const local_3 = innerHeight * arg_2;
      const local_4 = local_2 - innerHeight + local_3;
      const local_5 =
        local_4 > 0 ? Math.min(1, Math.max(0, (local_3 - local) / local_4)) : 1;
      local.style.setProperty("--progress", local_5.toFixed(4));
    };
    const local_4 = () => {
      if (!local_2) {
        local_2 = requestAnimationFrame(local_3);
      }
    };
    local_3();
    addEventListener("scroll", local_4, {
      passive: true,
    });
    addEventListener("resize", local_4);
    return () => {
      cancelAnimationFrame(local_2);
      removeEventListener("scroll", local_4);
      removeEventListener("resize", local_4);
    };
  }, [arg_2]);
}
const local_5b882274 = "_wordmark_1xv6b_5";
const local_df9b1a8e = "_lead_1xv6b_13";
const local_15912548 = "_actions_1xv6b_30";
const local_a0ead13c = "_start_1xv6b_43";
const local_be043c4a = "_ghost_1xv6b_85";
const local_b305877c = {
  wordmark: local_5b882274,
  lead: local_df9b1a8e,
  actions: local_15912548,
  start: local_a0ead13c,
  ghost: local_be043c4a,
};
function fn_11ed97cf({ title: arg, class: arg_2 }) {
  return imported_6("h1", {
    class: arg_2,
    children: [
      imported_6("span", {
        class: "sr-only",
        children: arg,
      }),
      imported_6("img", {
        class: local_b305877c.wordmark,
        src: imported_73.src,
        srcset: imported_73.srcset,
        sizes: imported_73.sizes,
        alt: "",
        width: 1784,
        height: 423,
        fetchpriority: "high",
      }),
    ],
  });
}
function fn_2afa118e({ award: arg, class: arg_2, children: arg_3 }) {
  if (!arg_3 && arg.settings.isOpen) {
    return null;
  }
  return imported_6("p", {
    class: imported_15(local_b305877c.lead, arg_2),
    children:
      arg_3 ??
      (arg.results
        ? imported_6(imported_19, {
            children: [
              imported_6("b", {
                children: "Голосование закончилось",
              }),
              " Итоги подведены, проценты ниже.",
            ],
          })
        : imported_6(imported_19, {
            children: [
              imported_6("b", {
                children: "Голосование закончилось",
              }),
              " Спасибо, что голосовали. Итоги объявим ",
              local_3f8e7d5d(arg.settings.resultsAt),
              ".",
            ],
          })),
  });
}
function fn_690ad940({ class: arg, items: arg_2 }) {
  return imported_6("div", {
    class: imported_15(local_b305877c.actions, arg),
    children: arg_2.map((arg) =>
      imported_6(
        "button",
        {
          type: "button",
          class: imported_15(
            local_b305877c.start,
            arg.isSecondary && local_b305877c.ghost,
          ),
          "data-secondary": arg.isSecondary || undefined,
          onClick: arg.onClick,
          children: [
            arg.label,
            !arg.isSecondary &&
              imported_6(imported_26, {
                size: 20,
              }),
          ],
        },
        arg.label,
      ),
    ),
  });
}
const local_e6db81a6 = "./assets/curtain-closed-diq9-x4-oj.webp";
const local_bad7787e = "./assets/curtain-open-bthno-i1-v.webm";
const local_6527b736 = "./assets/curtain-open-cvp1-g-w-h.mov";
const local_3b9032e9 = "_curtain_1aq42_1";
const local_5019c541 = "_closed_1aq42_14";
const local_e1006507 = "_half_1aq42_19";
const local_84b00f5b = {
  curtain: local_3b9032e9,
  closed: local_5019c541,
  half: local_e1006507,
};
const local_145f80d0 = "awards-intro-seen";
const local_417b6c8d =
  "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
const local_f06debfc_29 = 1200;
function fn_142c157a() {
  return (
    !(
      fn_06595304(local_145f80d0, (arg) => arg === true) === true &&
      !new URLSearchParams(location.search).has("intro")
    ) && !matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
const local_bd605a24 =
  /AppleWebKit/.test(navigator.userAgent) &&
  !/Chrome|Chromium|Edg|Firefox/.test(navigator.userAgent);
function fn_67067368({ isIntro: arg }) {
  const local = imported_9(null);
  const [local_2, local_3] = imported_14(false);
  const [local_4, local_5] = imported_14(false);
  const [local_6, local_7] = imported_14(false);
  const [local_8, local_9] = imported_14(false);
  const local_10 = imported_9(0);
  imported_10(() => {
    if (!arg) {
      return;
    }
    fn_fc4ce788(local_145f80d0, true);
    const local = new Image();
    local.src = matchMedia(imported_75).matches ? local_417b6c8d : imported_74;
    local.decode().catch(() => {});
    const local_2 = local.current;
    if (!(local_2 == null)) {
      local_2.play().catch(() => {
        local_2.currentTime = 1000;
        local_3(true);
      });
    }
    const local_3 = () => {
      if (!local.current || local.current.currentTime === 0) {
        local_5(true);
      }
    };
    const local_4 = setTimeout(local_3, local_f06debfc_29);
    const local_5 = () => {
      if (local.current) {
        local.current.playbackRate = 3;
      }
      local_3();
      removeEventListener("scroll", local_5);
    };
    addEventListener("scroll", local_5, {
      passive: true,
    });
    return () => {
      clearTimeout(local_4);
      removeEventListener("scroll", local_5);
    };
  }, []);
  const local_11 = arg && !local_4 && !local_8;
  const local_12 = !local_11 || local_6;
  const local_13 = () => {
    local_10.current++;
    if (local_10.current === 2) {
      requestAnimationFrame(() => requestAnimationFrame(() => local_9(true)));
    }
  };
  return imported_6("div", {
    class: local_84b00f5b.curtain,
    "data-covered": (local_11 && !local_2) || undefined,
    "aria-hidden": "true",
    children: [
      local_11 &&
        !local_2 &&
        imported_6("img", {
          class: local_84b00f5b.closed,
          src: local_e6db81a6,
          alt: "",
          width: 2560,
          height: 1440,
          fetchpriority: "high",
        }),
      local_12 &&
        ["left", "right"].map((arg) =>
          imported_6(
            "div",
            {
              class: local_84b00f5b.half,
              "data-side": arg,
              children: imported_6("picture", {
                children: [
                  imported_6("source", {
                    media: imported_75,
                    srcset: local_417b6c8d,
                  }),
                  imported_6("img", {
                    src: imported_74,
                    alt: "",
                    width: 2560,
                    height: 1440,
                    decoding: local_11 ? "sync" : "async",
                    onLoad: local_11 ? local_13 : undefined,
                  }),
                ],
              }),
            },
            arg,
          ),
        ),
      local_11 &&
        imported_6("video", {
          ref: local,
          src: local_bd605a24 ? local_6527b736 : local_bad7787e,
          autoplay: true,
          muted: true,
          playsInline: true,
          disablePictureInPicture: true,
          preload: "auto",
          onPlaying: () => local_3(true),
          onEnded: () => local_7(true),
        }),
    ],
  });
}
const local_36e60255 = "_placeholder_ss5zw_1";
const local_c2837da0_3 = {
  placeholder: local_36e60255,
};
function fn_a50ee619({ class: arg }) {
  return imported_6("div", {
    class: imported_15(local_c2837da0_3.placeholder, arg),
    "aria-hidden": "true",
  });
}
const local_0a31e745 = "_hero_xin5y_1";
const local_4d2e93a9 = "_scene_xin5y_19";
const local_a185a36b = "_drapes_xin5y_19";
const local_2cc83782 = "_placeholder_xin5y_32";
const local_3b6e9524 = "_hall_xin5y_73";
const local_f0526ce6 = "_top_xin5y_96";
const local_f8c7ec36 = "_bottom_xin5y_97";
const local_7e2fbe1d = "_title_xin5y_116";
const local_8407ba83 = "_date_xin5y_127";
const local_9a34847a = "_dateText_xin5y_144";
const local_00e19b9e = "_rule_xin5y_150";
const local_71ebe38a = "_tagline_xin5y_170";
const local_ef5a04cd = "_lead_xin5y_199";
const local_a4879453 = "_actions_xin5y_204";
const local_ff07346b = {
  hero: local_0a31e745,
  scene: local_4d2e93a9,
  drapes: local_a185a36b,
  placeholder: local_2cc83782,
  hall: local_3b6e9524,
  top: local_f0526ce6,
  bottom: local_f8c7ec36,
  title: local_7e2fbe1d,
  date: local_8407ba83,
  dateText: local_9a34847a,
  rule: local_00e19b9e,
  tagline: local_71ebe38a,
  lead: local_ef5a04cd,
  actions: local_a4879453,
};
imported_76();
if (!matchMedia(imported_75).matches) {
  new Image().src = imported_74;
}
function fn_8cd6b1d4(arg, arg_2 = 1200) {
  const local = [...arg.querySelectorAll("img")].map((arg) =>
    arg.decode().catch(() => {}),
  );
  return Promise.race([
    Promise.all([...local, document.fonts.ready]),
    new Promise((arg) => setTimeout(arg, arg_2)),
  ]);
}
function fn_011bffd4({ award: arg, lead: arg_2, actions: arg_3 }) {
  const [local] = imported_14(fn_142c157a);
  const local_2 = imported_9(null);
  fn_36f5b3ee(local_2);
  const [local_3, local_4] = imported_14(false);
  imported_10(() => {
    if (local_2.current) {
      fn_8cd6b1d4(local_2.current).then(() => local_4(true));
    }
  }, []);
  return imported_6("section", {
    ref: local_2,
    class: local_ff07346b.hero,
    "data-intro": local || undefined,
    "data-ready": local_3 || undefined,
    children: [
      imported_6(fn_a50ee619, {
        class: local_ff07346b.placeholder,
      }),
      imported_6("div", {
        class: local_ff07346b.scene,
        children: [
          imported_6(imported_77, {
            class: local_ff07346b.hall,
          }),
          imported_6("div", {
            class: local_ff07346b.top,
            children: [
              imported_6("p", {
                class: local_ff07346b.date,
                children: [
                  imported_6("span", {
                    class: local_ff07346b.rule,
                    "aria-hidden": "true",
                  }),
                  imported_6("span", {
                    class: local_ff07346b.dateText,
                    children: [
                      "Церемония ",
                      local_72151d15(arg.settings.resultsAt),
                    ],
                  }),
                  imported_6("span", {
                    class: local_ff07346b.rule,
                    "aria-hidden": "true",
                  }),
                ],
              }),
              imported_6(fn_11ed97cf, {
                title: arg.settings.title,
                class: local_ff07346b.title,
              }),
              imported_6("p", {
                class: local_ff07346b.tagline,
                children: [
                  "Первая премия YouTube–авторов",
                  imported_6("br", {}),
                  "Выбор только за тобой",
                ],
              }),
            ],
          }),
          (arg_2 || arg_3 || !arg.settings.isOpen) &&
            imported_6("div", {
              class: local_ff07346b.bottom,
              children: [
                imported_6(fn_2afa118e, {
                  award: arg,
                  class: local_ff07346b.lead,
                  children: arg_2,
                }),
                arg_3 &&
                  imported_6(fn_690ad940, {
                    class: local_ff07346b.actions,
                    items: arg_3,
                  }),
              ],
            }),
        ],
      }),
      imported_6("div", {
        class: local_ff07346b.drapes,
        children: imported_6(fn_67067368, {
          isIntro: local,
        }),
      }),
    ],
  });
}
const local_f06debfc_30 = 6;
const local_477d37a5 = (arg) => {
  arg.stopPropagation();
  arg.preventDefault();
};
function fn_4625c3c9(arg) {
  const local = [...arg.querySelectorAll("[role=radio]")];
  const local_2 = local.filter((arg) => !arg.disabled);
  const local_3 =
    local_2.find((arg) => arg.getAttribute("aria-checked") === "true") ??
    local_2[0];
  for (const local of local) {
    local.tabIndex = local === local_3 ? 0 : -1;
  }
}
function fn_86c81060(arg) {
  let local = 0;
  const local_2 = () => delete arg.dataset.gliding;
  const local_3 = (arg) => {
    arg.dataset.gliding = "";
    const local = arg.scrollWidth - arg.clientWidth;
    let local_2 = arg.scrollLeft;
    let local_3 = performance.now();
    const local_4 = (arg) => {
      const local = Math.min(arg - local_3, 32);
      local_3 = arg;
      arg *= 0.998 ** local;
      local_2 = Math.min(local, Math.max(0, local_2 - arg * local));
      arg.scrollLeft = local_2;
      if (Math.abs(arg) > 0.01 && local_2 > 0 && local_2 < local) {
        local = requestAnimationFrame(local_4);
      } else {
        local_2();
      }
    };
    local = requestAnimationFrame(local_4);
  };
  const local_4 = (arg) => {
    if (arg.pointerType !== "mouse" || arg.button !== 0) {
      return;
    }
    cancelAnimationFrame(local);
    const local = arg.scrollLeft;
    let local_2 = false;
    let local_3 = [
      {
        x: arg.clientX,
        t: arg.timeStamp,
      },
    ];
    const local_4 = (arg) => {
      if (arg.buttons === 0) {
        return local_5(arg);
      }
      const local = arg.clientX - arg.clientX;
      if (!(!local_2 && Math.abs(local) < local_f06debfc_30)) {
        local_2 = true;
        arg.dataset.dragging = "";
        arg.dataset.gliding = "";
        arg.scrollLeft = local - local;
        local_3 = [
          ...local_3.filter((arg) => arg.timeStamp - arg.t < 80),
          {
            x: arg.clientX,
            t: arg.timeStamp,
          },
        ];
      }
    };
    const local_5 = (arg) => {
      window.removeEventListener("pointermove", local_4);
      window.removeEventListener("pointerup", local_5);
      window.removeEventListener("pointercancel", local_5);
      if (!local_2) {
        return;
      }
      delete arg.dataset.dragging;
      if (arg.type === "pointercancel") {
        return local_2();
      }
      arg.addEventListener("click", local_477d37a5, {
        capture: true,
        once: true,
      });
      setTimeout(() => arg.removeEventListener("click", local_477d37a5, true));
      const local = local_3[0];
      const local_2 = arg.timeStamp - local.t;
      const local_3 =
        local_2 > 0 && arg.timeStamp - local_3[local_3.length - 1].t < 60
          ? (arg.clientX - local.x) / local_2
          : 0;
      if (Math.abs(local_3) > 0.05) {
        local_3(local_3);
      } else {
        local_2();
      }
    };
    window.addEventListener("pointermove", local_4);
    window.addEventListener("pointerup", local_5);
    window.addEventListener("pointercancel", local_5);
  };
  const local_5 = (arg) => arg.preventDefault();
  arg.addEventListener("pointerdown", local_4);
  arg.addEventListener("dragstart", local_5);
  return () => {
    cancelAnimationFrame(local);
    arg.removeEventListener("pointerdown", local_4);
    arg.removeEventListener("dragstart", local_5);
  };
}
function fn_17dcc6a3() {
  const local = imported_9(null);
  const [local_2, local_3] = imported_14(null);
  const [local_4, local_5] = imported_14({
    canPrev: false,
    canNext: false,
  });
  const local_6 = imported_31((arg) => {
    local.current = arg;
    local_3(arg);
  }, []);
  imported_10(() => {
    if (!local_2) {
      return;
    }
    let local = 0;
    const local_2 = () => {
      cancelAnimationFrame(local);
      local = requestAnimationFrame(() => {
        const local = local_2.scrollLeft > 4;
        const local_2 =
          local_2.scrollLeft + local_2.clientWidth < local_2.scrollWidth - 4;
        local_5((arg) => {
          if (arg.canPrev === local && arg.canNext === local_2) {
            return arg;
          }
          return {
            canPrev: local,
            canNext: local_2,
          };
        });
      });
    };
    const local_3 = new ResizeObserver(local_2);
    local_3.observe(local_2);
    const local_4 = new MutationObserver(local_2);
    local_4.observe(local_2, {
      childList: true,
    });
    const local_5 = new MutationObserver(() => fn_4625c3c9(local_2));
    local_5.observe(local_2, {
      childList: true,
      subtree: true,
      attributeFilter: ["aria-checked", "disabled"],
    });
    fn_4625c3c9(local_2);
    const local_6 = (arg) => {
      const local = arg.target;
      if (local.matches(":focus-visible")) {
        local.scrollIntoView({
          block: "nearest",
          inline: "nearest",
        });
      }
    };
    local_2.addEventListener("focusin", local_6);
    local_2.addEventListener("scroll", local_2, {
      passive: true,
    });
    local_2();
    const local_7 = fn_86c81060(local_2);
    return () => {
      local_7();
      cancelAnimationFrame(local);
      local_3.disconnect();
      local_4.disconnect();
      local_5.disconnect();
      local_2.removeEventListener("focusin", local_6);
      local_2.removeEventListener("scroll", local_2);
    };
  }, [local_2]);
  return {
    ref: local,
    attach: local_6,
    ...local_4,
    scroll: (arg) => {
      var local;
      if ((local = local.current) == null) {
        return undefined;
      }
      return local.scrollBy({
        left: arg * local.current.clientWidth * 0.8,
        behavior: "smooth",
      });
    },
    onKeyDown: (arg) => {
      const local = local.current;
      if (!local) {
        return;
      }
      const local_2 = [...local.querySelectorAll("button:not(:disabled)")];
      const local_3 = local_2.indexOf(document.activeElement);
      const local_4 = {
        ArrowRight: local_3 + 1,
        ArrowLeft: local_3 - 1,
        Home: 0,
        End: local_2.length - 1,
      }[arg.key];
      if (!(local_4 === undefined || local_3 === -1)) {
        arg.preventDefault();
        local_2[Math.min(local_2.length - 1, Math.max(0, local_4))].focus();
      }
    },
  };
}
const local_4d152460 = "_section_d9vy8_1";
const local_c72f602d = "_head_d9vy8_65";
const local_a6cbc7ed = "_invite_d9vy8_84";
const local_b1ae5ab0 = "_inviteName_d9vy8_110";
const local_3a7e0b6d = "_revote_d9vy8_116";
const local_eefcf5d8 = "_side_d9vy8_121";
const local_9200c273 = "_share_d9vy8_121";
const local_38616375 = "_prompt_d9vy8_135";
const local_4909e162 = "_promptText_d9vy8_152";
const local_10bf856e = "_promptGo_d9vy8_167";
const local_8e2d0ed9 = "_empty_d9vy8_182";
const local_28d11f26 = "_title_d9vy8_194";
const local_5626bb7e = "_description_d9vy8_208";
const local_0fd54123 = "_meta_d9vy8_218";
const local_ec355f4e = "_voted_d9vy8_228";
const local_99b9cb8b = "_stage_d9vy8_261";
const local_a2c22c31 = "_rail_d9vy8_266";
const local_ba680395 = "_wide_d9vy8_277";
const local_16d083b4 = "_tall_d9vy8_280";
const local_e5a18632 = "_flip_d9vy8_284";
const local_96a47505 = "_status_d9vy8_321";
const local_2977c0b2 = "_pop_d9vy8_1";
const local_134c9b98 = "_pickedName_d9vy8_428";
const local_5c42dd95 = "_addTile_d9vy8_440";
const local_edc05708 = "_addMedia_d9vy8_448";
const local_d398444a = "_addName_d9vy8_476";
const local_74077e6a = "_addMeta_d9vy8_483";
const local_c0877165 = {
  section: local_4d152460,
  head: local_c72f602d,
  invite: local_a6cbc7ed,
  inviteName: local_b1ae5ab0,
  revote: local_3a7e0b6d,
  side: local_eefcf5d8,
  share: local_9200c273,
  prompt: local_38616375,
  promptText: local_4909e162,
  promptGo: local_10bf856e,
  empty: local_8e2d0ed9,
  title: local_28d11f26,
  description: local_5626bb7e,
  meta: local_0fd54123,
  voted: local_ec355f4e,
  stage: local_99b9cb8b,
  rail: local_a2c22c31,
  wide: local_ba680395,
  tall: local_16d083b4,
  flip: local_e5a18632,
  status: local_96a47505,
  pop: local_2977c0b2,
  pickedName: local_134c9b98,
  addTile: local_5c42dd95,
  addMedia: local_edc05708,
  addName: local_d398444a,
  addMeta: local_74077e6a,
};
const local_f53b6c88 = imported_32(function ({
  nomination: arg,
  results: arg_2,
  vote: arg_3,
  choice: arg_4,
  isOpen: arg_5,
}) {
  const [local, local_2] = imported_14(false);
  const local_3 = arg_5 && !!arg_3;
  const local_4 = local_3 && (local || !!arg_4);
  const local_5 = local_4 ? undefined : arg_3;
  const local_6 = () => {
    local_a8aabb99(arg.id);
    local_2(false);
  };
  imported_10(() => local_2(false), [arg_3 == null ? undefined : arg_3.at]);
  const local_7 = fn_17dcc6a3();
  const local_8 = local_7.ref;
  const { nominees: local_9 } = arg;
  const local_10 =
    arg.kind === "product"
      ? "tall"
      : arg.kind !== "channel" &&
          (local_9.length === 0 || local_9.some((arg) => arg.cover))
        ? "wide"
        : "square";
  const {
    votedId: local_11,
    suggestion: local_12,
    picked: local_13,
  } = fn_a90ad2fa(arg, local_5, arg_4);
  const local_14 = imported_7(imported_55, (arg) => {
    if (arg.status === "ready") {
      return arg.award;
    }
    return null;
  });
  const local_15 =
    (local_5 == null ? undefined : local_5.kind) === "nominee"
      ? arg.nominees.find((arg) => arg.id === local_5.nomineeId)
      : undefined;
  const local_16 =
    (local_5 == null ? undefined : local_5.kind) === "suggestion"
      ? arg.kind === "channel"
        ? local_5.channel
        : undefined
      : local_15 == null
        ? undefined
        : local_15.channel;
  const [local_17, local_18] = imported_14(false);
  const local_19 = fn_676d659c(arg, {
    vote: local_5,
    choice: arg_4,
    isOpen: arg_5,
  });
  const { canSuggest: local_20 } = local_19;
  const local_21 = local_0238abb9[local_19.kind];
  const [local_22, local_23] = imported_14(false);
  const local_24 = arg.kind === "custom";
  const local_25 = !local_24 && local_9.length === 0 && local_21.empty;
  imported_10(() => {
    var local;
    (local_11 || local_12) &&
      ((local = local_8.current) == null ||
        local.scrollTo({
          left: 0,
          behavior: "smooth",
        }));
  }, [local_11, local_12 == null ? undefined : local_12.id, local_8]);
  return imported_6("section", {
    id: arg.id,
    class: local_c0877165.section,
    "data-done": local_5 || local_13 ? true : undefined,
    "aria-label": arg.title,
    children: [
      imported_6("header", {
        class: local_c0877165.head,
        children: [
          imported_6("div", {
            children: [
              imported_6("h2", {
                class: local_c0877165.title,
                children: imported_67(arg.title),
              }),
              arg.description &&
                imported_6("p", {
                  class: local_c0877165.description,
                  children: arg.description,
                }),
              (local_25 || arg_3) &&
                imported_6("p", {
                  class: local_c0877165.meta,
                  children: [
                    local_25,
                    local_5 &&
                      imported_6("span", {
                        class: local_c0877165.voted,
                        children: [
                          imported_6(imported_13, {
                            size: 16,
                            trigger: true,
                          }),
                          "Голос принят",
                        ],
                      }),
                    local_4 &&
                      imported_6("span", {
                        children: local_24
                          ? "Впишите другое название и отправьте голос."
                          : "Выберите другой вариант и отправьте голос.",
                      }),
                  ],
                }),
            ],
          }),
          imported_6("div", {
            class: local_c0877165.side,
            children: [
              local_3 &&
                !local_4 &&
                imported_6("button", {
                  type: "button",
                  class: imported_15(
                    local_c0877165.invite,
                    local_c0877165.revote,
                  ),
                  onClick: () => local_2(true),
                  "aria-label": `Переголосовать: ${arg.title}`,
                  children: [
                    imported_6(imported_33, {
                      size: 18,
                    }),
                    "Переголосовать",
                  ],
                }),
              local_4 &&
                imported_6("button", {
                  type: "button",
                  class: imported_15(
                    local_c0877165.invite,
                    local_c0877165.revote,
                  ),
                  onClick: local_6,
                  "aria-label": `Оставить прежний голос: ${arg.title}`,
                  children: [
                    imported_6(imported_34, {
                      size: 18,
                    }),
                    "Оставить прежний",
                  ],
                }),
              local_16 &&
                local_14 &&
                imported_6("button", {
                  type: "button",
                  class: imported_15(
                    local_c0877165.invite,
                    local_c0877165.share,
                  ),
                  onClick: () => local_18(true),
                  "aria-label": `Позвать за ${(local_15 == null ? undefined : local_15.name) ?? local_16.title}`,
                  "data-tip": "Позвать друзей голосовать",
                  children: [
                    imported_6(imported_35, {
                      size: 18,
                    }),
                    imported_6("span", {
                      class: local_c0877165.inviteName,
                      "aria-hidden": "true",
                      children: [
                        "Позвать за ",
                        (local_15 == null ? undefined : local_15.name) ??
                          local_16.title,
                      ],
                    }),
                  ],
                }),
              !local_5 &&
                local_13 &&
                !local_24 &&
                imported_6("button", {
                  type: "button",
                  class: local_c0877165.status,
                  "data-tone": "draft",
                  onClick: () => local_a8aabb99(arg.id),
                  "aria-label": `Снять выбор: ${local_13.name}`,
                  "data-tip": "Снять выбор",
                  children: [
                    imported_6(fn_7137b97e, {
                      src: local_13.src,
                      name: local_13.name,
                      size: 24,
                    }),
                    imported_6("span", {
                      class: local_c0877165.pickedName,
                      children: local_13.name,
                    }),
                    imported_6(imported_23, {
                      size: 16,
                    }),
                  ],
                }),
            ],
          }),
          local_17 &&
            local_16 &&
            local_14 &&
            imported_6(fn_43aa6c84, {
              isOpen: true,
              onClose: () => local_18(false),
              initialId: arg.id,
              ...fn_6214a044(local_14, local_16),
            }),
        ],
      }),
      local_24 &&
        imported_6(fn_f815283a, {
          nomination: arg,
          vote: local_5,
          choice: arg_4,
          isOpen: arg_5,
          previous: local_4 ? arg_3 : undefined,
        }),
      !local_24 &&
        imported_6("div", {
          class: imported_15(local_c0877165.stage, local_c0877165[local_10]),
          "data-fade-start": local_7.canPrev || undefined,
          "data-fade-end": local_7.canNext || undefined,
          children: [
            imported_6("div", {
              ref: local_7.attach,
              class: imported_15(local_c0877165.rail, local_c0877165[local_10]),
              role: "radiogroup",
              "aria-label": arg.title,
              onKeyDown: local_7.onKeyDown,
              children: [
                imported_6(fn_c3b91e3f, {
                  nomination: arg,
                  results: arg_2,
                  vote: local_5,
                  choice: arg_4,
                  isOpen: arg_5,
                  shape: local_10,
                  search: local_19,
                  previous:
                    local_4 && arg_3
                      ? {
                          vote: arg_3,
                          keep: local_6,
                        }
                      : undefined,
                }),
                local_20 &&
                  !local_12 &&
                  imported_6("button", {
                    type: "button",
                    class: imported_15(
                      local_c0877165.addTile,
                      local_c0877165[local_10],
                    ),
                    onClick: () => local_23(true),
                    "aria-haspopup": "dialog",
                    children: [
                      imported_6("span", {
                        class: local_c0877165.addMedia,
                        children: imported_6(imported_36, {
                          size: 32,
                        }),
                      }),
                      imported_6("span", {
                        class: local_c0877165.addName,
                        children: local_21.action,
                      }),
                      imported_6("span", {
                        class: local_c0877165.addMeta,
                        children: local_21.actionHint,
                      }),
                    ],
                  }),
              ],
            }),
            local_7.canPrev &&
              imported_6("button", {
                type: "button",
                class: local_c0877165.flip,
                "data-side": "prev",
                onClick: () => local_7.scroll(-1),
                "aria-label": "Назад",
                "data-tip": "Листать назад",
                children: imported_6(imported_22, {
                  size: 22,
                }),
              }),
            local_7.canNext &&
              imported_6("button", {
                type: "button",
                class: local_c0877165.flip,
                "data-side": "next",
                onClick: () => local_7.scroll(1),
                "aria-label": "Дальше",
                "data-tip": "Листать дальше",
                children: imported_6(imported_26, {
                  size: 22,
                }),
              }),
          ],
        }),
      !local_24 &&
        local_20 &&
        !local_12 &&
        imported_6("button", {
          type: "button",
          class: local_c0877165.prompt,
          onClick: () => local_23(true),
          "aria-haspopup": "dialog",
          children: [
            imported_6("span", {
              class: local_c0877165.promptGo,
              children: imported_6(imported_37, {
                size: 20,
              }),
            }),
            imported_6("span", {
              class: local_c0877165.promptText,
              children: [
                imported_6("b", {
                  children: local_21.promptTitle,
                }),
                imported_6("span", {
                  children: local_21.promptText,
                }),
              ],
            }),
          ],
        }),
      !local_24 &&
        local_20 &&
        imported_6(fn_750919b0, {
          nomination: arg,
          vote: local_5,
          choice: arg_4,
          isOpen: arg_5,
          isDialogOpen: local_22,
          onClose: () => local_23(false),
        }),
    ],
  });
});
const local_d948ae80 = "./assets/sphere-b3-k-u27y.webp";
const local_d67ae02d = "_complete_ftza1_1";
const local_fbeb301f = "_sphere_ftza1_61";
const local_408dcaf9 = "_copy_ftza1_84";
const local_521a3445 = "_title_ftza1_95";
const local_594a7498 = "_text_ftza1_102";
const local_9c55cb99 = {
  complete: local_d67ae02d,
  sphere: local_fbeb301f,
  copy: local_408dcaf9,
  title: local_521a3445,
  text: local_594a7498,
};
function fn_38b8799a({ onInvite: arg }) {
  return imported_6("section", {
    class: local_9c55cb99.complete,
    "aria-labelledby": "ballot-complete",
    children: [
      imported_6("img", {
        class: local_9c55cb99.sphere,
        src: local_d948ae80,
        alt: "",
        width: 900,
        height: 900,
        decoding: "async",
      }),
      imported_6("div", {
        class: local_9c55cb99.copy,
        children: [
          imported_6("h2", {
            id: "ballot-complete",
            class: local_9c55cb99.title,
            children: "Все голоса отданы",
          }),
          imported_6("p", {
            class: local_9c55cb99.text,
            children:
              "Итоги объявим на церемонии. А пока позовите друзей, пусть тоже выберут своих.",
          }),
          imported_6(imported_24, {
            size: "lg",
            onClick: arg,
            children: "Позвать голосовать",
          }),
        ],
      }),
    ],
  });
}
const local_37ebbf1a = "_heading_142pl_1";
const local_4e3c51f6 = "_stage_142pl_7";
const local_3f828a7d = "_tiles_142pl_25";
const local_e2e48927 = "_tile_142pl_25";
const local_bee5d7e8 = "_chain_142pl_69";
const local_97b85a36 = "_lock_142pl_89";
const local_ee640e7a = {
  heading: local_37ebbf1a,
  stage: local_4e3c51f6,
  tiles: local_3f828a7d,
  tile: local_e2e48927,
  chain: local_bee5d7e8,
  lock: local_97b85a36,
};
function fn_276c1e6a(arg) {
  if (
    arg.pointerType !== "touch" ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }
  const local = arg.currentTarget;
  if (!local.getAnimations().length) {
    local.animate(
      [0, 8, -3, 0].map((arg) => ({
        transform: `rotate(${arg}deg)`,
        easing: "ease-in-out",
      })),
      540,
    );
  }
}
function fn_16792f0b({ nomination: arg }) {
  const local = arg.id === "yatz-own" ? "Секретная номинация" : arg.title;
  return imported_6("section", {
    id: arg.id,
    class: local_c0877165.section,
    "aria-label": local,
    children: [
      imported_6("header", {
        class: local_ee640e7a.heading,
        children: [
          imported_6("h2", {
            class: local_c0877165.title,
            children: imported_67(local),
          }),
          arg.description &&
            imported_6("p", {
              class: local_c0877165.description,
              children: arg.description,
            }),
        ],
      }),
      imported_6("div", {
        class: local_ee640e7a.stage,
        "aria-hidden": "true",
        children: [
          imported_6("div", {
            class: local_ee640e7a.tiles,
            children: Array.from(
              {
                length: 5,
              },
              (arg, arg_2) =>
                imported_6(
                  "span",
                  {
                    class: local_ee640e7a.tile,
                    children: "?",
                  },
                  arg_2,
                ),
            ),
          }),
          imported_6("div", {
            class: local_ee640e7a.chain,
          }),
          imported_6("div", {
            class: local_ee640e7a.lock,
            onPointerUp: fn_276c1e6a,
          }),
        ],
      }),
    ],
  });
}
const local_d59a338a = "_stream_1er2p_1";
const local_e3cffaad_2 = {
  stream: local_d59a338a,
};
function fn_a29122dc({
  award: arg,
  ballot: arg_2,
  draft: arg_3,
  onInvite: arg_4,
}) {
  const local =
    arg.nominations.length > 0 && arg.nominations.every((arg) => arg_2[arg.id]);
  return imported_6("div", {
    class: local_e3cffaad_2.stream,
    children: [
      local &&
        imported_6(fn_38b8799a, {
          onInvite: arg_4,
        }),
      local_bc304dab(arg.nominations).map((arg) =>
        imported_6(
          local_f53b6c88,
          {
            nomination: arg,
            results: arg.results,
            vote: arg_2[arg.id],
            choice: arg_3[arg.id],
            isOpen: arg.settings.isOpen,
          },
          arg.id,
        ),
      ),
      arg.upcoming.map((arg) =>
        imported_6(
          fn_16792f0b,
          {
            nomination: arg,
          },
          arg.id,
        ),
      ),
    ],
  });
}
function fn_9e4ffed0(arg, arg_2, arg_3) {
  let local;
  const local_2 = arg.nominations.find((arg) => arg.id === arg_2);
  if (arg_3.kind === "name") {
    return {
      key: arg_2,
      name: arg_3.note,
      isEmblem: true,
    };
  }
  if (arg_3.kind === "suggestion") {
    return {
      key: arg_2,
      name:
        ((local_2 == null ? undefined : local_2.kind) === "product" &&
          arg_3.note) ||
        arg_3.channel.title,
      src: arg_3.channel.avatar,
    };
  }
  const local_3 =
    local_2 == null
      ? undefined
      : local_2.nominees.find((arg) => arg.id === arg_3.nomineeId);
  return {
    key: arg_2,
    name: (local_3 == null ? undefined : local_3.name) ?? "?",
    src:
      ((local = local_3 == null ? undefined : local_3.channel) == null
        ? undefined
        : local.avatar) ?? (local_3 == null ? undefined : local_3.cover),
  };
}
const local_f06debfc_31 = 60;
function fn_58bddb6d(arg, arg_2 = "center", arg_3 = local_f06debfc_31) {
  const local = document.getElementById(arg);
  if (local && arg_3 === local_f06debfc_31) {
    return local.scrollIntoView({
      behavior: "smooth",
      block: arg_2,
    });
  }
  if (local) {
    return void requestAnimationFrame(() =>
      local.scrollIntoView({
        block: arg_2,
      }),
    );
  }
  if (arg_3 > 0) {
    requestAnimationFrame(() => fn_58bddb6d(arg, arg_2, arg_3 - 1));
  }
}
const local_0f0e7fb1 = "_list_9od8m_1";
const local_44e3d63d = "_row_9od8m_11";
const local_89502622 = "_pick_9od8m_21";
const local_1b24b5dc = "_text_9od8m_31";
const local_ccbeb217 = "_name_9od8m_37";
const local_b9edce8e = "_nomination_9od8m_45";
const local_bd25b7d7 = "_drop_9od8m_53";
const local_408a0816 = "_actions_9od8m_69";
const local_1875b426 = {
  list: local_0f0e7fb1,
  row: local_44e3d63d,
  pick: local_89502622,
  text: local_1b24b5dc,
  name: local_ccbeb217,
  nomination: local_b9edce8e,
  drop: local_bd25b7d7,
  actions: local_408a0816,
};
function fn_1cb06eb9({
  isOpen: arg,
  award: arg_2,
  faces: arg_3,
  label: arg_4,
  onClose: arg_5,
  onSend: arg_6,
}) {
  const local = imported_7(local_19d784d6, (arg) => arg);
  const local_2 = (arg) => {
    const local = arg_2.nominations.find((arg) => arg.id === arg);
    const local_2 = (local == null ? undefined : local.title) ?? "";
    const local_3 = local[arg];
    if (local_3) {
      return `${local_2}, было: ${local_3.kind === "name" ? `«${local_3.note}»` : fn_9e4ffed0(arg_2, arg, local_3).name}`;
    }
    return local_2;
  };
  const local_3 = (arg) => {
    arg_5();
    if (!document.getElementById(arg)) {
      fn_744fb1a9(imported_50("./site/index.html"));
    }
    fn_58bddb6d(arg);
  };
  return imported_6(fn_e3636dd6, {
    isOpen: arg,
    onClose: arg_5,
    title: "Всё верно?",
    description:
      "В каждой номинации один голос. Если передумаете, его можно поменять до конца голосования.",
    children: [
      imported_6("ul", {
        class: local_1875b426.list,
        children: arg_3.map((arg) =>
          imported_6(
            "li",
            {
              class: local_1875b426.row,
              children: [
                imported_6("button", {
                  type: "button",
                  class: local_1875b426.pick,
                  onClick: () => local_3(arg.key),
                  children: [
                    imported_6(fn_7137b97e, {
                      src: arg.src,
                      name: arg.name,
                      isEmblem: arg.isEmblem,
                      size: 40,
                    }),
                    imported_6("span", {
                      class: local_1875b426.text,
                      children: [
                        imported_6("span", {
                          class: local_1875b426.name,
                          children: arg.name,
                        }),
                        imported_6("span", {
                          class: local_1875b426.nomination,
                          children: local_2(arg.key),
                        }),
                      ],
                    }),
                  ],
                }),
                imported_6("button", {
                  type: "button",
                  class: local_1875b426.drop,
                  onClick: () => local_a8aabb99(arg.key),
                  "aria-label": `Убрать: ${arg.name}`,
                  children: imported_6(imported_23, {
                    size: 18,
                  }),
                }),
              ],
            },
            arg.key,
          ),
        ),
      }),
      imported_6("div", {
        class: local_1875b426.actions,
        children: [
          imported_6(imported_24, {
            size: "lg",
            fullWidth: true,
            onClick: arg_6,
            children: arg_4,
          }),
          imported_6(imported_24, {
            size: "lg",
            variant: "secondary",
            fullWidth: true,
            onClick: arg_5,
            children: "Ещё подумаю",
          }),
        ],
      }),
    ],
  });
}
const local_8ae85597 = "_bar_4nzuj_1";
const local_374840f4 = "_inner_4nzuj_20";
const local_718bf042 = "_send_4nzuj_46";
const local_7d507d10 = "_summary_4nzuj_52";
const local_9c7c078e = "_count_4nzuj_60";
const local_46b101e6 = "_stack_4nzuj_74";
const local_a62ca14b = "_face_4nzuj_81";
const local_31b38b4e = "_more_4nzuj_89";
const local_c90080de = {
  bar: local_8ae85597,
  inner: local_374840f4,
  send: local_718bf042,
  summary: local_7d507d10,
  count: local_9c7c078e,
  stack: local_46b101e6,
  face: local_a62ca14b,
  more: local_31b38b4e,
};
const local_f06debfc_32 = 3;
function fn_ab067220(
  arg,
  { fromGuest: arg_2 = imported_61.get().status !== "user" } = {},
) {
  fn_57d1268e(async () => {
    if (!local_f1db276a()) {
      return;
    }
    if (arg_2) {
      await fn_48e4aeb1().catch(() => {});
      const local = local_19d784d6.get();
      if (
        Object.keys(local_63f58d13(local_07e94bcf.get(), local)).some(
          (arg) => local[arg],
        )
      ) {
        imported_20(
          "В некоторых номинациях у вас уже есть голос. Проверьте выбор и отправьте ещё раз.",
        );
        return;
      }
    }
    const local = await fn_3b3ee241();
    if (local !== "cancelled" && (await fn_cf4b15a7(local.token)) === "auth") {
      fn_ab067220(arg, {
        fromGuest: arg_2,
      });
    }
  }, arg);
}
function fn_436d5e96(arg, arg_2, arg_3) {
  const local = imported_7(local_0cd6f1d4, (arg) => arg);
  const local_2 = Object.entries(local_63f58d13(arg_3, arg_2));
  const local_3 = local_2.map(([arg, arg_2]) => fn_9e4ffed0(arg, arg, arg_2));
  const local_4 = local_2.filter(([arg]) => arg_2[arg]).length;
  return {
    faces: local_3,
    changes: local_4,
    isSending: local,
    send: () =>
      fn_ab067220({
        title: "Войдите, чтобы оставить голос",
        returnTo: fn_da567a65(),
        picks: local_3,
      }),
  };
}
const local_420fe2a3 = (arg) =>
  `${arg} ${imported_56(arg, ["голос", "голоса", "голосов"])}`;
const local_ec265b7c = (arg, arg_2 = 0) => {
  if (arg_2 === arg) {
    if (arg === 1) {
      return "Поменять голос";
    }
    return `Поменять ${local_420fe2a3(arg)}`;
  }
  return `Отправить ${local_420fe2a3(arg)}`;
};
function fn_87ea3a10({ award: arg, ballot: arg_2, draft: arg_3 }) {
  const {
    faces: local,
    changes: local_2,
    isSending: local_3,
    send: local_4,
  } = fn_436d5e96(arg, arg_2, arg_3);
  const local_5 = local.length;
  const [local_6, local_7] = imported_14(false);
  imported_10(() => {
    if (local_6 && imported_61.get().status === "user") {
      fn_48e4aeb1().catch(() => {});
    }
  }, [local_6]);
  imported_10(() => {
    if (local_5 === 0) {
      local_7(false);
    }
  }, [local_5]);
  return imported_6(imported_19, {
    children: [
      arg.settings.isOpen &&
        local_5 > 0 &&
        imported_6("div", {
          class: local_c90080de.bar,
          role: "region",
          "aria-label": "Ваш выбор",
          "data-bottom-bar": true,
          children: imported_6("div", {
            class: local_c90080de.inner,
            children: [
              imported_6("div", {
                class: local_c90080de.summary,
                children: [
                  imported_6("span", {
                    class: local_c90080de.stack,
                    "aria-hidden": "true",
                    children: [
                      local.slice(-local_f06debfc_32).map((arg) =>
                        imported_6(
                          fn_7137b97e,
                          {
                            src: arg.src,
                            name: arg.name,
                            isEmblem: arg.isEmblem,
                            size: 36,
                            class: local_c90080de.face,
                          },
                          arg.key,
                        ),
                      ),
                      local_5 > local_f06debfc_32 &&
                        imported_6("span", {
                          class: local_c90080de.more,
                          children: ["+", local_5 - local_f06debfc_32],
                        }),
                    ],
                  }),
                  local_2 === local_5
                    ? imported_6("span", {
                        class: local_c90080de.count,
                        children:
                          local_5 === 1
                            ? "Меняете голос"
                            : `Меняете ${local_420fe2a3(local_5)}`,
                      })
                    : imported_6("span", {
                        class: local_c90080de.count,
                        children: [
                          `Выбрано ${local_5} `,
                          imported_6("span", {
                            children: `из ${arg.nominations.length}`,
                          }),
                        ],
                      }),
                ],
              }),
              imported_6(imported_24, {
                size: "lg",
                class: local_c90080de.send,
                isLoading: local_3,
                onClick: () => local_7(true),
                children: [
                  local_ec265b7c(local_5, local_2),
                  imported_6(imported_26, {
                    size: 20,
                  }),
                ],
              }),
            ],
          }),
        }),
      imported_6(fn_1cb06eb9, {
        isOpen: local_6,
        award: arg,
        faces: local,
        label: local_ec265b7c(local_5, local_2),
        onClose: () => local_7(false),
        onSend: () => {
          local_7(false);
          local_4();
        },
      }),
    ],
  });
}
const local_de4279fd = "_layer_ab074_1";
const local_4bd56308 = "_burst_ab074_13";
const local_c82da56e = "_piece_ab074_19";
const local_48462d40 = "_brand_ab074_33";
const local_51fb92c2 = "_dot_ab074_41";
const local_2d84c379 = {
  layer: local_de4279fd,
  burst: local_4bd56308,
  piece: local_c82da56e,
  brand: local_48462d40,
  dot: local_51fb92c2,
};
const local_f06debfc_33 = 24;
const local_f06debfc_34 = 1700;
function fn_a9cc01fd({ index: arg }) {
  if (arg % 3 === 0) {
    return imported_6(local_df871c51, {
      height: 18 + (arg % 4) * 3,
    });
  }
  if (arg % 3 === 1) {
    return imported_6("span", {
      class: local_2d84c379.brand,
      children: imported_6(local_11cb3c7c, {
        height: 10 + (arg % 3) * 2,
      }),
    });
  }
  return imported_6("span", {
    class: local_2d84c379.dot,
  });
}
function fn_25643660() {
  const [local, local_2] = imported_14(true);
  const local_3 = imported_9(null);
  imported_10(() => {
    const local = requestAnimationFrame(() => {
      var local;
      var local_2;
      if (
        (local_2 =
          (local = local_3.current) == null ? undefined : local.showPopover) ==
        null
      ) {
        return undefined;
      }
      return local_2.call(local);
    });
    const local_2 = setTimeout(() => local_2(false), local_f06debfc_34);
    return () => {
      cancelAnimationFrame(local);
      clearTimeout(local_2);
    };
  }, []);
  if (local) {
    return imported_6("div", {
      ref: local_3,
      popover: "manual",
      class: local_2d84c379.layer,
      "aria-hidden": "true",
      children: imported_6("div", {
        class: local_2d84c379.burst,
        children: Array.from(
          {
            length: local_f06debfc_33,
          },
          (arg, arg_2) => {
            const local =
              (Math.PI * 2 * arg_2) / local_f06debfc_33 +
              ((arg_2 * 13) % 7) * 0.05;
            const local_2 = 180 + ((arg_2 * 37) % 5) * 50;
            return imported_6(
              "span",
              {
                class: local_2d84c379.piece,
                style: {
                  "--x": `${Math.cos(local) * local_2}px`,
                  "--y": `${Math.sin(local) * local_2}px`,
                  "--r": `${((arg_2 * 47) % 120) - 60}deg`,
                  animationDelay: `${(arg_2 % 4) * 30}ms`,
                },
                children: imported_6(fn_a9cc01fd, {
                  index: arg_2,
                }),
              },
              arg_2,
            );
          },
        ),
      }),
    });
  }
  return null;
}
const local_ce349368 = "_progress_suda8_1";
const local_92bee978 = "_row_suda8_9";
const local_aec4a7b3 = "_faces_suda8_16";
const local_41171c59 = "_face_suda8_16";
const local_a25d66ff = "_count_suda8_27";
const local_1dc02db4 = "_track_suda8_38";
const local_bb1717f5 = "_bar_suda8_43";
const local_9365051d = "_actions_suda8_58";
const local_b7b10563 = {
  progress: local_ce349368,
  row: local_92bee978,
  faces: local_aec4a7b3,
  face: local_41171c59,
  count: local_a25d66ff,
  track: local_1dc02db4,
  bar: local_bb1717f5,
  actions: local_9365051d,
};
function fn_f18cfad6({ onInvite: arg }) {
  const local = imported_7(local_dc634aac_2, (arg) => arg);
  const local_2 = imported_7(imported_55, (arg) => {
    if (arg.status === "ready") {
      return arg.award;
    }
    return null;
  });
  const local_3 = imported_7(local_19d784d6, (arg) => arg);
  if (!local || !local_2) {
    return null;
  }
  return imported_6(
    fn_0cd7a315,
    {
      award: local_2,
      ballot: local_3,
      count: local.count,
      onInvite: arg,
    },
    local.id,
  );
}
function fn_0cd7a315({
  award: arg,
  ballot: arg_2,
  count: arg_3,
  onInvite: arg_4,
}) {
  const local = arg.nominations.length;
  const local_2 = Object.entries(arg_2);
  const local_3 = local - local_2.length;
  const local_4 = local_bc304dab(arg.nominations).find((arg) => !arg_2[arg.id]);
  const local_5 = () => local_dc634aac_2.set(null);
  const local_6 = imported_49(location.pathname).startsWith("/vote/");
  const local_7 = () => {
    local_5();
    if (local_4) {
      if (imported_49(location.pathname) !== "./site/index.html") {
        fn_744fb1a9(imported_50("./site/index.html"));
      }
      fn_58bddb6d(local_4.id, "start");
    }
  };
  const local_8 = async () => {
    const local = local_6
      ? location.origin + location.pathname
      : location.origin + imported_50("./site/index.html");
    if (imported_78()) {
      return navigator
        .share({
          title: arg.settings.title,
          url: local,
        })
        .catch(() => {});
    }
    if (!local_6) {
      local_5();
      return arg_4();
    }
    try {
      await navigator.clipboard.writeText(local);
      imported_20("Ссылка на канал скопирована");
    } catch {
      imported_20("Не получилось скопировать ссылку", {
        tone: "error",
      });
    }
  };
  return imported_6(imported_19, {
    children: [
      imported_6(fn_25643660, {}),
      imported_6(fn_e3636dd6, {
        isOpen: true,
        onClose: local_5,
        title:
          local_3 === 0
            ? "Вы прошли всю премию"
            : arg_3 === 1
              ? "Голос принят"
              : "Голоса приняты",
        description:
          local_3 === 0
            ? `Голоса есть во всех ${local} номинациях. Итоги покажем ${local_3f8e7d5d(arg.settings.resultsAt)}, а до конца голосования любой голос можно поменять.`
            : `Вы проголосовали в ${local_2.length} из ${local} ${imported_56(local, ["номинации", "номинаций", "номинаций"])}. Остальные ждут, а свой выбор можно поменять в любой день до конца голосования.`,
        children: [
          imported_6("section", {
            class: local_b7b10563.progress,
            children: [
              imported_6("div", {
                class: local_b7b10563.row,
                children: [
                  imported_6("span", {
                    class: local_b7b10563.faces,
                    "aria-hidden": "true",
                    children: local_2.slice(-6).map(([arg, arg_2]) => {
                      const local = fn_9e4ffed0(arg, arg, arg_2);
                      return imported_6(
                        fn_7137b97e,
                        {
                          src: local.src,
                          name: local.name,
                          isEmblem: local.isEmblem,
                          size: 36,
                          class: local_b7b10563.face,
                        },
                        local.key,
                      );
                    }),
                  }),
                  imported_6("span", {
                    class: local_b7b10563.count,
                    children: [
                      local_2.length,
                      imported_6("span", {
                        children: ["./site/index.html", local],
                      }),
                    ],
                  }),
                ],
              }),
              imported_6("div", {
                class: local_b7b10563.track,
                style: {
                  "--p": local_2.length / local,
                },
                children: imported_6("div", {
                  class: local_b7b10563.bar,
                  role: "img",
                  "aria-label": `${local_2.length} из ${local}`,
                  children: imported_6("span", {
                    style: {
                      width: `${(local_2.length / local) * 100}%`,
                    },
                  }),
                }),
              }),
            ],
          }),
          imported_6("div", {
            class: local_b7b10563.actions,
            children: [
              local_3 > 0 &&
                local_4 &&
                imported_6(imported_24, {
                  size: "lg",
                  fullWidth: true,
                  onClick: local_7,
                  children: imported_6("span", {
                    class: imported_38.ellipsis,
                    children: local_6
                      ? `Ещё ${local_3} ${imported_56(local_3, ["номинация", "номинации", "номинаций"])}`
                      : `Дальше: ${local_4.title}`,
                  }),
                }),
              imported_6(imported_24, {
                size: "lg",
                fullWidth: true,
                variant: local_3 > 0 ? "secondary" : "primary",
                onClick: local_8,
                children: [
                  imported_6(imported_35, {
                    size: 20,
                  }),
                  "Позвать голосовать",
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
const local_0259f82e = "./assets/finale-desktop-blw-qf6-ug.webp";
const local_6f1d29f2 = "./assets/finale-mobile-bu0-mr4kb.webp";
const local_b5e4dd12 = "_footer_7lub8_1";
const local_1cfb9ad0 = "_finale_7lub8_13";
const local_f5332d77 = "_scene_7lub8_25";
const local_ab4e1be6 = "_backdrop_7lub8_41";
const local_4f84932a = "_stage_7lub8_62";
const local_9c05da51 = "_sphere_7lub8_67";
const local_1b2ae478 = "_caption_7lub8_127";
const local_dae5e91b = "_motto_7lub8_140";
const local_a22b5edd = "_bottom_7lub8_149";
const local_34a1e504 = "_lockup_7lub8_170";
const local_14cc185b = "_links_7lub8_187";
const local_9c9be10a = {
  footer: local_b5e4dd12,
  finale: local_1cfb9ad0,
  scene: local_f5332d77,
  backdrop: local_ab4e1be6,
  stage: local_4f84932a,
  sphere: local_9c05da51,
  caption: local_1b2ae478,
  motto: local_dae5e91b,
  bottom: local_a22b5edd,
  lockup: local_34a1e504,
  links: local_14cc185b,
};
function fn_603aab5d({ onInvite: arg }) {
  const local = imported_9(null);
  fn_36f5b3ee(local, 1);
  return imported_6("footer", {
    class: local_9c9be10a.footer,
    children: [
      imported_6("div", {
        ref: local,
        class: local_9c9be10a.finale,
        children: imported_6("div", {
          class: local_9c9be10a.scene,
          children: [
            imported_6("picture", {
              class: local_9c9be10a.backdrop,
              "aria-hidden": "true",
              children: [
                imported_6("source", {
                  media: "(orientation: portrait)",
                  srcset: local_6f1d29f2,
                  width: 1170,
                  height: 1805,
                }),
                imported_6("img", {
                  loading: "lazy",
                  decoding: "async",
                  src: local_0259f82e,
                  alt: "",
                  width: 2560,
                  height: 1440,
                }),
              ],
            }),
            imported_6("div", {
              class: local_9c9be10a.stage,
              children: imported_6("img", {
                loading: "lazy",
                decoding: "async",
                class: local_9c9be10a.sphere,
                src: local_d948ae80,
                alt: "",
                width: 900,
                height: 900,
              }),
            }),
            imported_6("div", {
              class: local_9c9be10a.caption,
              children: [
                imported_6("p", {
                  class: local_9c9be10a.motto,
                  children: "У каждого голоса есть свой автор",
                }),
                arg &&
                  imported_6(imported_24, {
                    size: "lg",
                    onClick: arg,
                    children: "Позвать голосовать",
                  }),
              ],
            }),
          ],
        }),
      }),
      imported_6("div", {
        class: local_9c9be10a.bottom,
        children: [
          imported_6("span", {
            class: local_9c9be10a.lockup,
            "aria-label": "YATZ и ИТД",
            children: [
              imported_6("img", {
                src: imported_82,
                alt: "",
                width: 64,
                height: 15,
              }),
              imported_6("span", {
                "aria-hidden": "true",
                children: "×",
              }),
              imported_6(local_11cb3c7c, {
                height: 19,
              }),
            ],
          }),
          imported_6("nav", {
            class: local_9c9be10a.links,
            children: [
              imported_6("a", {
                href: imported_50("/rules"),
                children: "Правила голосования",
              }),
              imported_6("a", {
                href: imported_50("/rules#data"),
                children: "Данные и куки",
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
const local_59390058 = "_page_y8tub_1";
const local_36ba433e = "_dusk_y8tub_16";
const local_f4f6ec49 = "_skeletonSection_y8tub_27";
const local_12c79dcd = "_error_y8tub_32";
const local_b2c62e40 = {
  page: local_59390058,
  dusk: local_36ba433e,
  skeletonSection: local_f4f6ec49,
  error: local_12c79dcd,
};
function fn_f22f4114() {
  return imported_6("div", {
    "aria-busy": "true",
    children: [
      imported_6(fn_a50ee619, {}),
      imported_6("div", {
        class: local_b2c62e40.page,
        children: Array.from(
          {
            length: 3,
          },
          (arg, arg_2) =>
            imported_6(
              local_8f07c4e6,
              {
                class: local_b2c62e40.skeletonSection,
              },
              arg_2,
            ),
        ),
      }),
    ],
  });
}
const local_53aa5ead = "awards:place";
let local_9b12006c_3 = false;
const local_6ef678d6 = () =>
  document.querySelectorAll("#nominations section[id]");
function fn_e2bc4b30() {
  const local = [...local_6ef678d6()].find(
    (arg) => arg.getBoundingClientRect().bottom > 0,
  );
  const local_2 = local
    ? {
        id: local.id,
        top: local.getBoundingClientRect().top,
        y: scrollY,
      }
    : {
        y: scrollY,
      };
  try {
    sessionStorage.setItem(local_53aa5ead, JSON.stringify(local_2));
  } catch {}
}
function fn_7b112a38() {
  if (!local_9b12006c_3) {
    local_9b12006c_3 = true;
    try {
      const local = JSON.parse(
        sessionStorage.getItem(local_53aa5ead) ?? "null",
      );
      const local_2 =
        local != null && local.id ? document.getElementById(local.id) : null;
      if (local) {
        scrollTo(
          0,
          local_2
            ? local_2.getBoundingClientRect().top + scrollY - (local.top ?? 0)
            : local.y,
        );
      }
    } catch {}
  }
  let local = 0;
  const local_2 = () => {
    if (!local) {
      local = requestAnimationFrame(() => {
        local = 0;
        fn_e2bc4b30();
      });
    }
  };
  addEventListener("scroll", local_2, {
    passive: true,
  });
  return () => {
    removeEventListener("scroll", local_2);
    cancelAnimationFrame(local);
  };
}
const local_024457d6 = () => {
  var local;
  const local_2 = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!((local = document.getElementById("nominations")) == null)) {
    local.scrollIntoView({
      behavior: local_2 ? "smooth" : "auto",
    });
  }
};
function fn_2e3e29af({ n: arg }) {
  const local = imported_7(imported_55, (arg) => arg);
  const local_2 = imported_7(local_19d784d6, (arg) => arg);
  const local_3 = imported_7(local_07e94bcf, (arg) => arg);
  const local_4 = local.status === "ready";
  fn_aed3607d({
    data:
      local.status === "ready" ? fn_106e4721(local.award.settings) : undefined,
  });
  imported_10(() => {
    if (local_4) {
      return fn_7b112a38();
    }
  }, [local_4]);
  imported_10(() => {
    if (!local_4 || !arg) {
      return;
    }
    const local = requestAnimationFrame(() => {
      var local;
      const local_2 = document.getElementById(arg);
      if (!(local_2 == null)) {
        local_2.scrollIntoView({
          block: "start",
        });
      }
      if (
        !(
          (local =
            local_2 == null
              ? undefined
              : local_2.querySelector('[aria-checked="true"]')) == null
        )
      ) {
        local.scrollIntoView({
          block: "nearest",
          inline: "center",
        });
      }
    });
    return () => cancelAnimationFrame(local);
  }, [local_4, arg]);
  if (local.status === "loading") {
    return imported_6(fn_f22f4114, {});
  }
  if (local.status === "error") {
    return imported_6("div", {
      class: imported_15(local_b2c62e40.page, local_b2c62e40.error),
      children: imported_6(fn_b7618a8a, {
        title: "Не получилось загрузить номинации",
        text: "Проверьте интернет и попробуйте ещё раз.",
        action: imported_6(imported_24, {
          onClick: imported_58,
          children: "Обновить",
        }),
      }),
    });
  }
  return imported_6(imported_19, {
    children: [
      imported_6(fn_011bffd4, {
        award: local.award,
        actions: local.award.settings.isOpen
          ? [
              {
                label: "Голосовать",
                onClick: local_024457d6,
              },
            ]
          : [],
      }),
      imported_6("div", {
        id: "nominations",
        class: local_b2c62e40.page,
        children: [
          imported_6(fn_a29122dc, {
            award: local.award,
            ballot: local_2,
            draft: local_3,
            onInvite: local_dcbdbd28,
          }),
          imported_6("div", {
            class: local_b2c62e40.dusk,
            "aria-hidden": "true",
          }),
        ],
      }),
      imported_6(fn_603aab5d, {
        onInvite: local_dcbdbd28,
      }),
      imported_6(fn_87ea3a10, {
        award: local.award,
        ballot: local_2,
        draft: local_3,
      }),
    ],
  });
}
const local_a646de7f = "_page_1dt1o_1";
const local_7557b236 = "_back_1dt1o_14";
const local_aa11456f = "_heading_1dt1o_30";
const local_8bcf46d6 = "_title_1dt1o_37";
const local_4c8b7adc = "_block_1dt1o_46";
const local_0851e61e = {
  page: local_a646de7f,
  back: local_7557b236,
  heading: local_aa11456f,
  title: local_8bcf46d6,
  block: local_4c8b7adc,
};
function fn_ca304092(arg) {
  const local = imported_7(imported_55, (arg) => {
    if (arg.status === "ready") {
      return arg.award;
    }
    return null;
  });
  const local_2 = local == null ? undefined : local.settings;
  fn_aed3607d({
    title: `Правила голосования · ${(local_2 == null ? undefined : local_2.title) ?? "Премия YATZ 2026"}`,
  });
  return imported_6("article", {
    class: local_0851e61e.page,
    children: [
      imported_6("a", {
        href: imported_50("./site/index.html"),
        class: local_0851e61e.back,
        children: [
          imported_6(imported_22, {
            size: 20,
          }),
          "Все номинации",
        ],
      }),
      imported_6("div", {
        class: local_0851e61e.heading,
        children: imported_6("h1", {
          class: local_0851e61e.title,
          children: "Правила голосования",
        }),
      }),
      local_2 &&
        imported_6("section", {
          class: local_0851e61e.block,
          children: [
            imported_6("h2", {
              children: "Сроки",
            }),
            imported_6("p", {
              children: [
                "Голосование идёт с ",
                local_72151d15(local_2.startsAt),
                " по ",
                local_72151d15(local_2.endsAt),
                " включительно.",
              ],
            }),
            imported_6("p", {
              children:
                "Все голоса будут проверены на подлинность, и количество голосов у каждого номинанта будет скрыто до итогов.",
            }),
            local != null && local.results
              ? imported_6("p", {
                  children: [
                    local_72151d15(local_2.resultsAt),
                    " состоялась церемония награждения премии YATZ, на которой были объявлены победители. Посмотреть церемонию можно на YouTube-канале ",
                    imported_6("a", {
                      href: local_c3fb88ed,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      children: "nowkie",
                    }),
                    ".",
                  ],
                })
              : imported_6("p", {
                  children: [
                    local_72151d15(local_2.resultsAt),
                    " состоится церемония награждения премии YATZ, на которой будут объявлены победители. Посмотреть церемонию в прямом эфире можно будет на YouTube-канале ",
                    imported_6("a", {
                      href: local_c3fb88ed,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      children: "nowkie",
                    }),
                    ".",
                  ],
                }),
          ],
        }),
      imported_6("section", {
        class: local_0851e61e.block,
        children: [
          imported_6("h2", {
            children: "Как голосовать",
          }),
          imported_6("p", {
            children:
              "В каждой номинации выберите одного автора. В некоторых номинациях можно предложить любой другой канал, если его нет в списке. В «Своей номинации» номинацию придумываете вы сами.",
          }),
          imported_6("p", {
            children:
              "До отправки выбор можно менять сколько угодно раз. Отправленный голос тоже можно поменять: кнопка «Переголосовать» в номинации работает до конца голосования.",
          }),
        ],
      }),
      imported_6("section", {
        class: local_0851e61e.block,
        children: [
          imported_6("h2", {
            children: "Кто может голосовать",
          }),
          imported_6("p", {
            children:
              "С одного номера телефона в каждой номинации засчитывается один голос. Его можно поменять до конца голосования. Номер подтверждаем звонком или кодом в приложении ИТД.",
          }),
        ],
      }),
      imported_6("section", {
        class: local_0851e61e.block,
        children: [
          imported_6("h2", {
            children: "Без накрутки",
          }),
          imported_6("p", {
            children:
              "Можно приглашать проголосовать друзей или подписчиков. Платить за голоса или обещать за них что-то нельзя: деньги, баллы, подарки, участие в розыгрыше. Также нельзя голосовать автоматически или с чужих номеров.",
          }),
        ],
      }),
      imported_6("section", {
        id: "data",
        class: local_0851e61e.block,
        children: [
          imported_6("h2", {
            children: "Данные и куки",
          }),
          imported_6("p", {
            children:
              "Куки нужны, чтобы вы оставались в аккаунте. Выбор до отправки хранится в памяти браузера, чтобы не потерялся при перезагрузке. Номер телефона нужен, чтобы подтвердить вход и проверить, что с одного номера голосуют один раз.",
          }),
        ],
      }),
    ],
  });
}
function fn_26cd2dcd(arg, arg_2) {
  let local;
  const local_2 = fn_ee7d4b9d(arg, arg_2);
  const local_3 =
    (local = local_2[0]) == null ? undefined : local.nominee.channel;
  const [local_4, local_5] = imported_14(null);
  const [local_6, local_7] = imported_14(0);
  imported_10(() => {
    if (local_3) {
      return;
    }
    let local = true;
    local_5(null);
    imported_65
      .searchChannels(`@${arg_2}`, {
        deep: true,
      })
      .then(
        ({ channels: arg }) =>
          local &&
          local_5({
            slug: arg_2,
            channel: arg.find((arg) => local_1578a650(arg, arg_2)) ?? null,
          }),
      )
      .catch(
        () =>
          local &&
          local_5({
            slug: arg_2,
            isFailed: true,
          }),
      );
    return () => {
      local = false;
    };
  }, [arg_2, !!local_3, local_6]);
  if (local_3) {
    return {
      status: "found",
      channel: local_3,
      entries: local_2,
    };
  }
  if ((local_4 == null ? undefined : local_4.slug) !== arg_2) {
    return {
      status: "loading",
    };
  }
  if ("isFailed" in local_4) {
    return {
      status: "error",
      retry: () => local_7((arg) => arg + 1),
    };
  }
  if (local_4.channel) {
    return {
      status: "found",
      channel: local_4.channel,
      entries: [],
    };
  }
  return {
    status: "missing",
  };
}
const local_4dec6f30 = "_row_a9knd_1";
const local_d6e0094f = "_visual_a9knd_26";
const local_a20eb4eb = "_noCover_a9knd_46";
const local_93f4fed1 = "_backdrop_a9knd_51";
const local_bf1b28a3 = "_badge_a9knd_58";
const local_1530ae58 = "_body_a9knd_72";
const local_a1fc59f3 = "_title_a9knd_79";
const local_f7b57607 = "_show_a9knd_92";
const local_4692966d = "_place_a9knd_100";
const local_a692992b = "_rivals_a9knd_106";
const local_67e8de99 = "_faces_a9knd_115";
const local_250602eb = "_face_a9knd_115";
const local_332fda0b = "_rivalNames_a9knd_132";
const local_32b8d848 = "_action_a9knd_139";
const local_119a8ef2 = "_focused_a9knd_149";
const local_7158ecdb = "_done_a9knd_182";
const local_1baf8b86 = "_locked_a9knd_183";
const local_51167c87 = "_options_a9knd_202";
const local_6ccf3323 = "_option_a9knd_202";
const local_0cf81a5b = "_thumb_a9knd_229";
const local_b0c9350e = "_optionName_a9knd_237";
const local_5377f99a = {
  row: local_4dec6f30,
  visual: local_d6e0094f,
  noCover: local_a20eb4eb,
  backdrop: local_93f4fed1,
  badge: local_bf1b28a3,
  body: local_1530ae58,
  title: local_a1fc59f3,
  show: local_f7b57607,
  place: local_4692966d,
  rivals: local_a692992b,
  faces: local_67e8de99,
  face: local_250602eb,
  rivalNames: local_332fda0b,
  action: local_32b8d848,
  focused: local_119a8ef2,
  done: local_7158ecdb,
  locked: local_1baf8b86,
  options: local_51167c87,
  option: local_6ccf3323,
  thumb: local_0cf81a5b,
  optionName: local_b0c9350e,
};
const local_f06debfc_35 = 4;
function fn_eb5449d7(arg, arg_2, arg_3) {
  if (!arg_3) {
    return null;
  }
  const { nominees: local } = arg;
  const local_2 = local.reduce((arg, arg_2) => arg + (arg_3[arg_2.id] ?? 0), 0);
  return `${[...local].sort((arg, arg_2) => (arg_3[arg_2.id] ?? 0) - (arg_3[arg.id] ?? 0)).findIndex((arg) => arg.id === arg_2) + 1} место из ${local.length} · ${local_290fba31(arg_3[arg_2] ?? 0, local_2)}%`;
}
const local_76638b37 = (arg, arg_2) => {
  var local;
  if (arg_2.kind === "name") {
    return arg_2.note;
  }
  if (arg_2.kind === "suggestion") {
    return arg_2.channel.title;
  }
  return (
    ((local = arg.nominees.find((arg) => arg.id === arg_2.nomineeId)) == null
      ? undefined
      : local.name) ?? ""
  );
};
function fn_2a95f82e({
  nomination: arg,
  nominees: arg_2,
  channel: arg_3,
  results: arg_4,
  vote: arg_5,
  choice: arg_6,
  isOpen: arg_7,
  isFocused: arg_8,
}) {
  const local = (arg) => {
    if ((arg == null ? undefined : arg.kind) === "nominee") {
      return arg_2.find((arg) => arg.id === arg.nomineeId);
    }
  };
  const local_2 = local(arg_5);
  const local_3 = local(arg_6);
  const local_4 = local_2 ?? local_3 ?? arg_2[0];
  const local_5 = arg_2.length > 1;
  const local_6 = arg.nominees.filter((arg) => !arg_2.includes(arg));
  const local_7 = arg_2
    .map((arg) => ({
      nominee: arg,
      place: fn_eb5449d7(arg, arg.id, arg_4),
    }))
    .filter((arg) => arg.place);
  const local_8 = (arg) =>
    fn_500615b2(arg.id, {
      kind: "nominee",
      nomineeId: arg.id,
    });
  const local_9 = () => {
    if (local_2) {
      return imported_6("p", {
        class: local_5377f99a.done,
        children: [
          imported_6(imported_13, {
            size: 20,
            trigger: true,
          }),
          local_5 ? `Голос принят: ${local_2.name}` : "Голос принят",
        ],
      });
    }
    const local =
      arg_5 &&
      imported_6("p", {
        class: local_5377f99a.locked,
        children: ["Ваш голос: ", local_76638b37(arg, arg_5)],
      });
    if (arg_7) {
      if (local && !local_5) {
        return imported_6(imported_19, {
          children: [
            local,
            imported_6(imported_24, {
              size: "lg",
              fullWidth: true,
              variant: "secondary",
              onClick: () => local_8(local_4),
              "aria-pressed": !!local_3,
              children: local_3
                ? imported_6(imported_19, {
                    children: [
                      imported_6(imported_13, {
                        size: 20,
                        trigger: true,
                      }),
                      "Выбрано, снять",
                    ],
                  })
                : `Переголосовать за ${local_4.name}`,
            }),
          ],
        });
      }
      if (local_5) {
        return imported_6(imported_19, {
          children: [
            local,
            imported_6("div", {
              class: local_5377f99a.options,
              role: "group",
              "aria-label": `Что из ${arg_3.title}`,
              children: arg_2.map((arg) =>
                imported_6(
                  "button",
                  {
                    type: "button",
                    class: local_5377f99a.option,
                    "aria-pressed": arg === local_3,
                    onClick: () => local_8(arg),
                    children: [
                      arg.cover &&
                        imported_6("img", {
                          src: imported_80(arg.cover, 256),
                          onError: imported_81(arg.cover),
                          alt: "",
                          class: local_5377f99a.thumb,
                        }),
                      imported_6("span", {
                        class: local_5377f99a.optionName,
                        children: arg.name,
                      }),
                      arg === local_3 &&
                        imported_6(imported_13, {
                          size: 20,
                          trigger: true,
                        }),
                    ],
                  },
                  arg.id,
                ),
              ),
            }),
          ],
        });
      }
      return imported_6(imported_24, {
        size: "lg",
        fullWidth: true,
        variant: local_3 ? "secondary" : "primary",
        onClick: () => local_8(local_4),
        "aria-pressed": !!local_3,
        children: local_3
          ? imported_6(imported_19, {
              children: [
                imported_6(imported_13, {
                  size: 20,
                  trigger: true,
                }),
                "Выбрано, снять",
              ],
            })
          : "Голосовать",
      });
    }
    return (
      local ||
      (local_7.length > 0
        ? null
        : imported_6("p", {
            class: local_5377f99a.locked,
            children: "Голосование закончилось",
          }))
    );
  };
  return imported_6("article", {
    id: arg.id,
    class: imported_15(local_5377f99a.row, arg_8 && local_5377f99a.focused),
    "data-state": local_2 ? "voted" : local_3 ? "chosen" : undefined,
    children: [
      imported_6("div", {
        class: imported_15(
          local_5377f99a.visual,
          !local_4.cover && local_5377f99a.noCover,
        ),
        children: local_4.cover
          ? imported_6("img", {
              src: imported_80(local_4.cover, 1080),
              onError: imported_81(local_4.cover),
              alt: "",
            })
          : imported_6(imported_19, {
              children: [
                arg_3.banner &&
                  imported_6("img", {
                    src: imported_80(arg_3.banner, 1080),
                    onError: imported_81(arg_3.banner),
                    alt: "",
                    class: local_5377f99a.backdrop,
                  }),
                imported_6(fn_7137b97e, {
                  src: arg_3.avatar,
                  name: arg_3.title,
                  size: "fill",
                  class: local_5377f99a.badge,
                }),
              ],
            }),
      }),
      imported_6("div", {
        class: local_5377f99a.body,
        children: [
          imported_6("h3", {
            class: local_5377f99a.title,
            children: imported_67(arg.title),
          }),
          local_4.cover &&
            !local_5 &&
            imported_6("p", {
              class: local_5377f99a.show,
              children: local_4.name,
            }),
          local_7.map(({ nominee: arg, place: arg_2 }) =>
            imported_6(
              "p",
              {
                class: local_5377f99a.place,
                children: local_5 ? `«${arg.name}»: ${arg_2}` : arg_2,
              },
              arg.id,
            ),
          ),
          imported_6("p", {
            class: local_5377f99a.rivals,
            children: [
              imported_6("span", {
                class: local_5377f99a.faces,
                "aria-hidden": "true",
                children: local_6.slice(0, local_f06debfc_35).map((arg) => {
                  var local;
                  return imported_6(
                    fn_7137b97e,
                    {
                      src:
                        ((local = arg.channel) == null
                          ? undefined
                          : local.avatar) ?? arg.cover,
                      name: arg.name,
                      size: 24,
                      class: local_5377f99a.face,
                    },
                    arg.id,
                  );
                }),
              }),
              imported_6("span", {
                class: local_5377f99a.rivalNames,
                children: [
                  "Соперники: ",
                  local_6
                    .slice(0, 2)
                    .map((arg) => arg.name)
                    .join(", "),
                  local_6.length > 2 && ` и ещё ${local_6.length - 2}`,
                ],
              }),
            ],
          }),
        ],
      }),
      imported_6("div", {
        class: local_5377f99a.action,
        children: local_9(),
      }),
    ],
  });
}
const local_662da456 = "_skeleton_8wy7s_1";
const local_a9718d5a = "_cover_8wy7s_6";
const local_e946b9b2 = "_banner_8wy7s_32";
const local_202c75a6 = "_identity_8wy7s_43";
const local_f39970c5 = "_avatar_8wy7s_51";
const local_61d94e82 = "_title_8wy7s_56";
const local_9f79fffb = "_plainTitle_8wy7s_66";
const local_e2569756 = "_meta_8wy7s_75";
const local_7acf57d1 = "_share_8wy7s_80";
const local_528f92d3 = "_page_8wy7s_84";
const local_7779e6f3 = "_suggest_8wy7s_98";
const local_b74be946 = "_sectionTitle_8wy7s_112";
const local_00e98bff = "_sectionMeta_8wy7s_124";
const local_8d12f1ca = "_listTitle_8wy7s_130";
const local_9805a72d = "_finder_8wy7s_143";
const local_6021170c = "_focus_8wy7s_149";
const local_1edcaf45 = "_focusTitle_8wy7s_165";
const local_11b8b0cf = "_chips_8wy7s_174";
const local_89f85891 = "_chip_8wy7s_174";
const local_5615f0b8 = "_more_8wy7s_197";
const local_d834f918 = "_moreTitle_8wy7s_221";
const local_3e53221d = "_moreMeta_8wy7s_226";
const local_93dc6472 = {
  skeleton: local_662da456,
  cover: local_a9718d5a,
  banner: local_e946b9b2,
  identity: local_202c75a6,
  avatar: local_f39970c5,
  title: local_61d94e82,
  plainTitle: local_9f79fffb,
  meta: local_e2569756,
  share: local_7acf57d1,
  page: local_528f92d3,
  suggest: local_7779e6f3,
  sectionTitle: local_b74be946,
  sectionMeta: local_00e98bff,
  listTitle: local_8d12f1ca,
  finder: local_9805a72d,
  focus: local_6021170c,
  focusTitle: local_1edcaf45,
  chips: local_11b8b0cf,
  chip: local_89f85891,
  more: local_5615f0b8,
  moreTitle: local_d834f918,
  moreMeta: local_3e53221d,
};
const local_4a8213c1 = (arg, arg_2, arg_3) => {
  const local = arg[arg_2];
  return (
    (local == null ? undefined : local.kind) === "suggestion" &&
    local.channel.id === arg_3.id
  );
};
function fn_f930c9b8({
  channel: arg,
  nominations: arg_2,
  ballot: arg_3,
  draft: arg_4,
  focusId: arg_5,
}) {
  const local = arg_2.filter((arg) => local_ba0e943e(arg) && !arg_3[arg.id]);
  const local_2 = local.find((arg) => arg.id === arg_5);
  const local_3 = local_2 ? local_4a8213c1(arg_4, local_2.id, arg) : false;
  const local_4 = (arg) => {
    const local = local
      .filter((arg) => local_4a8213c1(arg_4, arg.id, arg))
      .map((arg) => arg.id);
    local_e4d4ebe1(local);
    if (!local.includes(arg)) {
      fn_500615b2(arg, {
        kind: "suggestion",
        channel: arg,
      });
    }
  };
  return imported_6(imported_19, {
    children: [
      local_2 &&
        imported_6("section", {
          id: local_2.id,
          class: local_93dc6472.focus,
          children: [
            imported_6("p", {
              class: local_93dc6472.sectionMeta,
              children:
                "Канала пока нет среди номинантов, но его можно предложить",
            }),
            imported_6("h2", {
              class: local_93dc6472.focusTitle,
              children: imported_67(local_2.title),
            }),
            imported_6(imported_24, {
              size: "lg",
              variant: local_3 ? "secondary" : "primary",
              onClick: () => local_4(local_2.id),
              "aria-pressed": local_3,
              children: local_3
                ? imported_6(imported_19, {
                    children: [
                      imported_6(imported_13, {
                        size: 20,
                        trigger: true,
                      }),
                      "Предложено, снять",
                    ],
                  })
                : `Предложить ${arg.title}`,
            }),
          ],
        }),
      imported_6("section", {
        class: local_93dc6472.suggest,
        children: [
          imported_6("h2", {
            class: local_93dc6472.sectionTitle,
            children: local_2
              ? "Или в другой номинации"
              : "Где предложить канал",
          }),
          imported_6("p", {
            class: local_93dc6472.sectionMeta,
            children: local_2
              ? "Один канал можно предложить только в одну номинацию."
              : `${arg.title} пока нет среди номинантов. Выберите одну номинацию, другие зрители смогут поддержать.`,
          }),
          imported_6("div", {
            class: local_93dc6472.chips,
            children: local
              .filter((arg) => arg !== local_2)
              .map((arg) =>
                imported_6(
                  "button",
                  {
                    type: "button",
                    class: local_93dc6472.chip,
                    "aria-pressed": local_4a8213c1(arg_4, arg.id, arg),
                    onClick: () => local_4(arg.id),
                    children: arg.title,
                  },
                  arg.id,
                ),
              ),
          }),
        ],
      }),
    ],
  });
}
const local_f06debfc_36 = 28;
const local_ebd106db = ["номинация", "номинации", "номинаций"];
function fn_dde2d81d({ handle: arg = "", n: arg_2 }) {
  const local = imported_7(imported_55, (arg) => arg);
  const local_2 = imported_7(local_19d784d6, (arg) => arg);
  const local_3 = imported_7(local_07e94bcf, (arg) => arg);
  if (local.status === "loading") {
    return imported_6(local_8f07c4e6, {
      class: local_93dc6472.skeleton,
    });
  }
  if (local.status === "error") {
    return imported_6("div", {
      class: local_93dc6472.page,
      children: imported_6(fn_b7618a8a, {
        title: "Не получилось загрузить премию",
        action: imported_6(imported_24, {
          onClick: imported_58,
          children: "Обновить",
        }),
      }),
    });
  }
  return imported_6(fn_585227d2, {
    award: local.award,
    handle: arg,
    focusId: arg_2,
    ballot: local_2,
    draft: local_3,
  });
}
function fn_93a7bba9(arg) {
  const local = new Map();
  if (arg.status !== "found") {
    return [];
  }
  for (const { nomination: local, nominee: local_2 } of arg.entries) {
    const local = local.get(local.id) ?? {
      nomination: local,
      nominees: [],
    };
    local.nominees.push(local_2);
    local.set(local.id, local);
  }
  return [...local.values()];
}
async function fn_32680db4() {
  if (imported_61.get().status === "loading") {
    await new Promise((arg) => {
      const local = imported_61.subscribe(() => {
        if (imported_61.get().status !== "loading") {
          local();
          arg();
        }
      });
    });
  }
  if (imported_61.get().status === "user") {
    await fn_48e4aeb1().catch(() => {});
  }
}
function fn_585227d2({
  award: arg,
  handle: arg_2,
  focusId: arg_3,
  ballot: arg_4,
  draft: arg_5,
}) {
  const local = fn_26cd2dcd(arg.nominations, arg_2);
  const [local_2, local_3] = imported_14(false);
  const local_4 =
    local.status === "found"
      ? local_8e4a05e0(arg.nominations, local.channel)
      : null;
  const local_5 = fn_93a7bba9(local);
  const { results: local_6, settings: local_7 } = arg;
  fn_aed3607d({
    title: local_4
      ? `${local_7.isOpen ? `Голосуйте за ${local_4}` : `${local_4}: итоги`} · ${local_7.title}`
      : undefined,
    isIndexed: local.status !== "missing",
  });
  const local_8 =
    local.status === "found" && local_5.length === 0
      ? arg.nominations.find((arg) => arg.id === arg_3 && local_ba0e943e(arg))
      : undefined;
  const local_9 =
    local.status === "found" &&
    local_7.isOpen &&
    (local_5.length > 0 || local_8 !== undefined);
  imported_10(() => {
    if (!local_9 || !local_4 || local.status !== "found") {
      return;
    }
    let local = false;
    fn_32680db4().then(() => {
      if (!local) {
        fn(local.channel, local_4);
      }
    });
    return () => {
      local = true;
    };
  }, [local_9, local_4]);
  function fn(arg, arg_2) {
    const local = local_19d784d6.get();
    const local_2 = local_07e94bcf.get();
    const local_3 = (arg) => !local[arg] && !local_2[arg];
    const local_4 = (arg) =>
      imported_20(
        `Ваш выбор в номинации «${arg}»: ${arg_2}. Осталось отправить голос.`,
      );
    if (local_8) {
      const local = new Set(
        arg.nominations.filter(local_ba0e943e).map((arg) => arg.id),
      );
      const local_2 = fn_ba813239(local, local_2, local)
        .split("./entry.js")
        .includes(arg.id);
      if (local_3(local_8.id) && !local_2) {
        fn_500615b2(local_8.id, {
          kind: "suggestion",
          channel: arg,
        });
        local_4(local_8.title);
      }
      fn_744fb1a9(
        `${imported_50("./site/index.html")}?n=${encodeURIComponent(local_8.id)}`,
        true,
      );
      return;
    }
    const local_5 = local_5.find((arg) => arg.nomination.id === arg_3);
    const local_6 = (local_5 ? [local_5] : local_5).filter(
      (arg) => arg.nominees.length === 1 && local_3(arg.nomination.id),
    );
    for (const { nomination: local, nominees: local_2 } of local_6) {
      fn_500615b2(local.id, {
        kind: "nominee",
        nomineeId: local_2[0].id,
      });
    }
    if (local_6.length === 1) {
      local_4(local_6[0].nomination.title);
    }
    if (local_6.length > 1) {
      imported_20(
        `Ваш выбор в ${local_6.length} ${imported_56(local_6.length, ["номинации", "номинациях", "номинациях"])}: ${arg_2}. Осталось отправить голос.`,
      );
    }
    fn_744fb1a9(
      `${imported_50("./site/index.html")}?n=${encodeURIComponent((local_5 ?? local_6[0] ?? local_5[0]).nomination.id)}`,
      true,
    );
  }
  if (local.status === "loading" || local_9) {
    return imported_6(local_8f07c4e6, {
      class: local_93dc6472.skeleton,
    });
  }
  if (local.status === "error") {
    return imported_6("div", {
      class: local_93dc6472.page,
      children: imported_6(fn_b7618a8a, {
        title: "Не получилось найти канал",
        text: "Проверьте интернет и попробуйте ещё раз.",
        action: imported_6(imported_24, {
          onClick: local.retry,
          children: "Обновить",
        }),
      }),
    });
  }
  if (local.status === "missing") {
    return imported_6(imported_19, {
      children: [
        imported_6("section", {
          class: local_93dc6472.cover,
          children: imported_6("div", {
            class: local_93dc6472.identity,
            children: [
              imported_6("h1", {
                class: local_93dc6472.title,
                children: "Канал не нашли",
              }),
              imported_6("p", {
                class: local_93dc6472.meta,
                children: "Проверьте ссылку или найдите канал по названию.",
              }),
            ],
          }),
        }),
        imported_6("div", {
          class: local_93dc6472.page,
          children: [
            imported_6("section", {
              class: local_93dc6472.finder,
              children: imported_6(fn_d9b62f58, {
                award: arg,
                onPick: (arg) => fn_744fb1a9(local_bc6cecb9(arg)),
              }),
            }),
            imported_6("a", {
              href: imported_50("./site/index.html"),
              class: local_93dc6472.more,
              children: [
                imported_6("span", {
                  children: [
                    imported_6("span", {
                      class: local_93dc6472.moreTitle,
                      children: "Все номинации",
                    }),
                    imported_6("span", {
                      class: local_93dc6472.moreMeta,
                      children: `${arg.nominations.length} ${imported_56(arg.nominations.length, local_ebd106db)} в одной ленте`,
                    }),
                  ],
                }),
                imported_6(imported_26, {
                  size: 24,
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  const { channel: local_10 } = local;
  const local_11 = local_8e4a05e0(arg.nominations, local_10);
  const local_12 = local_5.length > 0;
  const local_13 = local_5.find((arg) => arg.nomination.id === arg_3);
  const local_14 = local_5.filter((arg) => arg !== local_13);
  const local_15 = arg.nominations.length - local_5.length;
  const local_16 = (arg) =>
    imported_6(
      fn_2a95f82e,
      {
        nomination: arg.nomination,
        nominees: arg.nominees,
        channel: local_10,
        results: local_6,
        vote: arg_4[arg.nomination.id],
        choice: arg_5[arg.nomination.id],
        isOpen: local_7.isOpen,
        isFocused: arg === local_13,
      },
      arg.nomination.id,
    );
  return imported_6(imported_19, {
    children: [
      imported_6("section", {
        class: local_93dc6472.cover,
        children: [
          local_10.banner &&
            imported_6("img", {
              src: imported_80(local_10.banner, 1080),
              onError: imported_81(local_10.banner),
              alt: "",
              class: local_93dc6472.banner,
            }),
          imported_6("div", {
            class: local_93dc6472.identity,
            children: [
              imported_6(fn_7137b97e, {
                src: local_10.avatar,
                name: local_11,
                size: 112,
                class: local_93dc6472.avatar,
              }),
              imported_6("h1", {
                class: local_93dc6472.title,
                children:
                  local_11.length > local_f06debfc_36
                    ? imported_6(imported_19, {
                        children: [
                          local_12 &&
                            local_7.isOpen &&
                            imported_67("Голосуйте за"),
                          imported_6("span", {
                            class: local_93dc6472.plainTitle,
                            children: local_11,
                          }),
                        ],
                      })
                    : imported_67(
                        local_12 && local_7.isOpen
                          ? `Голосуйте за ${local_11}`
                          : local_11,
                      ),
              }),
              imported_6("p", {
                class: local_93dc6472.meta,
                children: [
                  local_13
                    ? `в номинации «${local_13.nomination.title}»`
                    : local_10.handle,
                  local_12 &&
                    !local_13 &&
                    ` · ${local_5.length} ${imported_56(local_5.length, local_ebd106db)}`,
                ],
              }),
              local_7.isOpen &&
                imported_6(imported_24, {
                  variant: "secondary",
                  class: local_93dc6472.share,
                  onClick: () => local_3(true),
                  children: [
                    imported_6(imported_35, {
                      size: 18,
                    }),
                    "Поделиться",
                  ],
                }),
            ],
          }),
        ],
      }),
      imported_6("div", {
        class: local_93dc6472.page,
        children: [
          local_12
            ? imported_6(imported_19, {
                children: [
                  local_13 && local_16(local_13),
                  local_13 &&
                    local_14.length > 0 &&
                    imported_6("h2", {
                      class: local_93dc6472.listTitle,
                      children: `${local_11} ещё в ${local_14.length} ${imported_56(local_14.length, ["номинации", "номинациях", "номинациях"])}`,
                    }),
                  local_14.map(local_16),
                ],
              })
            : local_7.isOpen
              ? imported_6(fn_f930c9b8, {
                  channel: local_10,
                  nominations: arg.nominations,
                  ballot: arg_4,
                  draft: arg_5,
                  focusId: arg_3,
                })
              : imported_6(fn_b7618a8a, {
                  title: "Голосование закончилось",
                  text: "Итоги уже в общей ленте.",
                }),
          imported_6("a", {
            href: imported_50("./site/index.html"),
            class: local_93dc6472.more,
            children: [
              imported_6("span", {
                children: [
                  imported_6("span", {
                    class: local_93dc6472.moreTitle,
                    children: local_12
                      ? `Ещё ${local_15} ${imported_56(local_15, local_ebd106db)}`
                      : "Все номинации",
                  }),
                  imported_6("span", {
                    class: local_93dc6472.moreMeta,
                    children: local_7.isOpen
                      ? "Можно проголосовать и за других авторов"
                      : "Итоги по всем номинациям",
                  }),
                ],
              }),
              imported_6(imported_26, {
                size: 24,
              }),
            ],
          }),
        ],
      }),
      imported_6(fn_87ea3a10, {
        award: arg,
        ballot: arg_4,
        draft: arg_5,
      }),
      imported_6(fn_43aa6c84, {
        isOpen: local_2,
        onClose: () => local_3(false),
        initialId: arg_3,
        ...fn_6214a044(arg, local_10),
      }),
    ],
  });
}
const local_166e8194 = "_notice_1m9pg_1";
const local_8c736d0c = "_ok_1m9pg_32";
const local_7e8a53b8 = "_text_1m9pg_42";
const local_1019f609_2 = {
  notice: local_166e8194,
  ok: local_8c736d0c,
  text: local_7e8a53b8,
};
const local_cef0470d = "awards-cookies-ok";
function fn_72edbbaf() {
  const [local, local_2] = imported_14(
    () => fn_06595304(local_cef0470d, (arg) => arg === true) === true,
  );
  if (local) {
    return null;
  }
  const local_3 = () => {
    fn_fc4ce788(local_cef0470d, true);
    local_2(true);
  };
  return imported_6("div", {
    class: local_1019f609_2.notice,
    role: "region",
    "aria-label": "Куки",
    children: [
      imported_6("p", {
        class: local_1019f609_2.text,
        children: [
          "Куки нужны для входа. ",
          imported_6("a", {
            href: imported_50("/rules#data"),
            children: "Подробнее",
          }),
        ],
      }),
      imported_6(imported_24, {
        class: local_1019f609_2.ok,
        onClick: local_3,
        children: "Понятно",
      }),
    ],
  });
}
const local_003fa968 = "_page_kl2zy_1";
const local_c2837da0_4 = {
  page: local_003fa968,
};
function fn_c142de86(arg) {
  fn_aed3607d({
    title: "Такой страницы нет · Премия YATZ 2026",
    isIndexed: false,
  });
  return imported_6("div", {
    class: local_c2837da0_4.page,
    children: imported_6(fn_b7618a8a, {
      title: "Такой страницы нет",
      text: "Проверьте адрес. Возможно, ссылку скопировали не целиком.",
      action: imported_6(imported_24, {
        size: "lg",
        onClick: () => fn_744fb1a9(imported_50("./site/index.html")),
        children: "На главную",
      }),
    }),
  });
}
const local_0a9fda83_4 = null;
async function fn_0b6c30a9() {
  if (imported_61.get().status !== "user") {
    return local_762404e4();
  }
  await fn_48e4aeb1().catch(() =>
    imported_20(
      "Не получилось загрузить ваши голоса. Обновите страницу чуть позже.",
      {
        tone: "error",
      },
    ),
  );
  if (fn_06de928a()) {
    fn_ab067220(
      {
        title: "Войдите, чтобы оставить голос",
      },
      {
        fromGuest: true,
      },
    );
  }
}
function fn_b0f170f0() {
  if (
    document.visibilityState === "visible" &&
    imported_61.get().status === "user"
  ) {
    fn_48e4aeb1().catch(() => {});
  }
}
function fn_f63c465d() {
  const local = imported_7(imported_55, (arg) => {
    if (arg.status === "ready") {
      return arg.award.settings.title;
    }
  });
  const local_2 = imported_7(imported_55, (arg) => arg.status === "error");
  const local_3 = imported_7(imported_55, (arg) => {
    if (arg.status === "ready") {
      return arg.award;
    }
  });
  const local_4 = imported_7(local_0cd6f1d4_2, (arg) => arg);
  const local_5 = imported_7(
    imported_55,
    (arg) => arg.status !== "ready" || arg.award.settings.isOpen,
  );
  const [local_6, local_7] = imported_14(imported_49(location.pathname));
  const local_8 = imported_9(false);
  imported_10(() => {
    const local = () => {
      local_8.current = true;
    };
    addEventListener("popstate", local);
    return () => removeEventListener("popstate", local);
  }, []);
  imported_10(() => {
    if (
      new URLSearchParams(location.search).has("n") &&
      imported_49(location.pathname) === "./site/index.html"
    ) {
      history.replaceState(history.state, "", location.pathname);
    } else if (!local_8.current) {
      scrollTo(0, 0);
    }
    local_8.current = false;
  }, [local_6]);
  imported_10(() => {
    imported_60();
    imported_58();
    fn_f8d0a9a7();
    document.addEventListener("visibilitychange", fn_b0f170f0);
    addEventListener("focus", fn_b0f170f0);
    const local = imported_61.subscribe(fn_0b6c30a9);
    return () => {
      local();
      document.removeEventListener("visibilitychange", fn_b0f170f0);
      removeEventListener("focus", fn_b0f170f0);
    };
  }, []);
  return imported_6(imported_19, {
    children: [
      imported_6(fn_9e5bce36, {
        title: local,
        canLogin: local_5,
        isOverHero:
          (local_6 === "./site/index.html" && !local_2) ||
          (local_6.startsWith("/vote/") && local !== undefined),
        onCalendar: local_3 ? imported_79 : undefined,
      }),
      imported_6("main", {
        children: imported_6(fn_1889606d, {
          onChange: (arg) => local_7(arg.url.split(/[?#]/)[0]),
          children: [
            imported_6(fn_2e3e29af, {
              path: imported_50("./site/index.html"),
            }),
            imported_6(fn_ca304092, {
              path: imported_50("/rules"),
            }),
            imported_6(fn_dde2d81d, {
              path: imported_50("/vote/:handle"),
            }),
            imported_6(fn_c142de86, {
              default: true,
            }),
          ],
        }),
      }),
      local_3 &&
        imported_6(fn_4d21e664, {
          award: local_3,
          isOpen: local_4,
          onClose: local_384e502f,
        }),
      imported_6(fn_c7d38f12, {}),
      imported_6(fn_e903bbd1, {}),
      imported_6(fn_f18cfad6, {
        onInvite: local_dcbdbd28,
      }),
      imported_6(fn_1635b5da, {}),
      imported_6(fn_bf3da9e5, {}),
      imported_6(fn_72edbbaf, {}),
      local_0a9fda83_4,
    ],
  });
}
imported_47({});
fn_71dcbc3f();
fn_dfffd556();
imported_39(imported_6(fn_f63c465d, {}), document.getElementById("root"));
fn_bfab57b0();
