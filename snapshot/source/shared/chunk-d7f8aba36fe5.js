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
const local_57e1df28 = "../assets/fire.mp3";
const local_b8fd4c4f = "../assets/flare.mp3";
const local_e33ccef2 = "../assets/plate.mp3";
const local_07ba09fa = "../assets/puff-1.mp3";
const local_cf04498b = "../assets/puff-2.mp3";
const local_6b7a475f = "../assets/puff-3.mp3";
const local_bbcd8a48 = "../assets/sizzle.mp3";
const local_75ee49f1 = "../assets/turn.mp3";
const local_f06debfc_6 = 0.22;
const local_f06debfc_7 = 0.16;
const local_af7580bb = fn_d43f9d11({
  flare: local_b8fd4c4f,
  plate: local_e33ccef2,
  puff1: local_07ba09fa,
  puff2: local_cf04498b,
  puff3: local_6b7a475f,
  turn: local_75ee49f1,
});
local_af7580bb.load();
const local_3138385a = (arg) =>
  Object.assign(new Audio(arg), {
    loop: true,
    volume: 0,
    preload: "auto",
  });
const local_d95e5548 = local_3138385a(local_bbcd8a48);
const local_d95e5548_2 = local_3138385a(local_57e1df28);
let local_9b12006c = false;
let local_9b12006c_2 = false;
const local_e45b8fe5 = () => {
  for (let local of [local_d95e5548, local_d95e5548_2]) {
    if (local_9b12006c && !local_9b12006c_2) {
      local.play().catch(() => {});
    } else {
      local.pause();
    }
  }
};
fn_2cb14dec(() => {
  local_9b12006c = true;
  local_af7580bb.open();
  local_e45b8fe5();
});
function symbol_001(arg) {
  local_9b12006c_2 = arg;
  local_e45b8fe5();
}
function symbol_002(arg, arg_2) {
  local_d95e5548_2.volume = local_f06debfc_7 * Math.min(1, arg);
  local_d95e5548.volume = local_f06debfc_6 * Math.min(1, arg_2);
}
const local_0fb551ba = (arg, arg_2, arg_3) => {
  if (local_9b12006c && !local_9b12006c_2) {
    local_af7580bb.hit(arg, {
      pan: local_497375be(arg_2),
      gain: arg_3,
    });
  }
};
var symbol_003 = (arg) => local_0fb551ba(["puff1", "puff2", "puff3"], arg, 0.5);
var symbol_004 = (arg) => local_0fb551ba(["flare"], arg, 0.4);
var symbol_005 = (arg) => local_0fb551ba(["turn"], arg, 0.35);
var symbol_006 = (arg) => local_0fb551ba(["plate"], arg, 0.6);
function symbol_007(arg, arg_2, arg_3 = "") {
  let local = document.createElement(arg);
  local.className = arg_2;
  local.textContent = arg_3;
  return local;
}
function symbol_008(arg, arg_2) {
  let local = symbol_007("img", arg_2);
  local.src = arg;
  local.alt = "";
  local.draggable = false;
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
};
