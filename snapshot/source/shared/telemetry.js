const local_8df3754c =
  'button, a, [role="button"], label, input, select, textarea, [tabindex]';
const local_58bcf8ef = {
  strokes: 0,
  straight: 0,
  clicks: 0,
  centered: 0,
  instant: 0,
  wheels: 0,
};
let local_0a9fda83 = null;
let local_0a9fda83_2 = null;
let local_9b12006c = false;
let local_9b12006c_2 = false;
function fn_6c8cf3b6() {
  local_0a9fda83 &&
    local_0a9fda83.points >= 5 &&
    local_0a9fda83.path >= 50 &&
    (local_58bcf8ef.strokes++,
    Math.hypot(
      local_0a9fda83.x - local_0a9fda83.x0,
      local_0a9fda83.y - local_0a9fda83.y0,
    ) /
      local_0a9fda83.path >
      0.995 && local_58bcf8ef.straight++);
  local_0a9fda83 = null;
}
function fn_6191c87a(arg) {
  if (!arg.isTrusted || arg.pointerType !== "mouse") {
    return;
  }
  local_9b12006c_2 = true;
  const { clientX: local, clientY: local_2, timeStamp: local_3 } = arg;
  if (local_0a9fda83 && local_3 - local_0a9fda83.at > 60) {
    fn_6c8cf3b6();
  }
  if (!local_0a9fda83) {
    local_0a9fda83 = {
      x0: local,
      y0: local_2,
      x: local,
      y: local_2,
      path: 0,
      points: 0,
      at: local_3,
    };
  }
  local_0a9fda83.path += Math.hypot(
    local - local_0a9fda83.x,
    local_2 - local_0a9fda83.y,
  );
  local_0a9fda83.x = local;
  local_0a9fda83.y = local_2;
  local_0a9fda83.points++;
  local_0a9fda83.at = local_3;
}
function fn_8ff5e48f(arg) {
  let local;
  let local_2;
  if (arg.isTrusted) {
    local_9b12006c = true;
  }
  if (!arg.isTrusted || arg.pointerType !== "mouse") {
    return;
  }
  fn_6c8cf3b6();
  local_0a9fda83_2 = arg.timeStamp;
  const local_3 = local_9b12006c_2;
  local_9b12006c_2 = false;
  const local_4 =
    (local_2 = (local = arg.target) == null ? undefined : local.closest) == null
      ? undefined
      : local_2.call(local, local_8df3754c);
  if (!local_4) {
    return;
  }
  const local_5 = local_4.getBoundingClientRect();
  local_58bcf8ef.clicks++;
  local_3 &&
    Math.abs(arg.clientX - (local_5.left + local_5.width / 2)) < 1 &&
    Math.abs(arg.clientY - (local_5.top + local_5.height / 2)) < 1 &&
    local_58bcf8ef.centered++;
}
function fn_3e965671(arg) {
  if (!(
    !arg.isTrusted ||
    arg.pointerType !== "mouse" ||
    local_0a9fda83_2 === null
  )) {
    arg.timeStamp - local_0a9fda83_2 < 5 && local_58bcf8ef.instant++;
    local_0a9fda83_2 = null;
  }
}
function fn_f67e6082() {
  local_9b12006c = false;
}
function fn_656cc80b(arg) {
  arg.isTrusted && local_58bcf8ef.wheels++;
}
function fn_1d1af739(arg) {
  arg.isTrusted && !local_9b12006c && local_58bcf8ef.clicks++;
  local_9b12006c = false;
}
function fn_647fa409() {
  const local = {
    capture: true,
    passive: true,
  };
  addEventListener("pointermove", fn_6191c87a, local);
  addEventListener("pointerdown", fn_8ff5e48f, local);
  addEventListener("pointerup", fn_3e965671, local);
  addEventListener("pointercancel", fn_f67e6082, local);
  addEventListener("wheel", fn_656cc80b, local);
  addEventListener("click", fn_1d1af739, local);
}
function fn_1029afa5() {
  fn_6c8cf3b6();
  return {
    ...local_58bcf8ef,
  };
}
function fn_48bf54ef(arg) {
  Object.assign(local_58bcf8ef, arg);
}
function fn_70e33fa3(arg, arg_2) {
  let local = (arg_2 ^ 1551531318) | 0;
  let local_2 = (arg_2 ^ 1534753699) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local + local_2) | 0;
    local_2 = (local_2 ^ local) | 0;
    local = (local << 8) | (local >>> 24);
    local_2 = (local_2 + 1517976080) | 0;
    local_3 += String.fromCharCode(arg[local] ^ (local ^ (local_2 & 65535)));
  }
  return local_3;
}
const local_e378256c = Uint32Array.from([
  1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993,
  2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987,
  1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774,
  264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986,
  2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711,
  113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291,
  1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411,
  3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344,
  430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063,
  1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474,
  2756734187, 3204031479, 3329325298,
]);
const local_7d36154e = [
  1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924,
  528734635, 1541459225,
];
const local_f06debfc = 64;
const local_1f232437 = new Uint32Array(64);
const local_168087fc = new Uint8Array(local_f06debfc * 2);
const local_a1e12a9e = new TextEncoder();
function fn_c674d48d(arg, arg_2, arg_3) {
  for (let local = 0; local < 16; local++) {
    const local = arg_3 + local * 4;
    local_1f232437[local] =
      (arg_2[local] << 24) |
      (arg_2[local + 1] << 16) |
      (arg_2[local + 2] << 8) |
      arg_2[local + 3];
  }
  for (let local = 16; local < 64; local++) {
    const local = local_1f232437[local - 15];
    const local_2 = local_1f232437[local - 2];
    const local_3 =
      ((local >>> 7) | (local << 25)) ^
      ((local >>> 18) | (local << 14)) ^
      (local >>> 3);
    const local_4 =
      ((local_2 >>> 17) | (local_2 << 15)) ^
      ((local_2 >>> 19) | (local_2 << 13)) ^
      (local_2 >>> 10);
    local_1f232437[local] =
      local_1f232437[local - 16] +
      local_3 +
      local_1f232437[local - 7] +
      local_4;
  }
  let local = arg[0];
  let local_2 = arg[1];
  let local_3 = arg[2];
  let local_4 = arg[3];
  let local_5 = arg[4];
  let local_6 = arg[5];
  let local_7 = arg[6];
  let local_8 = arg[7];
  for (let local = 0; local < 64; local++) {
    const local =
      ((local_5 >>> 6) | (local_5 << 26)) ^
      ((local_5 >>> 11) | (local_5 << 21)) ^
      ((local_5 >>> 25) | (local_5 << 7));
    const local_2 =
      (local_8 +
        local +
        ((local_5 & local_6) ^ (~local_5 & local_7)) +
        local_e378256c[local] +
        local_1f232437[local]) |
      0;
    const local_3 =
      ((((local >>> 2) | (local << 30)) ^
        ((local >>> 13) | (local << 19)) ^
        ((local >>> 22) | (local << 10))) +
        ((local & local_2) ^ (local & local_3) ^ (local_2 & local_3))) |
      0;
    local_8 = local_7;
    local_7 = local_6;
    local_6 = local_5;
    local_5 = (local_4 + local_2) | 0;
    local_4 = local_3;
    local_3 = local_2;
    local_2 = local;
    local = (local_2 + local_3) | 0;
  }
  arg[0] += local;
  arg[1] += local_2;
  arg[2] += local_3;
  arg[3] += local_4;
  arg[4] += local_5;
  arg[5] += local_6;
  arg[6] += local_7;
  arg[7] += local_8;
}
function symbol_008(arg) {
  const local = Uint32Array.from(local_7d36154e);
  const local_2 = arg.length - (arg.length % local_f06debfc);
  for (let local = 0; local < local_2; local += local_f06debfc) {
    fn_c674d48d(local, arg, local);
  }
  const local_3 = arg.length - local_2;
  const local_4 =
    local_3 < local_f06debfc - 8 ? local_f06debfc : local_f06debfc * 2;
  local_168087fc.fill(0);
  local_168087fc.set(arg.subarray(local_2));
  local_168087fc[local_3] = 128;
  const local_5 = arg.length * 8;
  const local_6 = Math.floor(local_5 / 2 ** 32);
  for (let local = 0; local < 4; local++) {
    local_168087fc[local_4 - 8 + local] = local_6 >>> (24 - local * 8);
    local_168087fc[local_4 - 4 + local] = local_5 >>> (24 - local * 8);
  }
  fn_c674d48d(local, local_168087fc, 0);
  if (local_4 > local_f06debfc) {
    fn_c674d48d(local, local_168087fc, local_f06debfc);
  }
  return local;
}
function fn_7a8f4a7c(arg) {
  const local = new Uint8Array(arg.length * 4);
  arg.forEach((arg, arg_2) => {
    local[arg_2 * 4] = arg >>> 24;
    local[arg_2 * 4 + 1] = arg >>> 16;
    local[arg_2 * 4 + 2] = arg >>> 8;
    local[arg_2 * 4 + 3] = arg;
  });
  return local;
}
const local_9e008e8e = (arg) =>
  Array.from(arg, (arg) =>
    arg.toString(16).padStart(8, fn_70e33fa3([28386], 3753890160)),
  ).join("");
const local_e0863d69 = (arg) =>
  local_9e008e8e(symbol_008(local_a1e12a9e.encode(arg)));
