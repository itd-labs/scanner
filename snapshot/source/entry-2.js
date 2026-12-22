const local_57c2566b = new Set([
  "Escape",
  "Shift",
  "Control",
  "Alt",
  "Meta",
  "CapsLock",
]);
const local_e5c95ba5 = (arg) => !local_57c2566b.has(arg);
function fn_9c72c1f8(arg, arg_2 = () => false) {
  let local = new AbortController();
  let { signal: local_2 } = local;
  let local_3 = (arg) => {
    local.abort();
    arg(arg);
  };
  document.addEventListener(
    "click",
    (arg) => {
      if (!arg.isTrusted || arg_2(arg)) {
        return;
      }
      arg.preventDefault();
      arg.stopPropagation();
      local_3(arg);
    },
    {
      capture: true,
      signal: local_2,
    },
  );
  addEventListener(
    "keydown",
    (arg) =>
      arg.isTrusted && local_e5c95ba5(arg.key) && !arg_2(arg) && local_3(),
    {
      capture: true,
      signal: local_2,
    },
  );
  addEventListener(
    "blur",
    () =>
      setTimeout(
        () =>
          document.activeElement?.matches("iframe") &&
          !local_2.aborted &&
          local_3(),
      ),
    {
      signal: local_2,
    },
  );
}
const local_099654b7 = {
  light: [241, 241, 241],
  dark: [17, 17, 17],
  red: [238, 35, 45],
};
const local_2d3b5f59 = [214, 52, 32];
const local_a1e12a9e = new Map();
function fn_cb1cf59e(arg) {
  let local = local_a1e12a9e.get(arg);
  if (local) {
    return local;
  }
  let local_2 = fetch(arg)
    .then((arg) => arg.blob())
    .then((arg) =>
      createImageBitmap(arg, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
      }),
    );
  local_a1e12a9e.set(arg, local_2);
  return local_2;
}
function fn_9ef29470(arg, arg_2) {
  window.addEventListener("pointermove", (arg) => {
    if ((!arg.buttons && arg.pointerType === "mouse") || !arg.offsetWidth) {
      return;
    }
    let local = arg.getBoundingClientRect();
    let local_2 = arg.width / arg.offsetWidth;
    let local_3 = arg.clientX - local.left - local.width / 2;
    let local_4 = arg.clientY - local.top - local.height / 2;
    let local_5 = -(parseFloat(arg.style.rotate) || 0) * (Math.PI / 180);
    let local_6 =
      arg.width / 2 +
      (local_3 * Math.cos(local_5) - local_4 * Math.sin(local_5)) * local_2;
    let local_7 =
      arg.height / 2 +
      (local_3 * Math.sin(local_5) + local_4 * Math.cos(local_5)) * local_2;
    let local_8 = 16 * local_2;
    if (
      local_6 < -local_8 ||
      local_7 < -local_8 ||
      local_6 > arg.width + local_8 ||
      local_7 > arg.height + local_8
    ) {
      return;
    }
    let local_9 = arg_2.createRadialGradient(
      local_6,
      local_7,
      0,
      local_6,
      local_7,
      local_8,
    );
    local_9.addColorStop(0, "rgb(0 0 0 / 0.4)");
    local_9.addColorStop(1, "rgb(0 0 0 / 0)");
    arg_2.globalCompositeOperation = "destination-out";
    arg_2.fillStyle = local_9;
    arg_2.fillRect(
      local_6 - local_8,
      local_7 - local_8,
      local_8 * 2,
      local_8 * 2,
    );
  });
}
async function fn_705adc1e(
  arg,
  arg_2,
  arg_3,
  {
    isInstant: arg_4 = false,
    isRubbable: arg_5 = true,
    hasHair: arg_6 = false,
    from: arg_7 = 0,
  } = {},
) {
  let local = arg.getContext("2d", {
    willReadFrequently: true,
  });
  let local_2 = Math.min(
    1,
    (arg.offsetWidth * Math.max(2, devicePixelRatio)) / arg_2.width,
  );
  arg.width = Math.max(1, Math.round(arg_2.width * local_2));
  arg.height = Math.max(1, Math.round(arg_2.height * local_2));
  local.imageSmoothingQuality = "high";
  local.drawImage(arg_2, 0, 0, arg.width, arg.height);
  let local_3 = local.getImageData(0, 0, arg.width, arg.height);
  let { data: local_4 } = local_3;
  let local_5 = local_4.length / 4;
  let local_6 = new Float32Array(local_5);
  let local_7 = new Uint8Array(local_5);
  let [local_8, local_9, local_10] = local_099654b7[arg_3];
  for (let local = 0; local < local_5; local++) {
    local_6[local] =
      Math.max(0, (local_4[local * 4] / 255 - arg_7) / (1 - arg_7)) * 0.96;
    local_7[local] = local_4[local * 4 + 3];
    local_4.set(
      arg_6 && local_4[local * 4 + 1] > 127
        ? local_2d3b5f59
        : [local_8, local_9, local_10],
      local * 4,
    );
    local_4[local * 4 + 3] = 0;
  }
  let local_11 = (arg) => {
    for (let local = 0; local < local_5; local++) {
      if (local_7[local]) {
        local_4[local * 4 + 3] =
          local_7[local] *
          Math.min(1, Math.max(0, (arg - local_6[local]) / 0.04));
      }
    }
    local.putImageData(local_3, 0, 0);
  };
  let local_12 = arg_4 ? 0 : local_2889659d(arg.offsetWidth);
  let local_13 = performance.now();
  await new Promise((arg) => {
    let local = (arg) => {
      let local = local_12
        ? Math.min(1, Math.max(0, arg - local_13) / local_12)
        : 1;
      local_11(local);
      if (local < 1) {
        requestAnimationFrame(local);
      } else {
        arg();
      }
    };
    requestAnimationFrame(local);
  });
  if (arg_5) {
    fn_9ef29470(arg, local);
  }
}
var local_2889659d = (arg) => Math.min(1500, Math.max(350, (arg / 420) * 2600));
const local_58ab0f9a = document.documentElement.hasAttribute("data-ne-mobile");
const local_ff8380b3 = local_58ab0f9a
  ? {
      player: 'main [data-a-target="video-player"], main article .tw-aspect',
      chatList: "main .chat-scrollable-area__message-container",
      chatInput: 'main [class*="overlayChatInputBox"]',
      names: 'main h1, main button[aria-label^="Метаданные"] p',
      tabs: "main [role=tab]",
      footer: '#root > div:has(> a[href$="/directory"])',
    }
  : {
      player: ".persistent-player",
      chatList: "#live-page-chat .chat-scrollable-area__message-container",
      chatInput: "#live-page-chat .chat-input",
      names: '.channel-root__info h1, [data-a-target="side-nav-title"]',
      tabs: ".channel-root__info [role=tab]",
      footer: "#twilight-sticky-footer-root",
    };
