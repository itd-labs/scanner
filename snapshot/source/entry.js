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
const local_1950f144 = () =>
  document.querySelector('[data-a-target="root-scroller"]') ??
  (local_58ab0f9a ? document.scrollingElement : null);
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
function fn_d9136e5a(arg, arg_2) {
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
const local_6f1b7317 = "./assets/dance-mazellov.mp4";
function fn_056b8d3e() {
  let local = [...document.querySelectorAll(local_ff8380b3.names)]
    .map((arg) =>
      document.createTreeWalker(arg, NodeFilter.SHOW_TEXT).nextNode(),
    )
    .filter((arg) => arg !== null && Boolean(arg.data.trim()));
  let local_2 = local.map((arg) => arg.data);
  let local_3 = local.find((arg) => arg.parentElement?.closest("h1"));
  let local_4 = local.filter((arg) => arg !== local_3);
  let local_5 = 0;
  let local_6 = (arg) => arg && (arg.data += "v");
  return {
    grow() {
      local_6(local_4[local_5++ % Math.max(1, local_4.length)]);
    },
    growTitle: () => void local_6(local_3),
    restore: () => local.forEach((arg, arg_2) => (arg.data = local_2[arg_2])),
  };
}
const local_d6234b3a = (arg, arg_2 = 0, arg_3 = 1) =>
  Math.min(arg_3, Math.max(arg_2, arg));
const local_582ec1c9 = (arg, arg_2, arg_3) => arg + (arg_2 - arg) * arg_3;
const local_2863acd8 = (arg) => arg * arg * (3 - 2 * arg);
const local_da228a85 = (arg, arg_2, arg_3) =>
  local_2863acd8(local_d6234b3a((arg - arg_2) / (arg_3 - arg_2)));
const local_0bf0d85a = (arg, arg_2) => arg + Math.random() * (arg_2 - arg);
const local_6693a450 = (arg) => arg[Math.floor(Math.random() * arg.length)];
function fn_b83da9be(arg, arg_2, arg_3 = "") {
  let local = document.createElement(arg);
  local.className = arg_2;
  local.textContent = arg_3;
  return local;
}
const local_f06debfc_2 = 3;
const local_f06debfc_3 = 26;
const local_f06debfc_4 = 35;
const local_f06debfc_5 = 2;
const local_f06debfc_6 = 0.25;
const local_d6b3a341 = [
  "красиво",
  "это искренне",
  "я щас заплачу",
  "их стало больше",
  "почему у меня в нике v",
  "хватит делиться",
  "опять этот звук",
  "это новки?",
];
const local_e2de3d5c = (arg) =>
  "v".repeat(
    1 + Math.min(14, Math.max(0, Math.round((arg - local_f06debfc_2) / 1.6))),
  );
const local_18a2aad7 =
  ({ clock: arg }) =>
  () => {
    if (Math.random() < 0.28) {
      return local_6693a450(local_d6b3a341);
    }
    return local_e2de3d5c(arg.beat());
  };
function fn_789da348({ layout: arg, floor: arg_2 }) {
  let local = () => Math.min(arg().height * 0.4, arg().width * 0.6);
  let local_2 =
    (arg, arg_2, arg_3 = 1) =>
    () => {
      let {
        chat: local,
        info: local_2,
        isNarrow: local_3,
        footer: local_4,
      } = arg();
      let local_5 = local_3
        ? local
        : {
            x: local_2.x,
            width: local.x + local.width - local_2.x,
            y: local_2.y,
            height: local_4.y - local_2.y,
          };
      return {
        x: local_5.x + local_5.width * arg,
        y: local_5.y + local_5.height * arg_2,
        height: local() * arg_3,
      };
    };
  return [
    () => arg_2(0.24, 0.55),
    () => arg_2(0.76, 0.55),
    local_2(0.2, 0.92),
    local_2(0.6, 0.98),
    () => ({
      x: arg().chat.x + arg().chat.width * 0.5,
      y: arg().chat.y + arg().chat.height * 0.62,
      height: local(),
    }),
    local_2(0.4, 0.82),
    () => ({
      x: arg().side.width / 2,
      y: arg().side.y + arg().side.height * 0.94,
      height: local() * (arg().isNarrow ? 0.6 : 0.95),
    }),
  ];
}
async function fn_c505810d(arg) {
  let {
    clock: local,
    chat: local_2,
    rig: local_3,
    sound: local_4,
    signal: local_5,
    actors: local_6,
  } = arg;
  let local_7 = fn_056b8d3e();
  local_5.addEventListener("abort", () => local_7.restore(), {
    once: true,
  });
  await local.until(1);
  local_2.flow(local_18a2aad7(arg), [260, 700]);
  local_3.join("side");
  await local.until(2);
  local_3.join("info");
  await local.until(local_f06debfc_2 - 0.5);
  local_4.muffle(false, local.secondsPerBeat * 0.5);
  await local.until(local_f06debfc_2);
  local_3.join("nav");
  local_3.join("footer");
  let local_8 = fn_789da348(arg);
  let local_9 = local_6[0];
  local_8.forEach((arg, arg_2) => {
    let local = local_f06debfc_2 + arg_2 * local_f06debfc_5;
    let local_2 = [
      {
        beat: 0,
        at:
          arg_2 === 0
            ? local_9.route.at(-2).at
            : arg_2 === 1
              ? local_9.route.at(-2).at
              : local_8[arg_2 - 1],
      },
      {
        beat: local + 1.2,
        at: arg,
        air: 1.1,
        arc: arg_2 < 2 ? 8 : undefined,
      },
    ];
    let local_3 = {
      route: local_2,
      alpha: 0,
      lagBeats: (arg_2 + 1) * local_f06debfc_6,
      isOnFloor: () => arg_2 < 2,
    };
    local_6.push(local_3);
    arg.land(local_2, 0.3);
    local.onFrame(
      (arg) =>
        (local_3.alpha =
          local_da228a85(arg, local, local + 0.3) *
          (1 -
            local_da228a85(
              arg,
              local_f06debfc_3 + arg_2 * 0.22,
              local_f06debfc_3 + 0.5 + arg_2 * 0.22,
            ))),
    );
    local.until(local + 1.2).then(local_7.growTitle, () => {});
  });
  for (
    let local = local_f06debfc_2 + 1;
    local < local_f06debfc_3;
    local += local < 22 ? 0.5 : 0.25
  ) {
    await local.until(local);
    local_7.grow();
  }
  await local.until(local_f06debfc_3);
  local_4.muffle(true, local.secondsPerBeat);
  await local.until(local_f06debfc_3 + 1);
  local_7.restore();
  await local.until(local_f06debfc_4 - 3);
  local_4.muffle(false, local.secondsPerBeat * 2);
  await local.until(local_f06debfc_4);
}
const local_2b6a7582 = {
  style: "sway",
  canon: 64,
  open(arg) {
    let {
      clock: local,
      view: local_2,
      actors: local_3,
      root: local_4,
      floor: local_5,
      sound: local_6,
    } = arg;
    local_6.muffle(true, 0.01);
    let local_7 = fn_b83da9be("div", "ne-df-dusk");
    local_4.prepend(local_7);
    let local_8 = [
      {
        beat: 0,
        at: () => local_5(0.5, 0, 0.8),
      },
      {
        beat: 2.4,
        at: () => local_5(0.5, 0.75),
        air: 1.2,
        arc: 8,
      },
      {
        beat: local_f06debfc_4 - 1.5,
        at: () => local_5(0.5, 0.1, 0.8),
        air: 1.2,
        arc: 8,
      },
    ];
    local_3.push({
      route: local_8,
      alpha: 0,
      lagBeats: 0,
      isOnFloor: () => true,
    });
    local.onFrame((arg) => {
      local_2.night = 1;
      local_2.fold =
        local_da228a85(arg, 0.4, 2.2) *
        (1 -
          local_da228a85(arg, local_f06debfc_4 - 1.3, local_f06debfc_4 - 0.1));
      local_2.energy =
        local_da228a85(arg, 1.5, local_f06debfc_2) *
        (1 -
          0.8 * local_da228a85(arg, local_f06debfc_3, local_f06debfc_3 + 1.5));
      local_2.split =
        arg >= local_f06debfc_2 && arg < local_f06debfc_3
          ? arg < 11
            ? 2
            : 3
          : 1;
      local_3[0].alpha =
        local_da228a85(arg, 1, 2) *
        (1 -
          local_da228a85(arg, local_f06debfc_4 - 1.4, local_f06debfc_4 - 0.8));
      local_7.style.opacity = String(
        0.55 *
          local_da228a85(arg, 0, 3) *
          (1 - local_da228a85(arg, local_f06debfc_4 - 1.2, local_f06debfc_4)),
      );
    });
  },
  play: fn_c505810d,
};
const local_70e2cb1e_2 = matchMedia("(prefers-reduced-motion: reduce)").matches;
const local_f06debfc_7 = 340;
const local_f06debfc_8 = 899;
const local_74c115fe = (arg, arg_2, arg_3, arg_4) => ({
  x: arg,
  y: arg_2,
  width: arg_3,
  height: arg_4,
});
const local_c3900884 = (arg) =>
  document.querySelector(arg)?.getBoundingClientRect() ?? new DOMRect();
function fn_6cdcb4ba() {
  let local = document.documentElement.clientWidth;
  let local_2 = innerHeight;
  let {
    x: local_3,
    y: local_4,
    width: local_5,
    height: local_6,
  } = local_c3900884(local_ff8380b3.player);
  let local_7 = local_74c115fe(local_3, local_4, local_5, local_6);
  let local_8 = fn_f786e10a();
  let local_9 = local_8.y + local_8.height;
  return {
    width: local,
    height: local_2,
    isNarrow: true,
    nav: local_74c115fe(0, 0, local, 0),
    side: local_74c115fe(0, 0, 0, local_9),
    player: local_7,
    chat: local_74c115fe(local_8.x, local_8.y, local_8.width, local_8.height),
    info: local_74c115fe(0, local_9, 0, 0),
    footer: local_74c115fe(0, local_9, local, local_2 - local_9),
  };
}
function fn_b263276c() {
  if (local_58ab0f9a) {
    return fn_6cdcb4ba();
  }
  let local = document.documentElement.clientWidth;
  let local_2 = innerHeight;
  let local_3 = local <= local_f06debfc_8;
  let local_4 = local_c3900884(".top-nav");
  let local_5 = local_c3900884('[data-a-target="side-nav-bar"]');
  let local_6 = local_c3900884("#twilight-sticky-footer-root");
  let local_7 = local_6.height ? Math.min(local_6.top, local_2) : local_2;
  let local_8 = local_5.right;
  let local_9 = local_3 ? local - local_8 : local - local_8 - local_f06debfc_7;
  let local_10 =
    local_c3900884(".channel-root__info").top -
    local_4.bottom +
    (document.querySelector('[data-a-target="root-scroller"]')?.scrollTop ?? 0);
  let local_11 = local_3
    ? (local_9 * 9) / 16
    : Math.min(local_10, local_7 - local_4.bottom);
  let local_12 = local_74c115fe(
    local_8,
    local_4.bottom,
    local_9,
    Math.round(local_11),
  );
  let local_13 = local_3
    ? local_74c115fe(
        local_8,
        local_12.y + local_12.height,
        local_9,
        local_7 - local_12.y - local_12.height,
      )
    : local_74c115fe(
        local - local_f06debfc_7,
        local_4.bottom,
        local_f06debfc_7,
        local_7 - local_4.bottom,
      );
  let local_14 = local_12.y + local_12.height;
  let local_15 = local_74c115fe(
    local_8,
    local_14,
    local_3 ? 0 : local_9,
    local_3 ? 0 : Math.max(0, local_7 - local_14),
  );
  return {
    width: local,
    height: local_2,
    isNarrow: local_3,
    nav: local_74c115fe(0, local_4.top, local, local_4.height),
    side: local_74c115fe(0, local_5.top, local_5.width, local_7 - local_5.top),
    player: local_12,
    chat: local_13,
    info: local_15,
    footer: local_74c115fe(0, local_7, local, local_2 - local_7),
  };
}
const local_82a933ee = () => document.querySelector("video")?.poster ?? "";
function fn_fa001307() {
  let {
    left: local,
    top: local_2,
    width: local_3,
    height: local_4,
  } = local_c3900884("video");
  let local_5 = Math.min(local_3 / 16, local_4 / 9);
  return local_74c115fe(
    local + (local_3 - local_5 * 16) / 2,
    local_2 + (local_4 - local_5 * 9) / 2,
    local_5 * 16,
    local_5 * 9,
  );
}
const local_c1a00ad7 = new Set([
  "./entry.js",
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Home",
  "End",
  "Tab",
]);
function fn_088cda2f(arg, arg_2) {
  let local = local_1950f144();
  let local_2 = local?.scrollTop ?? 0;
  local?.scrollTo({
    top: 0,
    behavior: "instant",
  });
  let local_3 = (arg) => arg.preventDefault();
  arg.addEventListener("wheel", local_3, {
    passive: false,
    signal: arg_2,
  });
  arg.addEventListener("touchmove", local_3, {
    passive: false,
    signal: arg_2,
  });
  document.addEventListener(
    "keydown",
    (arg) => local_c1a00ad7.has(arg.key) && arg.preventDefault(),
    {
      capture: true,
      signal: arg_2,
    },
  );
  return () =>
    local?.scrollTo({
      top: local_2,
      behavior: "instant",
    });
}
function fn_0af7e126(
  arg,
  { width: arg_2, height: arg_3, isNarrow: arg_4, chat: arg_5 },
) {
  let {
    left: local,
    top: local_2,
    width: local_3,
    height: local_4,
  } = local_c3900884(arg);
  if (
    !local_3 ||
    !local_4 ||
    local < 0 ||
    local_2 < 0 ||
    local + local_3 > arg_2 ||
    local_2 + local_4 > arg_3
  ) {
    return;
  }
  if (
    arg_4 &&
    local_2 + local_4 > arg_5.y &&
    local_2 < arg_5.y + arg_5.height &&
    local + local_3 > arg_5.x
  ) {
    return;
  }
  return local_74c115fe(local, local_2, local_3, local_4);
}
const local_64c7afe6 = [
  ["\\o/", "\\o/", "\\o/"],
  ["<o/", "<o/", "<o/"],
  ["\\o>", "\\o>", "\\o>"],
  ["/o\\", "/o\\", "/o\\"],
  ["_o/", "\\o_", "_o/"],
];
const local_a388616e = [
  "эээ чё со стримом",
  "стопбан танцует???",
  "ахахах панели пляшут",
  "у меня твич сломался",
  "включи ещё",
  "это новки?",
];
const local_f06debfc_9 = 60;
const local_f06debfc_10 = 0.5;
const local_74e8f7d8 =
  ({ clock: arg }) =>
  () => {
    if (Math.random() < 0.14) {
      return local_6693a450(local_a388616e);
    }
    return local_6693a450(
      local_64c7afe6[
        Math.max(0, Math.floor(arg.beat() / 4)) % local_64c7afe6.length
      ],
    ).concat(Math.random() < 0.4 ? " \\o/" : "");
  };
function fn_3a518c96(arg) {
  let { layout: local, floor: local_2 } = arg;
  let local_3 = () => Math.min(local().height * 0.42, local().width * 0.62);
  let local_4 = ((arg, arg_2, arg_3) => () => {
    let { chat: local, isNarrow: local_2, info: local_3 } = local();
    let local_4 = fn_0af7e126(arg, local());
    if (local_4) {
      return {
        x: local_4.x + local_4.width / 2,
        y: local_4.y + 4,
        height: local_3(),
      };
    }
    let local_5 = local_2 ? local : local_3;
    return {
      x: local_5.x + local_5.width * arg_2,
      y: local_5.y + local_5.height * arg_3,
      height: local_3(),
    };
  })(`${local_ff8380b3.tabs}:nth-of-type(1)`, 0.32, 0.95);
  return [
    {
      beat: 0,
      at: () => ({
        ...local_2(0.5, 0.7),
        y: local_2(0.5, 0.7).y - arg.player().height * 1.3,
      }),
    },
    {
      beat: 4,
      at: () => local_2(0.5, 0.7),
      air: 1,
      arc: 0,
    },
    {
      beat: 20,
      at: local_4,
      air: 1.4,
    },
    {
      beat: 28,
      at: () => {
        let { chat: local, isNarrow: local_2 } = local();
        return {
          x: local.x + local.width * (local_2 ? 0.72 : 0.5),
          y: local.y + local.height * (local_2 ? 0.5 : 0.68),
          height: local_3(),
        };
      },
      air: 1.4,
    },
    {
      beat: 36,
      at: () => ({
        x: local().width * (local().isNarrow ? 0.76 : 0.45),
        y: local().footer.y + 6,
        height: local_3() * 1.1,
      }),
      air: 1.4,
    },
    {
      beat: 44,
      at: () => local_2(0.5, 0.95),
      air: 1.4,
    },
    {
      beat: 58,
      at: () => local_2(0.5, 0, 0.7),
      air: 1,
      arc: 10,
    },
  ];
}
function fn_40f3f21b(arg, arg_2) {
  let { actors: local, clock: local_2, floor: local_3 } = arg;
  let local_4 = arg_2[1];
  let local_5 = (arg, arg_2, arg_3, arg_4) => {
    let local = {
      route: arg,
      alpha: 0,
      lagBeats: local.length * local_f06debfc_10,
      isOnFloor: () => arg_4,
    };
    local.push(local);
    local_2.onFrame(
      (arg) =>
        (local.alpha =
          local_da228a85(arg, arg_2, arg_2 + 0.4) *
          (1 - local_da228a85(arg, arg_3, arg_3 + 0.8))),
    );
  };
  [0.2, 0.8].forEach((arg, arg_2) => {
    let local = 8 + arg_2 * 4;
    local_5(
      [
        {
          beat: 0,
          at: local_4.at,
        },
        {
          beat: local + 1.6,
          at: () => local_3(arg, 0.5),
          air: 1.4,
          arc: 8,
        },
      ],
      local,
      local_f06debfc_9 - 3 + arg_2 * 0.5,
      true,
    );
  });
  arg_2.slice(1, -2).forEach(({ at: arg }, arg_2, arg_3) => {
    let local = arg_2[arg_2 + 2];
    let local_2 =
      arg_2 === 0 ? 41.5 : local_f06debfc_9 - 4 + (arg_2 / arg_3.length) * 1.5;
    local_5(
      [
        {
          beat: 0,
          at: arg,
        },
      ],
      local.beat - (local.air ?? 0) - 0.4,
      local_2,
      arg_2 === 0,
    );
  });
}
async function fn_e75bedcb(arg) {
  let { clock: local, chat: local_2, rig: local_3 } = arg;
  await local.until(4);
  local_2.flow(local_74e8f7d8(arg), [130, 380]);
  local_3.join("side");
  await local.until(8);
  local_3.join("nav");
  await local.until(12);
  local_3.join("info");
  local_3.join("footer");
  await local.until(local_f06debfc_9);
}
const local_720b0396 = {
  style: "bop",
  canon: 64,
  open(arg) {
    let { clock: local, view: local_2, actors: local_3 } = arg;
    let local_4 = fn_3a518c96(arg);
    local_3.push({
      route: local_4,
      alpha: 1,
      lagBeats: 0,
      isOnFloor: (arg) => arg < 18.6 || arg >= 43.9,
    });
    fn_40f3f21b(arg, local_4);
    arg.land(local_4, 0.4);
    local.onFrame((arg) => {
      local_2.fold =
        local_da228a85(arg, 1.5, 4) *
        (1 -
          local_da228a85(arg, local_f06debfc_9 - 1.6, local_f06debfc_9 - 0.2));
      local_2.energy = local_da228a85(arg, 2, 5);
      local_2.split =
        arg < 44
          ? arg < 24
            ? 1
            : 2
          : arg < 48
            ? 3
            : arg < 52
              ? 4
              : arg < local_f06debfc_9 - 3
                ? 5
                : 1;
      local_3[0].alpha =
        1 - local_da228a85(arg, local_f06debfc_9 - 2.2, local_f06debfc_9 - 1.4);
    });
  },
  play: fn_e75bedcb,
};
const local_bf1022e2 = "./assets/track-mazellov.mp3";
const local_79ef6632 = {
  stopb4n: {
    video: local_6f1b7317,
    track: local_bf1022e2,
    tempo: {
      bpm: 128,
      firstBeat: 0,
    },
    trackGain: 1,
    scenario: local_720b0396,
  },
  mazellovvv: {
    video: local_6f1b7317,
    track: local_bf1022e2,
    tempo: {
      bpm: 64,
      firstBeat: 0,
    },
    trackGain: 1,
    scenario: local_2b6a7582,
  },
};
const local_c715b8ca = "./assets/hello-2.webp";
function fn_31ee8fe6() {
  window.dispatchEvent(new CustomEvent("ne:yatz"));
}
const local_62faa018 =
  location.hostname.includes("twitch") || location.hostname === "localhost"
    ? "twitch"
    : "youtube";
document.documentElement.dataset.neSite = local_62faa018;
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
const local_154efc54 = [
  "#ff7f50",
  "#5aa9ff",
  "#ff69b4",
  "#9acd32",
  "#3ddc84",
  "#b98cff",
  "#daa520",
  "#7fb8ba",
  "#ff6f9b",
  "#a98bff",
];
const local_f06debfc_11 = 40;
function fn_2a902e95(arg, arg_2) {
  let local = document.querySelector(local_ff8380b3.chatList);
  let local_2 = local?.closest(".scrollable-area") ?? null;
  let local_3 = local_2?.scrollTop ?? 0;
  let local_4 = [];
  let local_5 = "";
  let local_6 = (arg) => {
    local?.append(arg);
    local_4.push(arg);
    if (local_4.length > local_f06debfc_11) {
      local_4.shift().remove();
    }
    if (local_2) {
      local_2.scrollTop = local_2.scrollHeight;
    }
  };
  let local_7 = (arg, arg_2) => {
    let local = arg_2 ?? local_6693a450(local_ff2c8582);
    if (local === local_5) {
      local =
        local_ff2c8582[
          (local_ff2c8582.indexOf(local) + 1) % local_ff2c8582.length
        ];
    }
    local_5 = local;
    let local_2 = fn_b83da9be("div", "ne-df-line");
    let local_3 = fn_b83da9be("strong", "ne-df-line-name", local);
    local_3.style.color = local_154efc54[local.length % local_154efc54.length];
    let local_4 = fn_b83da9be("span", "ne-df-line-text", arg);
    local_2.append(local_3, ": ", local_4);
    local_6(local_2);
    return local_2;
  };
  return {
    say: local_7,
    list: local,
    flow(arg, [arg_2, arg_3]) {
      let local = 0;
      let local_2 = true;
      arg.onFrame((arg, arg_2) => {
        if (!local_2 || arg.isHeld()) {
          return;
        }
        local -= arg_2;
        if (local > 0) {
          return;
        }
        local = local_0bf0d85a(arg_2, arg_3);
        local_7(arg());
      });
      let local_3 = () => (local_2 = false);
      arg_2.addEventListener("abort", local_3, {
        once: true,
      });
      return local_3;
    },
    remove() {
      local_4.forEach((arg) => arg.remove());
      if (local_2) {
        local_2.scrollTop = local_3;
      }
    },
  };
}
function fn_19242556({ bpm: arg, firstBeat: arg_2 }, arg_3, arg_4) {
  let local = 60 / arg;
  let local_2 = new Set();
  let local_3 = new Set();
  let local_4 = new Set();
  let local_5 = true;
  let local_6 = 0;
  let local_7 = 0;
  let local_8 = () => {
    if (local_5 || document.hidden) {
      return local_6;
    }
    return local_6 + (performance.now() - local_7) / 1000;
  };
  let local_9 = () => (local_8() - arg_2) / local;
  let local_10 = () => {
    local_7 = performance.now();
    arg_3.playTrack(local_6);
  };
  let local_11 = () => {
    local_6 += (performance.now() - local_7) / 1000;
    arg_3.stopTrack();
  };
  document.addEventListener(
    "visibilitychange",
    () => {
      if (!local_5 && document.hidden) {
        local_11();
      }
      if (!local_5 && !document.hidden) {
        local_10();
      }
      if (!local_5) {
        local_4.forEach((arg) => arg(document.hidden));
      }
    },
    {
      signal: arg_4,
    },
  );
  let local_12 = (arg) =>
    new Promise((arg, arg_2) => {
      if (arg_4.aborted) {
        return arg_2(arg_4.reason);
      }
      local_2.add({
        isDue: arg,
        resolve: arg,
        reject: arg_2,
      });
    });
  arg_4.addEventListener(
    "abort",
    () => {
      local_2.forEach((arg) => arg.reject(arg_4.reason));
      local_2.clear();
      arg_3.stopTrack(0.3);
    },
    {
      once: true,
    },
  );
  let local_13 = performance.now();
  let local_14 = (arg) => {
    if (arg_4.aborted) {
      return;
    }
    let local = Math.min(64, Math.max(0, arg - local_13));
    local_13 = arg;
    let local_2 = local_9();
    for (let local of [...local_2]) {
      if (local.isDue()) {
        local_2.delete(local);
        local.resolve();
      }
    }
    local_3.forEach((arg) => arg(local_2, local));
    requestAnimationFrame(local_14);
  };
  requestAnimationFrame(local_14);
  return {
    beat: local_9,
    second: local_8,
    secondsPerBeat: local,
    isHeld: () => local_5 || document.hidden,
    start() {
      if (!local_5) {
        return;
      }
      local_5 = false;
      local_10();
      local_4.forEach((arg) => arg(false));
    },
    until: (arg) => local_12(() => local_9() >= arg),
    onFrame: (arg) => void local_3.add(arg),
    onHold: (arg) => void local_4.add(arg),
  };
}
function fn_c77c94a0(arg, arg_2, arg_3, arg_4) {
  let local = [];
  let local_2 = (arg, arg_2) => {
    let local = (arg_2 * arg_2 + arg) * 4;
    return [arg[local] / 255, arg[local + 1] / 255, arg[local + 2] / 255];
  };
  for (let local = 0; local < arg_2; local++) {
    local.push(local_2(local, 1));
  }
  for (let local = 0; local < arg_3 * 0.6; local++) {
    local.push(local_2(1, local), local_2(arg_2 - 2, local));
  }
  let local_3 = [0, 1, 2].map(
    (arg) => local.reduce((arg, arg_2) => arg + arg_2[arg], 0) / local.length,
  );
  let local_4 = (arg) =>
    Math.hypot(...local_3.map((arg, arg_2) => arg - arg[arg_2]));
  if (
    local.map(local_4).sort((arg, arg_2) => arg - arg_2)[
      Math.floor(local.length * 0.75)
    ] > 0.07 ||
    Math.max(...local_3) - Math.min(...local_3) < 0.35
  ) {
    return {
      aspect: arg_4,
      foot: 1,
      centre: 0.5,
    };
  }
  let local_5 = () => {
    let [local, local_2] = [0, 0];
    for (let local = 0; local < arg_3; local++) {
      for (let local = 0; local < arg_2; local++) {
        if (local_4(local_2(local, local)) > 0.3) {
          local += local + 0.5;
          local_2++;
        }
      }
    }
    return local / local_2 / arg_2;
  };
  for (let local = arg_3 - 1; local > 0; local--) {
    let local = 0;
    for (let local = 0; local < arg_2; local++) {
      if (local_4(local_2(local, local)) > 0.3) {
        local++;
      }
    }
    if (local > 1) {
      return {
        aspect: arg_4,
        key: local_3,
        foot: (local + 1) / arg_3,
        centre: local_5(),
      };
    }
  }
  return {
    aspect: arg_4,
    foot: 1,
    centre: 0.5,
  };
}
function fn_941594d9(arg, arg_2) {
  let local = document.createElement("video");
  Object.assign(local, {
    src: arg,
    preload: "auto",
    muted: true,
    loop: true,
    playsInline: true,
  });
  let local_2 = {
    aspect: 1.7777777777777777,
    foot: 1,
    centre: 0.5,
  };
  let local_3 = 0;
  let local_4 = false;
  let local_5 = false;
  let local_6 = "requestVideoFrameCallback" in local;
  let local_7 = () => {
    local_3++;
    if (local_6) {
      local.requestVideoFrameCallback(local_7);
    }
  };
  if (local_6) {
    local.requestVideoFrameCallback(local_7);
  }
  let local_8 = new Promise((arg, arg_2) => {
    if (local.readyState >= 2) {
      arg();
    }
    local.addEventListener("loadeddata", () => arg(), {
      once: true,
    });
    local.addEventListener("error", () => arg_2(local.error), {
      once: true,
    });
  });
  local_8.catch(() => {});
  return {
    unlock() {
      local.play().then(
        () => {
          if (!local_5) {
            local.pause();
          }
        },
        () => {},
      );
    },
    async ready() {
      try {
        await Promise.race([
          local_8,
          new Promise((arg, arg_2) =>
            setTimeout(() => arg_2(Error("timeout")), 3000),
          ),
        ]);
        let local = 96;
        let local_2 = Math.max(
          8,
          Math.round((local * local.videoHeight) / local.videoWidth),
        );
        let local_3 = Object.assign(document.createElement("canvas"), {
          width: local,
          height: local_2,
        }).getContext("2d", {
          willReadFrequently: true,
        });
        local_3.drawImage(local, 0, 0, local, local_2);
        local_2 = fn_c77c94a0(
          local_3.getImageData(0, 0, local, local_2).data,
          local,
          local_2,
          local.videoWidth / local.videoHeight,
        );
      } catch {
        local_4 = true;
        local_2 = {
          aspect: (arg_2.naturalWidth || 16) / (arg_2.naturalHeight || 9),
          foot: 1,
          centre: 0.5,
        };
      }
      local_3++;
    },
    play(arg) {
      local_5 = true;
      if (local_4) {
        return;
      }
      let local = arg % local.duration;
      if (Math.abs(local.currentTime - local) > 0.06) {
        local.currentTime = local;
      }
      local.play().catch(() => {});
    },
    pause() {
      local_5 = false;
      local.pause();
    },
    look: () => local_2,
    source: () => {
      if (local_4 || local.readyState < 2) {
        return arg_2;
      }
      return local;
    },
    version: () => {
      if (local_6) {
        return local_3;
      }
      return performance.now();
    },
    video: local,
    isBroken: () => local_4,
  };
}
const local_91a38f0d = local_58ab0f9a
  ? {
      side: [],
      nav: [
        'main button[aria-label^="Метаданные"] .tw-avatar',
        'main button[aria-label^="Метаданные"] p',
        'main [data-a-target="follow-button"]',
        'main [data-a-target="tw-stat-value"]',
      ],
      info: [
        "main .tw-avatar",
        "main h1",
        "main p",
        "main button",
        ".ne-tv",
        "main [role=tab]",
        "main article",
        ".ne-yatz",
      ],
      footer: ['#root > div:has(> a[href$="/directory"]) a'],
    }
  : {
      side: [
        ".side-nav-card__avatar",
        '[data-a-target="side-nav-card-metadata"]',
        '[data-a-target="side-nav-live-status"]',
      ],
      nav: [
        '.top-nav [data-a-target="home-link"]',
        ".top-nav .tw-svg",
        ".top-nav button",
        ".top-nav .tw-badge",
        '.top-nav [data-a-target="browse-link"]',
      ],
      info: [
        ".channel-root__info .tw-avatar",
        ".channel-root__info h1",
        ".channel-info-content p",
        ".channel-root__info button",
        ".ne-tv",
        ".channel-root__info [role=tab]",
        ".channel-root__info article",
        ".ne-yatz",
      ],
      footer: [
        "#twilight-sticky-footer-root img",
        "#twilight-sticky-footer-root p",
        "#twilight-sticky-footer-root button",
      ],
    };
const local_f06debfc_12 = 420;
function fn_701283ef(arg, arg_2, arg_3) {
  let local = [];
  let local_2 = new Set();
  let local_3 = arg.secondsPerBeat * 1000;
  let local_4 = (arg, arg_2) => {
    let local = local_d6234b3a(1 - arg_2 / 500, 0.3, 1);
    let local_2 = arg_2 < 60 ? 14 : 5 * local;
    let local_3 = arg % 2 ? 1 : -1;
    if (arg_2 === "bop") {
      return [
        {
          translate: "0 2px",
          rotate: `${local_2 * local_3}deg`,
          scale: "1.04 0.94",
          easing: "cubic-bezier(0.1, 0.7, 0.3, 1)",
        },
        {
          translate: `0 ${-5 * local - 1}px`,
          rotate: "0deg",
          scale: "0.98 1.04",
          offset: 0.28,
          easing: "cubic-bezier(0.6, 0, 0.9, 0.5)",
        },
        {
          translate: "0 2px",
          rotate: `${-local_2 * local_3}deg`,
          scale: "1.04 0.94",
          offset: 0.5,
          easing: "cubic-bezier(0.1, 0.7, 0.3, 1)",
        },
        {
          translate: `0 ${-5 * local - 1}px`,
          rotate: "0deg",
          scale: "0.98 1.04",
          offset: 0.78,
          easing: "cubic-bezier(0.6, 0, 0.9, 0.5)",
        },
        {
          translate: "0 2px",
          rotate: `${local_2 * local_3}deg`,
          scale: "1.04 0.94",
        },
      ];
    }
    return [
      {
        translate: "-4px 1px",
        rotate: `${-local_2 * 0.7}deg`,
        easing: "ease-in-out",
      },
      {
        translate: "0 -4px",
        rotate: "0deg",
        easing: "ease-in-out",
      },
      {
        translate: "4px 1px",
        rotate: `${local_2 * 0.7}deg`,
        easing: "ease-in-out",
      },
      {
        translate: "0 4px",
        rotate: "0deg",
        easing: "ease-in-out",
      },
      {
        translate: "-4px 1px",
        rotate: `${-local_2 * 0.7}deg`,
      },
    ];
  };
  let local_5 = (arg) => {
    let local = arg;
    for (
      let local = arg.parentElement, local_2 = 0;
      local && local_2 < 9;
      local = local.parentElement, local_2++
    ) {
      if (local.offsetHeight > 80 || local.offsetWidth > local_f06debfc_12) {
        break;
      }
      if (getComputedStyle(local).overflow !== "visible") {
        local = local;
      }
    }
    return local;
  };
  let local_6 = new Set();
  let local_7 = (arg) => {
    let local = arg.getBoundingClientRect();
    if (
      !local.width ||
      !local.height ||
      local.bottom < 0 ||
      local.top > innerHeight ||
      local.right < 0 ||
      local.left > innerWidth ||
      local.width > local_f06debfc_12
    ) {
      return false;
    }
    if (getComputedStyle(arg).display === "inline") {
      return false;
    }
    return ![...local_6].some((arg) => arg.contains(arg) || arg.contains(arg));
  };
  let local_8 = (arg) => {
    if (local_70e2cb1e_2) {
      return;
    }
    for (let local of local_91a38f0d[arg]) {
      for (let local of document.querySelectorAll(local)) {
        let local = local_5(local);
        if (!local_7(local)) {
          continue;
        }
        local_6.add(local);
        let {
          left: local_2,
          top: local_3,
          width: local_4,
          height: local_5,
        } = local.getBoundingClientRect();
        let [local_6, local_7] = [local_2 + local_4 / 2, local_3 + local_5 / 2];
        let local_8 = arg_2 === "bop" ? 2 : 4;
        let local_9 = local.animate(local_4(local.length, local_4), {
          duration: local_3 * local_8,
          iterations: Infinity,
        });
        let local_10 =
          arg_2 === "bop" ? 0 : (local_6 / 420 + local_7 / 900) % local_8;
        local_9.currentTime =
          local_3 * ((((arg.beat() - local_10) % local_8) + local_8) % local_8);
        if (arg.isHeld()) {
          local_9.pause();
        }
        local.push({
          element: local,
          x: local_6,
          y: local_7,
          animation: local_9,
        });
      }
    }
  };
  arg.onHold((arg) => {
    for (let local of [...local.map((arg) => arg.animation), ...local_2]) {
      if (arg) {
        local.pause();
      } else if (local.playState === "paused") {
        local.play();
      }
    }
  });
  arg_3.addEventListener(
    "abort",
    () =>
      [...local.map((arg) => arg.animation), ...local_2].forEach((arg) =>
        arg.cancel(),
      ),
    {
      once: true,
    },
  );
  return {
    join: local_8,
    parts: () => local,
    thump(arg, arg_2, arg_3 = 1) {
      if (local_70e2cb1e_2) {
        return;
      }
      for (let local of local) {
        let local = Math.hypot(local.x - arg, local.y - arg_2);
        let local_2 = arg_3 * Math.max(0, 1 - local / 460);
        if (local_2 < 0.05) {
          continue;
        }
        let local_3 = local.element.animate(
          [
            {
              transform: "translateY(0)",
              easing: "cubic-bezier(0.1, 0.8, 0.3, 1)",
            },
            {
              transform: `translateY(${-26 * local_2}px) rotate(${(local.x < arg ? -1 : 1) * 9 * local_2}deg)`,
              offset: 0.35,
              easing: "cubic-bezier(0.6, 0, 0.9, 0.6)",
            },
            {
              transform: "translateY(0)",
              offset: 0.75,
              easing: "ease-out",
            },
            {
              transform: `translateY(${-4 * local_2}px)`,
              offset: 0.87,
              easing: "ease-in",
            },
            {
              transform: "translateY(0)",
            },
          ],
          {
            duration: 420 + 160 * local_2,
            delay: local * 0.45,
            composite: "add",
          },
        );
        local_2.add(local_3);
        local_3.finished.catch(() => {}).finally(() => local_2.delete(local_3));
      }
    },
  };
}
const local_f06debfc_13 = 0.3;
function fn_417a8828(arg, arg_2) {
  let local = arg.length - 1;
  while (local > 0 && arg[local].beat > arg_2) {
    local--;
  }
  let local_2 = arg[local];
  let local_3 = arg[local + 1];
  let local_4 = local_2.at();
  let local_5 = local_3
    ? Math.min(local_3.air ?? 0.8, (local_3.beat - local_2.beat) * 0.7)
    : 0;
  let local_6 = local_3 ? local_3.beat - local_5 : Infinity;
  if (arg_2 < local_6 || !local_3) {
    let local = Math.max(0, arg_2 - local_2.beat);
    let local_2 =
      local > 0 ? Math.exp(-local * 5) * Math.sin(local * 11) * 0.12 : 0;
    let local_3 =
      local_2863acd8(
        local_d6234b3a(
          (arg_2 - local_6 + local_f06debfc_13) / local_f06debfc_13,
        ),
      ) * 0.07;
    let local_4 = local_2 + local_3;
    return {
      ...local_4,
      lift: 0,
      turn: 0,
      squash: [1 + local_4 * 0.7, 1 - local_4],
      flip: false,
    };
  }
  let local_7 = local_d6234b3a((arg_2 - local_6) / local_5);
  let local_8 = local_3.at();
  let local_9 = local_582ec1c9(local_4.x, local_8.x, local_7);
  let local_10 = local_582ec1c9(local_4.y, local_8.y, local_7);
  let local_11 = Math.hypot(local_8.x - local_4.x, local_8.y - local_4.y);
  let local_12 =
    4 *
    local_7 *
    (1 - local_7) *
    (local_3.arc ?? local_d6234b3a(local_11 * 0.12, 16, 70));
  let local_13 =
    0.05 * Math.sin(Math.PI * local_7) -
    0.07 * (1 - local_2863acd8(local_d6234b3a(local_7 / 0.18)));
  return {
    x: local_9,
    y: local_10,
    height: local_582ec1c9(
      local_4.height,
      local_8.height,
      local_2863acd8(local_7),
    ),
    lift: local_12,
    turn:
      Math.sin(Math.PI * local_7) *
      local_d6234b3a((local_8.x - local_4.x) / 900, -1, 1) *
      0.1,
    squash: [1 - local_13 * 0.7, 1 + local_13],
    flip: false,
  };
}
function fn_7713826c() {
  let local = navigator.audioSession;
  if (local) {
    local.type = "playback";
  }
  return new AudioContext();
}
const local_f06debfc_14 = 20000;
const local_f06debfc_15 = 1200;
const local_f06debfc_16 = 0.12;
const local_f06debfc_17 = 3;
const local_f06debfc_18 = 0.7;
const local_f06debfc_19 = 0.86;
function fn_567ff739() {
  return Float32Array.from(
    {
      length: 4097,
    },
    (arg, arg_2) => {
      let local = ((arg_2 / 4096) * 2 - 1) * local_f06debfc_17;
      let local_2 = Math.max(0, Math.abs(local) - local_f06debfc_18);
      if (local_2) {
        return (
          Math.sign(local) *
          (local_f06debfc_18 +
            (local_f06debfc_19 - local_f06debfc_18) *
              Math.tanh(local_2 / (local_f06debfc_19 - local_f06debfc_18)))
        );
      }
      return local;
    },
  );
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
function fn_0a202425(arg, arg_2, arg_3) {
  let local = {};
  let local_2 = fn_5817bb11(arg).then((arg) => void (local.track = arg));
  return () => {
    let local = fn_7713826c();
    let local_2 = local.resume().catch(() => {});
    let local_3 = () => void (local.state === "suspended" && local.resume());
    for (let local of ["touchend", "click"]) {
      addEventListener(local, local_3, true);
    }
    let local_4 = local.createGain();
    let local_5 = local.createWaveShaper();
    local_5.curve = fn_567ff739();
    local_5.oversample = "4x";
    local_4.gain.value = 1 / local_f06debfc_17;
    local_4.connect(local_5).connect(local.destination);
    let local_6 = local.createBiquadFilter();
    local_6.type = "lowpass";
    local_6.frequency.value = local_f06debfc_14;
    local_6.connect(local_4);
    let local_7;
    let local_8 = (arg, arg_2, arg_3) => {
      let local = local.currentTime;
      arg.cancelScheduledValues(local);
      arg.setValueAtTime(arg.value, local);
      arg.linearRampToValueAtTime(arg_2, local + Math.max(0.005, arg_3));
    };
    let local_9 = (arg = 0.03) => {
      if (!local_7) {
        return;
      }
      local_8(local_7.volume.gain, 0, arg);
      local_7.source.stop(local.currentTime + arg + 0.05);
      local_7 = undefined;
    };
    return {
      ready: () =>
        Promise.race([
          Promise.all([local_2, local_2]).then(() => {}),
          new Promise((arg) => setTimeout(arg, local_f06debfc_15)),
        ]),
      playTrack(arg) {
        local_9();
        if (!local.track) {
          return;
        }
        let local = local.createBufferSource();
        let local_2 = local.createGain();
        local.buffer = local.track;
        local.loop = true;
        let local_3 = Math.round(local.track.duration / arg_3) * arg_3;
        if (Math.abs(local_3 - local.track.duration) < local_f06debfc_16) {
          local.loopEnd = Math.min(local_3, local.track.duration);
        }
        let local_4 = local.loopEnd || local.track.duration;
        local_2.gain.value = 0;
        local_8(local_2.gain, arg_2, 0.01);
        local.connect(local_2).connect(local_6);
        local.start(0, arg % local_4);
        local_7 = {
          source: local,
          volume: local_2,
        };
      },
      stopTrack: local_9,
      muffle(arg, arg_2) {
        let local = local.currentTime;
        local_6.frequency.cancelScheduledValues(local);
        local_6.frequency.setValueAtTime(local_6.frequency.value, local);
        local_6.frequency.exponentialRampToValueAtTime(
          arg ? 420 : local_f06debfc_14,
          local + arg_2,
        );
      },
      close(arg) {
        local_8(local_4.gain, 0, arg);
        for (let local of ["touchend", "click"]) {
          removeEventListener(local, local_3, true);
        }
        setTimeout(() => void local.close(), arg * 1000 + 100);
      },
    };
  };
}
const local_3a584b23 = `#version 300 es
precision highp float;

layout(location = 0) in vec2 corner;
uniform vec4 rect;
uniform vec2 view;
out vec2 p;
void main() {
  p = corner;
  vec2 at = (rect.xy + corner * rect.zw) / view;
  gl_Position = vec4(at.x * 2. - 1., 1. - at.y * 2., 0, 1);
}`;
const local_7403c766 = `#version 300 es
precision highp float;

in vec2 p;
out vec4 color;
uniform sampler2D frame;
uniform vec4 rect;
uniform float fold, beat, split, energy, night;

const float PI = 3.14159265;
float hash(vec2 v) { return fract(sin(dot(v, vec2(127.1, 311.7))) * 43758.5453); }
vec3 look(vec2 uv) {
  float a = rect.z / rect.w / (16. / 9.);
  uv = (uv - .5) * (a > 1. ? vec2(1, 1. / a) : vec2(a, 1)) + .5;
  return textureLod(frame, clamp(uv, .002, .998), 0.).rgb;
}
void main() {
  float h = mix(1., .58, fold);
  float hit = exp(-3.2 * fract(beat));
  vec3 plain = look(p);
  vec3 c;
  if (p.y < h) {
    vec2 uv = vec2(p.x, mix(p.y, p.y / h * .94 + .03, fold));
    float n = max(1., floor(split));
    vec2 g = uv * n;
    vec2 id = floor(g);
    vec2 f = fract(g);
    float phase = beat * PI + id.x * .9 + id.y * .5;
    if (mod(id.x + id.y, 2.) > .5) f.x = 1. - f.x;
    f.x += sin(phase) * (1. - f.y) * .05 * energy;
    f.y = 1. - (1. - f.y) * (1. - .05 * energy * abs(cos(phase)));
    c = look(f);
    float edge = min(min(fract(g.x), 1. - fract(g.x)), min(fract(g.y), 1. - fract(g.y))) * rect.z / n;
    if (n > 1.) c *= smoothstep(0., 3., edge);
    c *= mix(1., .66 + .16 * hit * energy, fold);
    c *= mix(1., 1. - .5 * smoothstep(h - .16, h, p.y), fold);
  } else {
    float t = (p.y - h) / max(1e-3, 1. - h);
    float z = 1. / (t * .86 + .16);
    vec2 w = vec2((p.x - .5) * z * (rect.z / rect.w) * 1.9, z * 3.1);
    vec2 id = floor(w);
    vec2 f = fract(w);
    vec2 px = fwidth(w);
    vec3 tile = textureLod(frame, vec2(fract(id.x * .067 + .5), fract(id.y * .13 + .2)), 3.).rgb;
    float grey = dot(tile, vec3(.3, .6, .1));
    tile = mix(vec3(grey), tile, 1.9);
    // Every tile keeps the hue of its piece of the frame but is as bright as a lamp.
    tile = max(tile - min(grey, min(tile.r, min(tile.g, tile.b))) * .75, 0.);
    tile /= max(.001, max(tile.r, max(tile.g, tile.b)));
    tile = mix(tile, mix(vec3(.2, .3, 1), vec3(.62, .75, 1), hash(id)), night);
    float chosen = step(.6, hash(id + floor(beat) * 1.7));
    float lit = .1 + chosen * hit * mix(.85, .55, night) * (.35 + .65 * energy);
    c = max(tile, 0.) * lit;
    vec2 gap = min(f, 1. - f) / max(px, 1e-4);
    float grout = smoothstep(.4, 1.6, min(gap.x, gap.y));
    c *= mix(1., mix(.3, 1., grout), clamp(1.4 - max(px.x, px.y) * 1.6, 0., 1.));
    // The wall mirrors in the floor, weaker the closer to the viewer.
    c += look(vec2(p.x, .97 - t * .7)) * .13 * (1. - t) * (1. - .5 * night);
    c *= smoothstep(0., .1, t) * .75 + .25;
    float turned = smoothstep(0., .3, fold * 1.5 - .35 * hash(id) - .6 * (1. - t));
    c = mix(plain, c, turned);
  }
  color = vec4(c, 1);
}`;
const local_e28f9db5 = `#version 300 es
precision highp float;

layout(location = 0) in vec2 corner;
uniform vec2 view, at, size, squash, anchor;
uniform float turn, flip, mirror;
out vec2 uv;
void main() {
  uv = corner;
  vec2 d = (corner - anchor) * size * squash * vec2(1, mirror);
  d = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * d;
  if (flip > .5) uv.x = 1. - uv.x;
  vec2 q = (at + d) / view;
  gl_Position = vec4(q.x * 2. - 1., 1. - q.y * 2., 0, 1);
}`;
const local_b4d4ec75 = `#version 300 es
precision highp float;

in vec2 uv;
out vec4 color;
uniform sampler2D clip;
uniform vec2 size;
uniform vec3 key;
uniform vec4 scissor;
uniform float keyed, alpha, mirror, shadow, height;
vec2 chroma(vec3 c) { return vec2(-.169 * c.r - .331 * c.g + .5 * c.b, .5 * c.r - .419 * c.g - .081 * c.b); }
void main() {
  if (scissor.z > 0. && (gl_FragCoord.x < scissor.x || gl_FragCoord.y < scissor.y || gl_FragCoord.x > scissor.x + scissor.z || gl_FragCoord.y > scissor.y + scissor.w)) discard;
  if (shadow > .5) {
    float d = length(uv - .5) * 2.;
    color = vec4(0, 0, 0, alpha * (1. - smoothstep(.1, 1., d)));
    return;
  }
  vec3 c = texture(clip, uv).rgb;
  float a = alpha;
  if (keyed > .5) {
    float d = distance(chroma(c), chroma(key));
    a *= smoothstep(.16, .27, d);
    float other = key.g > key.b ? max(c.r, c.b) : max(c.r, c.g);
    if (key.g > key.b) c.g = min(c.g, other * 1.02); else c.b = min(c.b, other * 1.02);
  } else {
    vec2 q = abs(uv - .5) * size - size * .5 + 8.;
    a *= 1. - smoothstep(-.7, .7, length(max(q, 0.)) - 8.);
  }
  if (mirror < 0.) a *= .34 * smoothstep(.25, 1., uv.y);
  color = vec4(c * a, a);
}`;
const local_f06debfc_20 = 1.5;
const local_a31e4ef4 = (arg) => {
  if (arg > 1) {
    return 560;
  }
  return 960;
};
const local_f06debfc_21 = 0.42;
function fn_808d981b(arg, arg_2, arg_3) {
  let local = arg.createProgram();
  for (let [local, local_2] of [
    [arg.VERTEX_SHADER, arg_2],
    [arg.FRAGMENT_SHADER, arg_3],
  ]) {
    let local = arg.createShader(local);
    arg.shaderSource(local, local_2);
    arg.compileShader(local);
    arg.attachShader(local, local);
  }
  arg.linkProgram(local);
  if (!arg.getProgramParameter(local, arg.LINK_STATUS)) {
    throw Error(arg.getProgramInfoLog(local) ?? "");
  }
  let local_2 = new Map();
  return {
    program: local,
    at(arg) {
      if (!local_2.has(arg)) {
        local_2.set(arg, arg.getUniformLocation(local, arg));
      }
      return local_2.get(arg);
    },
  };
}
const local_a9ecbd89 = ({ aspect: arg, key: arg_2 }, arg_3) => {
  if (arg_2) {
    return [arg_3 * arg, arg_3];
  }
  let local = arg_3 * arg_3 * local_f06debfc_21;
  let local_2 = Math.min(arg_3, Math.sqrt(local / arg));
  return [local_2 * arg, local_2];
};
function fn_ad363ed2(arg, arg_2, arg_3) {
  let local = document.createElement("canvas");
  local.className = "ne-df-canvas";
  let local_2 = local.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    powerPreference: "high-performance",
  });
  if (!local_2) {
    return;
  }
  let local_3 = fn_808d981b(local_2, local_3a584b23, local_7403c766);
  let local_4 = fn_808d981b(local_2, local_e28f9db5, local_b4d4ec75);
  local_2.bindBuffer(local_2.ARRAY_BUFFER, local_2.createBuffer());
  local_2.bufferData(
    local_2.ARRAY_BUFFER,
    new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]),
    local_2.STATIC_DRAW,
  );
  local_2.enableVertexAttribArray(0);
  local_2.vertexAttribPointer(0, 2, local_2.FLOAT, false, 0, 0);
  local_2.enable(local_2.BLEND);
  local_2.blendFunc(local_2.ONE, local_2.ONE_MINUS_SRC_ALPHA);
  let local_5 = () => {
    let local = local_2.createTexture();
    local_2.bindTexture(local_2.TEXTURE_2D, local);
    for (let [local, local_2] of [
      [local_2.TEXTURE_MIN_FILTER, local_2.LINEAR],
      [local_2.TEXTURE_MAG_FILTER, local_2.LINEAR],
      [local_2.TEXTURE_WRAP_S, local_2.CLAMP_TO_EDGE],
      [local_2.TEXTURE_WRAP_T, local_2.CLAMP_TO_EDGE],
    ]) {
      local_2.texParameteri(local_2.TEXTURE_2D, local, local_2);
    }
    return local;
  };
  let local_6 = local_5();
  let local_7 = (arg) =>
    local_2.texImage2D(
      local_2.TEXTURE_2D,
      0,
      local_2.RGBA,
      local_2.RGBA,
      local_2.UNSIGNED_BYTE,
      arg,
    );
  let local_8 = false;
  let local_9 = Array.from(
    {
      length: arg_3,
    },
    local_5,
  );
  let local_10 = [];
  let local_11 = document.createElement("canvas").getContext("2d");
  let local_12 = 0;
  let local_13 = -1;
  let local_14 = () => {
    if (arg.version() === local_13) {
      return;
    }
    local_13 = arg.version();
    let local = arg.source();
    let [local_2, local_3] =
      local instanceof HTMLVideoElement
        ? [local.videoWidth, local.videoHeight]
        : [local.naturalWidth, local.naturalHeight];
    if (!local_2 || !local_3) {
      return;
    }
    local_12 = (local_12 + 1) % arg_3;
    local_2.bindTexture(local_2.TEXTURE_2D, local_9[local_12]);
    let local_4 = local_a31e4ef4(arg_3) / Math.max(local_2, local_3);
    if (local_4 < 1) {
      let [local, local_2] = [
        Math.round(local_2 * local_4),
        Math.round(local_3 * local_4),
      ];
      if (
        local_11.canvas.width !== local ||
        local_11.canvas.height !== local_2
      ) {
        Object.assign(local_11.canvas, {
          width: local,
          height: local_2,
        });
      }
      local_11.drawImage(local, 0, 0, local, local_2);
      local_7(local_11.canvas);
    } else {
      local_7(local);
    }
    local_10[local_12] = performance.now();
  };
  return {
    canvas: local,
    dispose: () => {
      [local_6, ...local_9].forEach((arg) => local_2.deleteTexture(arg));
      Object.assign(local, {
        width: 1,
        height: 1,
      });
    },
    draw(arg, arg_2, arg_3, arg_4) {
      let local = Math.min(devicePixelRatio, local_f06debfc_20);
      let [local_2, local_3] = [
        document.documentElement.clientWidth,
        innerHeight,
      ];
      let [local_4, local_5] = [
        Math.round(local_2 * local),
        Math.round(local_3 * local),
      ];
      if (local.width !== local_4 || local.height !== local_5) {
        Object.assign(local, {
          width: local_4,
          height: local_5,
        });
      }
      local_2.viewport(0, 0, local_4, local_5);
      local_2.clearColor(0, 0, 0, 0);
      local_2.clear(local_2.COLOR_BUFFER_BIT);
      if (!local_8 && arg_2.complete && arg_2.naturalWidth) {
        local_2.bindTexture(local_2.TEXTURE_2D, local_6);
        local_7(arg_2);
        local_2.generateMipmap(local_2.TEXTURE_2D);
        local_2.texParameteri(
          local_2.TEXTURE_2D,
          local_2.TEXTURE_MIN_FILTER,
          local_2.LINEAR_MIPMAP_LINEAR,
        );
        local_8 = true;
      }
      local_14();
      local_2.useProgram(local_3.program);
      local_2.bindTexture(local_2.TEXTURE_2D, local_6);
      local_2.uniform2f(local_3.at("view"), local_2, local_3);
      local_2.uniform4f(
        local_3.at("rect"),
        arg.x,
        arg.y,
        arg.width,
        arg.height,
      );
      local_2.uniform1f(local_3.at("beat"), Math.max(0, arg_2));
      for (let local of ["fold", "split", "energy", "night"]) {
        local_2.uniform1f(local_3.at(local), arg_3[local]);
      }
      local_2.drawArrays(local_2.TRIANGLE_STRIP, 0, 4);
      if (!local_10.length) {
        return;
      }
      let local_6 = performance.now();
      let local_7 = (arg) => {
        if (!arg) {
          return local_12;
        }
        let local = local_12;
        local_10.forEach((arg, arg_2) => {
          if (
            Math.abs(local_6 - arg - arg) <
            Math.abs(local_6 - arg - local_10[local])
          ) {
            local = arg_2;
          }
        });
        return local;
      };
      let local_8 = arg.look();
      local_2.useProgram(local_4.program);
      local_2.uniform2f(local_4.at("view"), local_2, local_3);
      local_2.uniform1f(local_4.at("keyed"), local_8.key ? 1 : 0);
      if (local_8.key) {
        local_2.uniform3f(local_4.at("key"), ...local_8.key);
      }
      for (let {
        x: local,
        y: local_2,
        height: local_3,
        turn: local_4,
        squash: local_5,
        flip: local_6,
        alpha: local_7,
        lift: local_8,
        lag: local_9,
        clip: local_10,
      } of arg_4) {
        if (local_7 <= 0.01) {
          continue;
        }
        let [local, local_2] = local_a9ecbd89(local_8, local_3);
        local_2.bindTexture(local_2.TEXTURE_2D, local_9[local_7(local_9)]);
        let local_3 = (arg, arg_2, arg_3) => {
          local_2.uniform1f(local_4.at("shadow"), arg_2 ? 1 : 0);
          local_2.uniform2f(local_4.at("at"), local, arg_3);
          local_2.uniform2f(
            local_4.at("size"),
            ...(arg_2 ? [local_3 * 0.5, local_3 * 0.07] : [local, local_2]),
          );
          local_2.uniform2f(
            local_4.at("anchor"),
            arg_2 ? 0.5 : local_6 ? 1 - local_8.centre : local_8.centre,
            arg_2 ? 0.5 : local_8.foot,
          );
          local_2.uniform2f(
            local_4.at("squash"),
            ...(arg_2 ? [1, 1] : local_5),
          );
          local_2.uniform1f(local_4.at("turn"), arg_2 ? 0 : local_4 * arg);
          local_2.uniform1f(local_4.at("flip"), local_6 ? 1 : 0);
          local_2.uniform1f(local_4.at("mirror"), arg);
          local_2.uniform1f(
            local_4.at("alpha"),
            arg_2
              ? local_7 * 0.55 * (1 - local_d6234b3a(local_8 / (local_3 * 0.8)))
              : local_7,
          );
          local_2.drawArrays(local_2.TRIANGLE_STRIP, 0, 4);
        };
        if (local_10) {
          local_2.uniform4f(
            local_4.at("scissor"),
            local_10.x * local,
            (local_3 - local_10.y - local_10.height) * local,
            local_10.width * local,
            local_10.height * local,
          );
        } else {
          local_2.uniform4f(local_4.at("scissor"), 0, 0, 0, 0);
        }
        local_3(1, true, local_2);
        if (local_10) {
          local_3(-1, false, local_2 + local_8);
        }
        local_3(1, false, local_2 - local_8);
      }
    },
  };
}
const local_f06debfc_22 = 0.58;
const local_f06debfc_23 = 900;
const local_f06debfc_24 = 420;
const local_f06debfc_25 = 160;
const local_a4821e4c =
  '<svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M18.364 4.222a1 1 0 0 1 1.414 1.414L13.414 12l6.364 6.364a1 1 0 0 1-1.414 1.414L12 13.414l-6.364 6.364a1 1 0 0 1-1.414-1.414L10.586 12 4.222 5.636a1 1 0 0 1 1.414-1.414L12 10.586l6.364-6.364Z"/></svg>';