function symbol_001(arg, arg_2) {
  let local = arg;
  if (local.length > local_f06debfc) {
    local = fn_7a8f4a7c(symbol_008(local));
  }
  const local_2 = new Uint8Array(local_f06debfc);
  const local_3 = new Uint8Array(local_f06debfc);
  for (let local = 0; local < local_f06debfc; local++) {
    local_2[local] = (local[local] ?? 0) ^ 54;
    local_3[local] = (local[local] ?? 0) ^ 92;
  }
  const local_4 = local_a1e12a9e.encode(arg_2);
  const local_5 = new Uint8Array(local_f06debfc + local_4.length);
  local_5.set(local_2);
  local_5.set(local_4, local_f06debfc);
  const local_6 = new Uint8Array(local_f06debfc + 32);
  local_6.set(local_3);
  local_6.set(fn_7a8f4a7c(symbol_008(local_5)), local_f06debfc);
  return local_9e008e8e(symbol_008(local_6));
}
function symbol_007(arg, arg_2) {
  return symbol_001(local_a1e12a9e.encode(arg), arg_2);
}
function fn_26f7bd5e(arg, arg_2) {
  let local = (arg_2 ^ -1504427760) | 0;
  let local_2 = (arg_2 ^ -1454094903) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local + local_2) | 0;
    local_2 = (local_2 ^ local) | 0;
    local = (local << 12) | (local >>> 20);
    local_2 = (local_2 + -1470872522) | 0;
    local_3 += String.fromCharCode(arg[local] ^ (local ^ (local_2 & 65535)));
  }
  return local_3;
}
function fn_df71f83b(arg, arg_2) {
  let local = (arg_2 ^ 836435895) | 0;
  let local_2 = (arg_2 ^ 853213514) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local ^ local_2) | 0;
    local_2 = (local_2 + local) | 0;
    local = (Math.imul(local, 635104467) + 869991133) | 0;
    local_2 = (local_2 << 11) | (local_2 >>> 21);
    local_3 += String.fromCharCode(arg[local] ^ ((local + local_2) & 65535));
  }
  return local_3;
}
function fn_dd07a33b(arg, arg_2) {
  let local = (arg_2 ^ -1320970650) | 0;
  let local_2 = (arg_2 ^ -1337748269) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local + local_2) | 0;
    local_2 = (local_2 ^ ((local << 4) | (local >>> 28))) | 0;
    local = Math.imul(local, 3175328075) | 0;
    local_3 += String.fromCharCode(arg[local] ^ (local ^ (local_2 & 65535)));
  }
  return local_3;
}
const local_dac76287 = Function.prototype.toString;
const local_2ee08432 = [
  fn_26f7bd5e(
    [52215, 20857, 4170, 56651, 10848, 60481, 44587, 56318, 10830],
    2746239816,
  ),
  fn_df71f83b(
    [56927, 41884, 4475, 52071, 28478, 42058, 53870, 59105],
    2763017435,
  ),
  fn_dd07a33b(
    [
      39472, 2891, 44059, 26193, 32165, 27673, 19796, 48777, 49371, 59690,
      20124, 49774, 465, 37806, 37813, 23479, 29273, 34320, 34839,
    ],
    2779795054,
  ),
  fn_26f7bd5e(
    [58919, 63413, 63938, 568, 27446, 23481, 31913, 59500, 11162],
    2796572673,
  ),
  fn_df71f83b(
    [18000, 1340, 5924, 17434, 28764, 59447, 56571, 42806, 39232],
    2813350292,
  ),
];
const local_2dec2ac5 = [
  [
    fn_dd07a33b(
      [20308, 11603, 47441, 34052, 18055, 54870, 19093, 52147],
      2830127911,
    ),
    () => Function.prototype.toString,
  ],
  [
    fn_26f7bd5e(
      [43996, 30346, 50517, 59661, 15719, 1389, 59481, 43941, 54323],
      2846905530,
    ),
    () => {
      var local;
      if ((local = globalThis.HTMLCanvasElement) == null) {
        return undefined;
      }
      return local.prototype.toDataURL;
    },
  ],
  [
    fn_df71f83b(
      [
        36440, 320, 59379, 34985, 10643, 49655, 45813, 46361, 270, 51841, 15881,
        31844,
      ],
      2863683149,
    ),
    () => {
      var local;
      if ((local = globalThis.CanvasRenderingContext2D) == null) {
        return undefined;
      }
      return local.prototype.getImageData;
    },
  ],
  [
    fn_dd07a33b(
      [
        39714, 9604, 40534, 27623, 2556, 29406, 1820, 42439, 10787, 2814, 14818,
        12063,
      ],
      2612018864,
    ),
    () => {
      var local;
      if ((local = globalThis.WebGLRenderingContext) == null) {
        return undefined;
      }
      return local.prototype.getParameter;
    },
  ],
  [
    fn_26f7bd5e(
      [
        37107, 3057, 27969, 57503, 31045, 5483, 52129, 47778, 21154, 531, 4160,
        35781, 4416, 19354, 60807,
      ],
      2628796483,
    ),
    () => Intl.DateTimeFormat.prototype.resolvedOptions,
  ],
  [
    fn_df71f83b(
      [
        10761, 65285, 27212, 8498, 25067, 52639, 34945, 15221, 52839, 26346,
        63860, 12337, 61766, 9256, 17832, 55293, 29341,
      ],
      747181553,
    ),
    () => Date.prototype.getTimezoneOffset,
  ],
  ...local_2ee08432.map((arg) => [
    arg,
    () => {
      var local;
      if (
        (local = Object.getOwnPropertyDescriptor(Navigator.prototype, arg)) ==
        null
      ) {
        return undefined;
      }
      return local.get;
    },
  ]),
];
function fn_47547d0f(arg) {
  const local = Object.getPrototypeOf(arg);
  try {
    Object.setPrototypeOf(arg, Object.create(arg)).toString();
    return true;
  } catch (error) {
    return !(error instanceof TypeError);
  } finally {
    Object.setPrototypeOf(arg, local);
  }
}
function fn_be5f88da(arg, arg_2) {
  if (
    typeof arg !==
    fn_dd07a33b(
      [28687, 40539, 36850, 4506, 40041, 47882, 4010, 51101],
      730403934,
    )
  ) {
    return false;
  }
  return (
    new RegExp(
      `^function (get )?${arg_2}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`,
    ).test(local_dac76287.call(arg)) &&
    !(
      fn_26f7bd5e(
        [37742, 39807, 26858, 27391, 19830, 54946, 11371, 9138, 52168],
        713626315,
      ) in arg
    ) &&
    Object.getOwnPropertyNames(arg).sort().join() ===
      fn_df71f83b(
        [
          57914, 2867, 33874, 56869, 61371, 34197, 24745, 35649, 12746, 13054,
          40917,
        ],
        696848696,
      ) &&
    !fn_47547d0f(arg)
  );
}
function fn_198f9e0e(arg) {
  try {
    return arg();
  } catch {
    return true;
  }
}
function fn_d71c6eee() {
  return [
    ...local_2dec2ac5.map(([arg, arg_2]) => () => {
      const local = arg_2();
      return local !== undefined && !fn_be5f88da(local, arg);
    }),
    ...local_2ee08432.map(
      (arg) => () =>
        Object.getOwnPropertyDescriptor(navigator, arg) !== undefined,
    ),
  ].filter(fn_198f9e0e).length;
}
function fn_26f7bd5e_2(arg, arg_2) {
  let local = (arg_2 ^ -207066349) | 0;
  let local_2 = (arg_2 ^ -190288730) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local + local_2) | 0;
    local_2 = (local_2 ^ local) | 0;
    local = (local << 7) | (local >>> 25);
    local_2 = (local_2 + -173511111) | 0;
    local_3 += String.fromCharCode(arg[local] ^ (local ^ (local_2 & 65535)));
  }
  return local_3;
}
function fn_b1effe16(arg, arg_2) {
  let local = (arg_2 ^ -2008383172) | 0;
  let local_2 = (arg_2 ^ -1958050315) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local ^ local_2) | 0;
    local_2 = (local_2 + local) | 0;
    local = (Math.imul(local, 2353694601) + -1974827934) | 0;
    local_2 = (local_2 << 10) | (local_2 >>> 22);
    local_3 += String.fromCharCode(arg[local] ^ ((local + local_2) & 65535));
  }
  return local_3;
}
const local_f06debfc_2 = 8;
const local_f06debfc_3 = 256;
const local_a1e12a9e_2 = new TextEncoder();
function fn_d7298832(arg) {
  let local = 0;
  for (const local of arg) {
    const local = Math.clz32(local);
    local += local;
    if (local < 32) {
      break;
    }
  }
  return local;
}
const local_c57e8eff = () =>
  new Promise((arg) => {
    const local = new MessageChannel();
    local.port1.onmessage = () => {
      local.port1.close();
      arg();
    };
    local.port2.postMessage(null);
  });
async function symbol_006(arg, arg_2, arg_3) {
  const local = local_a1e12a9e_2.encode(`${arg}:`);
  const local_2 = new Uint8Array(local.length + 16);
  local_2.set(local);
  let local_3 = 0;
  while (true) {
    if (arg_3 != null && arg_3.aborted) {
      throw (
        arg_3.reason ??
        new DOMException(
          fn_26f7bd5e_2(
            [14499, 59128, 37657, 17337, 23333, 43991, 22553],
            1468401899,
          ),
          fn_b1effe16(
            [
              60983, 12120, 37768, 31342, 50796, 35383, 42310, 1283, 26749,
              13101,
            ],
            1451624280,
          ),
        )
      );
    }
    const local = performance.now() + local_f06debfc_2;
    do {
      const local = String(local_3);
      for (let local = 0; local < local.length; local++) {
        local_2[local.length + local] = local.charCodeAt(local);
      }
      if (
        fn_d7298832(
          symbol_008(local_2.subarray(0, local.length + local.length)),
        ) >= arg_2
      ) {
        return local;
      }
      local_3++;
    } while (local_3 % local_f06debfc_3 !== 0 || performance.now() < local);
    await local_c57e8eff();
  }
}
function fn_26f7bd5e_3(arg, arg_2) {
  let local = (arg_2 ^ -1780722598) | 0;
  let local_2 = (arg_2 ^ -1797500217) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local + local_2) | 0;
    local_2 = (local_2 ^ local) | 0;
    local = (local << 8) | (local >>> 24);
    local_2 = (local_2 + -1814277836) | 0;
    local_3 += String.fromCharCode(arg[local] ^ (local ^ (local_2 & 65535)));
  }
  return local_3;
}
function fn_b1effe16_2(arg, arg_2) {
  let local = (arg_2 ^ -246567751) | 0;
  let local_2 = (arg_2 ^ -296900608) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local ^ local_2) | 0;
    local_2 = (local_2 + local) | 0;
    local = (Math.imul(local, 4249730973) + -280122989) | 0;
    local_2 = (local_2 << 5) | (local_2 >>> 27);
    local_3 += String.fromCharCode(arg[local] ^ ((local + local_2) & 65535));
  }
  return local_3;
}
function fn_ec55596c(arg, arg_2) {
  let local = (arg_2 ^ 1277808324) | 0;
  let local_2 = (arg_2 ^ 1328141181) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local + local_2) | 0;
    local_2 = (local_2 ^ ((local << 8) | (local >>> 24))) | 0;
    local = Math.imul(local, 1076476897) | 0;
    local_3 += String.fromCharCode(arg[local] ^ (local ^ (local_2 & 65535)));
  }
  return local_3;
}
const local_b19046a2 = [
  fn_26f7bd5e_3([2987, 10770], 1404591281),
  fn_b1effe16_2([37230, 50461, 42276, 56349, 3803], 1387813662),
  fn_ec55596c([18972, 35662, 55219, 30660, 10803], 1371036043),
  fn_26f7bd5e_3([48892, 60277, 43026, 14164], 1354258424),
  fn_b1effe16_2([35975, 28080, 53216, 59638, 30160], 1471701757),
  fn_ec55596c([41578, 40129, 42863, 5959], 1454924138),
  fn_26f7bd5e_3([64290, 61770, 50182, 23444], 1438146519),
  fn_b1effe16_2([62899, 5959, 28674, 28903], 1421368900),
  fn_ec55596c([21551, 43101, 7790, 19967], 1270370329),
  fn_26f7bd5e_3([24904, 30168, 56843, 45693], 1253592710),
];
const local_979afbdd = [
  fn_b1effe16_2([23049, 41433], 1714915690),
  fn_ec55596c(
    [8762, 2389, 15314, 16378, 13393, 56454, 17620, 26710],
    1731693309,
  ),
  fn_26f7bd5e_3([25280, 53157], 1681360452),
  fn_b1effe16_2([10362, 39109, 63247], 1698138071),
  fn_ec55596c([53190, 14659, 41309, 54681, 18027], 1647805214),
  fn_26f7bd5e_3(
    [41929, 3651, 48595, 39547, 51729, 53874, 1899, 7662, 29284],
    1664582833,
  ),
];
const symbol_002 = (arg, arg_2) => {
  if (arg < arg_2) {
    return -1;
  }
  if (arg > arg_2) {
    return 1;
  }
  return 0;
};
const local_ffff662d = [
  fn_b1effe16_2([11342, 8241, 26155, 49775, 26969, 12088, 29162], 1614249976),
  fn_ec55596c(
    [4731, 60929, 33169, 33838, 27000, 3221, 7408, 35729],
    1631027595,
  ),
  fn_26f7bd5e_3([21577, 21128, 19373, 47275, 42756, 58083], 1580694738),
  fn_b1effe16_2(
    [63873, 20099, 40791, 34940, 43025, 22168, 33141, 61244],
    1597472357,
  ),
  fn_ec55596c([63119, 32870, 44294, 23381, 29814, 45632, 58529], 1614102881),
  fn_26f7bd5e_3([39721, 44385, 32681, 61814, 27773, 57530], 1597325262),
];
const local_5b905206 = [
  fn_b1effe16_2([62668, 48828, 10112, 16213, 3724, 57249], 1580547643),
  fn_ec55596c([63668, 65352, 50393, 19426, 39291], 1563770024),
  fn_26f7bd5e_3([60585, 37445, 29194, 62451, 36860], 1681213357),
];
const local_7966a7e5 = [
  fn_b1effe16_2([61464, 13288, 45891, 39837, 62790], 1664435738),
  fn_ec55596c(
    [3154, 9481, 47324, 48082, 33483, 55213, 38281, 51429],
    1647658119,
  ),
  fn_26f7bd5e_3([27016, 50122, 52929, 798, 60128], 1630880500),
  fn_b1effe16_2([50692, 44297, 48809, 35737, 42367], 1479881929),
];
const local_36d0c599 = [
  fn_ec55596c(
    [16277, 57637, 52924, 50625, 38983, 31222, 29457, 47084],
    1463104310,
  ),
  fn_26f7bd5e_3([30488, 28600, 5824, 40060, 6036], 3660722136),
  fn_b1effe16_2(
    [23266, 8868, 50960, 25351, 4298, 37209, 50017, 23295, 13776, 61749],
    3677499755,
  ),
  fn_ec55596c([44745, 41708, 42707], 3694277374),
  fn_26f7bd5e_3([54093, 2811, 33268], 3711054993),
  fn_b1effe16_2([61892, 3528], 3727832612),
];
const local_79e6e5b2 = (arg) =>
  typeof arg ===
    fn_ec55596c([15131, 52239, 44895, 16060, 6769, 63334], 3744610231) &&
  arg !== null &&
  !Array.isArray(arg);
