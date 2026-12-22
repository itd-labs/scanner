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
function fn_31ee8fe6() {
  window.dispatchEvent(new CustomEvent("ne:yatz"));
}
const local_22d871d0 = "./assets/drop.webp";
const local_45944ca2 = "./assets/splat1.webp";
const local_f0205dc2 = "./assets/splat2.webp";
const local_2296795f = "./assets/splat3.webp";
const local_4e95b404 = "./assets/tomato.webp";
const local_0bf0d85a = (arg, arg_2) => arg + Math.random() * (arg_2 - arg);
function fn_aafbb7fc(arg) {
  let local = new Image();
  local.src = arg;
  local.decode().catch(() => {});
  return local;
}
const local_d95e5548 = fn_aafbb7fc(local_4e95b404);
const local_d95e5548_2 = fn_aafbb7fc(local_22d871d0);
const local_18e610ec = [local_45944ca2, local_f0205dc2, local_2296795f].map(
  fn_aafbb7fc,
);
const local_f06debfc = 5;
function fn_b9d41d64(arg, arg_2, arg_3, arg_4, arg_5, arg_6 = 0) {
  if (!arg_2.naturalWidth) {
    return;
  }
  arg.save();
  arg.translate(arg_3, arg_4);
  arg.rotate(arg_6);
  arg.drawImage(arg_2, -arg_5 / 2, -arg_5 / 2, arg_5, arg_5);
  arg.restore();
}
function fn_d7ba049b(arg, arg_2, arg_3, arg_4, arg_5) {
  fn_b9d41d64(arg, local_d95e5548, arg_2, arg_3, arg_4, arg_5);
}
function fn_60d502bc(arg, arg_2, arg_3, arg_4) {
  fn_b9d41d64(arg, local_d95e5548_2, arg_2, arg_3, arg_4 * 2);
}
function fn_f5336f8d(arg, arg_2, arg_3, arg_4) {
  fn_b9d41d64(
    arg,
    local_18e610ec[Math.floor(Math.random() * local_18e610ec.length)],
    arg_2,
    arg_3,
    arg_4 * local_f06debfc,
    local_0bf0d85a(0, Math.PI * 2),
  );
  return Array.from(
    {
      length: Math.round(local_0bf0d85a(1, 4)),
    },
    () => ({
      x: arg_2 + local_0bf0d85a(-0.6, 0.6) * arg_4,
      y: arg_3 + arg_4 * local_0bf0d85a(0.3, 0.6),
      r: arg_4 * local_0bf0d85a(0.07, 0.13),
      speed: local_0bf0d85a(6, 15),
      left: local_0bf0d85a(3, 7),
    }),
  );
}
function fn_4a194579(arg, arg_2, arg_3) {
  arg_2.left -= arg_3;
  if (arg_2.left <= 0 || arg_2.r < 0.6) {
    return false;
  }
  let local = Math.max(1, Math.ceil(arg_2.speed * arg_3));
  for (let local = 0; local < local; local++) {
    arg_2.y += (arg_2.speed * arg_3) / local;
    arg_2.x += local_0bf0d85a(-0.15, 0.15);
    fn_60d502bc(arg, arg_2.x, arg_2.y, arg_2.r);
  }
  arg_2.speed *= 1 - 0.12 * arg_3;
  arg_2.r *= 1 - 0.05 * arg_3;
  return true;
}
function fn_9cf3a181(arg, arg_2, arg_3) {
  return Array.from(
    {
      length: Math.round(local_0bf0d85a(16, 26)),
    },
    () => {
      let local = local_0bf0d85a(0, Math.PI * 2);
      let local_2 = local_0bf0d85a(180, 620) * arg_3;
      return {
        x: arg,
        y: arg_2,
        vx: Math.cos(local) * local_2,
        vy: Math.sin(local) * local_2 - local_0bf0d85a(80, 260) * arg_3,
        r: local_0bf0d85a(2, 6.5) * arg_3,
        life: local_0bf0d85a(0.35, 0.8),
      };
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
function fn_7713826c() {
  let local = navigator.audioSession;
  if (local) {
    local.type = "playback";
  }
  return new AudioContext();
}
const local_f06debfc_2 = 3;
const local_f06debfc_3 = 0.7;
const local_f06debfc_4 = 0.82;
function fn_567ff739() {
  return Float32Array.from(
    {
      length: 4097,
    },
    (arg, arg_2) => {
      let local = ((arg_2 / 4096) * 2 - 1) * local_f06debfc_2;
      let local_2 = Math.max(0, Math.abs(local) - local_f06debfc_3);
      if (local_2) {
        return (
          Math.sign(local) *
          (local_f06debfc_3 +
            (local_f06debfc_4 - local_f06debfc_3) *
              Math.tanh(local_2 / (local_f06debfc_4 - local_f06debfc_3)))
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
  local_2.gain.value = 1 / local_f06debfc_2;
  local_2.connect(local_3).connect(local.destination);
  return {
    ctx: local,
    master: local_2,
  };
}
const local_497375be = (arg) =>
  Math.min(1, Math.max(-1, (arg / innerWidth) * 2 - 1)) * 0.7;
const local_f06debfc_5 = 0.032;
const local_f06debfc_6 = 0.1;
function fn_026216de(arg) {
  let local = arg.getChannelData(0);
  let local_2 = local.reduce((arg, arg_2) => Math.max(arg, Math.abs(arg_2)), 0);
  return Math.max(
    0,
    local.findIndex((arg) => Math.abs(arg) > local_2 * local_f06debfc_6) /
      arg.sampleRate -
      0.002,
  );
}
const local_22de8a7f = (arg) => (Math.random() * 2 - 1) * arg;
function fn_2cb14dec(arg) {
  let local = ["pointerdown", "pointerup", "keydown"];
  let local_2 = () => {
    if (navigator.userActivation && !navigator.userActivation.isActive) {
      return;
    }
    for (let local of local) {
      removeEventListener(local, local_2, true);
    }
    arg();
  };
  for (let local of local) {
    addEventListener(local, local_2, true);
  }
}
function fn_d84cad71(arg) {
  let local = new Map();
  let local_2 = new Map();
  let local_3 = new Map();
  let local_4;
  let local_5 = (arg) => {
    let local = arg.join();
    let local_2 = arg.filter((arg) => local_2.has(arg));
    let local_3 =
      local_2.length > 1
        ? local_2.filter((arg) => arg !== local_3.get(local))
        : local_2;
    let local_4 = local_3[Math.floor(Math.random() * local_3.length)];
    if (local_4) {
      local_3.set(local, local_4);
    }
    return local_4;
  };
  return {
    async load(arg = Object.keys(arg)) {
      for (let local of arg) {
        if (local.has(local)) {
          continue;
        }
        local.set(
          local,
          fn_5817bb11(arg[local]).then((arg) => {
            if (arg) {
              local_2.set(local, {
                buffer: arg,
                attack: fn_026216de(arg),
              });
            }
          }),
        );
      }
      await Promise.all(arg.map((arg) => local.get(arg)));
    },
    async open() {
      local_4 ??= fn_418a3bd4();
      if (local_4.ctx.state === "suspended") {
        await local_4.ctx.resume();
      }
    },
    hit(
      arg,
      {
        gain: arg_2 = 1,
        pan: arg_3 = 0,
        panTo: arg_4,
        rate: arg_5 = 1,
        isExact: arg_6 = false,
        delay: arg_7 = 0,
        length: arg_8,
        fade: arg_9 = 0.08,
      } = {},
    ) {
      let local = local_2.get(local_5(arg));
      if (!local_4 || !local) {
        return 0;
      }
      let { ctx: local_2, master: local_3 } = local_4;
      let local_4 = local_2.outputLatency
        ? Math.max(0, local_f06debfc_5 - local_2.outputLatency)
        : 0;
      let local_5 = local_2.currentTime + arg_7 + local_4;
      let local_6 = local_2.createBufferSource();
      local_6.buffer = local.buffer;
      local_6.playbackRate.value =
        arg_5 * (arg_6 ? 1 : 1 + local_22de8a7f(0.04));
      let local_7 = local_2.createGain();
      let local_8 = arg_2 * 10 ** (local_22de8a7f(1.5) / 20);
      local_7.gain.value = local_8;
      let local_9 = local_2.createStereoPanner();
      local_9.pan.setValueAtTime(arg_3, local_5);
      let local_10 = Math.min(
        arg_8 ?? Infinity,
        (local.buffer.duration - local.attack) / local_6.playbackRate.value,
      );
      if (arg_4 !== undefined) {
        local_9.pan.linearRampToValueAtTime(arg_4, local_5 + local_10);
      }
      if (arg_8 !== undefined) {
        local_7.gain.setValueAtTime(
          local_8,
          Math.max(local_5, local_5 + local_10 - arg_9),
        );
        local_7.gain.linearRampToValueAtTime(0, local_5 + local_10);
      }
      local_6.connect(local_7).connect(local_9).connect(local_3);
      local_6.start(local_5, local.attack);
      local_6.stop(local_5 + local_10);
      return local_10;
    },
  };
}
const local_58261441 = "./assets/anthem.mp3";
const local_90bf3530 = "./assets/flight-1.mp3";
const local_3761d407 = "./assets/flight-2.mp3";
const local_e0d92361 = "./assets/flight-3.mp3";
const local_3d806e2c = "./assets/juice-1.mp3";
const local_526e3e03 = "./assets/juice-2.mp3";
const local_8c30698e = "./assets/juice-3.mp3";
const local_8be94b38 = "./assets/splat-1.mp3";
const local_6506abf7 = "./assets/splat-2.mp3";
const local_62572e77 = "./assets/splat-3.mp3";
const local_140fa3ea = "./assets/splat-4.mp3";
const local_2ad403dc = "./assets/splat-5.mp3";
const local_965eb012 = fn_d84cad71({
  flight1: local_90bf3530,
  flight2: local_3761d407,
  flight3: local_e0d92361,
  juice1: local_3d806e2c,
  juice2: local_526e3e03,
  juice3: local_8c30698e,
  splat1: local_8be94b38,
  splat2: local_6506abf7,
  splat3: local_62572e77,
  splat4: local_140fa3ea,
  splat5: local_2ad403dc,
});
local_965eb012.load();
fn_2cb14dec(() => void local_965eb012.open());
const local_b26af9ee = Object.assign(new Audio(local_58261441), {
  volume: 0.5,
});
fn_2cb14dec(() => void local_b26af9ee.play().catch(() => {}));
document.addEventListener(
  "volumechange",
  (arg) => {
    let local = arg.target;
    if (
      local instanceof HTMLMediaElement &&
      local !== local_b26af9ee &&
      !local.muted &&
      local.volume > 0
    ) {
      local_b26af9ee.pause();
    }
  },
  true,
);
function fn_2511e2c1() {
  if (!navigator.userActivation?.hasBeenActive) {
    return true;
  }
  local_965eb012.open();
  return false;
}
function fn_ea4acf7d(arg, arg_2, arg_3) {
  if (fn_2511e2c1()) {
    return;
  }
  local_965eb012.hit(["flight1", "flight2", "flight3"], {
    delay: Math.max(0, arg - 0.4),
    length: 0.4,
    fade: 0.1,
    pan: local_497375be(arg_2),
    panTo: local_497375be(arg_3),
  });
}
function fn_3c1edce3(arg) {
  if (fn_2511e2c1()) {
    return;
  }
  let local = local_497375be(arg);
  local_965eb012.hit(["splat1", "splat2", "splat3", "splat4", "splat5"], {
    pan: local,
    gain: 0.8,
  });
  local_965eb012.hit(["juice1", "juice2", "juice3"], {
    pan: local,
    delay: 0.1 + Math.random() * 0.06,
    gain: 0.65,
  });
}
const local_62fe9279 = local_58ab0f9a
  ? local_ff8380b3.player
  : ".channel-root__player";
const local_f78dbe06 = ".ne-tl-ui";
const local_f06debfc_7 = 500;
const local_f06debfc_8 = 1400;
const local_70e2cb1e = matchMedia("(prefers-reduced-motion: reduce)").matches;
const local_0bf0d85a_2 = (arg, arg_2) => arg + Math.random() * (arg_2 - arg);
function fn_226a53d7(arg) {
  let local = document.createElement("canvas");
  local.className = arg;
  return local;
}
const local_e5e0c35f = () =>
  document.querySelector(
    document.documentElement.dataset.neTl === "watch"
      ? local_f78dbe06
      : local_62fe9279,
  );
function fn_fd9e63bf() {
  let local = document.createElement("div");
  local.className = "ne-kt-field";
  let local_2 = fn_226a53d7("ne-kt-stains");
  local.append(local_2);
  let local_3 = fn_226a53d7("ne-kt-air");
  let local_4 = () =>
    (document.fullscreenElement ?? document.body).append(local_3);
  local_4();
  document.addEventListener("fullscreenchange", local_4);
  let local_5 = local_2.getContext("2d");
  let local_6 = local_3.getContext("2d");
  let local_7 = () => {
    let local = Math.min(devicePixelRatio, 2);
    local_3.width = Math.round(innerWidth * local);
    local_3.height = Math.round(innerHeight * local);
    local_6.setTransform(local, 0, 0, local, 0, 0);
  };
  local_7();
  addEventListener("resize", local_7);
  let local_8 = () => {
    let local = Math.min(devicePixelRatio, 2);
    let local_2 = Math.round(local.offsetWidth * local);
    let local_3 = Math.round(local.offsetHeight * local);
    if (
      !local_2 ||
      !local_3 ||
      (local_2 === local_2.width && local_3 === local_2.height)
    ) {
      return;
    }
    let local_4 = document.createElement("canvas");
    local_4.width = local_2.width;
    local_4.height = local_2.height;
    local_4.getContext("2d").drawImage(local_2, 0, 0);
    let local_5 = !local_9;
    local_2.width = local_2;
    local_2.height = local_3;
    let local_6 = Math.min(local_2 / local_4.width, local_3 / local_4.height);
    if (!local_5) {
      local_5.drawImage(
        local_4,
        (local_2 - local_4.width * local_6) / 2,
        (local_3 - local_4.height * local_6) / 2,
        local_4.width * local_6,
        local_4.height * local_6,
      );
    }
    local_9 = true;
  };
  let local_9 = false;
  local_8();
  new ResizeObserver(local_8).observe(local);
  let local_10 = () => local.getBoundingClientRect();
  let local_11 = ({ u: arg, v: arg_2 }) => {
    let {
      left: local,
      top: local_2,
      width: local_3,
      height: local_4,
    } = local_10();
    return {
      x: local + arg * local_3,
      y: local_2 + arg_2 * local_4,
    };
  };
  let local_12 = ({ u: arg, v: arg_2 }) => ({
    x: arg * local_2.width,
    y: arg_2 * local_2.height,
    scale: local_2.width / local_10().width,
  });
  let local_13 = (arg, arg_2) => {
    let {
      left: local,
      top: local_2,
      width: local_3,
      height: local_4,
    } = local_10();
    return {
      u: (arg - local) / local_3,
      v: (arg_2 - local_2) / local_4,
    };
  };
  let local_14 = () => Math.min(56, innerWidth * 0.12);
  let local_15 = () =>
    local_0bf0d85a_2(32, 48) *
    Math.max(0.45, Math.min(1.2, local_10().width / 1000));
  let local_16 = [];
  let local_17 = [];
  let local_18 = [];
  let local_19 = () => {
    let local = local_e5e0c35f();
    if (!local || local === local.parentElement) {
      return;
    }
    if (getComputedStyle(local).position === "static") {
      local.style.position = "relative";
    }
    local.prepend(local);
    local_5.clearRect(0, 0, local_2.width, local_2.height);
    local_18 = [];
    local_9 = false;
    local_8();
  };
  local_19();
  setInterval(local_19, local_f06debfc_7);
  let local_20 = 0;
  let local_21 = 0;
  let local_22 = (arg) => {
    let local = local_12(arg.at);
    let local_2 = local_11(arg.at);
    local_18.push(
      ...fn_f5336f8d(local_5, local.x, local.y, local_15() * local.scale),
    );
    local_17.push(
      ...fn_9cf3a181(
        local_2.x,
        local_2.y,
        Math.max(0.6, local_10().width / 1200),
      ),
    );
    fn_3c1edce3(local_2.x);
  };
  let local_23 = (arg) => {
    let local = Math.min(0.05, (arg - local_21) / 1000);
    local_21 = arg;
    local_6.clearRect(0, 0, innerWidth, innerHeight);
    for (let local = local_16.length - 1; local >= 0; local--) {
      let local = local_16[local];
      let local_2 = Math.min(1, (arg - local.start) / local.duration);
      if (local_2 >= 1) {
        local_16.splice(local, 1);
        local_22(local);
        continue;
      }
      let { x: local_3, y: local_4 } = local_11(local.at);
      let local_5 = local.sx + (local_3 - local.sx) * local_2;
      let local_6 =
        local.sy +
        (local_4 - local.sy) * local_2 -
        local.arc * 4 * local_2 * (1 - local_2);
      fn_d7ba049b(
        local_6,
        local_5,
        local_6,
        local.size + (local.startSize - local.size) * (1 - local_2) ** 1.6,
        local.spin * local_2,
      );
    }
    for (let local = local_17.length - 1; local >= 0; local--) {
      let local = local_17[local];
      local.life -= local;
      local.vy += 1500 * local;
      local.x += local.vx * local;
      local.y += local.vy * local;
      if (local.life > 0) {
        fn_60d502bc(local_6, local.x, local.y, local.r);
        continue;
      }
      local_17.splice(local, 1);
      let local_2 = local_13(local.x, local.y);
      if (
        local_2.u >= 0 &&
        local_2.u <= 1 &&
        local_2.v >= 0 &&
        local_2.v <= 1
      ) {
        let local = local_12(local_2);
        fn_60d502bc(local_5, local.x, local.y, (local.r * local.scale) / 1.6);
      }
    }
    local_18 = local_18.filter((arg) => fn_4a194579(local_5, arg, local));
    local_20 =
      local_16.length || local_17.length || local_18.length
        ? requestAnimationFrame(local_23)
        : 0;
  };
  let local_24 = (arg) => {
    let local = Math.random() < 0.5;
    let { x: local_2 } = local_11(arg);
    let local_3 =
      local_2 + (local ? -1 : 1) * local_0bf0d85a_2(0.15, 0.45) * innerWidth;
    let local_4 = local_70e2cb1e ? 260 : local_0bf0d85a_2(520, 660);
    local_16.push({
      sx: local_3,
      sy: innerHeight + 90,
      at: arg,
      arc: local_0bf0d85a_2(0.22, 0.34) * innerHeight,
      start: performance.now(),
      duration: local_4,
      spin: (local ? 1 : -1) * local_0bf0d85a_2(4, 9),
      size: local_14(),
      startSize: local_14() * 3.2,
    });
    fn_ea4acf7d(local_4 / 1000, local_3, local_2);
    if (!local_20) {
      local_21 = performance.now();
      local_20 = requestAnimationFrame(local_23);
    }
  };
  local.addEventListener("pointerdown", (arg) => {
    arg.preventDefault();
    local_24(local_13(arg.clientX, arg.clientY));
    fn_31ee8fe6();
  });
  let local_25 = new IntersectionObserver(
    ([arg]) => {
      if (!arg?.isIntersecting || !local.offsetWidth) {
        return;
      }
      local_25.disconnect();
      local_24({
        u: local_0bf0d85a_2(0.55, 0.75),
        v: local_0bf0d85a_2(0.3, 0.6),
      });
    },
    {
      threshold: 0.5,
    },
  );
  local_25.observe(local);
}
const local_e67e0d80 = () => setTimeout(fn_fd9e63bf, local_f06debfc_8);
if (document.readyState === "complete") {
  local_e67e0d80();
} else {
  addEventListener("load", local_e67e0d80, {
    once: true,
  });
}