const local_fd1c281a = (arg, arg_2, arg_3) => ({
  x: local_582ec1c9(arg.x, arg_2.x, arg_3),
  y: local_582ec1c9(arg.y, arg_2.y, arg_3),
  width: local_582ec1c9(arg.width, arg_2.width, arg_3),
  height: local_582ec1c9(arg.height, arg_2.height, arg_3),
});
function fn_b542bc9b({
  video: arg,
  track: arg_2,
  tempo: arg_3,
  trackGain: arg_4,
  scenario: arg_5,
}) {
  let local = fn_0a202425(arg_2, arg_4, 60 / arg_3.bpm);
  let local_2 = new Image();
  local_2.src = local_82a933ee();
  local_2.className = "ne-df-frame";
  let local_3 = fn_941594d9(arg, local_2);
  let local_4 = fn_ad363ed2(local_3, local_2, arg_5.canon + 1);
  let local_5 = async () => {
    let local = new AbortController();
    let { signal: local_2 } = local;
    let local_3 = document.documentElement;
    let local_4 = local();
    local_3.unlock();
    let local_5 = fn_b83da9be("div", "ne-df");
    let local_6 = fn_b83da9be("button", "ne-df-close");
    local_6.type = "button";
    local_6.setAttribute("aria-label", "Закрыть");
    local_6.innerHTML = local_a4821e4c;
    let local_7 = fn_088cda2f(local_5, local_2);
    let local_8 = fn_fa001307();
    document.body.append(local_5);
    local_6.addEventListener("click", () => local.abort());
    document.addEventListener(
      "keydown",
      (arg) => arg.key === "Escape" && local.abort(),
      {
        signal: local_2,
      },
    );
    addEventListener("pagehide", () => local.abort(), {
      signal: local_2,
    });
    let local_9 = fn_19242556(arg_3, local_4, local_2);
    let local_10 = fn_2a902e95(local_9, local_2);
    local_3.dataset.neDf = "";
    local_3.dataset.neDfStyle = arg_5.style;
    let local_11 = fn_b263276c();
    let local_12 = () => (local_11 = fn_b263276c());
    addEventListener("resize", () => requestAnimationFrame(local_12), {
      signal: local_2,
    });
    if (local_4) {
      local_5.append(local_4.canvas);
    } else {
      local_5.append(local_2);
    }
    local_5.append(local_6);
    let local_13 = {
      fold: 0,
      split: 1,
      energy: 0,
      night: 0,
    };
    let local_14 = 0;
    let local_15 = () =>
      local_fd1c281a(local_8, local_11.player, local_2863acd8(local_14));
    let local_16 = {
      x: -9999,
      y: -9999,
      isTouch: false,
    };
    local_5.addEventListener(
      "pointermove",
      (arg) =>
        Object.assign(local_16, {
          x: arg.clientX,
          y: arg.clientY,
          isTouch: arg.pointerType !== "mouse",
        }),
      {
        signal: local_2,
      },
    );
    let local_17 = fn_701283ef(local_9, arg_5.style, local_2);
    let local_18 = {
      root: local_5,
      signal: local_2,
      clock: local_9,
      sound: local_4,
      chat: local_10,
      rig: local_17,
      view: local_13,
      pointer: local_16,
      player: local_15,
      layout: () => local_11,
      actors: [],
      floor(arg, arg_2, arg_3 = 1) {
        let local = local_15();
        return {
          x: local.x + local.width * arg,
          y:
            local.y +
            local.height *
              local_582ec1c9(local_f06debfc_22 + 0.05, 0.97, arg_2),
          height: local.height * local_582ec1c9(0.5, 0.94, arg_2) * arg_3,
        };
      },
      land(arg, arg_2 = 1) {
        for (let local of arg.slice(1)) {
          local_9.until(local.beat).then(
            () => {
              let { x: local, y: local_2 } = local.at();
              local_17.thump(local, local_2, arg_2);
            },
            () => {},
          );
        }
      },
    };
    let local_19 = (arg) =>
      local_18.actors
        .slice(0, local_70e2cb1e_2 ? 1 : undefined)
        .map(
          ({ route: arg, alpha: arg_2, lagBeats: arg_3, isOnFloor: arg_4 }) => {
            let local = local_70e2cb1e_2
              ? fn_417a8828(
                  [
                    {
                      beat: 0,
                      at: () => local_18.floor(0.5, 0.7),
                    },
                  ],
                  0,
                )
              : fn_417a8828(arg, arg);
            let local_2 = !local_3.look().key && !local_70e2cb1e_2;
            let local_3 = (arg - arg_3) * Math.PI;
            let local_4 = local_2 ? Math.abs(Math.sin(local_3)) : 0;
            return {
              ...local,
              turn: local.turn + (local_2 ? Math.sin(local_3) * 0.06 : 0),
              squash: local_2
                ? [
                    local.squash[0] * (1.03 - local_4 * 0.04),
                    local.squash[1] * (0.95 + local_4 * 0.07),
                  ]
                : local.squash,
              alpha: arg_2,
              lag: arg_3 * local_9.secondsPerBeat * 1000,
              clip: local_70e2cb1e_2 || arg_4(arg) ? local_15() : undefined,
            };
          },
        );
    let local_20 = (arg) => {
      let local = local_15();
      local_6.style.translate = `${local.x + local.width - 44}px ${local.y + 8}px`;
      if (local_4) {
        local_4.draw(local, arg, local_13, local_19(arg));
      } else {
        Object.assign(local_2.style, {
          left: `${local.x}px`,
          top: `${local.y}px`,
          width: `${local.width}px`,
          height: `${local.height}px`,
        });
      }
    };
    local_9.onFrame((arg, arg_2) => {
      if (local_14 < 1) {
        local_14 = local_70e2cb1e_2
          ? 1
          : Math.min(1, local_14 + arg_2 / local_f06debfc_23);
      }
      local_20(arg);
    });
    local_9.onHold((arg) => {
      if (arg) {
        return local_3.pause();
      }
      return local_3.play(local_9.second());
    });
    try {
      arg_5.open(local_18);
      await Promise.all([local_3.ready(), local_4.ready()]);
      if (local_2.aborted) {
        throw local_2.reason;
      }
      local_9.start();
      await arg_5.play(local_18);
    } catch (error) {
      if (!local_2.aborted) {
        console.error(error);
      }
    }
    local.abort();
    let local_21 = local_9.beat();
    local_4.close(0.4);
    local_3.pause();
    local_5.dataset.leaving = "";
    local_10.remove();
    delete local_3.dataset.neDf;
    delete local_3.dataset.neDfStyle;
    let local_22 = performance.now();
    let local_23 = {
      ...local_13,
    };
    let local_24 = local_14;
    let local_25 = local_18.actors.map((arg) => arg.alpha);
    let local_26 = (arg) => {
      let local = local_70e2cb1e_2
        ? 1
        : Math.min(1, Math.max(0, arg - local_22) / local_f06debfc_24);
      let local_2 = 1 - local_2863acd8(local);
      local_14 = local_24 * local_2;
      local_13.fold = local_23.fold * local_2;
      local_13.split = local > 0.4 ? 1 : local_23.split;
      local_13.energy = local_23.energy * local_2;
      local_18.actors.forEach(
        (arg, arg_2) => (arg.alpha = local_25[arg_2] * local_2),
      );
      local_20(local_21);
      if (local < 1) {
        return void requestAnimationFrame(local_26);
      }
      local_7();
      local_5
        .animate(
          [
            {
              opacity: 1,
            },
            {
              opacity: 0,
            },
          ],
          {
            duration: local_f06debfc_25,
            fill: "forwards",
          },
        )
        .finished.finally(() => {
          local_4?.dispose();
          local_5.remove();
        });
    };
    if (document.hidden) {
      local_7();
      local_4?.dispose();
      local_5.remove();
    } else {
      requestAnimationFrame(local_26);
    }
    fn_31ee8fe6();
  };
  return () => void local_5();
}
const local_f06debfc_26 = 900;
const local_e11991f7 = location.pathname.split("/")[1]?.toLowerCase() ?? "";
const local_fa292e17 = local_79ef6632[local_e11991f7];
function fn_7b5fc48c(arg) {
  let local = new AbortController();
  fn_d9136e5a(local_c715b8ca, local.signal);
  fn_9c72c1f8(() => {
    local.abort();
    arg();
  });
}
if (local_fa292e17) {
  let local = fn_b542bc9b(local_fa292e17);
  let local_2 = () => setTimeout(() => fn_7b5fc48c(local), local_f06debfc_26);
  if (document.readyState === "complete") {
    local_2();
  } else {
    addEventListener("load", local_2, {
      once: true,
    });
  }
}