const local_f2211edc = (arg) => {
  if (
    typeof arg ===
      fn_26f7bd5e_3([39389, 55780, 36780, 23206, 30561, 61081], 3761387850) ||
    typeof arg ===
      fn_b1effe16_2(
        [34991, 24778, 56108, 13045, 32614, 58811, 36070],
        3778165469,
      ) ||
    (typeof arg ===
      fn_ec55596c([53449, 63485, 40323, 43767, 52490, 44952], 3526501184) &&
      Number.isFinite(arg))
  ) {
    return String(arg);
  }
  return "";
};
const local_be36b85e = (arg, arg_2) => {
  if (Array.isArray(arg)) {
    return arg.map(local_f2211edc).join(arg_2);
  }
  return "";
};
function symbol_009(arg, arg_2) {
  const local = JSON.parse(JSON.stringify(arg));
  const local_2 =
    typeof local.utm ===
      fn_26f7bd5e_3([31836, 47985, 32761, 34350, 19854, 43141], 3543278803) &&
    local.utm !== null &&
    !Array.isArray(local.utm)
      ? Object.entries(local.utm)
          .sort(([arg], [arg_2]) => symbol_002(arg, arg_2))
          .map(([arg, arg_2]) => `${arg}=${local_f2211edc(arg_2)}`)
          .join(fn_b1effe16_2([17451], 3829631159))
      : "";
  const { behaviour: local_3, display: local_4, env: local_5 } = local;
  const local_6 = [
    ...(local_79e6e5b2(local_3)
      ? [
          `b=${local_ffff662d.map((arg) => local_f2211edc(local_3[arg])).join(fn_ec55596c([56887], 3812853540))}`,
        ]
      : []),
    ...(local_79e6e5b2(local_4)
      ? [
          `d=${local_7966a7e5
            .map((arg) => {
              if (
                arg ===
                fn_26f7bd5e_3(
                  [4967, 57961, 23218, 51912, 25265, 22, 62727, 46875],
                  3863186397,
                )
              ) {
                if (local_4[arg]) {
                  return fn_b1effe16_2([30300], 3846408778);
                }
                return fn_ec55596c([1368], 3762520683);
              }
              if (
                arg ===
                fn_26f7bd5e_3([25602, 31600, 48700, 28355, 35295], 3745743064)
              ) {
                return local_be36b85e(
                  local_4[arg],
                  fn_b1effe16_2([57141], 3796075921),
                );
              }
              return local_f2211edc(local_4[arg]);
            })
            .join(fn_ec55596c([24553], 3779298302))}`,
        ]
      : []),
    ...(local_79e6e5b2(local_5)
      ? [
          `e=${local_36d0c599.map((arg) => local_f2211edc(local_5[arg])).join(fn_26f7bd5e_3([55111], 3695410207))}`,
        ]
      : []),
  ];
  const {
    scope: local_7,
    tampered: local_8,
    notifications: local_9,
    permissionState: local_10,
    voices: local_11,
    audio: local_12,
    webrtc: local_13,
    glBad: local_14,
  } = local;
  const local_15 =
    local_79e6e5b2(local.env) &&
    (local.env.appVersion !== undefined || local.env.oscpu !== undefined)
      ? [
          `x=${local_f2211edc(local.env.appVersion)},${local_f2211edc(local.env.oscpu)}`,
        ]
      : [];
  const local_16 =
    local_79e6e5b2(local.env) &&
    (local.env.vendor !== undefined || local.env.uaData !== undefined)
      ? [`v=${local_f2211edc(local.env.vendor)},${local.env.uaData ? 1 : 0}`]
      : [];
  const local_17 = [
    ...(local_79e6e5b2(local_11)
      ? [
          `w=${local_f2211edc(local_11.count)},${local_f2211edc(local_11.google)},${local_f2211edc(local_11.apple)},${local_f2211edc(local_11.microsoft)}`,
        ]
      : []),
    ...(local_79e6e5b2(local_12)
      ? [
          `m=${local_f2211edc(local_12.rate)},${local_f2211edc(local_12.buffer)}${local_12.lie === undefined && local_12.silent === undefined ? "" : `,${local_12.lie ? 1 : 0},${local_12.silent ? 1 : 0}`}`,
        ]
      : []),
    ...(local_79e6e5b2(local_13)
      ? [
          `r=${local_f2211edc(local_13.total)},${local_f2211edc(local_13.mdns)},${local_f2211edc(local_13.missing)}${typeof local_13.public === fn_b1effe16_2([32449, 6656, 29647, 23626, 7259, 13531], 3678632588) && local_13.public ? `,${local_13.public}` : ""}`,
        ]
      : []),
    ...(local_14 == null ? [] : [`g=${local_f2211edc(local_14)}`]),
  ];
  const local_18 = [
    ...(Array.isArray(local_7)
      ? [`s=${local_be36b85e(local_7, fn_ec55596c([2113], 3728818350))}`]
      : []),
    ...(local_8 == null ? [] : [`t=${local_f2211edc(local_8)}`]),
    ...(local_9 ===
      fn_26f7bd5e_3(
        [9898, 61703, 51954, 17162, 8246, 62648, 47391],
        3745595969,
      ) ||
    local_9 ===
      fn_b1effe16_2([56918, 2961, 48214, 65471, 10781, 25271], 3695263112) ||
    local_9 ===
      fn_ec55596c([26756, 42607, 20836, 28033, 24234, 51356, 8550], 3712040731)
      ? [`n=${local_9}`]
      : []),
    ...(local_10 ===
      fn_26f7bd5e_3(
        [22941, 13662, 53447, 30704, 5538, 41610, 32709],
        3795928826,
      ) ||
    local_10 ===
      fn_b1effe16_2([16041, 4854, 14791, 1105, 30458, 33255], 3812706445) ||
    local_10 ===
      fn_ec55596c([27419, 19807, 62680, 9158, 58041, 10738], 3762373588)
      ? [`p=${local_10}`]
      : []),
    ...local_15,
    ...local_16,
    ...local_17,
  ];
  const { input: local_19, devices: local_20, codecs: local_21 } = local;
  const local_22 = [
    ...(local_79e6e5b2(local_19)
      ? [
          `q=${[
            local_19.fine,
            local_19.coarse,
            local_19.hover,
            local_19.anyCoarse,
          ]
            .map((arg) => {
              if (arg) {
                return fn_26f7bd5e_3([19818], 3779151207);
              }
              return fn_b1effe16_2([44994], 3594597398);
            })
            .join(fn_ec55596c([61930], 3611375017))}`,
        ]
      : []),
    ...(local_79e6e5b2(local_20)
      ? [
          `k=${local_f2211edc(local_20.audioIn)},${local_f2211edc(local_20.audioOut)},${local_f2211edc(local_20.videoIn)}`,
        ]
      : []),
    ...(local_79e6e5b2(local_21)
      ? [`o=${local_f2211edc(local_21.h264)},${local_f2211edc(local_21.vp9)}`]
      : []),
  ];
  const local_23 = local_79e6e5b2(local.hardware) ? local.hardware : null;
  const local_24 = [
    ...(typeof local.audioPrint ===
      fn_26f7bd5e_3([12254, 57921, 49601, 4468, 64959, 8686], 3628005541) &&
    local.audioPrint
      ? [`a=${local.audioPrint}`]
      : []),
    ...(typeof local.fontPrint ===
      fn_b1effe16_2([3840, 28774, 37840, 17566, 13529, 38480], 3611227922) &&
    local.fontPrint
      ? [`f=${local.fontPrint}`]
      : []),
    ...(typeof local.webglPrint ===
      fn_ec55596c([27999, 31408, 33811, 48601, 280, 61297], 3594450303) &&
    local.webglPrint
      ? [`y=${local.webglPrint}`]
      : []),
    ...(local_23
      ? [
          `h=${local_5b905206.map((arg) => local_f2211edc(local_23[arg])).join(fn_26f7bd5e_3([56144], 3577672684))}`,
        ]
      : []),
    ...(Array.isArray(local.engineErrors) && local.engineErrors.length
      ? [
          `z=${local.engineErrors.map(local_f2211edc).join(fn_b1effe16_2([30765], 3560895065))}`,
        ]
      : []),
  ];
  const local_25 = local_79e6e5b2(local.caps) ? local.caps : null;
  const local_26 =
    local_25 && local_79e6e5b2(local_25.webgl) ? local_25.webgl : null;
  const local_27 = local_25 && local_79e6e5b2(local_25.ua) ? local_25.ua : null;
  const local_28 = [
    ...(local_26
      ? [
          `c=${local_f2211edc(local_26.maxTexture)},${local_f2211edc(local_26.maxViewport)},${local_f2211edc(local_26.maxVertexUniforms)},${local_be36b85e(local_26.mediump, fn_ec55596c([26801], 3544117446))},${local_26.blendFuncExtended ? 1 : 0}`,
        ]
      : []),
    ...(local_27
      ? [
          `u=${local_f2211edc(local_27.architecture)},${local_f2211edc(local_27.bitness)},${local_f2211edc(local_27.platformVersion)}`,
        ]
      : []),
    ...(local_25 &&
    typeof local_25.ms ===
      fn_26f7bd5e_3([18493, 56510, 60918, 52084, 21466, 17697], 3527339827)
      ? [`i=${local_f2211edc(local_25.ms)}`]
      : []),
  ];
  const {
    win: local_29,
    consoleMs: local_30,
    swipe: local_31,
    consoleReads: local_32,
    webgpu: local_33,
  } = local;
  const local_34 = [
    ...(local_79e6e5b2(local_29)
      ? [
          `j=${local_be36b85e(local_29.outer, fn_b1effe16_2([57675], 3510562208))},${local_be36b85e(local_29.avail, fn_ec55596c([55418], 3762226493))}`,
        ]
      : []),
    ...(Array.isArray(local_30)
      ? [`l=${local_be36b85e(local_30, fn_26f7bd5e_3([5342], 3745448874))}`]
      : []),
    ...(local_79e6e5b2(local_31)
      ? [
          `w=${local_f2211edc(local_31.by)},${local_b19046a2.map((arg) => local_f2211edc(local_31[arg])).join(fn_b1effe16_2([16543], 3527192732))}`,
        ]
      : []),
    ...(typeof local_32 ===
    fn_ec55596c([48794, 40069, 46881, 6398, 51115, 35372], 3543970351)
      ? [`cr=${local_f2211edc(local_32)}`]
      : []),
    ...(local_79e6e5b2(local_33)
      ? [
          `gp=${local_f2211edc(local_33.vendor)},${local_f2211edc(local_33.architecture)}`,
        ]
      : []),
  ];
  return [
    local.v,
    local.dwellMs,
    local.webdriver ? 1 : 0,
    local.untrustedEvents,
    local.pointerMoves,
    local.touches,
    local.keys,
    local.hiddenMs,
    local.tz,
    local_be36b85e(local.languages, fn_26f7bd5e_3([59234], 3560747970)),
    local_be36b85e(local.screen, fn_b1effe16_2([55211], 3577525589)),
    local.webglRenderer,
    local.fp,
    local.referrer,
    local_2,
    local.landing,
    arg_2,
    ...local_6,
    ...local_18,
    ...local_22,
    ...local_24,
    ...local_28,
    ...local_34,
  ]
    .map(local_f2211edc)
    .join(fn_ec55596c([23027], 3460082256));
}
const symbol_004 = (arg, arg_2) => `${arg}|${arg_2}`;
function fn_17cb64a3(arg) {
  let local = false;
  let local_2;
  return (...arg) => {
    if (!local) {
      local = true;
      local_2 = arg(...arg);
    }
    return local_2;
  };
}
function fn_70e33fa3_2(arg, arg_2) {
  let local = (arg_2 ^ 1943517512) | 0;
  let local_2 = (arg_2 ^ 1993850369) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local + local_2) | 0;
    local_2 = (local_2 ^ local) | 0;
    local = (local << 8) | (local >>> 24);
    local_2 = (local_2 + 1977072750) | 0;
    local_3 += String.fromCharCode(arg[local] ^ (local ^ (local_2 & 65535)));
  }
  return local_3;
}
function fn_bf0cf5d2(arg, arg_2) {
  let local = (arg_2 ^ -10586129) | 0;
  let local_2 = (arg_2 ^ 6191490) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local ^ local_2) | 0;
    local_2 = (local_2 + local) | 0;
    local = (Math.imul(local, 56524347) + 22969109) | 0;
    local_2 = (local_2 << 5) | (local_2 >>> 27);
    local_3 += String.fromCharCode(arg[local] ^ ((local + local_2) & 65535));
  }
  return local_3;
}
function fn_ec55596c_2(arg, arg_2) {
  let local = (arg_2 ^ 2126974622) | 0;
  let local_2 = (arg_2 ^ 2110197003) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local + local_2) | 0;
    local_2 = (local_2 ^ ((local << 10) | (local >>> 22))) | 0;
    local = Math.imul(local, 2059864147) | 0;
    local_3 += String.fromCharCode(arg[local] ^ (local ^ (local_2 & 65535)));
  }
  return local_3;
}
const local_3b499ddb = () =>
  fn_70e33fa3_2([4537, 38371, 52773, 41758, 3265], 716322120) in navigator;
