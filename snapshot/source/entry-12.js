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
const local_f06debfc = 3;
const local_f06debfc_2 = 0.7;
const local_f06debfc_3 = 0.82;
function fn_567ff739() {
  return Float32Array.from(
    {
      length: 4097,
    },
    (arg, arg_2) => {
      let local = ((arg_2 / 4096) * 2 - 1) * local_f06debfc;
      let local_2 = Math.max(0, Math.abs(local) - local_f06debfc_2);
      if (local_2) {
        return (
          Math.sign(local) *
          (local_f06debfc_2 +
            (local_f06debfc_3 - local_f06debfc_2) *
              Math.tanh(local_2 / (local_f06debfc_3 - local_f06debfc_2)))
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
  local_2.gain.value = 1 / local_f06debfc;
  local_2.connect(local_3).connect(local.destination);
  return {
    ctx: local,
    master: local_2,
  };
}
const local_497375be = (arg) =>
  Math.min(1, Math.max(-1, (arg / innerWidth) * 2 - 1)) * 0.7;
const local_f06debfc_4 = 0.032;
const local_f06debfc_5 = 0.1;
function fn_026216de(arg) {
  let local = arg.getChannelData(0);
  let local_2 = local.reduce((arg, arg_2) => Math.max(arg, Math.abs(arg_2)), 0);
  return Math.max(
    0,
    local.findIndex((arg) => Math.abs(arg) > local_2 * local_f06debfc_5) /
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
function fn_cef85ead(arg) {
  arg.load();
  fn_2cb14dec(() => void arg.open());
  return () => {
    if (!navigator.userActivation?.hasBeenActive) {
      return true;
    }
    arg.open();
    return false;
  };
}
function fn_d43f9d11(arg) {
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
        signal: arg_2,
        gain: arg_3 = 1,
        pan: arg_4 = 0,
        panTo: arg_5,
        rate: arg_6 = 1,
        isExact: arg_7 = false,
        delay: arg_8 = 0,
        length: arg_9,
        fade: arg_10 = 0.08,
      } = {},
    ) {
      let local = local_2.get(local_5(arg));
      if (arg_2?.aborted || !local_4 || !local) {
        return 0;
      }
      let { ctx: local_2, master: local_3 } = local_4;
      let local_4 = local_2.outputLatency
        ? Math.max(0, local_f06debfc_4 - local_2.outputLatency)
        : 0;
      let local_5 = local_2.currentTime + arg_8 + local_4;
      let local_6 = local_2.createBufferSource();
      local_6.buffer = local.buffer;
      local_6.playbackRate.value =
        arg_6 * (arg_7 ? 1 : 1 + local_22de8a7f(0.04));
      let local_7 = local_2.createGain();
      let local_8 = arg_3 * 10 ** (local_22de8a7f(1.5) / 20);
      local_7.gain.value = local_8;
      let local_9 = local_2.createStereoPanner();
      local_9.pan.setValueAtTime(arg_4, local_5);
      let local_10 = Math.min(
        arg_9 ?? Infinity,
        (local.buffer.duration - local.attack) / local_6.playbackRate.value,
      );
      if (arg_5 !== undefined) {
        local_9.pan.linearRampToValueAtTime(arg_5, local_5 + local_10);
      }
      if (arg_9 !== undefined) {
        local_7.gain.setValueAtTime(
          local_8,
          Math.max(local_5, local_5 + local_10 - arg_10),
        );
        local_7.gain.linearRampToValueAtTime(0, local_5 + local_10);
      }
      local_6.connect(local_7).connect(local_9).connect(local_3);
      local_6.start(local_5, local.attack);
      local_6.stop(local_5 + local_10);
      if (arg_2) {
        let local = () => local_6.stop();
        arg_2.addEventListener("abort", local, {
          once: true,
        });
        local_6.onended = () => arg_2.removeEventListener("abort", local);
      }
      return local_10;
    },
  };
}
const local_58ab0f9a = document.documentElement.hasAttribute("data-ne-mobile");
const local_ff72809e = local_58ab0f9a
  ? 'main > :has(img[class*="croppedBanner"])'
  : ".channel-root__player";
const local_f78dbe06 = ".ne-tl-ui";
const local_f06debfc_6 = 500;
const local_f06debfc_7 = 1400;
const local_70e2cb1e = matchMedia("(prefers-reduced-motion: reduce)").matches;
const local_0bf0d85a = (arg, arg_2) => arg + Math.random() * (arg_2 - arg);
function fn_aafbb7fc(arg) {
  let local = new Image();
  local.src = arg;
  local.decode().catch(() => {});
  return local;
}
function fn_2ee2ec59(arg, arg_2, arg_3) {
  return (arg, arg_2, arg_3) => {
    if (arg_3()) {
      return;
    }
    arg.hit(arg_2, {
      delay: Math.max(0, arg - 0.4),
      length: 0.4,
      fade: 0.1,
      pan: local_497375be(arg_2),
      panTo: local_497375be(arg_3),
    });
  };
}
function fn_182bc9e4(arg) {
  let local = () => (document.fullscreenElement ?? document.body).append(arg);
  local();
  document.addEventListener("fullscreenchange", local);
}
const local_e5e0c35f = () =>
  document.querySelector(
    document.documentElement.dataset.neTl === "watch"
      ? local_f78dbe06
      : local_ff72809e,
  );
function fn_b20032e2({
  pick: arg,
  onAim: arg_2,
  onThrow: arg_3,
  step: arg_4,
  onRetarget: arg_5,
}) {
  let local = document.createElement("div");
  local.className = "ne-throw-field";
  let local_2 = document.createElement("canvas");
  local_2.className = "ne-throw-air";
  fn_182bc9e4(local_2);
  let local_3 = local_2.getContext("2d");
  let local_4 = () => {
    let local = Math.min(devicePixelRatio, 2);
    local_2.width = Math.round(innerWidth * local);
    local_2.height = Math.round(innerHeight * local);
    local_3.setTransform(local, 0, 0, local, 0, 0);
  };
  local_4();
  addEventListener("resize", local_4);
  let local_5 = () => local.getBoundingClientRect();
  let local_6 = ({ u: arg, v: arg_2 }) => {
    let {
      left: local,
      top: local_2,
      width: local_3,
      height: local_4,
    } = local_5();
    return {
      x: local + arg * local_3,
      y: local_2 + arg_2 * local_4,
    };
  };
  let local_7 = (arg, arg_2) => {
    let {
      left: local,
      top: local_2,
      width: local_3,
      height: local_4,
    } = local_5();
    return {
      u: (arg - local) / local_3,
      v: (arg_2 - local_2) / local_4,
    };
  };
  let local_8 = () => Math.min(56, innerWidth * 0.12);
  let local_9 = () => {
    let local = local_e5e0c35f();
    if (!local || local === local.parentElement) {
      return;
    }
    if (getComputedStyle(local).position === "static") {
      local.style.position = "relative";
    }
    let local_2 = local.isConnected;
    local.prepend(local);
    if (local_2) {
      arg_5?.();
    }
  };
  local_9();
  setInterval(local_9, local_f06debfc_6);
  let local_10 = [];
  let local_11 = 0;
  let local_12 = 0;
  let local_13 = (arg) => {
    let local = Math.min(0.05, (arg - local_12) / 1000);
    local_12 = arg;
    local_3.clearRect(0, 0, innerWidth, innerHeight);
    for (let local = local_10.length - 1; local >= 0; local--) {
      let local = local_10[local];
      let local_2 = Math.min(1, (arg - local.start) / local.duration);
      if (local_2 >= 1) {
        local_10.splice(local, 1);
        local.projectile.land(local.at, local.spin);
        continue;
      }
      let { x: local_3, y: local_4 } = local_6(local.at);
      let local_5 = local.sx + (local_3 - local.sx) * local_2;
      let local_6 =
        local.sy +
        (local_4 - local.sy) * local_2 -
        local.arc * 4 * local_2 * (1 - local_2);
      local.projectile.draw(
        local_3,
        local_5,
        local_6,
        local.size + (local.startSize - local.size) * (1 - local_2) ** 1.6,
        local.spin * local_2,
      );
    }
    let local_2 = arg_4?.(local) ?? false;
    local_11 = local_10.length || local_2 ? requestAnimationFrame(local_13) : 0;
  };
  let local_14 = () => {
    if (local_11) {
      return;
    }
    local_12 = performance.now();
    local_11 = requestAnimationFrame(local_13);
  };
  let local_15 = (arg, arg_2) => {
    let local = Math.random() < 0.5;
    let { x: local_2 } = local_6(arg);
    let local_3 =
      local_2 + (local ? -1 : 1) * local_0bf0d85a(0.15, 0.45) * innerWidth;
    let local_4 = local_70e2cb1e ? 260 : local_0bf0d85a(520, 660);
    local_10.push({
      projectile: arg_2,
      sx: local_3,
      sy: innerHeight + 90,
      at: arg,
      arc: local_0bf0d85a(0.22, 0.34) * innerHeight,
      start: performance.now(),
      duration: local_4,
      spin: (local ? 1 : -1) * local_0bf0d85a(4, 9),
      size: local_8(),
      startSize: local_8() * 3.2,
    });
    arg_3?.(local_4 / 1000, local_3, local_2);
    local_14();
  };
  let local_16 = arg_2 ?? ((arg) => arg && local_15(arg, arg()));
  local.addEventListener("pointerdown", (arg) => {
    arg.preventDefault();
    local_16(local_7(arg.clientX, arg.clientY));
  });
  let local_17 = new IntersectionObserver(
    ([arg]) => {
      if (!arg?.isIntersecting || !local.offsetWidth) {
        return;
      }
      local_17.disconnect();
      local_16({
        u: local_0bf0d85a(0.55, 0.75),
        v: local_0bf0d85a(0.3, 0.6),
      });
    },
    {
      threshold: 0.5,
    },
  );
  local_17.observe(local);
  return {
    field: local,
    air: local_3,
    box: local_5,
    toScreen: local_6,
    toSpot: local_7,
    size: local_8,
    wake: local_14,
  };
}
function fn_4fd19f2d(arg) {
  let local = () => setTimeout(arg, local_f06debfc_7);
  if (document.readyState === "complete") {
    local();
  } else {
    addEventListener("load", local, {
      once: true,
    });
  }
}
function fn_31ee8fe6() {
  window.dispatchEvent(new CustomEvent("ne:yatz"));
}
const local_1d37ad17 = "./assets/boom.mp3";
const local_8903a308 = "./assets/burst-1.mp3";
const local_bf12ee6f = "./assets/burst-2.mp3";
const local_67a80168 = "./assets/clink-1.mp3";
const local_bf8295ed = "./assets/clink-2.mp3";
const local_434f4be9 = "./assets/flash.mp3";
const local_ddb2a24c = "./assets/shot-1.mp3";
const local_d147b80b = "./assets/shot-2.mp3";
const local_5bf841ee = "./assets/shot-3.mp3";
const local_97b2327e = "./assets/throw-1.mp3";
const local_5af2bb08 = "./assets/throw-2.mp3";
const local_965eb012 = fn_d43f9d11({
  boom: local_1d37ad17,
  burst1: local_8903a308,
  burst2: local_bf12ee6f,
  clink1: local_67a80168,
  clink2: local_bf8295ed,
  flash: local_434f4be9,
  shot1: local_ddb2a24c,
  shot2: local_d147b80b,
  shot3: local_5bf841ee,
  throw1: local_97b2327e,
  throw2: local_5af2bb08,
});
const local_d95e5548 = fn_cef85ead(local_965eb012);
const local_1012aebd = [
  {
    sample: "shot1",
    shots: [0],
  },
  {
    sample: "shot2",
    shots: [0],
  },
  {
    sample: "shot3",
    shots: [0],
  },
  {
    sample: "burst1",
    shots: [0, 0.3, 0.6],
  },
  {
    sample: "burst2",
    shots: [0, 0.1, 0.3],
  },
];
const local_dcad70f6 = fn_2ee2ec59(
  local_965eb012,
  ["throw1", "throw2"],
  local_d95e5548,
);
function fn_de1aae0b(arg) {
  if (local_d95e5548()) {
    return;
  }
  local_965eb012.hit(["clink1", "clink2"], {
    pan: local_497375be(arg),
    gain: 0.7,
  });
}
function fn_12c3fdd2(arg, arg_2) {
  if (local_d95e5548()) {
    return;
  }
  local_965eb012.hit([arg.sample], {
    pan: local_497375be(arg_2),
    gain: 0.6,
    isExact: true,
  });
}
function fn_22fc63b6(arg) {
  if (local_d95e5548()) {
    return;
  }
  local_965eb012.hit(["boom"], {
    pan: local_497375be(arg),
    gain: 0.8,
  });
}
function fn_28ef1f3f() {
  if (local_d95e5548()) {
    return;
  }
  local_965eb012.hit(["flash"], {
    gain: 1.3,
    isExact: true,
  });
}
const local_ff9dc2cc = "./assets/decoy.webp";
const local_c2b5adfc = "./assets/flashbang.webp";
const local_eeb70029 = [3.2, 2.4, 1.6, 1, 0.5, 0];
const local_c503e910 = local_eeb70029[0];
const local_281a137e = ({ p: arg, v: arg_2, g: arg_3 }, arg_4) => ({
  x: arg.x + arg_2.x * arg_4,
  y: arg.y + arg_2.y * arg_4 - (arg_3 * arg_4 * arg_4) / 2,
  z: arg.z + arg_2.z * arg_4,
});
const local_414ec274 = (arg, arg_2, arg_3 = 0) =>
  Math.round((arg - arg_3) / arg_2) * arg_2 + arg_3;
const local_15ed8d1c = (arg) => 1 - (1 - arg) ** 3;
function fn_c49e385f({
  from: arg,
  to: arg_2,
  height: arg_3,
  flight: arg_4,
  spin: arg_5,
  top: arg_6,
}) {
  let local = 0.8 * arg_3;
  let local_2 = arg_2.y - local;
  let local_3 = (0.4 * local) / (arg.y - local_2);
  let local_4 = {
    x: ((arg.x - arg_2.x) * local_3) / local,
    y: -0.4,
    z: local_3,
  };
  let local_5 = ({ y: arg, z: arg_2 }) => local_2 - (local * arg) / arg_2;
  let local_6 = (arg) => ({
    g: arg,
    start: 0,
    end: arg_4,
    p: local_4,
    v: {
      x: -local_4.x / arg_4,
      y: -0.6 / arg_4 + (arg * arg_4) / 2,
      z: (1 - local_3) / arg_4,
    },
    isSkid: false,
    roll: 0,
    pitch: 0,
    rollRate: arg_5 * 0.25,
    pitchRate: arg_5,
  });
  let local_7 = (arg) =>
    Array.from(
      {
        length: 24,
      },
      (arg, arg_2) => local_5(local_281a137e(arg, (arg_2 / 24) * arg_4)),
    ).every((arg) => arg >= arg_6);
  let local_8 = [local_eeb70029.map(local_6).find(local_7) ?? local_6(0)];
  for (let local = 1; local <= 3; local++) {
    let local = local_8.at(-1);
    let local_2 = local.end - local.start;
    let local_3 = local_281a137e(local, local_2);
    let local_4 = local.v.y - local.g * local_2;
    let local_5 = local.roll + local.rollRate * local_2;
    let local_6 = local.pitch + local.pitchRate * local_2;
    let local_7 = local > 2;
    let local_8 = local_7 ? 0 : -local_4 * 0.3;
    let local_9 = {
      x: local.v.x * 0.2,
      y: local_8,
      z: local.v.z * 0.2,
    };
    let local_10 = Math.hypot(local_9.x, local_9.z);
    let local_11 = local_7 ? local_10 / 2.5 : (2 * local_8) / local_c503e910;
    local_8.push({
      g: local_c503e910,
      start: local.end,
      end: local.end + local_11,
      p: {
        ...local_3,
        y: -1,
      },
      v: local_9,
      isSkid: local_7,
      roll: local_5,
      pitch: local_6,
      rollRate: -local.rollRate * 0.5,
      pitchRate: -local.pitchRate * 0.5,
    });
  }
  let local_9 = ({ x: arg, y: arg_2, z: arg_3 }, arg_4, arg_5) => ({
    x: arg_2.x + (local * arg) / arg_3,
    y: local_5({
      x: arg,
      y: arg_2,
      z: arg_3,
    }),
    scale: Math.min(2.2, 1 / arg_3),
    roll: arg_4,
    pitch: arg_5,
  });
  let local_10 = local_8.at(-1).end;
  return {
    hitsAt: arg_4,
    restsAt: local_10,
    at(arg) {
      let local = local_8.find((arg) => arg < arg.end) ?? local_8.at(-1);
      let local_2 = Math.min(
        Math.max(0, arg - local.start),
        local.end - local.start,
      );
      if (!local.isSkid) {
        return local_9(
          local_281a137e(local, local_2),
          local.roll + local.rollRate * local_2,
          local.pitch + local.pitchRate * local_2,
        );
      }
      let local_3 = Math.hypot(local.v.x, local.v.z) || 1;
      let local_4 = local_3 * local_2 - (2.5 * local_2 * local_2) / 2;
      let local_5 = local_15ed8d1c(local_2 / (local.end - local.start || 1));
      let local_6 =
        local.roll +
        (local_414ec274(local.roll, Math.PI, Math.PI / 2) - local.roll) *
          local_5;
      let local_7 =
        local.pitch +
        (local_414ec274(local.pitch, 2 * Math.PI) - local.pitch) * local_5;
      return local_9(
        {
          x: local.p.x + (local.v.x / local_3) * local_4,
          y: -1,
          z: local.p.z + (local.v.z / local_3) * local_4,
        },
        local_6,
        local_7,
      );
    },
  };
}
const local_f06debfc_8 = 1.65;
const local_15213d5c = [0.7, 0.9];
const local_f06debfc_9 = 0.35;
const local_f06debfc_10 = 4.5;
const local_f06debfc_11 = 12;
const local_f06debfc_12 = 3;
const local_f06debfc_13 = 460;
const local_f06debfc_14 = 3400;
const local_2108ec1c = [
  {
    opacity: 1,
    offset: 0,
  },
  {
    opacity: 1,
    offset: 1150 / local_f06debfc_14,
    easing: "cubic-bezier(0.3, 0, 0.6, 1)",
  },
  {
    opacity: 0.5,
    offset: 1900 / local_f06debfc_14,
  },
  {
    opacity: 0.15,
    offset: 2750 / local_f06debfc_14,
  },
  {
    opacity: 0,
    offset: 1,
  },
];
const local_babe95b0 = [
  {
    opacity: 1,
    offset: 0,
  },
  {
    opacity: 1,
    offset: 1150 / local_f06debfc_14,
    easing: "ease-in-out",
  },
  {
    opacity: 0,
    offset: 1,
  },
];
const local_f06debfc_15 = 1.5;
function fn_c0fe0644(arg) {
  arg.replaceChildren();
  for (let local of document.querySelectorAll("video")) {
    let {
      left: local,
      top: local_2,
      width: local_3,
      height: local_4,
    } = local.getBoundingClientRect();
    if (!local.videoWidth || !local_3 || !local_4) {
      continue;
    }
    let local_5 = document.createElement("canvas");
    local_5.width = local.videoWidth;
    local_5.height = local.videoHeight;
    local_5.getContext("2d").drawImage(local, 0, 0);
    local_5.style.cssText = `left:${local}px;top:${local_2}px;width:${local_3}px;height:${local_4}px;object-fit:${getComputedStyle(local).objectFit}`;
    arg.append(local_5);
  }
}
function fn_4a35a176() {
  let local = {
    flash: fn_aafbb7fc(local_c2b5adfc),
    decoy: fn_aafbb7fc(local_ff9dc2cc),
  };
  let local_2 = document.createElement("div");
  local_2.className = "ne-sn-blind";
  local_2.hidden = true;
  local_2.innerHTML =
    '<div class="ne-sn-wash"></div><div class="ne-sn-after"></div><div class="ne-sn-white"></div>';
  let [local_3, local_4, local_5] = local_2.children;
  fn_182bc9e4(local_2);
  let local_6 = [];
  let local_7 = false;
  let local_8 = (arg) => local_19() * local_f06debfc_15 * arg;
  let local_9 = (
    arg,
    { x: arg_2, y: arg_3, scale: arg_4, roll: arg_5, pitch: arg_6 },
  ) => {
    let local = local[arg];
    if (!local.naturalWidth) {
      return;
    }
    let local_2 = local_8(arg_4);
    let local_3 = (local_2 * local.naturalWidth) / local.naturalHeight;
    let local_4 = Math.cos(arg_6);
    local_16.save();
    local_16.translate(arg_2, arg_3);
    local_16.rotate(arg_5);
    local_16.scale(
      1,
      Math.sign(local_4 || 1) * Math.max(Math.abs(local_4), local_3 / local_2),
    );
    local_16.drawImage(local, -local_3 / 2, -local_2 / 2, local_3, local_2);
    local_16.restore();
  };
  let local_10 = () => {
    fn_28ef1f3f();
    fn_c0fe0644(local_4);
    local_2.hidden = false;
    for (let local of local_2.children) {
      for (let local of local.getAnimations()) {
        local.cancel();
      }
    }
    local_5.animate(local_2108ec1c, {
      duration: local_f06debfc_14,
    });
    local_3.animate(local_babe95b0, {
      duration: local_f06debfc_14,
    });
    local_4
      .animate(local_babe95b0, {
        duration: local_f06debfc_14,
      })
      .finished.then(
        () => (local_2.hidden = true),
        () => {},
      );
  };
  let local_11 = (arg, arg_2) => {
    let local = document.createElement("div");
    local.className = "ne-sn-nade";
    local.innerHTML = `<img src="${local_ff9dc2cc}" alt="" draggable="false"><div class="ne-sn-fire"></div>`;
    local.style.setProperty("--ne-sn-tall", `${local_8(arg_2.scale)}px`);
    local.style.left = `${arg.u * 100}%`;
    local.style.top = `${arg.v * 100}%`;
    let [local_2, local_3] = local.children;
    local_2.style.rotate = `${arg_2.roll}rad`;
    local_15.append(local);
    let local_4 = () => local.getBoundingClientRect().x;
    let local_5 = (arg, arg_2) =>
      setTimeout(() => local.isConnected && arg_2(), arg * 1000);
    let local_6 = () => {
      local_3.style.backgroundPositionX = `${(local_f06debfc_12 / (local_f06debfc_11 - 1)) * 100}%`;
      local_3.animate(
        {
          opacity: [1, 0],
          scale: [0.5, 0.7],
        },
        {
          duration: 90,
        },
      );
      local_2.animate(
        {
          scale: [1.1, 1],
        },
        {
          duration: 110,
          easing: "ease-out",
        },
      );
    };
    let local_7 = local_f06debfc_9;
    while (local_7 < local_f06debfc_9 + local_f06debfc_10) {
      let local =
        local_1012aebd[Math.floor(Math.random() * local_1012aebd.length)];
      local_5(local_7, () => fn_12c3fdd2(local, local_4()));
      for (let local of local.shots) {
        local_5(local_7 + local, local_6);
      }
      local_7 += local.shots.at(-1) + local_0bf0d85a(0.5, 1);
    }
    local_5(local_7, () => {
      fn_22fc63b6(local_4());
      local_2.remove();
      local_3
        .animate(
          {
            opacity: [1, 1],
            scale: [1.6, 1.9],
            backgroundPositionX: ["0%", "100%"],
          },
          {
            duration: local_f06debfc_13,
            easing: `steps(${local_f06debfc_11}, jump-none)`,
          },
        )
        .finished.then(() => local.remove());
    });
  };
  let local_12 = (arg, arg_2) => {
    let local = local_17(arg_2);
    let local_2 = {
      x: innerWidth * local_0bf0d85a(0.55, 0.68),
      y: innerHeight + 60,
    };
    let local_3 = local_0bf0d85a(...local_15213d5c);
    let local_4 = fn_c49e385f({
      from: local_2,
      to: local,
      height: innerHeight,
      flight: local_3,
      spin: local_0bf0d85a(9, 14),
      top: innerHeight * 0.06,
    });
    local_6.push({
      kind: arg,
      path: local_4,
      t: 0,
      hasHit: false,
    });
    local_dcad70f6(local_3, local_2.x, local.x);
    local_20();
  };
  let local_13 = (arg) => {
    for (let local = local_6.length - 1; local >= 0; local--) {
      let local = local_6[local];
      local.t += arg;
      let local_2 = local.path.at(local.t);
      if (!local.hasHit && local.t >= local.path.hitsAt) {
        local.hasHit = true;
        fn_de1aae0b(local_2.x);
      }
      if (local.kind === "flash" && local.t >= local_f06debfc_8) {
        local_6.splice(local, 1);
        local_10();
        continue;
      }
      if (local.kind === "decoy" && local.t >= local.path.restsAt) {
        local_6.splice(local, 1);
        local_11(local_18(local_2.x, local_2.y), local_2);
        continue;
      }
      local_9(local.kind, local_2);
    }
    return local_6.length > 0;
  };
  let local_14 = (arg) => {
    local_12(local_7 && Math.random() < 0.5 ? "decoy" : "flash", arg);
    local_7 = true;
  };
  let {
    field: local_15,
    air: local_16,
    toScreen: local_17,
    toSpot: local_18,
    size: local_19,
    wake: local_20,
  } = fn_b20032e2({
    onAim: local_14,
    step: local_13,
  });
  local_15.addEventListener("pointerdown", fn_31ee8fe6);
}
fn_4fd19f2d(fn_4a35a176);