function fn_f786e10a() {
  let local = document
    .querySelector(local_ff8380b3.player)
    ?.getBoundingClientRect();
  let local_2 = document
    .querySelector(local_ff8380b3.footer)
    ?.getBoundingClientRect();
  let local_3 = Math.max(0, local?.bottom ?? 0);
  let local_4 = local_2?.height ? local_2.top : innerHeight;
  return new DOMRect(
    0,
    local_3,
    document.documentElement.clientWidth,
    Math.max(0, local_4 - local_3),
  );
}
const local_f06debfc = 3500;
const local_70e2cb1e = matchMedia("(prefers-reduced-motion: reduce)").matches;
const local_999c7a38 = () =>
  (local_58ab0f9a
    ? [local_ff8380b3.player]
    : [".persistent-player", ".home-video"]
  )
    .map((arg) => document.querySelector(arg))
    .find((arg) =>
      arg?.checkVisibility({
        visibilityProperty: true,
      }),
    ) ?? undefined;
function fn_59060a9e(arg, arg_2) {
  let local = document.createElement("div");
  local.className = "ne-bait-shield";
  let local_2 = document.createElement("canvas");
  local_2.className = "ne-bait";
  let local_3 = new MutationObserver(() => {
    let local = local_999c7a38();
    if (local && local !== local.parentElement) {
      local.append(local, ...(local_2.isConnected ? [local_2] : []));
    }
  });
  local_3.observe(document.documentElement, {
    attributes: true,
    childList: true,
    subtree: true,
  });
  arg_2.addEventListener(
    "abort",
    () => {
      local_3.disconnect();
      local.remove();
      local_2.remove();
    },
    {
      once: true,
    },
  );
  setTimeout(async () => {
    let local = await fn_cb1cf59e(arg);
    let local_2 = local_999c7a38();
    if (!local_2 || arg_2.aborted) {
      return;
    }
    local_2.style.aspectRatio = `${local.width} / ${local.height}`;
    local_2.append(local, local_2);
    await fn_705adc1e(local_2, local, "light", {
      isInstant: local_70e2cb1e,
      isRubbable: false,
    });
  }, local_f06debfc);
}
const local_1733cf95 = "./assets/hello.webp";
function fn_31ee8fe6() {
  window.dispatchEvent(new CustomEvent("ne:yatz"));
}
function fn_b83da9be(arg, arg_2, arg_3 = "") {
  let local = document.createElement(arg);
  local.className = arg_2;
  local.textContent = arg_3;
  return local;
}
const local_ed3ffe87 = "./assets/cats.webp";
const local_0bf0d85a = (arg, arg_2) => arg + Math.random() * (arg_2 - arg);
function fn_7c63a809(arg, arg_2) {
  return new Promise((arg, arg_2) => {
    if (arg_2.aborted) {
      return arg_2(arg_2.reason);
    }
    let local = () => {
      clearTimeout(local_2);
      arg_2(arg_2.reason);
    };
    let local_2 = setTimeout(() => {
      arg_2.removeEventListener("abort", local);
      arg();
    }, arg);
    arg_2.addEventListener("abort", local, {
      once: true,
    });
  });
}
function fn_70c00253(arg, arg_2) {
  let local = performance.now();
  let local_2 = local;
  let local_3 = (arg) => {
    if (arg.aborted) {
      return;
    }
    arg_2(Math.max(0, arg - local), Math.min(64, Math.max(0, arg - local_2)));
    local_2 = arg;
    requestAnimationFrame(local_3);
  };
  requestAnimationFrame(local_3);
}
function fn_045128a3(arg) {
  let local = new AbortController();
  let local_2 = () => local.abort();
  if (arg.aborted) {
    local_2();
  } else {
    arg.addEventListener("abort", local_2, {
      once: true,
      signal: local.signal,
    });
  }
  return {
    signal: local.signal,
    end: local_2,
  };
}
const local_40cbf36e = {
  width: 360,
  height: 318,
  columns: 9,
};
const local_f06debfc_2 = 12;
const local_fa5ed640 = {
  look: [0, 48],
  nod: [48, 58],
  tilt: [58, 82],
};
const local_5443294d = local_40cbf36e.height / local_40cbf36e.width;
const local_a1e12a9e_2 = new Image();
local_a1e12a9e_2.src = local_ed3ffe87;
let local_f090a36f = local_a1e12a9e_2;
async function fn_56bbef17() {
  local_f090a36f = await createImageBitmap(local_a1e12a9e_2).catch(
    () => local_a1e12a9e_2,
  );
}
function fn_0567bb09(arg, arg_2, arg_3) {
  let local = fn_b83da9be("div", "ne-ds-cat");
  let local_2 = fn_b83da9be("canvas", "ne-ds-cat-body");
  let local_3 = Math.min(
    local_40cbf36e.width,
    Math.round(arg_3 * Math.min(devicePixelRatio, 2)),
  );
  local_2.width = local_3;
  local_2.height = Math.round(local_3 * local_5443294d);
  local.append(local_2);
  let local_4 = local_2.getContext("2d");
  let [local_5, local_6] = local_fa5ed640[arg];
  let local_7 = local_6 - local_5 - 1;
  let local_8 = -1;
  return {
    element: local,
    draw(arg) {
      let local =
        (Math.floor((arg / 1000) * local_f06debfc_2) + arg_2) % (local_7 * 2);
      let local_2 = local_5 + (local > local_7 ? local_7 * 2 - local : local);
      if (
        local_2 === local_8 ||
        !local_a1e12a9e_2.complete ||
        !local_a1e12a9e_2.naturalWidth
      ) {
        return;
      }
      local_8 = local_2;
      local_4.clearRect(0, 0, local_2.width, local_2.height);
      local_4.drawImage(
        local_f090a36f,
        (local_2 % local_40cbf36e.columns) * local_40cbf36e.width,
        Math.floor(local_2 / local_40cbf36e.columns) * local_40cbf36e.height,
        local_40cbf36e.width,
        local_40cbf36e.height,
        0,
        0,
        local_2.width,
        local_2.height,
      );
    },
  };
}
function fn_a08b36a5(arg, arg_2) {
  fn_70c00253(arg_2, (arg) => arg.forEach((arg) => arg.draw(arg)));
}
const local_ff2c8582 = [
  "mishaniaa",
  "kot_v_tapkah",
  "lerochka_08",
  "pelmen4ik",
  "zheka_77",
  "nyasha_off",
  "borsh_enjoyer",
  "vitalya_pro",
  "sonya_ne_spit",
  "dimon4ik_",
  "ne_spal_3_dnya",
  "tapok228",
  "kisel_01",
  "yulechkaa_x",
  "gosha_tv",
  "chainik_",
  "ryzhiy_kot",
  "polinka_mmm",
  "fonarik_02",
  "tema_pls",
];
const local_a4537aa7 = [
  "#ff7f50",
  "#1e90ff",
  "#ff69b4",
  "#9acd32",
  "#00ff7f",
  "#b455ff",
  "#daa520",
  "#5f9ea0",
  "#ff4a80",
  "#8b58ff",
];
let local_7c5c9264 = -1;
function fn_dbb479ef(arg, arg_2) {
  let local = Math.floor(Math.random() * local_ff2c8582.length);
  if (local === local_7c5c9264) {
    local = (local + 1) % local_ff2c8582.length;
  }
  local_7c5c9264 = local;
  dispatchEvent(
    new CustomEvent("ne:say", {
      detail: {
        text: arg,
        name: arg_2 ?? local_ff2c8582[local],
        color: arg_2
          ? "#ff4a4a"
          : local_a4537aa7[local % local_a4537aa7.length],
        isLoud: arg_2 !== undefined,
      },
    }),
  );
}
function fn_1d04c592(arg, [arg_2, arg_3], arg_4) {
  let local = 0;
  let local_2 = () => {
    if (arg_4.aborted) {
      return;
    }
    fn_dbb479ef(arg[local++ % arg.length]);
    setTimeout(local_2, local_0bf0d85a(arg_2, arg_3));
  };
  setTimeout(local_2, local_0bf0d85a(0, arg_2));
}
const local_f06debfc_3 = 899;
const local_c3900884 = (arg) =>
  document.querySelector(arg)?.getBoundingClientRect() ?? new DOMRect();