function fn_b6577b40(arg) {
  try {
    const local = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (!local) {
      return null;
    }
    const local_2 = Object.fromEntries(
      new Intl.DateTimeFormat(
        fn_bf0cf5d2([11420, 2845, 28232, 16865, 2250], 733099739),
        {
          timeZone: local,
          hourCycle: fn_ec55596c_2([41997, 26439, 30994], 749877358),
          year: fn_70e33fa3_2(
            [30304, 867, 5320, 64740, 30648, 8111, 16299],
            766654977,
          ),
          month: fn_bf0cf5d2(
            [34039, 3814, 45356, 62921, 38946, 12043, 40208],
            783432596,
          ),
          day: fn_ec55596c_2(
            [11762, 4708, 8240, 8681, 37771, 48415, 9400],
            800210215,
          ),
          hour: fn_70e33fa3_2(
            [59747, 32658, 43114, 25065, 9842, 43413, 29807],
            816987834,
          ),
          minute: fn_bf0cf5d2(
            [31700, 10331, 21054, 8766, 51011, 16149, 29987],
            833765453,
          ),
        },
      )
        .formatToParts(arg)
        .map((arg) => [arg.type, Number(arg.value)]),
    );
    const local_3 = Date.UTC(
      local_2.year,
      local_2.month - 1,
      local_2.day,
      local_2.hour,
      local_2.minute,
    );
    return Math.round(
      (Math.floor(arg.getTime() / 60000) * 60000 - local_3) / 60000,
    );
  } catch {
    return null;
  }
}
function fn_f123d4ad() {
  const local = new Date();
  return {
    ua: navigator.userAgent,
    platform: navigator.platform ?? "",
    touch: navigator.maxTouchPoints ?? 0,
    productSub: navigator.productSub ?? "",
    tzo: local.getTimezoneOffset(),
    tzi: fn_b6577b40(local),
    appVersion: navigator.appVersion ?? "",
    oscpu: navigator.oscpu ?? "",
    vendor: navigator.vendor ?? "",
    uaData:
      typeof navigator.userAgentData !==
      fn_ec55596c_2(
        [26538, 23408, 28753, 58569, 59661, 56953, 18144, 42627, 16856],
        582101168,
      ),
  };
}
function fn_4f603f35() {
  const local = [];
  const local_2 = (arg) => {
    try {
      arg();
    } catch (error) {
      local.push(
        (error instanceof Error ? error.message : String(error)).slice(0, 200),
      );
    }
  };
  local_2(() => {
    null.x;
  });
  local_2(() => {
    undefined.x;
  });
  local_2(() => {
    ({}).x();
  });
  local_2(() => {
    JSON.parse(fn_70e33fa3_2([8867], 598878787));
  });
  return local;
}
function fn_89e801d5() {
  try {
    const local = navigator.deviceMemory;
    return {
      memory:
        typeof local ===
          fn_bf0cf5d2([36900, 48520, 11914, 42829, 55149, 46567], 3029103601) &&
        Number.isFinite(local)
          ? local
          : 0,
      cores: navigator.hardwareConcurrency ?? 0,
      touch: navigator.maxTouchPoints ?? 0,
    };
  } catch {
    return;
  }
}
function fn_8a661416() {
  try {
    return {
      fine: matchMedia(
        fn_ec55596c_2(
          [
            19420, 46242, 22061, 23976, 25431, 33665, 53268, 60061, 8722, 65154,
            57029, 52020, 48505, 60919, 13167,
          ],
          3012325982,
        ),
      ).matches,
      coarse: matchMedia(
        fn_70e33fa3_2(
          [
            24408, 21730, 12090, 1670, 23807, 27802, 45435, 37006, 40809, 42862,
            14305, 34892, 21078, 48626, 34367, 4587, 7698,
          ],
          2995548363,
        ),
      ).matches,
      hover: matchMedia(
        fn_bf0cf5d2(
          [
            6402, 51893, 50428, 42432, 49718, 13364, 19942, 44868, 57950, 32217,
            15539, 10815, 1915, 24026,
          ],
          2978770744,
        ),
      ).matches,
      anyCoarse: matchMedia(
        fn_ec55596c_2(
          [
            11883, 29039, 34372, 54760, 64494, 43520, 30697, 50708, 41772, 5957,
            9212, 59842, 55745, 43234, 47877, 59550, 35078, 34752, 20312, 32689,
            30324,
          ],
          3096214077,
        ),
      ).matches,
    };
  } catch {
    return;
  }
}
let local_657db3b7;
const local_f06debfc_4 = 1000;
const local_c2126490 = fn_17cb64a3(() => {
  if (
    !(
      fn_70e33fa3_2(
        [
          34660, 22522, 36587, 57768, 21575, 17789, 50413, 39794, 37632, 37086,
          9185, 43667, 1330,
        ],
        3079436458,
      ) in navigator
    )
  ) {
    return;
  }
  const local = Array.from(
    {
      length: local_f06debfc_4,
    },
    (arg, arg_2) => ({
      i: arg_2,
      s: fn_bf0cf5d2([5362], 3062658839).repeat(20),
      n: arg_2 * 2,
    }),
  );
  const local_2 = (arg) => {
    const local = performance.now();
    arg(local);
    return Math.round((performance.now() - local) * 10) / 10;
  };
  let local_3 = 0;
  const local_4 = new Error();
  Object.defineProperty(
    local_4,
    fn_ec55596c_2([39268, 12697, 9716, 31926], 3045881220),
    {
      get: () => {
        local_3++;
        return fn_70e33fa3_2([17251, 9174, 41769, 36897, 58524], 2894882649);
      },
    },
  );
  console.groupCollapsed(
    fn_bf0cf5d2([51722, 54858, 62144, 46468, 33609], 2878105030),
  );
  try {
    return {
      ms: [local_2(console.debug), local_2(console.table)],
      reads: local_3,
    };
  } finally {
    console.groupEnd();
  }
});
const local_0f49f767 = () => {
  var local;
  if ((local = local_c2126490()) == null) {
    return undefined;
  }
  return local.ms;
};
const local_0f49f767_2 = () => {
  var local;
  if ((local = local_c2126490()) == null) {
    return undefined;
  }
  return local.reads;
};
const local_7a4f00f5 = fn_17cb64a3(() => {
  try {
    navigator.permissions
      .query({
        name: fn_ec55596c_2(
          [
            10046, 21350, 33436, 4024, 40054, 49568, 49335, 47341, 56022, 29395,
            62237, 30467, 11925,
          ],
          3129916410,
        ),
      })
      .then(
        (arg) => {
          if (
            arg.state ===
              fn_70e33fa3_2(
                [39353, 28395, 1281, 7120, 65291, 1309, 18404],
                3146694029,
              ) ||
            arg.state ===
              fn_bf0cf5d2(
                [27854, 57656, 55702, 10795, 56312, 29256],
                3096361172,
              ) ||
            arg.state ===
              fn_ec55596c_2(
                [28045, 37961, 54832, 42862, 25266, 32311],
                3113138791,
              )
          ) {
            local_657db3b7 = arg.state;
          }
        },
        () => {},
      );
  } catch {
    local_657db3b7 = undefined;
  }
});
function fn_26f7bd5e_4(arg, arg_2) {
  let local = (arg_2 ^ -294261722) | 0;
  let local_2 = (arg_2 ^ -311039341) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local + local_2) | 0;
    local_2 = (local_2 ^ local) | 0;
    local = (local << 12) | (local >>> 20);
    local_2 = (local_2 + -327816960) | 0;
    local_3 += String.fromCharCode(arg[local] ^ (local ^ (local_2 & 65535)));
  }
  return local_3;
}
function fn_b1effe16_3(arg, arg_2) {
  let local = (arg_2 ^ -2001991739) | 0;
  let local_2 = (arg_2 ^ -2052324596) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local ^ local_2) | 0;
    local_2 = (local_2 + local) | 0;
    local = (Math.imul(local, 2360086033) + -2035546977) | 0;
    local_2 = (local_2 << 7) | (local_2 >>> 25);
    local_3 += String.fromCharCode(arg[local] ^ ((local + local_2) & 65535));
  }
  return local_3;
}
function fn_dd07a33b_2(arg, arg_2) {
  let local = (arg_2 ^ -477615664) | 0;
  let local_2 = (arg_2 ^ -427282807) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local + local_2) | 0;
    local_2 = (local_2 ^ ((local << 8) | (local >>> 24))) | 0;
    local = Math.imul(local, 4018683061) | 0;
    local_3 += String.fromCharCode(arg[local] ^ (local ^ (local_2 & 65535)));
  }
  return local_3;
}
function fn_05bca07a() {
  let local;
  try {
    const local = document
      .createElement(
        fn_26f7bd5e_4([61884, 24914, 49012, 33728, 10453, 43730], 3058586558),
      )
      .getContext(
        fn_b1effe16_3([59232, 31055, 32501, 7966, 38135], 3075364177),
      );
    if (!local) {
      return {};
    }
    const local_2 = local.getExtension(
      fn_dd07a33b_2(
        [
          39425, 12490, 59708, 52405, 28029, 22131, 27020, 21509, 14824, 41320,
          1986, 65339, 58884, 9570, 13941, 9648, 8814, 37638, 39235, 18558,
          4860, 11064, 9285, 37625, 8401,
        ],
        3025031320,
      ),
    );
    const local_3 = String(
      local.getParameter(
        local_2 ? local_2.UNMASKED_VENDOR_WEBGL : local.VENDOR,
      ) ?? "",
    );
    const local_4 = String(
      local.getParameter(
        local_2 ? local_2.UNMASKED_RENDERER_WEBGL : local.RENDERER,
      ) ?? "",
    );
    if (
      !(
        (local = local.getExtension(
          fn_26f7bd5e_4(
            [
              60445, 51838, 61784, 2102, 52928, 63651, 58625, 50740, 24684,
              48372, 64170, 56932, 12631, 5979, 52096, 3115, 11505, 2384,
            ],
            3041808939,
          ),
        )) == null
      )
    ) {
      local.loseContext();
    }
    return {
      vendor: local_3 || undefined,
      renderer: local_4 || undefined,
    };
  } catch {
    return {};
  }
}
function fn_634deb0a() {
  try {
    const local = document.createElement(
      fn_b1effe16_3([15357, 9584, 32983, 6197, 39043, 34501], 3125697034),
    );
    local.width = 220;
    local.height = 30;
    const local_2 = local.getContext(fn_dd07a33b_2([18181, 45382], 3142474653));
    if (local_2) {
      return (
        (local_2.textBaseline = fn_26f7bd5e_4(
          [11917, 45575, 10992],
          3092141796,
        )),
        (local_2.font = fn_b1effe16_3(
          [
            30253, 40025, 21784, 58138, 16189, 10959, 25066, 62663, 60904,
            15896, 19928, 62915, 36866, 61653, 27308,
          ],
          3108919415,
        )),
        (local_2.fillStyle = fn_dd07a33b_2(
          [5299, 42446, 62274, 39540],
          2924365606,
        )),
        local_2.fillRect(120, 2, 60, 20),
        (local_2.fillStyle = fn_26f7bd5e_4(
          [22007, 14059, 15352, 21821],
          2941143225,
        )),
        local_2.fillText(
          fn_b1effe16_3(
            [
              7207, 8274, 40760, 23065, 37111, 43375, 40740, 48215, 58218,
              31301, 53660, 60666, 23682, 52808, 57395, 36892, 37351, 19091,
            ],
            4048578483,
          ),
          2,
          6,
        ),
        local.toDataURL()
      );
    }
    return "";
  } catch {
    return "";
  }
}
function fn_c2b6c9b6() {
  if (local_3b499ddb()) {
    return "";
  }
  const local = fn_634deb0a();
  if (local && local === fn_634deb0a()) {
    return local_e0863d69(local);
  }
  return "";
}
const local_7a6678ba = fn_17cb64a3(() => {
  var local;
  const local_2 = fn_05bca07a();
  try {
    const local = navigator.hardwareConcurrency;
    const local_2 = [
      navigator.platform,
      screen.colorDepth,
      Intl.DateTimeFormat().resolvedOptions().timeZone,
      (local = navigator.languages) == null
        ? undefined
        : local.join(fn_dd07a33b_2([4482], 4031800864)),
      !local || local_3b499ddb() ? 0 : local <= 4 ? 4 : 8,
      navigator.deviceMemory,
      local_2.vendor,
      local_2.renderer,
      fn_c2b6c9b6(),
    ];
    return {
      fp: local_e0863d69(JSON.stringify(local_2)),
      webglRenderer: local_2.renderer,
    };
  } catch {
    return {
      webglRenderer: local_2.renderer,
    };
  }
});
const local_0d8e918b = [
  fn_26f7bd5e_4([58337, 8404, 63525, 28412, 65185, 18650], 4082133721),
  fn_b1effe16_3(
    [56808, 44273, 13186, 58253, 22526, 30657, 29949, 5444],
    4065356102,
  ),
  fn_dd07a33b_2([30115, 37596, 54957, 54248, 14166, 36366, 37157], 4115688959),
  fn_26f7bd5e_4(
    [
      63953, 11361, 33069, 50769, 45250, 25610, 22400, 64482, 45466, 51247,
      31805, 22561, 1644, 4454, 60430, 55174, 31133, 2768, 10300, 54674, 48570,
      49534, 11021, 17448,
    ],
    4098911340,
  ),
  fn_b1effe16_3(
    [
      52602, 49488, 48340, 48514, 6140, 11106, 63280, 2154, 4593, 21387, 24736,
      10834, 18445, 23052, 5781, 41734,
    ],
    4149244197,
  ),
  fn_dd07a33b_2(
    [
      40113, 26109, 58984, 40391, 41577, 26150, 37068, 44363, 42241, 53461,
      52922, 12244, 47281, 42066, 7372, 43556, 45091, 20526, 65517, 61094,
      26705, 2457, 30148, 60161, 28324,
    ],
    4132466578,
  ),
  fn_26f7bd5e_4(
    [
      49252, 32120, 4525, 23910, 53770, 9636, 51525, 27542, 1907, 46690, 62893,
      19553, 46542, 4642, 55003, 33310, 7475, 4939, 56451, 51726, 34544,
    ],
    4182799435,
  ),
  fn_b1effe16_3(
    [
      37616, 40102, 29604, 27390, 8365, 25769, 11873, 35182, 60770, 27945,
      18611, 1910, 59164, 24433, 26214, 13010, 43330,
    ],
    4166021816,
  ),
  fn_dd07a33b_2(
    [
      24491, 48226, 21094, 23571, 7587, 49866, 9482, 52382, 22032, 28191, 51372,
      15001, 10867, 23816, 26645, 10061, 7158, 43815, 47290, 18630, 30854,
      43905, 59436, 13987,
    ],
    2135488632,
  ),
  fn_26f7bd5e_4(
    [
      17067, 3927, 6950, 17480, 7939, 32858, 36430, 15337, 40766, 25449, 29341,
      64976, 16542, 48594, 31983, 55179, 35616, 60139, 16618, 33525, 55754,
      53070, 19167, 43572,
    ],
    2152266251,
  ),
  fn_b1effe16_3(
    [
      461, 1539, 57048, 17304, 10890, 61233, 36397, 6997, 24041, 37533, 15938,
      33789, 53849, 64737, 26325, 61068, 14025, 28911,
    ],
    2169043870,
  ),
  fn_dd07a33b_2(
    [
      23070, 53202, 24161, 4811, 51823, 21700, 4904, 35344, 16607, 2822, 12296,
      40479, 58291, 19790, 58340, 13335, 20097, 1349, 10565, 52035, 4431, 59318,
      52634,
    ],
    2185821489,
  ),
  fn_26f7bd5e_4(
    [
      33172, 56137, 47175, 2720, 2716, 49140, 43927, 1679, 59440, 24413, 4214,
      54065, 42786, 45984, 18668, 48800, 35838, 4703, 49169, 43442, 30063,
      31021, 37317, 5384, 25225, 17278, 45128, 41303, 34328, 3444,
    ],
    2202599108,
  ),
  fn_b1effe16_3(
    [
      26034, 23424, 59959, 8482, 39222, 30771, 17665, 39307, 23943, 9173, 57160,
      33323, 12638, 27023, 49534, 64327, 65101, 31067, 46143, 11395, 65290,
      46577, 29672, 48798, 12339, 8443, 25116, 36744, 9753, 7309, 9533, 35744,
    ],
    2219376727,
  ),
  fn_dd07a33b_2(
    [
      3301, 39008, 35193, 48954, 63267, 19719, 32745, 59582, 60146, 36398,
      40663, 15506, 43039, 2142, 5183, 23023, 46982, 32686, 50305, 33669, 8613,
      23555, 25474, 24511, 20995, 57878, 16076, 55900,
    ],
    2236154346,
  ),
  fn_26f7bd5e_4(
    [
      34013, 31772, 4433, 18805, 26904, 14187, 40369, 33216, 59684, 34331,
      39131, 48393, 34067, 11594, 28033, 48404, 20006, 36161, 41603,
    ],
    2252931965,
  ),
  fn_b1effe16_3(
    [
      11962, 33544, 60639, 50838, 15679, 28508, 55921, 65370, 17183, 6806,
      56567, 42142, 8214, 12956, 62765, 37719, 63838, 55795, 53194, 38071,
      54002, 35117, 8276, 4272, 51319, 29493,
    ],
    2001267680,
  ),
  fn_dd07a33b_2(
    [15763, 42511, 19527, 36864, 26690, 56301, 33376, 7268],
    2018045299,
  ),
  fn_26f7bd5e_4(
    [30939, 30665, 41187, 55189, 3216, 38145, 59470, 3335, 42416, 54603],
    2236301441,
  ),
  fn_b1effe16_3(
    [43325, 26638, 45540, 61613, 62568, 25203, 16227, 16658, 46131],
    2219523822,
  ),
  fn_dd07a33b_2(
    [7060, 23095, 2981, 35453, 42033, 12874, 61676, 3590, 59979, 1268],
    2202746203,
  ),
  fn_26f7bd5e_4(
    [64737, 7978, 27521, 38962, 4041, 59328, 41337, 45199, 65404, 342],
    2185968584,
  ),
  fn_b1effe16_3(
    [
      39255, 58195, 17893, 61355, 14666, 39561, 25793, 9807, 31711, 31126,
      38292, 55563,
    ],
    2303411917,
  ),
  fn_dd07a33b_2(
    [
      1339, 17252, 48884, 59033, 46870, 36240, 21127, 15275, 8345, 1454, 40938,
      57282, 58154,
    ],
    2286634298,
  ),
  fn_26f7bd5e_4([34789, 20940, 42359, 12601, 4515, 13439, 19793], 2269856679),
  fn_b1effe16_3(
    [
      17613, 64258, 11645, 43950, 34652, 6206, 57439, 32551, 17372, 43703,
      14921, 23402, 8284, 47732, 1423, 48759, 4314, 19342, 1532, 50362, 18050,
      29265, 27917, 26471, 63494, 24803, 1778, 1588, 5751, 63717, 24054, 53592,
      43435, 36916, 26309, 27984, 25862, 35907, 15557, 26171,
    ],
    2253079060,
  ),
  fn_dd07a33b_2(
    [
      44858, 48444, 36512, 5275, 4559, 21001, 24366, 44221, 39056, 34668, 47460,
      40693, 57210, 14774, 28164, 17830, 18312, 15218, 29371, 6676, 44030,
      23830, 54012, 3698, 17548, 59140, 50120,
    ],
    2102080489,
  ),
  fn_26f7bd5e_4(
    [
      2698, 43828, 59469, 62047, 39810, 7270, 38564, 6728, 10234, 42433, 51046,
      17012, 38665, 17428, 46215, 24304, 58840, 40731, 18056, 9137, 2151, 44639,
      4969, 2434, 14190, 15882, 56780, 38892, 52140, 49513, 37816, 2966, 11870,
      42675, 3314, 29087, 62986, 23656,
    ],
    2085302870,
  ),
  fn_b1effe16_3(
    [
      55756, 27930, 2293, 20779, 28179, 23624, 46405, 60633, 59708, 17804, 8447,
      33604, 56993, 5767, 58569, 46446, 21559, 63376, 24127, 48157, 47583,
      19578,
    ],
    2203584846,
  ),
  fn_dd07a33b_2(
    [
      50882, 56526, 10204, 60545, 51165, 3011, 33503, 39469, 11118, 57245,
      60834, 14722, 21058, 57531, 22893, 51819, 27152, 57667, 13378, 55019,
      12583, 37885, 30569, 40544, 59599, 29331, 37957,
    ],
    2220362465,
  ),
  fn_26f7bd5e_4(
    [
      48778, 48385, 53460, 27608, 21436, 12310, 36373, 63682, 50181, 31034,
      57944, 26996, 40044, 4245, 4947, 18864, 55992, 55805, 15635, 25131, 61748,
      12920, 4277, 30772, 38054, 48150, 12634, 6713, 25895, 54379, 13825,
    ],
    2170029608,
  ),
  fn_b1effe16_3(
    [
      5199, 4525, 14601, 61364, 61498, 56232, 257, 3609, 33286, 57300, 49363,
      33092, 1722, 6514, 32029, 32175, 56596, 61617, 14753, 39830, 1793, 46351,
      43182, 64048, 8479, 49039, 53116,
    ],
    2186807227,
  ),
  fn_dd07a33b_2(
    [
      15449, 55780, 3156, 58974, 34003, 10899, 40710, 35955, 52473, 52396,
      57363, 23261, 49880, 39908, 63480, 50063, 11615, 61799, 53989, 22915,
      41765, 15634,
    ],
    2270695322,
  ),
  fn_26f7bd5e_4(
    [
      28815, 35773, 24664, 10960, 53392, 18547, 63007, 20496, 43114, 12270,
      36302, 30836, 32719, 34763, 6006, 41591, 47821, 43324, 56351, 62118, 8826,
      47687, 43029, 54910, 3199, 36632, 11232, 25927,
    ],
    2287472941,
  ),
  fn_b1effe16_3(
    [
      29747, 38521, 34777, 11106, 29076, 5648, 11220, 5432, 12472, 8313, 1812,
      25015, 18608, 42937, 16204, 34756, 54197, 55112, 28097, 22112, 56846,
      17703, 29090, 9411, 49540,
    ],
    2237140084,
  ),
  fn_dd07a33b_2(
    [
      40556, 28077, 15308, 7860, 36728, 13797, 21006, 24762, 10733, 9588, 14475,
      20633, 49479, 64987, 5774, 34616, 47728, 32945, 15850, 38130, 40955,
      54661, 24555, 17543, 58240, 24921, 17592, 19302, 27223,
    ],
    2253917703,
  ),
];
const local_8fc2f7dc = fn_17cb64a3(() => {
  var local;
  try {
    const local = document
      .createElement(
        fn_26f7bd5e_4([19271, 4209, 22191, 15810, 41667, 42320], 2069363894),
      )
      .getContext(
        fn_b1effe16_3([23180, 25312, 27885, 64316, 3461], 2086141513),
      );
    if (!local) {
      return;
    }
    const local_2 = local_0d8e918b
      .filter(
        (arg) =>
          typeof local[arg] ===
          fn_dd07a33b_2([20739, 13612, 51501, 42689, 26755, 64683], 2304397655),
      )
      .map((arg) => {
        const local = local.getParameter(local[arg]);
        return `${arg}:${Array.isArray(local) ? local.join(fn_26f7bd5e_4([18935], 2287620036)) : String(local)}`;
      });
    for (const local of [local.VERTEX_SHADER, local.FRAGMENT_SHADER]) {
      for (const local of [
        fn_b1effe16_3(
          [
            29005, 43625, 42501, 64931, 33441, 25279, 20799, 56827, 25007,
            15012,
          ],
          2337952893,
        ),
        fn_dd07a33b_2(
          [
            16377, 25613, 39955, 55588, 45171, 32962, 42950, 20941, 37676,
            22269, 5285, 32978,
          ],
          2321175274,
        ),
        fn_26f7bd5e_4(
          [36644, 53063, 47806, 6151, 3507, 11115, 59509, 50377, 55239],
          2237287179,
        ),
        fn_b1effe16_3(
          [62007, 40707, 35369, 61381, 19297, 22296, 43710, 61386],
          2220509560,
        ),
        fn_dd07a33b_2(
          [18718, 23522, 15968, 16035, 24840, 35077, 17449, 844, 7218, 60367],
          2270842417,
        ),
        fn_26f7bd5e_4([38065, 495, 63329, 4748, 55027, 5192, 9031], 2254064798),
      ]) {
        const local = local.getShaderPrecisionFormat(local, local[local]);
        local_2.push(
          `${local}:${local}:${local ? `${local.rangeMin},${local.rangeMax},${local.precision}` : fn_b1effe16_3([37486, 28094, 12156, 15063], 2170176703)}`,
        );
      }
    }
    if (
      !(
        (local = local.getExtension(
          fn_dd07a33b_2(
            [
              10733, 29233, 36941, 58879, 9761, 42548, 26600, 47084, 3462,
              49977, 41186, 18476, 4996, 29589, 9657, 5484, 7162, 26524,
            ],
            2153399084,
          ),
        )) == null
      )
    ) {
      local.loseContext();
    }
    return local_e0863d69(local_2.join(fn_26f7bd5e_4([9646], 4149391292)));
  } catch {
    return;
  }
});
const local_ee9094d5 = fn_17cb64a3(() => {
  try {
    const local = document
      .createElement(
        fn_b1effe16_3([55902, 36105, 26833, 36490, 56008, 33876], 4166168911),
      )
      .getContext(fn_dd07a33b_2([7975, 3850, 34159, 64194, 48316], 4182946530));
    if (!local) {
      return 0;
    }
    let local_2 = 0;
    for (const local of local_0d8e918b) {
      try {
        const local = local[local];
        if (
          typeof local !==
          fn_26f7bd5e_4([16389, 37244, 20293, 12947, 53357, 2291], 4199724149)
        ) {
          continue;
        }
        const local_2 = local.getParameter(local);
        local_2 == null && local_2++;
      } catch {
        local_2++;
      }
    }
    return local_2;
  } catch {
    return 0;
  }
});
let local_657db3b7_2;
const local_6542360e = fn_17cb64a3(() => {
  var local;
  try {
    if (!((local = navigator.gpu) == null)) {
      local
        .requestAdapter({
          powerPreference: fn_b1effe16_3(
            [63189, 9419, 58413, 20474, 12698, 40053, 22031, 53407, 32010],
            4082280816,
          ),
        })
        .then(
          (arg) => {
            if (arg != null && arg.info) {
              local_657db3b7_2 = {
                vendor: String(arg.info.vendor ?? ""),
                architecture: String(arg.info.architecture ?? ""),
              };
            }
          },
          () => {},
        );
    }
  } catch {
    local_657db3b7_2 = undefined;
  }
});
const local_f06debfc_5 = 5000;
let local_657db3b7_3;
function fn_161da9e8() {
  let local;
  return {
    ua: navigator.userAgent,
    platform: navigator.platform,
    tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
    gpu: local_7a6678ba().webglRenderer ?? "",
    cores: navigator.hardwareConcurrency ?? 0,
    languages:
      ((local = navigator.languages) == null ? undefined : local.join(",")) ??
      "",
  };
}
const local_b48afcf0 = (arg, arg_2) =>
  arg === "MacIntel" &&
  typeof arg_2 === "string" &&
  /^(iPad|iPhone|iPod)/.test(arg_2);
function fn_36b4b69b(arg, arg_2, arg_3) {
  return local_979afbdd.filter((arg) => {
    if (arg_3 && (arg === "gpu" || arg === "cores")) {
      return false;
    }
    const local = arg[arg];
    const local_2 = arg_2[arg];
    if (
      !local ||
      !local_2 ||
      local === local_2 ||
      (arg === "platform" && local_b48afcf0(local, local_2))
    ) {
      return false;
    }
    return !(
      arg === "ua" &&
      typeof local_2 === "string" &&
      String(local).startsWith(local_2)
    );
  });
}
function fn_abb0f29f() {
  try {
    const local = new Worker(new URL("./scope-worker.js", import.meta.url), {
      type: "module",
    });
    const local_2 = () => {
      clearTimeout(local_3);
      local.terminate();
    };
    const local_3 = setTimeout(local_2, local_f06debfc_5);
    local.onmessage = ({ data: arg }) => {
      local_2();
      if (typeof arg === "object" && arg !== null) {
        local_657db3b7_3 = fn_36b4b69b(
          fn_161da9e8(),
          arg,
          "brave" in navigator,
        );
      }
    };
    local.onerror = local_2;
  } catch {
    local_657db3b7_3 = undefined;
  }
}
const local_0d82c274 = () => local_657db3b7_3 && [...local_657db3b7_3];
function fn_26f7bd5e_5(arg, arg_2) {
  let local = (arg_2 ^ -300072667) | 0;
  let local_2 = (arg_2 ^ -350405524) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local + local_2) | 0;
    local_2 = (local_2 ^ local) | 0;
    local = (local << 9) | (local >>> 23);
    local_2 = (local_2 + -333627905) | 0;
    local_3 += String.fromCharCode(arg[local] ^ (local ^ (local_2 & 65535)));
  }
  return local_3;
}
function fn_df71f83b_2(arg, arg_2) {
  let local = (arg_2 ^ 1386868998) | 0;
  let local_2 = (arg_2 ^ 1370091379) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local ^ local_2) | 0;
    local_2 = (local_2 + local) | 0;
    local = (Math.imul(local, 1588200427) + 1353313760) | 0;
    local_2 = (local_2 << 6) | (local_2 >>> 26);
    local_3 += String.fromCharCode(arg[local] ^ ((local + local_2) & 65535));
  }
  return local_3;
}
function fn_dd07a33b_3(arg, arg_2) {
  let local = (arg_2 ^ -750691753) | 0;
  let local_2 = (arg_2 ^ -733914134) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local + local_2) | 0;
    local_2 = (local_2 ^ ((local << 9) | (local >>> 23))) | 0;
    local = Math.imul(local, 3342944115) | 0;
    local_3 += String.fromCharCode(arg[local] ^ (local ^ (local_2 & 65535)));
  }
  return local_3;
}
function fn_304aec0c() {
  try {
    const local = document.createElement(
      fn_26f7bd5e_5([6573, 16924, 9913, 28587, 21731, 59140], 1741489145),
    );
    local.width = 24;
    local.height = 24;
    const local_2 = local.getContext(fn_df71f83b_2([9447, 46939], 1724711526), {
      willReadFrequently: true,
    });
    if (!local_2) {
      return fn_dd07a33b_3(
        [12155, 7339, 35791, 47070, 26865, 19314, 57802],
        1707933907,
      );
    }
    local_2.font = fn_26f7bd5e_5(
      [
        41659, 33773, 56149, 12564, 8724, 55369, 18865, 35047, 302, 31168, 8683,
        56209, 45062, 41589, 2092,
      ],
      1691156288,
    );
    local_2.textBaseline = fn_df71f83b_2([11618, 4347, 10937], 1808599621);
    local_2.fillStyle = fn_dd07a33b_3([45548, 25559, 22240, 8999], 1791822002);
    local_2.fillText(fn_26f7bd5e_5([31477, 54085], 1775044383), 0, 0);
    const local_3 = local_2.getImageData(0, 0, 24, 24).data;
    let local_4 = 0;
    let local_5 = 0;
    for (let local = 0; local < local_3.length; local += 4) {
      local_3[local + 3] !== 0 &&
        (local_4++,
        Math.max(local_3[local], local_3[local + 1], local_3[local + 2]) -
          Math.min(local_3[local], local_3[local + 1], local_3[local + 2]) >
          40 && local_5++);
    }
    if (local_4 === 0 || local_4 === local_3.length / 4) {
      return fn_df71f83b_2(
        [40739, 37562, 40557, 54404, 55105, 1987, 46730],
        1758266764,
      );
    }
    if (local_5 > 10) {
      return fn_dd07a33b_3(
        [20443, 12359, 15282, 64479, 46611, 8276],
        1875710097,
      );
    }
    return fn_26f7bd5e_5([13460, 29415, 64804, 37331], 1858932478);
  } catch {
    return fn_df71f83b_2(
      [25491, 31380, 13365, 39848, 64709, 8700, 23805],
      716877154,
    );
  }
}
const local_f1c28965 = [
  [
    fn_dd07a33b_3(
      [65038, 18636, 45001, 42110, 20567, 57981, 5266, 22924],
      733654773,
    ),
    fn_26f7bd5e_5(
      [
        34415, 8888, 6078, 54721, 49219, 11225, 23554, 64067, 4138, 30245,
        27792, 50125,
      ],
      683321916,
    ),
    fn_df71f83b_2(
      [3819, 18380, 8880, 39093, 5827, 39967, 12631, 12849, 62748, 37381],
      700099535,
    ),
  ],
  [
    fn_dd07a33b_3(
      [
        54018, 202, 34916, 31982, 19111, 49824, 51786, 60061, 22044, 48781,
        57683, 6828, 36541, 42689,
      ],
      649766678,
    ),
    fn_26f7bd5e_5(
      [
        35823, 24206, 20624, 20032, 37351, 25576, 13028, 34796, 52968, 49272,
        21755, 19471, 39991, 6399, 54592, 61987, 12942,
      ],
      666544297,
    ),
    fn_df71f83b_2(
      [
        36, 15381, 62198, 8720, 34015, 30041, 1285, 6319, 62891, 48834, 28845,
        34469, 46936, 54633, 31115, 33616, 44448, 23584, 23415,
      ],
      616211440,
    ),
  ],
  [
    fn_dd07a33b_3([42398, 33325, 3299, 962, 5620], 632989059),
    fn_26f7bd5e_5([53965, 50994, 41806, 30434, 5167, 56119, 16351], 851098106),
    fn_df71f83b_2([8053, 16606, 24733, 53379, 52716, 19909], 867875725),
  ],
  [
    fn_dd07a33b_3([47491, 38079, 23399, 20997, 10888, 195], 616064345),
    fn_26f7bd5e_5(
      [
        78, 52929, 57127, 35124, 20385, 21382, 46419, 59414, 25467, 1471, 19410,
        42095, 60720, 15334, 59848,
      ],
      599286726,
    ),
    fn_df71f83b_2(
      [
        12256, 5873, 39891, 29053, 7437, 52641, 11696, 40696, 44307, 366, 50284,
        64355, 7742, 26433,
      ],
      582509107,
    ),
  ],
];
const local_38ae5620 = fn_dd07a33b_3(
  [
    40645, 7544, 56440, 47802, 42791, 19710, 36092, 16436, 62857, 60735, 14054,
    49604, 63516,
  ],
  565731488,
);
const local_33afb5d6 = [
  fn_26f7bd5e_5(
    [32774, 54290, 9246, 18757, 2244, 42246, 16350, 53454, 9327],
    683174821,
  ),
  fn_df71f83b_2(
    [14230, 39556, 42627, 54265, 46674, 30346, 48614, 26143, 11169, 42530],
    666397202,
  ),
  fn_dd07a33b_3([22224, 23066, 48952, 63412, 49954], 649619583),
];
function fn_4b7fce40() {
  try {
    const local = document
      .createElement(
        fn_26f7bd5e_5([34207, 1278, 63176, 3839, 38098, 46507], 632841964),
      )
      .getContext(fn_df71f83b_2([32789, 29339], 750285297));
    if (!local) {
      return [0, 0, 0, 0];
    }
    const local_2 = (arg) => {
      local.font = `48px ${arg}`;
      return local.measureText(local_38ae5620).width;
    };
    const local_3 = local_33afb5d6.map(local_2);
    const local_4 = (arg) =>
      local_33afb5d6.some(
        (arg, arg_2) => local_2(`'${arg}', ${arg}`) !== local_3[arg_2],
      );
    return local_f1c28965.map((arg) => arg.filter(local_4).length);
  } catch {
    return [0, 0, 0, 0];
  }
}
const local_04815d74 = fn_17cb64a3(() => ({
  emoji: fn_304aec0c(),
  fonts: fn_4b7fce40(),
}));
function fn_eb577cbd() {
  return {
    ...local_04815d74(),
    noWindow: document.hasFocus() && outerWidth === 0 && outerHeight === 0,
    depth: screen.colorDepth,
  };
}
const local_f8f71cc2 = () => ({
  outer: [outerWidth, outerHeight],
  avail: [screen.availWidth, screen.availHeight],
});
const local_5d6ba6ca = [
  fn_dd07a33b_3([48867, 40280, 52205, 49026, 5945], 733507678),
  fn_26f7bd5e_5(
    [63747, 5094, 28418, 60734, 3347, 14704, 35048, 44307, 60992, 23103, 10436],
    515251536,
  ),
  fn_df71f83b_2([17372, 54080, 27957, 44815, 11096, 14541, 7596], 532029155),
  fn_dd07a33b_3(
    [
      52990, 59581, 31504, 32362, 25434, 733, 15175, 257, 399, 7418, 32644,
      3370, 34362, 19494, 47321,
    ],
    548806774,
  ),
  fn_26f7bd5e_5([65169, 21858, 57855, 27780, 63726, 58704, 58314], 565584393),
  fn_df71f83b_2([6960, 46384, 24961, 46100, 21290, 35838], 582362012),
  fn_dd07a33b_3(
    [
      9511, 59, 53396, 33879, 8045, 31943, 49994, 43333, 45626, 45020, 58579,
      19471,
    ],
    599139631,
  ),
  fn_26f7bd5e_5([64839, 51424, 18339, 52692, 23982, 30663], 615917250),
  fn_df71f83b_2(
    [
      43367, 13182, 5834, 22770, 24392, 39787, 49924, 6637, 21417, 29922, 31278,
      45356, 15558,
    ],
    632694869,
  ),
  fn_dd07a33b_3(
    [19763, 28006, 49809, 3775, 25882, 22013, 29667, 23154],
    649472488,
  ),
  fn_26f7bd5e_5([16159, 45676, 3552, 57671, 61515, 55090], 666250107),
  fn_df71f83b_2(
    [
      14062, 64416, 33345, 62350, 61578, 1301, 64154, 31440, 61036, 20463,
      10531, 55380, 31968, 49368,
    ],
    684160559,
  ),
  fn_dd07a33b_3([62168, 4256, 29384, 61626, 49145], 667382940),
  fn_26f7bd5e_5([9679, 50244, 40551, 46249, 19438, 55040], 717715797),
  fn_df71f83b_2(
    [2982, 13983, 60331, 47978, 58293, 826, 49196, 41101],
    700938178,
  ),
  fn_dd07a33b_3([42365, 27470, 4259, 43817, 20475, 37724, 24395], 617050083),
  fn_26f7bd5e_5([29428, 53297, 50643, 30139, 27068, 12535], 600272464),
  fn_df71f83b_2(
    [65121, 13909, 3175, 59047, 22362, 44349, 4574, 892, 42054, 46951, 33565],
    650605321,
  ),
  fn_dd07a33b_3(
    [49125, 52302, 6801, 13596, 7211, 28808, 45802, 19108, 14499],
    633827702,
  ),
];
const local_fdb51a3d = fn_17cb64a3(() => {
  if (!local_3b499ddb()) {
    try {
      const local = document
        .createElement(
          fn_26f7bd5e_5([24883, 6318, 54006, 38221, 10328, 44054], 818381511),
        )
        .getContext(fn_df71f83b_2([29013, 45614], 801603892));
      if (!local) {
        return;
      }
      const local_2 = local_5d6ba6ca.map((arg) => {
        local.font = `72px "${arg}", monospace`;
        return `${arg}:${local.measureText(fn_dd07a33b_3([58518, 63401, 13037, 23946, 2872, 6919, 48756, 18116, 10979, 60981, 31907, 36628, 29808, 45707], 2730779814)).width.toFixed(4)}`;
      });
      return local_e0863d69(local_2.join(fn_26f7bd5e_5([64114], 2747557433)));
    } catch {
      return;
    }
  }
});
function fn_26f7bd5e_6(arg, arg_2) {
  let local = (arg_2 ^ -1998866301) | 0;
  let local_2 = (arg_2 ^ -1982088682) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local + local_2) | 0;
    local_2 = (local_2 ^ local) | 0;
    local = (local << 3) | (local >>> 29);
    local_2 = (local_2 + -1965311063) | 0;
    local_3 += String.fromCharCode(arg[local] ^ (local ^ (local_2 & 65535)));
  }
  return local_3;
}
function fn_b1effe16_4(arg, arg_2) {
  let local = (arg_2 ^ -578983444) | 0;
  let local_2 = (arg_2 ^ -528650587) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local ^ local_2) | 0;
    local_2 = (local_2 + local) | 0;
    local = (Math.imul(local, 3783094329) + -545428206) | 0;
    local_2 = (local_2 << 6) | (local_2 >>> 26);
    local_3 += String.fromCharCode(arg[local] ^ ((local + local_2) & 65535));
  }
  return local_3;
}
function fn_dd07a33b_4(arg, arg_2) {
  let local = (arg_2 ^ -1008803551) | 0;
  let local_2 = (arg_2 ^ -1059136408) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local + local_2) | 0;
    local_2 = (local_2 ^ ((local << 7) | (local >>> 25))) | 0;
    local = Math.imul(local, 3219053269) | 0;
    local_3 += String.fromCharCode(arg[local] ^ (local ^ (local_2 & 65535)));
  }
  return local_3;
}
let local_657db3b7_4;
const local_cddca088 = fn_17cb64a3(() => {
  try {
    const local = window;
    const local_2 =
      local.OfflineAudioContext ?? local.webkitOfflineAudioContext;
    if (!local_2) {
      return;
    }
    const local_3 = new local_2(1, 5000, 44100);
    const local_4 = local_3.createAnalyser();
    const local_5 = new Float32Array(local_4.frequencyBinCount);
    local_4.getFloatFrequencyData(local_5);
    const local_6 = new Set(local_5).size > 1;
    const local_7 = local_3.createOscillator();
    const local_8 = local_3.createDynamicsCompressor();
    local_7.type = fn_26f7bd5e_6(
      [54766, 44465, 488, 41757, 51590, 27474, 21236, 51559],
      2189380218,
    );
    local_7.frequency.value = 10000;
    local_8.threshold.value = -50;
    local_8.knee.value = 40;
    local_8.ratio.value = 12;
    local_8.attack.value = 0;
    local_8.release.value = 0.25;
    local_7.connect(local_8);
    local_8.connect(local_3.destination);
    local_7.start(0);
    local_3.startRendering().then(
      (arg) => {
        const local = arg.getChannelData(0);
        const local_2 = [];
        let local_3 = 0;
        let local_4 = true;
        for (let local = 0; local < local.length; local++) {
          local_3 += Math.abs(local[local]);
          if (local[local] !== 0) {
            local_4 = false;
          }
          local_2.push(local[local].toFixed(7));
        }
        local_657db3b7_4 = {
          print: local_e0863d69(
            `${local_3.toFixed(6)}|${local_2.join(fn_b1effe16_4([30871], 2206157837))}`,
          ),
          lie: local_6,
          silent: local_4,
        };
      },
      () => {},
    );
  } catch {
    local_657db3b7_4 = undefined;
  }
});
const local_3bce4804 = () => {
  if (local_657db3b7_4 == null) {
    return undefined;
  }
  return local_657db3b7_4.print;
};
const local_7bc67fdf = fn_17cb64a3(() => {
  try {
    const local = new AudioContext();
    const local_2 = local.sampleRate;
    const local_3 = local.baseLatency;
    local.close().catch(() => {});
    if (
      typeof local_2 !==
        fn_dd07a33b_4([8661, 488, 44178, 59154, 8298, 24895], 2155824980) ||
      typeof local_3 !==
        fn_26f7bd5e_6([55179, 55741, 19502, 61206, 25361, 58383], 2172602599) ||
      local_3 <= 0
    ) {
      return undefined;
    }
    return {
      rate: local_2,
      buffer: Math.round(local_2 * local_3),
    };
  } catch {
    return;
  }
});
const local_fe63cb18 =
  /Samantha|Alex|Daniel|Karen|Moira|Tessa|Fred|Victoria|Albert|Alice|Alva|Amélie|Amira|Anna|Bad News|Bahh|Bells|Boing|Bubbles/i;