const local_1316349b = () => ({
  isNarrow: document.documentElement.clientWidth <= local_f06debfc_3,
  player: local_c3900884(local_ff8380b3.player),
  chat: local_58ab0f9a ? fn_f786e10a() : local_c3900884("#live-page-chat"),
});
function fn_9b2e3dec(arg, { x: arg_2, y: arg_3, width: arg_4, height: arg_5 }) {
  Object.assign(arg.style, {
    left: `${arg_2}px`,
    top: `${arg_3}px`,
    width: `${arg_4}px`,
    height: `${arg_5}px`,
  });
}
const local_9b2961f1 = new Set([
  "./entry-2.js",
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Home",
  "End",
  "Tab",
]);
function fn_818b5ec4(arg, arg_2) {
  let local = (arg) => arg.preventDefault();
  arg.addEventListener("wheel", local, {
    passive: false,
    signal: arg_2,
  });
  arg.addEventListener("touchmove", local, {
    passive: false,
    signal: arg_2,
  });
  document.addEventListener(
    "keydown",
    (arg) => local_9b2961f1.has(arg.key) && arg.preventDefault(),
    {
      capture: true,
      signal: arg_2,
    },
  );
}
const local_093b7d60 = [
  "КОТЫ",
  "КОТИК",
  "мур",
  "мяу",
  "откуда коты",
  "кот забрал вебку",
  "почему он на меня смотрит",
  "погладь его",
  "мур мур мур",
  "у меня кот пришёл на звук",
  "новый стример",
];
const local_f06debfc_4 = 6500;
const local_0880cf4f =
  (arg, arg_2) =>
  ({ isNarrow: arg }) => {
    if (arg) {
      return arg_2;
    }
    return arg;
  };
const local_42943f31 = [
  {
    box: ({ player: arg }) => arg,
    width: ({ player: arg }) => arg.width * 0.46,
    at: 0.56,
    clip: "look",
    delay: 0,
  },
  {
    box: ({ player: arg }) => ({
      x: arg.x,
      y: arg.y + arg.height * 0.083,
      width: arg.width * 0.238,
      height: arg.height * 0.237,
    }),
    width: ({ player: arg }) => arg.width * 0.17,
    at: 0.6,
    clip: "tilt",
    delay: 400,
  },
  {
    box: ({ chat: arg }) => ({
      ...arg,
      height: Math.max(0, fn_532aa8ec() - arg.y),
    }),
    width: local_0880cf4f(200, 130),
    at: 0.66,
    clip: "nod",
    delay: 800,
  },
];
function fn_532aa8ec() {
  return (
    document.querySelector(local_ff8380b3.chatInput)?.getBoundingClientRect()
      .top ?? innerHeight
  );
}
function fn_265409fe(arg, arg_2, arg_3, arg_4) {
  let local = arg_3 * local_5443294d;
  Object.assign(arg.style, {
    width: `${arg_3}px`,
    height: `${local}px`,
    left: `${arg_2.width * arg_4 - arg_3 / 2}px`,
    top: `${arg_2.height - local}px`,
  });
}
function fn_e2dff728(arg) {
  let local = fn_045128a3(arg.signal);
  let local_2 = [];
  let local_3 = local_42943f31.map((arg) => {
    let local = fn_b83da9be("div", "ne-ds-cat-window");
    let local_2 = fn_0567bb09(
      arg.clip,
      local_2.length * 7,
      arg.width(arg.layout()),
    );
    local_2.element.style.setProperty("--delay", `${arg.delay}ms`);
    local_2.push(local_2);
    local.append(local_2.element);
    arg.root.append(local);
    return {
      spot: arg,
      window: local,
      cat: local_2,
    };
  });
  arg.onLayout((arg) => {
    for (let { spot: local, window: local_2, cat: local_3 } of local_3) {
      let local = local.box(arg);
      local_2.hidden = !local || local.width < 40 || local.height < 40;
      if (!local || local_2.hidden) {
        continue;
      }
      fn_9b2e3dec(local_2, local);
      fn_265409fe(local_3.element, local, local.width(arg), local.at);
    }
  }, local.signal);
  fn_a08b36a5(local_2, local.signal);
  let local_4 = (arg) => {
    for (let { cat: local, window: local_2 } of arg) {
      local.element.dataset.leaving = "";
      setTimeout(() => local_2.remove(), 700);
    }
  };
  return {
    leave() {
      local_4(local_3);
      setTimeout(local.end, 700);
    },
  };
}
function fn_92005ae1(arg, arg_2, arg_3) {
  let local = 0;
  arg.root.addEventListener(
    "pointermove",
    ({ clientX: arg, clientY: arg_2 }) => {
      let { player: local } = arg.layout();
      if (
        arg < local.x ||
        arg > local.x + local.width ||
        arg_2 < local.y ||
        arg_2 > local.y + local.height
      ) {
        return;
      }
      arg_2.level(1.4, 0.25);
      clearTimeout(local);
      local = window.setTimeout(
        () => !arg_3.aborted && arg_2.level(1, 0.8),
        350,
      );
    },
    {
      signal: arg_3,
    },
  );
}
async function fn_487ab053(arg) {
  let local = fn_045128a3(arg.signal);
  let local_2 = arg.sound.play("purr", {
    gain: 1,
    fadeIn: 0.25,
  });
  let local_3 = fn_e2dff728(arg);
  fn_1d04c592(local_093b7d60, [280, 700], local.signal);
  fn_92005ae1(arg, local_2, local.signal);
  arg.music?.stop(0.7);
  await fn_7c63a809(local_f06debfc_4, arg.signal);
  local.end();
  local_2.stop(0.8);
  arg.crowd?.end();
  local_3.leave();
}
const local_1e9a4428 = "это тебе за стрим в темноте";
const local_743d06da = "nowkie";
const local_4034396c = [
  local_1e9a4428,
  local_1e9a4428.toUpperCase(),
  "АХАХАХАХ",
  local_1e9a4428,
  "новки отомстил",
  "ЖЕНА",
  local_1e9a4428,
];
const local_f06debfc_5 = 4500;
const local_f06debfc_6 = 500;
const local_f06debfc_7 = 3000;
async function fn_16f0b1c7({ root: arg, sound: arg_2, signal: arg_3 }) {
  let local = fn_b83da9be("div", "ne-ds-black ne-ds-title");
  arg.append(local);
  arg_2.play("clunk1", {
    gain: 1.3,
  });
  await fn_7c63a809(local_f06debfc_6, arg_3);
  local.append(fn_b83da9be("p", "ne-ds-title-text", local_1e9a4428));
  await fn_7c63a809(local_f06debfc_7, arg_3);
  local.remove();
  fn_dbb479ef(local_1e9a4428, local_743d06da);
  fn_1d04c592(local_4034396c, [60, 190], AbortSignal.timeout(local_f06debfc_5));
}
const local_d968b24d = {
  after: 600,
  patience: 800,
  length: 1.9,
  hush: 220,
};
const local_40cbf36e_2 = {
  start: 7.45,
  beat: 0.4655,
  end: 18.72,
};
const local_35341322 = [
  ["ты пахнешь мятой", 8.74],
  ["в футболочке помятой", 10.75],
  ["жду тебя всегда", 12.06],
  ["между четвёртым и пятым", 14.5],
  ["ты пахнешь мятой", 16.24],
  ["в футболочке помятой", 18.25],
];
const local_f709e196 = (arg) => fn_7c63a809(local_d968b24d.after, arg.signal);
const local_f06debfc_8 = 5;
const local_f06debfc_9 = 4;
const local_f06debfc_10 = 0.5625;
const local_f06debfc_11 = 0.955;
const local_f06debfc_12 = 180;
const local_025c4882 = `attribute vec2 p; uniform vec2 screen; uniform vec2 at; uniform vec2 size; uniform float tilt; uniform vec4 cell; varying vec2 uv;
void main() {
  vec2 q = (p - .5) * size;
  q = at + vec2(q.x * cos(tilt) - q.y * sin(tilt), q.x * sin(tilt) + q.y * cos(tilt));
  gl_Position = vec4(q / screen * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
  uv = cell.xy + p * cell.zw;
}`;
const local_74721d4f = `precision mediump float; uniform sampler2D film; varying vec2 uv;
void main() { float a = texture2D(film, uv + vec2(0., .5)).r; vec3 c = pow(texture2D(film, uv).rgb, vec3(.8)); gl_FragColor = vec4(c * a, a); }`;
function fn_7eedebd7(arg) {
  let local = arg.createProgram();
  for (let [local, local_2] of [
    [arg.VERTEX_SHADER, local_025c4882],
    [arg.FRAGMENT_SHADER, local_74721d4f],
  ]) {
    let local = arg.createShader(local);
    arg.shaderSource(local, local_2);
    arg.compileShader(local);
    arg.attachShader(local, local);
  }
  arg.linkProgram(local);
  return local;
}
function fn_f532f72b(arg) {
  let local = fn_b83da9be("canvas", "ne-ds-dancers");
  let local_2 = local.getContext("webgl");
  if (!local_2) {
    return {
      canvas: local,
      draw: () => {},
    };
  }
  let local_3 = fn_7eedebd7(local_2);
  local_2.useProgram(local_3);
  local_2.bindBuffer(local_2.ARRAY_BUFFER, local_2.createBuffer());
  local_2.bufferData(
    local_2.ARRAY_BUFFER,
    new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]),
    local_2.STATIC_DRAW,
  );
  let local_4 = local_2.getAttribLocation(local_3, "p");
  local_2.enableVertexAttribArray(local_4);
  local_2.vertexAttribPointer(local_4, 2, local_2.FLOAT, false, 0, 0);
  local_2.bindTexture(local_2.TEXTURE_2D, local_2.createTexture());
  for (let [local, local_2] of [
    [local_2.TEXTURE_WRAP_S, local_2.CLAMP_TO_EDGE],
    [local_2.TEXTURE_WRAP_T, local_2.CLAMP_TO_EDGE],
    [local_2.TEXTURE_MIN_FILTER, local_2.LINEAR],
    [local_2.TEXTURE_MAG_FILTER, local_2.LINEAR],
  ]) {
    local_2.texParameteri(local_2.TEXTURE_2D, local, local_2);
  }
  local_2.enable(local_2.BLEND);
  local_2.blendFunc(local_2.ONE, local_2.ONE_MINUS_SRC_ALPHA);
  let [local_5, local_6, local_7, local_8, local_9] = [
    "screen",
    "at",
    "size",
    "tilt",
    "cell",
  ].map((arg) => local_2.getUniformLocation(local_3, arg));
  let local_10 = -1;
  return {
    canvas: local,
    draw(arg) {
      let local = Math.min(devicePixelRatio, 2);
      let local_2 = Math.round(innerWidth * local);
      let local_3 = Math.round(innerHeight * local);
      if (local.width !== local_2 || local.height !== local_3) {
        Object.assign(local, {
          width: local_2,
          height: local_3,
        });
      }
      local_2.viewport(0, 0, local_2, local_3);
      local_2.clear(local_2.COLOR_BUFFER_BIT);
      if (arg.readyState < 2) {
        return;
      }
      if (arg.currentTime !== local_10) {
        local_2.texImage2D(
          local_2.TEXTURE_2D,
          0,
          local_2.RGB,
          local_2.RGB,
          local_2.UNSIGNED_BYTE,
          arg,
        );
      }
      local_10 = arg.currentTime;
      let local_4 = performance.now();
      for (let {
        dance: local,
        who: local_2,
        x: local_3,
        feet: local_4,
        height: local_5,
        tilt: local_6,
        since: local_7,
      } of arg) {
        let local = Math.min(1, (local_4 - local_7) / local_f06debfc_12);
        if (local <= 0) {
          continue;
        }
        let local_2 = local_5 * (1 - (1 - local) ** 3);
        let local_3 = local_5 * local_f06debfc_10;
        local_2.uniform4f(
          local_9,
          (local + 0.004) / local_f06debfc_8,
          (local_2 + 0.002) / local_f06debfc_9,
          0.992 / local_f06debfc_8,
          0.996 / local_f06debfc_9,
        );
        local_2.uniform2f(local_5, innerWidth, innerHeight);
        local_2.uniform2f(local_7, local_3, local_2);
        local_2.uniform2f(
          local_6,
          local_3,
          local_4 - local_2 * (local_f06debfc_11 - 0.5),
        );
        local_2.uniform1f(local_8, local_6);
        local_2.drawArrays(local_2.TRIANGLE_STRIP, 0, 4);
      }
    },
  };
}
const local_ba3bc77d = "./assets/dancers.mp4";
const local_16468f59 = {
  wide: 46,
  narrow: 30,
};
const local_f06debfc_13 = 12;
const local_f06debfc_14 = 5500;
const local_15213d5c = [3, 9];
const local_44d68bba = local_40cbf36e_2.beat * 1000;
const local_2b219e84 = fn_b83da9be("video", "");
local_2b219e84.src = local_ba3bc77d;
local_2b219e84.preload = "auto";
local_2b219e84.muted = true;
local_2b219e84.playsInline = true;
local_2b219e84.loop = true;
const local_d95e5548 = fn_f532f72b(local_2b219e84);
const local_469a1a6d = (arg) => Math.floor(Math.random() * arg);
function fn_6a4987e5(arg) {
  let local = 0.07 + 0.75 * Math.random() ** 2.6;
  return {
    x: local_0bf0d85a(0.01, 0.99),
    y: local_0bf0d85a(local * 0.5, 1.02 + local * 0.15),
    size: local,
    tilt:
      Math.random() < 0.12
        ? Math.PI + local_0bf0d85a(-0.3, 0.3)
        : local_0bf0d85a(-0.32, 0.32),
    dance: local_469a1a6d(local_f06debfc_8),
    who: local_469a1a6d(2),
    since: arg,
    until: arg + local_44d68bba * Math.round(local_0bf0d85a(...local_15213d5c)),
  };
}
const local_2b743d13 = () => void local_2b219e84.play().catch(() => {});
function fn_55ccca8e(arg, arg_2) {
  arg.append(local_d95e5548.canvas);
  local_2b219e84.play().catch(() => {});
  let local = performance.now();
  let local_2 = innerWidth < 900 ? local_16468f59.narrow : local_16468f59.wide;
  let local_3 = local_44d68bba / 2;
  let local_4 = Array.from(
    {
      length: local_2,
    },
    (arg, arg_2) =>
      fn_6a4987e5(
        local +
          Math.ceil(
            (local_f06debfc_14 * Math.max(0, arg_2 - local_f06debfc_13)) /
              (local_2 - local_f06debfc_13) /
              local_3,
          ) *
            local_3,
      ),
  );
  fn_70c00253(arg_2, () => {
    let local = performance.now();
    local_4.forEach((arg, arg_2) => {
      if (local > arg.until) {
        local_4[arg_2] = fn_6a4987e5(arg.until);
      }
    });
    let local_2 = Math.min(innerHeight, innerWidth * 1.5);
    local_d95e5548.draw(
      local_4
        .map(({ x: arg, y: arg_2, size: arg_3, ...arg_4 }) => ({
          ...arg_4,
          x: arg * innerWidth,
          feet: arg_2 * innerHeight,
          height: arg_3 * local_2,
        }))
        .sort((arg, arg_2) => arg.height - arg_2.height),
    );
  });
  arg_2.addEventListener("abort", () => local_d95e5548.canvas.remove(), {
    once: true,
  });
}
function fn_c13a28fa() {
  let local = [
    ...document.querySelectorAll(
      '.side-nav-card, [data-a-target="about-panel"], [data-a-target^="panel-"], [data-a-target="home-live-overlay-button"], .channel-info-content',
    ),
  ];
  let local_2 = performance.now();
  let local_3 = local
    .filter((arg) => !arg.matches(".side-nav-card") || Math.random() < 0.35)
    .map((arg, arg_2) => ({
      host: arg,
      ...fn_6a4987e5(local_2 + arg_2 * 140),
      size: 60 + 260 * Math.random() ** 2,
      dx: Math.random(),
      dy: Math.random(),
    }));
  document.body.append(local_d95e5548.canvas);
  local_2b219e84.play().catch(() => {});
  fn_70c00253(new AbortController().signal, () => {
    local_d95e5548.draw(
      local_3.flatMap(
        ({
          host: arg,
          dx: arg_2,
          dy: arg_3,
          size: arg_4,
          dance: arg_5,
          who: arg_6,
          tilt: arg_7,
          since: arg_8,
        }) => {
          let local = arg.getBoundingClientRect();
          let local_2 = local.top + local.height * arg_3 + arg_4 / 2;
          let local_3 = arg.matches(".side-nav-card")
            ? Math.min(arg_4, 90)
            : arg_4;
          if (
            local.width > 0 &&
            local_2 > 50 &&
            local_2 - local_3 < innerHeight
          ) {
            return [
              {
                dance: arg_5,
                who: arg_6,
                tilt: arg_7,
                since: arg_8,
                height: local_3,
                feet: local_2,
                x: local.left + local.width * arg_2,
              },
            ];
          }
          return [];
        },
      ),
    );
  });
}
const local_f2cce71a = {
  scared: [
    "АААААААА",
    "Я УРОНИЛ ТЕЛЕФОН",
    "КЛИП КЛИП КЛИП",
    "ахахахахах лицо",
    "соседи стучат",
  ],
  sing: [
    "ПОЁМ",
    "ЭТО НОВКИ",
    "НОВКИ И КРИС",
    "чем пахнет?",
    "кто их пустил",
    "дипс подпевай",
    "почему их всё больше",
    "а футболка реально помятая",
    "они на аватарках",
    "закройте дверь",
  ],
};
const local_f06debfc_15 = 1400;
async function fn_86278540(arg) {
  let { root: local, sound: local_2, signal: local_3 } = arg;
  fn_56bbef17();
  arg.music = local_2.play("mint", {
    offset: local_40cbf36e_2.start,
    gain: 0.65,
  });
  arg.crowd = fn_045128a3(local_3);
  fn_55ccca8e(local, arg.crowd.signal);
  let local_4 = fn_b83da9be("p", "ne-ds-title-text ne-ds-over", local_1e9a4428);
  local.append(local_4);
  let local_5 = fn_045128a3(local_3);
  let local_6 = fn_045128a3(local_3);
  fn_1d04c592(local_f2cce71a.scared, [120, 300], local_5.signal);
  fn_1d04c592(local_f2cce71a.sing, [350, 800], local_6.signal);
  setTimeout(local_5.end, local_f06debfc_15);
  let local_7 = performance.now();
  let local_8 = (arg) =>
    fn_7c63a809(
      local_7 + (arg - local_40cbf36e_2.start) * 1000 - performance.now(),
      local_3,
    );
  for (let [local, local_2] of local_35341322) {
    await local_8(local_2);
    fn_dbb479ef(local.toUpperCase());
    fn_dbb479ef(local);
  }
  await local_8(local_40cbf36e_2.end);
  local_6.end();
  local_4.remove();
}
const local_b09385e1 = "./assets/screamer.mp4";
function fn_3a9552c8() {
  let local = fn_b83da9be("video", "ne-ds-scream");
  local.src = local_b09385e1;
  local.preload = "auto";
  local.muted = true;
  local.playsInline = true;
  return local;
}
async function fn_ee727862(arg) {
  let { scare: local } = arg;
  let local_2 = new Promise((arg) =>
    local.addEventListener("playing", () => arg(), {
      once: true,
    }),
  );
  local.play().catch(() => {});
  await Promise.race([
    local_2,
    fn_7c63a809(local_d968b24d.patience, arg.signal),
  ]);
  let local_3 = fn_b83da9be("div", "ne-ds-black");
  arg.root.append(local_3, local);
  let local_4 = [
    arg.sound.play("scream", {
      gain: 2.4,
    }),
    arg.sound.play("sting", {
      gain: 2,
    }),
  ];
  await fn_7c63a809(local_d968b24d.length * 1000, arg.signal);
  local.remove();
  local_4.forEach((arg) => arg.stop(0.05));
  await fn_7c63a809(local_d968b24d.hush, arg.signal);
  local_3.remove();
}
async function fn_5817bb11(arg) {
  try {
    let local = await fetch(arg);
    if (!local.ok) {
      return;
    }
    return await new OfflineAudioContext(2, 1, 44100).decodeAudioData(
      await local.arrayBuffer(),
    );
  } catch {
    return;
  }
}
function fn_7713826c() {
  let local = navigator.audioSession;
  if (local) {
    local.type = "playback";
  }
  return new AudioContext();
}
const local_f06debfc_16 = 3;
const local_f06debfc_17 = 0.7;
const local_f06debfc_18 = 0.82;
function fn_567ff739() {
  return Float32Array.from(
    {
      length: 4097,
    },
    (arg, arg_2) => {
      let local = ((arg_2 / 4096) * 2 - 1) * local_f06debfc_16;
      let local_2 = Math.max(0, Math.abs(local) - local_f06debfc_17);
      if (local_2) {
        return (
          Math.sign(local) *
          (local_f06debfc_17 +
            (local_f06debfc_18 - local_f06debfc_17) *
              Math.tanh(local_2 / (local_f06debfc_18 - local_f06debfc_17)))
        );
      }
      return local;
    },
  );
}
function fn_418a3bd4() {
  let local = fn_7713826c();
  let local_2 = local.createGain();
  let local_3 = local.createWaveShaper();
  local_3.curve = fn_567ff739();
  local_3.oversample = "4x";
  local_2.gain.value = 1 / local_f06debfc_16;
  local_2.connect(local_3).connect(local.destination);
  return {
    ctx: local,
    master: local_2,
  };
}
const local_3971dcca = "./assets/clunk-1.mp3";
const local_24c449fc = "./assets/mint.mp3";
const local_15ec9325 = "./assets/purr.mp3";
const local_6998a27e = "./assets/scream.mp3";
const local_b6d0b27b = "./assets/sting.mp3";
const local_b3a2edbc = {
  clunk1: local_3971dcca,
  mint: local_24c449fc,
  purr: local_15ec9325,
  scream: local_6998a27e,
  sting: local_b6d0b27b,
};
const local_6d272ac7 = Object.keys(local_b3a2edbc);
const local_1f8b341c = Object.fromEntries(
  local_6d272ac7.map((arg) => [arg, fn_5817bb11(local_b3a2edbc[arg])]),
);
const local_fb5c3d6f = (arg, arg_2, arg_3, arg_4) => {
  arg.cancelScheduledValues(arg_4);
  arg.setValueAtTime(arg.value, arg_4);
  arg.linearRampToValueAtTime(arg_2, arg_4 + Math.max(0.005, arg_3));
};
function fn_e63c596b() {
  let { ctx: local, master: local_2 } = fn_418a3bd4();
  let local_3 = () => void (local.state === "suspended" && local.resume());
  let local_4 = local.resume();
  for (let local of ["touchend", "click"]) {
    addEventListener(local, local_3, true);
  }
  return {
    play(
      arg,
      {
        offset: arg_2 = 0,
        gain: arg_3 = 1,
        delay: arg_4 = 0,
        fadeIn: arg_5 = 0,
      } = {},
    ) {
      let local = local.createBufferSource();
      let local_2 = local.createGain();
      local.connect(local_2).connect(local_2);
      let local_3 = local.currentTime + arg_4;
      local_2.gain.value = arg_5 ? 0 : arg_3;
      if (arg_5) {
        local_2.gain.setValueAtTime(0, local_3);
        local_2.gain.linearRampToValueAtTime(arg_3, local_3 + arg_5);
      }
      let local_4 = false;
      let local_5 = performance.now() + arg_4 * 1000;
      Promise.all([local_1f8b341c[arg], local_4]).then(([arg]) => {
        if (local_4 || !arg) {
          return;
        }
        local.buffer = arg;
        let local = (local_5 - performance.now()) / 1000;
        local.start(
          local.currentTime + Math.max(0, local),
          arg_2 + Math.max(0, -local),
        );
      });
      return {
        level: (arg, arg_2) =>
          local_fb5c3d6f(local_2.gain, arg, arg_2, local.currentTime),
        stop(arg = 0.06) {
          if (local_4) {
            return;
          }
          local_4 = true;
          local_fb5c3d6f(local_2.gain, 0, arg, local.currentTime);
          if (local.buffer) {
            local.stop(local.currentTime + arg + 0.05);
          }
        },
      };
    },
    close(arg) {
      local_fb5c3d6f(local_2.gain, 0, arg, local.currentTime);
      for (let local of ["touchend", "click"]) {
        removeEventListener(local, local_3, true);
      }
      setTimeout(() => void local.close(), arg * 1000 + 100);
    },
  };
}
const local_f06debfc_19 = 520;
const local_a0105c2d = {
  intro: local_f709e196,
  scream: fn_ee727862,
  mint: fn_86278540,
  cats: fn_487ab053,
  finale: fn_16f0b1c7,
};
const local_ce9f9c1f = fn_3a9552c8();
const local_8dc7e251 =
  '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><g fill="currentColor"><path d="M6.414 5 5 6.414l5.588 5.588L5 17.59l1.414 1.414 5.588-5.588 5.588 5.588 1.414-1.414-5.588-5.588 5.588-5.588L17.59 5l-5.588 5.588L6.414 5Z"/></g></svg>';