function fn_d88b69b2() {
  try {
    speechSynthesis.getVoices();
  } catch {
    return;
  }
}
function fn_c9f75fcd() {
  try {
    const local = speechSynthesis.getVoices();
    return {
      count: local.length,
      google: local.filter((arg) => /google/i.test(arg.name)).length,
      apple: local.filter((arg) => local_fe63cb18.test(arg.name)).length,
      microsoft: local.filter((arg) => /microsoft/i.test(arg.name)).length,
    };
  } catch {
    return;
  }
}
let local_657db3b7_5;
const local_971fa5be = fn_17cb64a3(() => {
  var local;
  try {
    if (!((local = navigator.mediaDevices) == null)) {
      local.enumerateDevices().then(
        (arg) => {
          const local = (arg) => arg.filter((arg) => arg.kind === arg).length;
          local_657db3b7_5 = {
            audioIn: local(
              fn_b1effe16_4(
                [
                  29160, 56078, 43141, 35511, 64321, 29241, 13214, 4904, 34519,
                  45437,
                ],
                2122269742,
              ),
            ),
            audioOut: local(
              fn_dd07a33b_4(
                [
                  27787, 17565, 30400, 65030, 13942, 6389, 37769, 15548, 21110,
                  14191, 23927,
                ],
                2139047361,
              ),
            ),
            videoIn: local(
              fn_26f7bd5e_6(
                [
                  28249, 62062, 41186, 21154, 39595, 932, 22779, 50556, 28517,
                  63228,
                ],
                2088714504,
              ),
            ),
          };
        },
        () => {},
      );
    }
  } catch {
    local_657db3b7_5 = undefined;
  }
});
function fn_bb97629d() {
  if (!local_3b499ddb()) {
    try {
      const local = document.createElement(
        fn_b1effe16_4([56895, 7666, 49654, 57830, 15038], 2105492123),
      );
      return {
        h264: local.canPlayType(
          fn_dd07a33b_4(
            [
              12119, 19596, 28697, 34789, 63917, 43864, 29268, 26507, 25237,
              11987, 41459, 19395, 22280, 11411, 14262, 18178, 11027, 46317,
              45999, 60102, 51924, 12853, 10719, 18972, 27748, 8135, 5141,
              54106, 53416, 53247, 491,
            ],
            2055159266,
          ),
        ),
        vp9: local.canPlayType(
          fn_26f7bd5e_6(
            [
              10586, 56581, 34548, 58623, 46857, 24524, 51417, 1653, 12457,
              37291, 2265, 21573, 10048, 59152, 16859, 45500, 32103, 47159,
              60162, 30214, 28518, 36714, 55423, 60815,
            ],
            2071936885,
          ),
        ),
      };
    } catch {
      return;
    }
  }
}
function fn_3c6a813a(arg, arg_2) {
  let local = (arg_2 ^ -2117739326) | 0;
  let local_2 = (arg_2 ^ -2134516945) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local + local_2) | 0;
    local_2 = (local_2 ^ local) | 0;
    local = (local << 10) | (local >>> 22);
    local_2 = (local_2 + 2143672732) | 0;
    local_3 += String.fromCharCode(arg[local] ^ (local ^ (local_2 & 65535)));
  }
  return local_3;
}
function fn_df71f83b_3(arg, arg_2) {
  let local = (arg_2 ^ 490183137) | 0;
  let local_2 = (arg_2 ^ 439850280) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local ^ local_2) | 0;
    local_2 = (local_2 + local) | 0;
    local = (Math.imul(local, 423072661) + 456627899) | 0;
    local_2 = (local_2 << 9) | (local_2 >>> 23);
    local_3 += String.fromCharCode(arg[local] ^ ((local + local_2) & 65535));
  }
  return local_3;
}
function fn_ec55596c_3(arg, arg_2) {
  let local = (arg_2 ^ 920003244) | 0;
  let local_2 = (arg_2 ^ 970336101) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local + local_2) | 0;
    local_2 = (local_2 ^ ((local << 8) | (local >>> 24))) | 0;
    local = Math.imul(local, 987113721) | 0;
    local_3 += String.fromCharCode(arg[local] ^ (local ^ (local_2 & 65535)));
  }
  return local_3;
}
const local_6503e28b =
  /\bcandidate:\S+ \d+ \S+ \d+ ([0-9a-fA-F:.]+) \d+ typ srflx\b/;