function fn_0c382ee4(arg, arg_2, arg_3) {
  let { pointerType: local } = arg_2 ?? {};
  let local_2 = {
    x: arg_2?.clientX ?? innerWidth / 2,
    y: arg_2?.clientY ?? innerHeight / 2,
    movedAt: performance.now(),
    isTouch: local ? local !== "mouse" : matchMedia("(hover: none)").matches,
    isDown: false,
  };
  if (local_2.isTouch) {
    local_2.movedAt = 0;
  }
  let local_3 = (arg) =>
    Object.assign(local_2, {
      x: arg.clientX,
      y: arg.clientY,
      movedAt: performance.now(),
      isTouch: arg.pointerType !== "mouse",
    });
  arg.addEventListener("pointermove", local_3, {
    signal: arg_3,
  });
  arg.addEventListener(
    "pointerdown",
    (arg) => {
      local_3(arg);
      local_2.isDown = true;
    },
    {
      signal: arg_3,
    },
  );
  for (let local of ["pointerup", "pointercancel"]) {
    arg.addEventListener(local, () => (local_2.isDown = false), {
      signal: arg_3,
    });
  }
  return local_2;
}
async function fn_f2cea1f6(arg) {
  let local = new AbortController();
  let { signal: local_2 } = local;
  let local_3 = document.documentElement;
  let local_4 = fn_b83da9be("div", "ne-ds");
  let local_5 = fn_b83da9be("button", "ne-ds-close");
  local_5.type = "button";
  local_5.setAttribute("aria-label", "Закрыть");
  local_5.innerHTML = local_8dc7e251;
  local_4.append(local_5);
  let local_6 = fn_e63c596b();
  local_2b743d13();
  let local_7 = new Set();
  let local_8 = local_1316349b();
  document.body.append(local_4);
  local_3.dataset.neDs = "dark";
  fn_818b5ec4(local_4, local_2);
  let local_9 = {
    root: local_4,
    signal: local_2,
    sound: local_6,
    scare: local_ce9f9c1f,
    pointer: fn_0c382ee4(local_4, arg, local_2),
    layout: () => local_8,
    onLayout(arg, arg_2) {
      if (arg_2.aborted) {
        return;
      }
      local_7.add(arg);
      arg_2.addEventListener("abort", () => local_7.delete(arg), {
        once: true,
      });
      arg(local_8);
    },
  };
  local_9.onLayout((arg) => {
    local_5.style.left = `${arg.player.x + arg.player.width - 44}px`;
    local_5.style.top = `${arg.player.y + 8}px`;
  }, local_2);
  let local_10 = () => {
    local_8 = local_1316349b();
    local_7.forEach((arg) => arg(local_8));
  };
  addEventListener("resize", () => requestAnimationFrame(local_10), {
    signal: local_2,
  });
  setTimeout(() => !local_2.aborted && local_10(), 600);
  document.addEventListener(
    "keydown",
    (arg) => arg.key === "Escape" && local.abort(),
    {
      signal: local_2,
    },
  );
  local_5.addEventListener("click", () => local.abort());
  addEventListener("pagehide", () => local.abort(), {
    signal: local_2,
  });
  try {
    for (let [local, local_2] of Object.entries(local_a0105c2d)) {
      local_4.dataset.scene = local;
      await local_2(local_9);
    }
  } catch (error) {
    if (!local_2.aborted) {
      console.error(error);
    }
  }
  local.abort();
  local_6.close(0.35);
  local_4.dataset.scene = "leaving";
  delete local_3.dataset.neDs;
  setTimeout(() => {
    local_4.remove();
    fn_c13a28fa();
  }, local_f06debfc_19);
  fn_31ee8fe6();
}
const local_f06debfc_20 = 1500;
const local_da783404 = new URLSearchParams(location.search).has("ram");
function fn_78932b83() {
  if (!local_da783404) {
    return false;
  }
  if (
    performance.now() < local_f06debfc_20 ||
    document.querySelector(".ne-car-veil")
  ) {
    return true;
  }
  return (
    document.querySelector(".ne-car") !== null &&
    document.querySelector(".ne-car-bar[data-shown]") === null
  );
}
const local_a1e12a9e_3 = new AbortController();
fn_59060a9e(local_1733cf95, local_a1e12a9e_3.signal);
fn_9c72c1f8(
  (arg) => {
    local_a1e12a9e_3.abort();
    fn_f2cea1f6(arg);
  },
  ({ target: arg }) =>
    fn_78932b83() ||
    (arg instanceof Element && arg.closest(".ne-car-bar") !== null),
);