function fn_70b3e4be(arg) {
  const local = arg
    .map((arg) => {
      var local;
      if ((local = local_6503e28b.exec(arg)) == null) {
        return undefined;
      }
      return local[1];
    })
    .filter((arg) => !!arg);
  return (
    local.find((arg) => arg.includes(fn_3c6a813a([37990], 3025855622))) ??
    local[0]
  );
}
let local_657db3b7_6;
const local_48d803f3 = fn_17cb64a3((arg) => {
  try {
    if (
      typeof RTCPeerConnection ===
      fn_df71f83b_3(
        [26705, 57629, 1716, 42439, 37178, 48045, 30976, 62521, 25879],
        3042633241,
      )
    ) {
      local_657db3b7_6 = {
        total: 0,
        mdns: 0,
        missing: 0,
      };
      return;
    }
    const local = new RTCPeerConnection(
      arg
        ? {
            iceServers: [
              {
                urls: arg,
              },
            ],
          }
        : {
            iceServers: [],
          },
    );
    const local_2 = [];
    let local_3 = false;
    const local_4 = () => {
      if (local_3) {
        return;
      }
      local_3 = true;
      const local = fn_70b3e4be(local_2);
      local_657db3b7_6 = {
        total: local_2.length,
        mdns: local_2.filter((arg) =>
          arg.includes(
            fn_ec55596c_3(
              [41842, 14288, 53075, 55337, 36443, 12313],
              2992300384,
            ),
          ),
        ).length,
        missing: local_2.filter((arg) => !/\btyp\s/.test(arg)).length,
        ...(local === undefined
          ? {}
          : {
              public: local,
            }),
      };
      try {
        local.close();
      } catch {}
    };
    local.onicecandidate = (arg) => {
      var local;
      if ((local = arg.candidate) != null && local.candidate) {
        local_2.push(arg.candidate.candidate);
      }
    };
    local.onicegatheringstatechange = () => {
      if (
        local.iceGatheringState ===
        fn_3c6a813a(
          [11926, 13142, 65104, 5589, 17907, 13051, 10133, 41143],
          3009078003,
        )
      ) {
        local_4();
      }
    };
    local.createDataChannel(
      fn_df71f83b_3([64122, 36402, 45895, 11112, 22925], 3092966098),
    );
    local
      .createOffer()
      .then((arg) => local.setLocalDescription(arg))
      .catch(local_4);
    setTimeout(local_4, 2500);
  } catch {
    local_657db3b7_6 = {
      total: 0,
      mdns: 0,
      missing: 0,
    };
  }
});
function fn_26f7bd5e_7(arg, arg_2) {
  let local = (arg_2 ^ -1047305108) | 0;
  let local_2 = (arg_2 ^ -996972251) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local + local_2) | 0;
    local_2 = (local_2 ^ local) | 0;
    local = (local << 12) | (local >>> 20);
    local_2 = (local_2 + -1013749870) | 0;
    local_3 += String.fromCharCode(arg[local] ^ (local ^ (local_2 & 65535)));
  }
  return local_3;
}
function fn_df71f83b_4(arg, arg_2) {
  let local = (arg_2 ^ 1827779331) | 0;
  let local_2 = (arg_2 ^ 1844556950) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local ^ local_2) | 0;
    local_2 = (local_2 + local) | 0;
    local = (Math.imul(local, 2029110759) + 1861334569) | 0;
    local_2 = (local_2 << 9) | (local_2 >>> 23);
    local_3 += String.fromCharCode(arg[local] ^ ((local + local_2) & 65535));
  }
  return local_3;
}
function fn_ec55596c_4(arg, arg_2) {
  let local = (arg_2 ^ 209816450) | 0;
  let local_2 = (arg_2 ^ 193038831) | 0;
  let local_3 = "";
  for (let local = 0; local < arg.length; local++) {
    local = (local + local_2) | 0;
    local_2 = (local_2 ^ ((local << 6) | (local >>> 26))) | 0;
    local = Math.imul(local, 276926927) | 0;
    local_3 += String.fromCharCode(arg[local] ^ (local ^ (local_2 & 65535)));
  }
  return local_3;
}
const local_f03dfe53 = fn_26f7bd5e_7(
  [
    15996, 28556, 32127, 3657, 36961, 47955, 51260, 3976, 19008, 62044, 4422,
    13982, 10547, 47334, 26171, 60409, 58746, 10351, 30681, 25695,
  ],
  1376067961,
);
const local_2639323c = fn_df71f83b_4(
  [
    16758, 12935, 16258, 57636, 62507, 13369, 7451, 8982, 55749, 18531, 15018,
    33490, 55843, 35745, 58891, 46969, 14667, 49541, 4688, 6329, 15034,
  ],
  1359290342,
);
const local_f06debfc_6 = 5;
const local_f06debfc_7 = 5;
const local_d968b24d = {
  untrustedEvents: 0,
  pointerMoves: 0,
  touches: 0,
  keys: 0,
};
const local_6d272ac7 = Object.keys(local_d968b24d);
let local_f06debfc_8 = 0;
let local_0a9fda83_3 = null;
let local_0a9fda83_4 = null;
function fn_0320a319() {
  const local = [...new URLSearchParams(location.search)]
    .filter(([arg]) =>
      arg.startsWith(fn_ec55596c_4([18084, 51925, 12720, 52598], 1342512723)),
    )
    .slice(0, local_f06debfc_6);
  return {
    referrer: document.referrer || undefined,
    utm: local.length ? Object.fromEntries(local) : undefined,
    landing: location.pathname,
  };
}
function fn_4e6c4177() {
  try {
    const local = JSON.parse(
      sessionStorage.getItem(local_f03dfe53) ??
        fn_26f7bd5e_7([4810, 64886, 56412, 33437], 1325735104),
    );
    if (
      typeof local ===
        fn_df71f83b_4([1914, 1400, 28000, 36304, 39157, 24896], 1443178437) &&
      local !== null &&
      typeof local.landing ===
        fn_ec55596c_4([20163, 55926, 11704, 24490, 31370, 17345], 1426400818)
    ) {
      return local;
    }
    const local_2 = fn_0320a319();
    sessionStorage.setItem(local_f03dfe53, JSON.stringify(local_2));
    return local_2;
  } catch {
    return fn_0320a319();
  }
}
function fn_b259c8ef(arg, arg_2) {
  if (
    typeof arg !==
      fn_26f7bd5e_7([63652, 35685, 19266, 10437, 48907, 44302], 1409623199) ||
    arg === null
  ) {
    return null;
  }
  const local = arg;
  const local_2 = (arg) => Number.isSafeInteger(arg) && arg >= 0;
  if (arg_2.every((arg) => local_2(local[arg]))) {
    return Object.fromEntries(arg_2.map((arg) => [arg, local[arg]]));
  }
  return null;
}
function fn_737dc35b(arg) {
  try {
    const local = JSON.parse(
      arg ?? fn_df71f83b_4([38261, 53049, 55033, 12282], 1392845580),
    );
    const local_2 = fn_b259c8ef(local, local_6d272ac7);
    const local_3 = fn_b259c8ef(
      local == null ? undefined : local.behaviour,
      local_ffff662d,
    );
    if (local_2 && local_3) {
      return {
        counts: local_2,
        behaviour: local_3,
      };
    }
    return null;
  } catch {
    return null;
  }
}
function fn_0b76ffc2() {
  try {
    const local = fn_737dc35b(sessionStorage.getItem(local_2639323c));
    if (!local) {
      return;
    }
    Object.assign(local_d968b24d, local.counts);
    fn_48bf54ef(local.behaviour);
  } catch {}
}
function fn_d7f0102a() {
  try {
    sessionStorage.setItem(
      local_2639323c,
      JSON.stringify({
        ...local_d968b24d,
        behaviour: fn_1029afa5(),
      }),
    );
  } catch {}
}
const local_276a036f = (arg) => (arg) => {
  arg.isTrusted ? local_d968b24d[arg]++ : local_d968b24d.untrustedEvents++;
};
const local_6a04d673 = (arg) => {
  arg.isTrusted || local_d968b24d.untrustedEvents++;
};
function fn_30a57e48() {
  const local = performance.now();
  if (document.hidden) {
    local_0a9fda83_3 ??= local;
  } else if (local_0a9fda83_3 !== null) {
    local_f06debfc_8 += local - local_0a9fda83_3;
    local_0a9fda83_3 = null;
  }
}
function symbol_005({ stun: arg, devices: arg_2 = true } = {}) {
  local_0a9fda83_4 = fn_4e6c4177();
  fn_0b76ffc2();
  fn_30a57e48();
  addEventListener(
    fn_ec55596c_4(
      [6875, 42639, 37095, 60827, 40685, 58343, 11165, 19414],
      1510288913,
    ),
    fn_d7f0102a,
  );
  const local = {
    capture: true,
    passive: true,
  };
  addEventListener(
    fn_26f7bd5e_7(
      [
        64730, 14233, 28110, 38533, 10975, 1618, 17586, 34741, 46509, 37920,
        9833,
      ],
      1493511294,
    ),
    local_276a036f(
      fn_df71f83b_4(
        [
          18631, 54214, 48042, 40733, 22455, 5913, 13040, 54893, 13779, 19220,
          19068, 5787,
        ],
        1628511714,
      ),
    ),
    local,
  );
  addEventListener(
    fn_ec55596c_4(
      [10663, 63418, 63258, 62813, 63272, 34058, 16463, 49102, 30253, 56960],
      1645289333,
    ),
    local_276a036f(
      fn_26f7bd5e_7(
        [31318, 55065, 11112, 19855, 27984, 50096, 33112],
        1594956476,
      ),
    ),
    local,
  );
  addEventListener(
    fn_df71f83b_4([4818, 53850, 50704, 20418, 655, 3047, 39807], 1611734095),
    local_276a036f(fn_ec55596c_4([2171, 3361, 16371, 8751], 1561401238)),
    local,
  );
  addEventListener(
    fn_26f7bd5e_7(
      [
        5951, 30899, 27852, 12188, 26852, 40214, 30580, 49994, 64335, 16937,
        28032,
      ],
      1578178857,
    ),
    local_6a04d673,
    local,
  );
  addEventListener(
    fn_df71f83b_4([11624, 38257, 54920, 39547, 4033], 1527846000),
    local_6a04d673,
    local,
  );
  document.addEventListener(
    fn_ec55596c_4(
      [
        44243, 15154, 38044, 30192, 60643, 18977, 42706, 39869, 60891, 37477,
        58529, 49308, 42249, 14013, 54987, 18747,
      ],
      1544623619,
    ),
    fn_30a57e48,
  );
  fn_647fa409();
  fn_abb0f29f();
  local_48d803f3(arg);
  local_7a4f00f5();
  if (arg_2) {
    local_971fa5be();
  }
  local_cddca088();
  local_6542360e();
  fn_d88b69b2();
}
function symbol_003() {
  let local;
  const local_2 = performance.now();
  const local_3 =
    (local = navigator.languages) != null && local.length
      ? navigator.languages
      : [navigator.language];
  const { fp: local_4, webglRenderer: local_5 } = local_7a6678ba();
  const local_6 = local_7bc67fdf();
  const local_7 = local_657db3b7_4;
  const local_8 = local_0a9fda83_4 ?? {
    landing: location.pathname,
  };
  return {
    v: 1,
    dwellMs: Math.round(local_2),
    webdriver: navigator.webdriver === true,
    ...local_d968b24d,
    hiddenMs: Math.round(
      local_f06debfc_8 +
        (local_0a9fda83_3 === null ? 0 : local_2 - local_0a9fda83_3),
    ),
    tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
    languages: local_3.slice(0, local_f06debfc_7),
    screen: [screen.width, screen.height, devicePixelRatio],
    webglRenderer: local_5,
    fp: local_4,
    referrer: local_8.referrer,
    utm: local_8.utm,
    landing: local_8.landing,
    scope: local_0d82c274(),
    tampered: fn_d71c6eee(),
    behaviour: fn_1029afa5(),
    display: fn_eb577cbd(),
    env: fn_f123d4ad(),
    notifications:
      typeof Notification ===
      fn_26f7bd5e_7(
        [27817, 57055, 28998, 23314, 53137, 40705, 29955, 6033, 51982],
        1762732666,
      )
        ? undefined
        : Notification.permission,
    permissionState: local_657db3b7,
    voices: fn_c9f75fcd(),
    audio:
      local_6 && local_7
        ? {
            ...local_6,
            lie: local_7.lie,
            silent: local_7.silent,
          }
        : local_6,
    webrtc: local_657db3b7_6,
    glBad: local_ee9094d5(),
    input: fn_8a661416(),
    devices: local_657db3b7_5,
    codecs: fn_bb97629d(),
    audioPrint: local_3bce4804(),
    fontPrint: local_fdb51a3d(),
    webglPrint: local_8fc2f7dc(),
    hardware: fn_89e801d5(),
    engineErrors: fn_4f603f35(),
    win: local_f8f71cc2(),
    consoleMs: local_0f49f767(),
    consoleReads: local_0f49f767_2(),
    webgpu: local_657db3b7_2,
  };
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
};
