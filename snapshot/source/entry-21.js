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
        ? Math.max(0, local_f06debfc_4 - local_2.outputLatency)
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
function fn_31ee8fe6() {
  window.dispatchEvent(new CustomEvent("ne:yatz"));
}
const local_40260d9f = "./assets/bite-hole.webp";
const local_de5322e9 = "./assets/bite-rim.webp";
function fn_ce75a53b(arg) {
  let local = document.createElement("canvas");
  let local_2 = local.getContext("2d", {
    willReadFrequently: true,
  });
  let local_3 = new Image();
  local_3.src = arg;
  let local_4 = new Image();
  local_4.src = local_40260d9f;
  let local_5 = new Image();
  local_5.src = local_de5322e9;
  let local_6 = () => {
    local.width = local_3.naturalWidth;
    local.height = local_3.naturalHeight;
    local_2.drawImage(local_3, 0, 0);
  };
  Promise.allSettled(
    [local_3, local_4, local_5].map((arg) => arg.decode()),
  ).then(() => local_3.naturalWidth && local_6());
  let local_7 = (arg, arg_2, arg_3, arg_4) => {
    let { width: local, height: local_2 } = local;
    for (let local = 0; local < Math.max(local, local_2) / 2; local += 3) {
      let local = Math.round(arg + arg_3 * local);
      let local_2 = Math.round(arg_2 + arg_4 * local);
      if (local < 0 || local_2 < 0 || local >= local || local_2 >= local_2) {
        break;
      }
      if (local_2.getImageData(local, local_2, 1, 1).data[3] > 0) {
        return {
          x: local,
          y: local_2,
        };
      }
    }
    return {
      x: arg + arg_3 * local * 0.3,
      y: arg_2 + arg_4 * local_2 * 0.3,
    };
  };
  return {
    canvas: local,
    bite: (arg, arg_2, arg_3) => {
      let local = local.getBoundingClientRect();
      let { width: local_2, height: local_3 } = local;
      let local_4 = arg || arg_2;
      let local_5 = local_4
        ? ((arg - local.left) / local.width) * local_2
        : Math.random() * local_2;
      let local_6 = local_4
        ? ((arg_2 - local.top) / local.height) * local_3
        : Math.random() * local_3;
      let local_7 = [
        {
          d: local_5,
          x: 0,
          y: local_6,
          nx: 1,
          ny: 0,
        },
        {
          d: local_2 - local_5,
          x: local_2 - 1,
          y: local_6,
          nx: -1,
          ny: 0,
        },
        {
          d: local_6,
          x: local_5,
          y: 0,
          nx: 0,
          ny: 1,
        },
        {
          d: local_3 - local_6,
          x: local_5,
          y: local_3 - 1,
          nx: 0,
          ny: -1,
        },
      ].reduce((arg, arg_2) => {
        if (arg_2.d < arg.d) {
          return arg_2;
        }
        return arg;
      });
      let local_8 = local_3 * 0.28 * arg_3;
      let local_9 = local_7(local_7.x, local_7.y, local_7.nx, local_7.ny);
      let local_10 = local_9.x + local_7.nx * local_8 * 0.05;
      let local_11 = local_9.y + local_7.ny * local_8 * 0.05;
      let local_12 = (arg, arg_2) => {
        local_2.globalCompositeOperation = arg_2;
        local_2.drawImage(
          arg,
          -local_13 / 2,
          -local_13 / 2,
          local_13,
          local_13,
        );
      };
      let local_13 = local_8 * 2.4;
      local_2.save();
      local_2.translate(local_10, local_11);
      local_2.rotate(Math.atan2(local_7.nx, -local_7.ny));
      if (Math.random() < 0.5) {
        local_2.scale(-1, 1);
      }
      local_12(local_4, "destination-out");
      local_12(local_5, "source-atop");
      local_2.restore();
      return {
        x: local.left + (local_9.x / local_2) * local.width,
        y: local.top + (local_9.y / local_3) * local.height,
        outward: Math.atan2(-local_7.ny, -local_7.nx),
        from: {
          x: (local_9.x + local_7.nx * local_8 * 0.4) / local_2,
          y: (local_9.y + local_7.ny * local_8 * 0.4) / local_3,
        },
      };
    },
    reset: local_6,
  };
}
function fn_06e930fe(arg, arg_2) {
  let local = () => ({
    width: arg.offsetWidth,
    height: arg.offsetHeight,
  });
  let { width: local_2, height: local_3 } = local();
  let local_4 = innerWidth - local_2 - 24;
  let local_5 = innerHeight - local_3 - 24;
  let local_6 = -Math.SQRT1_2;
  let local_7 = -Math.SQRT1_2;
  let local_8 = 1;
  let local_9 = 0;
  let local_10 = 0;
  let local_11 = 0;
  arg.addEventListener("pointerenter", () => (local_8 = 0.25));
  arg.addEventListener("pointerleave", () => (local_8 = 1));
  let local_12 = (arg, arg_2) => {
    let local = (local_6 > 0 ? arg : 8) - local_4;
    let local_2 = (local_7 > 0 ? arg_2 : 8) - local_5;
    let local_3 = Math.abs(local_2 / local);
    if (
      !Number.isFinite(local_3) ||
      local_3 < 0.35 ||
      local_3 > 2.857142857142857
    ) {
      return;
    }
    let local_4 = Math.hypot(local, local_2);
    local_6 = local / local_4;
    local_7 = local_2 / local_4;
  };
  let local_13 = (arg) => {
    let local = local_9 ? Math.min(arg - local_9, 64) / 1000 : 0;
    local_9 = arg;
    ({ width: local_2, height: local_3 } = local());
    let local_2 = innerWidth - local_2 - 8;
    let local_3 = innerHeight - local_3 - 8;
    local_4 += local_6 * 150 * local_8 * local;
    local_5 += local_7 * 150 * local_8 * local;
    let local_4 = 0;
    if (local_4 <= 8 || local_4 >= local_2) {
      local_6 = (local_4 <= 8 ? 1 : -1) * Math.abs(local_6);
      local_4 = Math.min(Math.max(local_4, 8), local_2);
      local_4++;
    }
    if (local_5 <= 8 || local_5 >= local_3) {
      local_7 = (local_5 <= 8 ? 1 : -1) * Math.abs(local_7);
      local_5 = Math.min(Math.max(local_5, 8), local_3);
      local_4++;
    }
    arg.style.translate = `${local_4}px ${local_5}px`;
    if (local_4) {
      let local = local_4 <= 22 || local_4 >= local_2 - 14;
      let local_2 = local_5 <= 22 || local_5 >= local_3 - 14;
      arg_2({
        corner: local && local_2,
      });
      local_11 += 1;
      if (local_11 % 4 === 1) {
        local_12(local_2, local_3);
      }
    }
    local_10 = requestAnimationFrame(local_13);
  };
  let local_14 = () => {
    cancelAnimationFrame(local_10);
    local_9 = 0;
    local_10 = requestAnimationFrame(local_13);
  };
  local_14();
  return {
    pause: () => cancelAnimationFrame(local_10),
    resume: local_14,
  };
}
const local_8cee0d36 = {
  close:
    "m12.71 12 8.15 8.15-.71.71L12 12.71l-8.15 8.15-.71-.71L11.29 12 3.15 3.85l.71-.71L12 11.29l8.15-8.15.71.71L12.71 12z",
  play: "M8 5v14l11-7z",
  pause: "M6 19h4V5H6v14zm8-14v14h4V5h-4z",
  mic: "M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5.3-3a5.3 5.3 0 0 1-10.6 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-1.7z",
  stop: "M6 6h12v12H6z",
  volume:
    "M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z",
  muted:
    "M3 9v6h4l5 5V4L7 9H3zm13.59 3 2.7-2.71-1.41-1.41-2.71 2.7-2.71-2.7-1.41 1.41 2.7 2.71-2.7 2.71 1.41 1.41 2.71-2.7 2.71 2.7 1.41-1.41L16.59 12z",
  save: "M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z",
  publish: "M5 20h14v-2H5v2zm0-10h4v6h6v-6h4l-7-7-7 7z",
  covers:
    "M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z",
  fire: "M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z",
  flag: "M14.4 6 14 4H5v17h2v-7h5.6l.4 2h7V6z",
};
const local_7b950384 = (arg) =>
  `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="${arg}"/></svg>`;
function fn_1560e7d5(arg) {
  let local = Math.max(0, Math.floor(arg || 0));
  return `${Math.floor(local / 60)}:${String(local % 60).padStart(2, "0")}`;
}
function fn_7a3f490d(arg, arg_2, arg_3) {
  let local = document.createElement("button");
  local.type = "button";
  local.className = `ne-karaoke-icon ${arg}`;
  fn_23d06c40(local, arg_2, arg_3);
  return local;
}
function fn_23d06c40(arg, arg_2, arg_3) {
  arg.innerHTML = local_7b950384(arg_3);
  arg.setAttribute("aria-label", arg_2);
  arg.title = arg_2;
}
function fn_149a927a(arg, arg_2, arg_3) {
  let local = document.createElement("input");
  local.type = "range";
  local.className = arg;
  local.min = "0";
  local.max = String(arg_3);
  local.step = "any";
  local.setAttribute("aria-label", arg_2);
  return local;
}
function fn_142c49cb(arg, arg_2, arg_3) {
  arg.value = String(arg_2);
  arg.style.setProperty("--level", `${(arg_2 / arg_3) * 100}%`);
}
const local_746b6748 = "./assets/lambada-instrumental.mp3";
const local_a1e12a9e = new Map();
function fn_2f20a8ef(arg) {
  if (!local_a1e12a9e.has(arg)) {
    let local = (2 * Math.PI) / arg;
    local_a1e12a9e.set(arg, {
      cos: Float32Array.from(
        {
          length: arg / 2,
        },
        (arg, arg_2) => Math.cos(local * arg_2),
      ),
      sin: Float32Array.from(
        {
          length: arg / 2,
        },
        (arg, arg_2) => Math.sin(local * arg_2),
      ),
    });
  }
  return local_a1e12a9e.get(arg);
}
function fn_e8b684db(arg, arg_2) {
  let local = arg.length;
  let { cos: local_2, sin: local_3 } = fn_2f20a8ef(local);
  for (let local = 1, local_2 = 0; local < local; local++) {
    let local = local >> 1;
    for (; local_2 & local; local >>= 1) {
      local_2 ^= local;
    }
    local_2 ^= local;
    if (local < local_2) {
      [arg[local], arg[local_2]] = [arg[local_2], arg[local]];
      [arg_2[local], arg_2[local_2]] = [arg_2[local_2], arg_2[local]];
    }
  }
  for (let local = 2; local <= local; local <<= 1) {
    let local = local >> 1;
    let local_2 = local / local;
    for (let local = 0; local < local; local += local) {
      for (let local = 0; local < local; local++) {
        let local = local_2[local * local_2];
        let local_2 = -local_3[local * local_2];
        let local_3 = local + local;
        let local_4 = local_3 + local;
        let local_5 = arg[local_4] * local - arg_2[local_4] * local_2;
        let local_6 = arg[local_4] * local_2 + arg_2[local_4] * local;
        arg[local_4] = arg[local_3] - local_5;
        arg_2[local_4] = arg_2[local_3] - local_6;
        arg[local_3] += local_5;
        arg_2[local_3] += local_6;
      }
    }
  }
}
const local_f06debfc_6 = 4;
const local_f06debfc_7 = 12000;
const local_f06debfc_8 = 0.004;
const local_f06debfc_9 = 0.6;
const local_f06debfc_10 = 9;
function fn_699470a0(arg, arg_2, arg_3) {
  let local = Math.max(1, Math.round(arg_3 / local_f06debfc_7));
  let local_2 = Math.floor(Math.min(arg.length, arg_2.length) / local);
  let local_3 = 2 ** Math.ceil(Math.log2(local_2 * 2));
  let local_4 = (arg) => {
    let local = new Float32Array(local_3);
    let local_2 = new Float32Array(local_3);
    for (let local = 0; local < local_2; local++) {
      for (let local = 0; local < local; local++) {
        local[local] += arg[local * local + local] / local;
      }
    }
    fn_e8b684db(local, local_2);
    return {
      re: local,
      im: local_2,
    };
  };
  let local_5 = local_4(arg);
  let local_6 = local_4(arg_2);
  for (let local = 0; local < local_3; local++) {
    let local =
      local_6.re[local] * local_5.re[local] +
      local_6.im[local] * local_5.im[local];
    let local_2 =
      local_6.im[local] * local_5.re[local] -
      local_6.re[local] * local_5.im[local];
    let local_3 = Math.hypot(local, local_2) + 0.000000000001;
    local_5.re[local] = local / local_3;
    local_5.im[local] = -local_2 / local_3;
  }
  fn_e8b684db(local_5.re, local_5.im);
  let local_7 = Math.round((local_f06debfc_8 * arg_3) / local);
  let local_8 = local_5.re.subarray(
    local_7,
    Math.round((local_f06debfc_9 * arg_3) / local),
  );
  let local_9 = 0;
  let local_10 = 0;
  local_8.forEach((arg, arg_2) => {
    local_10 += arg * arg;
    if (Math.abs(arg) > Math.abs(local_8[local_9])) {
      local_9 = arg_2;
    }
  });
  if (
    Math.abs(local_8[local_9]) >
    local_f06debfc_10 * Math.sqrt(local_10 / local_8.length)
  ) {
    return ((local_9 + local_7) * local) / arg_3;
  }
}
async function fn_7138492c(arg, arg_2) {
  let { context: local } = arg;
  let local_2;
  try {
    local_2 = new AudioWorkletNode(local, "ne-echo-tap", {
      channelCount: 2,
      numberOfOutputs: 0,
    });
  } catch {
    return;
  }
  let local_3 = new ChannelMergerNode(local, {
    numberOfInputs: 2,
  });
  let local_4 = new GainNode(local, {
    channelCount: 1,
    channelCountMode: "explicit",
  });
  let local_5 = new GainNode(local, {
    channelCount: 1,
    channelCountMode: "explicit",
  });
  arg.connect(local_4).connect(local_3, 0, 0);
  arg_2.connect(local_5).connect(local_3, 0, 1);
  local_3.connect(local_2);
  let local_6 = Math.round(local_f06debfc_6 * local.sampleRate);
  let local_7 = [new Float32Array(local_6), new Float32Array(local_6)];
  let local_8 = 0;
  let local_9 = await new Promise((arg) => {
    let local = setTimeout(() => arg(false), local_f06debfc_6 * 2000);
    local_2.port.onmessage = ({ data: arg }) => {
      arg.forEach((arg, arg_2) =>
        local_7[arg_2].set(arg.subarray(0, local_6 - local_8), local_8),
      );
      local_8 = Math.min(local_6, local_8 + arg[0].length);
      if (local_8 < local_6) {
        return;
      }
      clearTimeout(local);
      arg(true);
    };
  });
  local_2.port.onmessage = null;
  local_3.disconnect();
  arg.disconnect(local_4);
  arg_2.disconnect(local_5);
  if (local_9) {
    return fn_699470a0(local_7[0], local_7[1], local.sampleRate);
  }
}
const local_9088cd75 = /\[(\d+):(\d+(?:\.\d+)?)\]/g;
const local_7751be57 = /<(\d+):(\d+(?:\.\d+)?)>/;
const local_e2f1da36 = (arg, arg_2) => Number(arg) * 60 + Number(arg_2);
function fn_3e74c62d(arg, arg_2, arg_3) {
  let local = arg.split(/\s+/).filter(Boolean);
  let local_2 = local.reduce((arg, arg_2) => arg + arg_2.length + 1, 0);
  let local_3 = arg_2;
  return local.map((arg) => {
    let local = ((arg.length + 1) / local_2) * (arg_3 - arg_2);
    let local_2 = {
      text: arg,
      start: local_3,
      end: local_3 + local,
    };
    local_3 += local;
    return local_2;
  });
}
function fn_7a06fbea(arg, arg_2, arg_3, arg_4) {
  let local = [];
  let local_2 = arg_2;
  for (let [, local, local_2, local_3] of arg.matchAll(
    /<(\d+):(\d+(?:\.\d+)?)>|([^<]+)/g,
  )) {
    if (local_3 === undefined) {
      local_2 = local_e2f1da36(local, local_2) - arg_4;
      let local = local.at(-1);
      if (local && local.end > local_2) {
        local.end = local_2;
      }
      continue;
    }
    for (let local of local_3.split(/\s+/).filter(Boolean)) {
      local.push({
        text: local,
        start: local_2,
        end: arg_3,
      });
    }
  }
  return local;
}
function fn_f3f6670f(arg) {
  let local = Number(arg.match(/^\[offset:\s*([+-]?\d+)\]/m)?.[1] ?? 0) / 1000;
  let local_2 = [];
  for (let local of arg.split(/\r?\n/)) {
    let local = [...local.matchAll(local_9088cd75)];
    let local_2 = local.replace(local_9088cd75, "").trim();
    for (let local of local) {
      local_2.push({
        start: local_e2f1da36(local[1], local[2]) - local,
        text: local_2,
      });
    }
  }
  local_2.sort((arg, arg_2) => arg.start - arg_2.start);
  let local_3 = [];
  local_2.forEach(({ start: arg, text: arg_2 }, arg_3) => {
    if (!arg_2) {
      return;
    }
    let local = local_2[arg_3 + 1]?.start ?? arg + 7;
    let local_2 = Math.min(local, arg + 7);
    let local_3 = local_7751be57.test(arg_2)
      ? fn_7a06fbea(arg_2, arg, local_2, local)
      : fn_3e74c62d(arg_2, arg, local_2);
    if (local_3.length) {
      local_3.push({
        start: arg,
        end: local_2,
        words: local_3,
      });
    }
  });
  return local_3;
}
let local_0f018a95 = [];
const local_b27206da = fetch("/events/crabsburger-karaoke/lyrics.lrc")
  .then((arg) => {
    if (arg.ok) {
      return arg.text();
    }
    return "";
  })
  .then((arg) => (local_0f018a95 = fn_f3f6670f(arg)))
  .catch(() => local_0f018a95);
const local_10b1f87d = () => Math.max(0, (local_0f018a95[0]?.start ?? 0) - 6);
function fn_2a0d8ced() {
  let local = [];
  let local_2 = local_10b1f87d();
  for (let local of local_0f018a95) {
    if (local.start - local_2 >= 6) {
      local.push({
        start: local_2,
        end: local.start,
        words: null,
      });
    }
    local.push(local);
    local_2 = local.end;
  }
  if (!local.length) {
    local.push({
      start: 0,
      end: Infinity,
      words: null,
    });
  }
  return local;
}
const local_825f2587 = (arg) => Math.min(1, Math.max(0, arg));
function fn_c821720e(arg) {
  let local = document.createElement("div");
  local.className = "ne-karaoke-lyrics";
  let local_2 = document.createElement("div");
  local_2.className = "ne-karaoke-list";
  local.append(local_2);
  let local_3 = [];
  let local_4 = [];
  local_b27206da.then(() => {
    local_3 = fn_2a0d8ced();
    local_4 = local_3.map((arg) => {
      let local = document.createElement("p");
      local.className = "ne-karaoke-row";
      let local_2 = [];
      if (arg.words) {
        for (let local of arg.words) {
          let local = document.createElement("span");
          local.className = "ne-karaoke-word";
          local.textContent = local.text;
          local.append(local, "./entry-21.js");
          local_2.push(local);
        }
        local.addEventListener("click", () => arg(arg.start));
      } else {
        local.dataset.gap = "";
        for (let local = 0; local < 3; local++) {
          local_2.push(local.appendChild(document.createElement("i")));
        }
      }
      local_2.append(local);
      return {
        row: local,
        parts: local_2,
      };
    });
    local_5 = -2;
  });
  let local_5 = -2;
  let local_6 = (arg) => {
    let local = local_4[Math.max(0, arg)]?.row;
    if (local) {
      local_2.style.transform = `translateY(${local.clientHeight * 0.32 - local.offsetTop}px)`;
    }
  };
  new ResizeObserver(() => local_6(local_5)).observe(local);
  return {
    element: local,
    update(arg) {
      let local = -1;
      for (
        let local = 0;
        local < local_3.length && local_3[local].start <= arg + 0.3;
        local++
      ) {
        local = local;
      }
      if (local !== local_5) {
        local_4.forEach(
          ({ row: arg }, arg_2) =>
            (arg.dataset.state =
              arg_2 === local ? "active" : arg_2 < local ? "past" : "next"),
        );
        local_5 = local;
        local_6(local);
      }
      let local_2 = local_3[local];
      if (!local_2) {
        return;
      }
      let { parts: local_3 } = local_4[local];
      if (local_2.words) {
        local_2.words.forEach((arg, arg_2) =>
          local_3[arg_2].style.setProperty(
            "--fill",
            `${local_825f2587((arg - arg.start) / (arg.end - arg.start)) * 100}%`,
          ),
        );
      } else {
        let local = Number.isFinite(local_2.end)
          ? (arg - local_2.start) / (local_2.end - local_2.start)
          : (arg % 3) / 3;
        local_3.forEach(
          (arg, arg_2) =>
            (arg.style.opacity = String(
              0.25 + 0.75 * local_825f2587(local * 3 - arg_2),
            )),
        );
      }
    },
  };
}
const local_2861d520 = "./assets/meme.jpg";
const local_a945cba3 = "./shared/voice-cleaner.js";
const local_3461ba93 = "ne-voice-cleaner";
const local_f06debfc_11 = 1024;
const local_f06debfc_12 = 1;
const local_f06debfc_13 = 0.08;
const local_f06debfc_14 = 1.6;
function fn_39b021f5(arg, arg_2, arg_3, arg_4 = 0, arg_5 = 0.7) {
  return new BiquadFilterNode(arg, {
    type: arg_2,
    frequency: arg_3,
    gain: arg_4,
    Q: arg_5,
  });
}
function fn_6c9c2c9e(arg, ...arg_2) {
  return arg_2.reduce((arg, arg_2) => arg.connect(arg_2), arg);
}
function fn_39c1af04(arg) {
  let local = Math.round(local_f06debfc_14 * arg.sampleRate);
  let local_2 = arg.createBuffer(2, local, arg.sampleRate);
  for (let local = 0; local < 2; local++) {
    let local = local_2.getChannelData(local);
    for (let local = 0; local < local; local++) {
      local[local] = (Math.random() * 2 - 1) * 10 ** ((-3 * local) / local);
    }
  }
  return local_2;
}
async function fn_fc519bd6(arg) {
  try {
    await arg.audioWorklet.addModule(
      new URL(local_a945cba3, new URL(local_746b6748, location.href)),
    );
    return new AudioWorkletNode(arg, local_3461ba93, {
      channelCount: 1,
      channelCountMode: "explicit",
      outputChannelCount: [1],
    });
  } catch (error) {
    console.warn(
      "voice cleaner is unavailable, the take is mixed without it",
      error,
    );
    return new GainNode(arg);
  }
}
async function fn_79c41880(arg) {
  let local = new GainNode(arg, {
    channelCount: 1,
    channelCountMode: "explicit",
  });
  let local_2 = new GainNode(arg);
  let local_3 = fn_6c9c2c9e(
    local,
    fn_39b021f5(arg, "highpass", 90),
    await fn_fc519bd6(arg),
    fn_39b021f5(arg, "peaking", 280, -2.5, 1),
    fn_39b021f5(arg, "peaking", 3200, 2.5, 0.8),
    fn_39b021f5(arg, "highshelf", 9000, 2),
    new DynamicsCompressorNode(arg, {
      threshold: -24,
      knee: 10,
      ratio: 3.5,
      attack: 0.006,
      release: 0.16,
    }),
  );
  fn_6c9c2c9e(
    local_3,
    new GainNode(arg, {
      gain: 0.8,
    }),
    local_2,
  );
  fn_6c9c2c9e(
    local_3,
    fn_39b021f5(arg, "highpass", 350),
    fn_39b021f5(arg, "lowpass", 6500),
    new DelayNode(arg, {
      delayTime: 0.03,
    }),
    new ConvolverNode(arg, {
      buffer: fn_39c1af04(arg),
    }),
    new GainNode(arg, {
      gain: 0.18,
    }),
    local_2,
  );
  let local_4 = new GainNode(arg);
  let local_5 = fn_39b021f5(arg, "peaking", 2500, -2.5, 0.7);
  fn_6c9c2c9e(
    local_5,
    new GainNode(arg, {
      gain: 0.6,
    }),
    local_2,
  );
  let local_6 = [1, 0].map((arg) => {
    let local = new DelayNode(arg, {
      maxDelayTime: local_f06debfc_12,
    });
    let local_2 = new GainNode(arg, {
      gain: arg,
    });
    fn_6c9c2c9e(local_4, local, local_2, local_5);
    return {
      delay: local,
      fader: local_2,
    };
  });
  let local_7 = 0;
  let local_8 = fn_6c9c2c9e(
    local_2,
    new DynamicsCompressorNode(arg, {
      threshold: -4,
      knee: 0,
      ratio: 20,
      attack: 0.001,
      release: 0.1,
    }),
    new GainNode(arg, {
      gain: 0.75,
    }),
  );
  return {
    voice: local,
    music: local_4,
    output: local_8,
    align(arg) {
      let local = Math.min(
        arg + local_f06debfc_11 / arg.sampleRate,
        local_f06debfc_12,
      );
      let local_2 = arg.currentTime;
      let local_3 = local_6[local_7];
      local_7 = 1 - local_7;
      let local_4 = local_6[local_7];
      local_4.delay.delayTime.value = local;
      for (let [local, local_2, local_3] of [
        [local_3, 1, 0],
        [local_4, 0, 1],
      ]) {
        local.fader.gain.setValueAtTime(local_2, local_2 + local_f06debfc_13);
        local.fader.gain.linearRampToValueAtTime(
          local_3,
          local_2 + 2 * local_f06debfc_13,
        );
      }
    },
  };
}
const local_2c2296e9 = (...arg) => new Uint8Array(arg);
function fn_6e3b5e3a(arg) {
  let local = new Uint8Array(arg.reduce((arg, arg_2) => arg + arg_2.length, 0));
  let local_2 = 0;
  for (let local of arg) {
    local.set(local, local_2);
    local_2 += local.length;
  }
  return local;
}
function fn_0960f381(arg, arg_2) {
  return Uint8Array.from(
    {
      length: arg_2,
    },
    (arg, arg_2) => Math.floor(arg / 256 ** (arg_2 - 1 - arg_2)) % 256,
  );
}
function fn_ad160b2b(arg, ...arg_2) {
  let local = arg > 16777215 ? 4 : arg > 65535 ? 3 : arg > 255 ? 2 : 1;
  let local_2 = fn_6e3b5e3a(arg_2);
  return fn_6e3b5e3a([
    fn_0960f381(arg, local),
    local_2c2296e9(8),
    fn_0960f381(local_2.length, 4),
    local_2,
  ]);
}
function fn_41526ed3(arg) {
  let local = new Uint8Array(8);
  new DataView(local.buffer).setFloat64(0, arg);
  return local;
}
function fn_e07b6efc(arg) {
  let local;
  let local_2;
  let local_3 = [];
  let local_4 = 0;
  let local_5 = (arg, arg_2) => {
    let local = arg[arg] ?? 0;
    let local_2 = Math.clz32(local) - 23;
    if (local_2 > 8) {
      throw Error("malformed WebM");
    }
    let local_3 = arg_2 ? local : local & (255 >> local_2);
    let local_4 = (local & (255 >> local_2)) === 255 >> local_2;
    for (let local = 1; local < local_2; local++) {
      local_3 = local_3 * 256 + arg[arg + local];
      local_4 &&= arg[arg + local] === 255;
    }
    return {
      value: local_4 && !arg_2 ? Infinity : local_3,
      length: local_2,
    };
  };
  try {
    for (let local = 0; local < arg.length;) {
      let local = local;
      let local_2 = local_5(local, true);
      let local_3 = local_5(local + local_2.length, false);
      local += local_2.length + local_3.length;
      if (
        local_2.value === 408125543 ||
        local_2.value === 524531317 ||
        local_2.value === 160
      ) {
        continue;
      }
      let local_4 = arg.subarray(local, local + local_3.value);
      local += local_3.value;
      if (!local) {
        local = arg.subarray(local, local);
      } else if (local_2.value === 374648427) {
        local_2 = arg.subarray(local, local);
      } else if (local_2.value === 231) {
        local_4 = local_4.reduce((arg, arg_2) => arg * 256 + arg_2, 0);
      } else if (local_2.value === 163 || local_2.value === 161) {
        let local = new DataView(
          local_4.buffer,
          local_4.byteOffset + 1,
          2,
        ).getInt16(0);
        let local_2 = local_4 + local;
        if (!(local_2 >= 0 && local_2 <= 3600000)) {
          return;
        }
        local_3.push({
          time: local_2,
          body: local_4,
        });
      }
    }
  } catch {
    return;
  }
  if (!local || !local_2 || !local_3.length) {
    return;
  }
  let local_6 = [];
  for (let local = 0; local < local_3.length;) {
    let local = local_3[local].time;
    let local_2 = [];
    for (
      ;
      local < local_3.length && local_3[local].time < local + 2000;
      local++
    ) {
      let { body: local, time: local_2 } = local_3[local];
      local_2.push(
        fn_ad160b2b(
          163,
          local.subarray(0, 1),
          fn_0960f381(Math.max(0, local_2 - local), 2),
          local_2c2296e9(128),
          local.subarray(4),
        ),
      );
    }
    local_6.push({
      time: local,
      data: fn_ad160b2b(
        524531317,
        fn_ad160b2b(231, fn_0960f381(local, 4)),
        ...local_2,
      ),
    });
  }
  let local_7 = local_3[0].body[0] & 127;
  let local_8 = local_3.at(-1).time + 60;
  let local_9 = fn_ad160b2b(
    357149030,
    fn_ad160b2b(2807729, fn_0960f381(1000000, 4)),
    fn_ad160b2b(17545, fn_41526ed3(local_8)),
    fn_ad160b2b(19840, local_2c2296e9(110)),
    fn_ad160b2b(22337, local_2c2296e9(110)),
  );
  let local_10 = (arg) => {
    let local = arg;
    return fn_ad160b2b(
      475249515,
      ...local_6.map(({ time: arg, data: arg_2 }) => {
        let local = fn_ad160b2b(
          183,
          fn_ad160b2b(247, local_2c2296e9(local_7)),
          fn_ad160b2b(241, fn_0960f381(local, 4)),
        );
        local += arg_2.length;
        return fn_ad160b2b(187, fn_ad160b2b(179, fn_0960f381(arg, 4)), local);
      }),
    );
  };
  let local_11 = (arg) =>
    fn_ad160b2b(
      290298740,
      fn_ad160b2b(
        19899,
        fn_ad160b2b(21419, fn_0960f381(475249515, 4)),
        fn_ad160b2b(21420, fn_0960f381(arg, 4)),
      ),
    );
  let local_12 = local_11(0).length + local_9.length + local_2.length;
  let local_13 = local_10(local_12 + local_10(0).length);
  return fn_6e3b5e3a([
    local,
    fn_ad160b2b(
      408125543,
      local_11(local_12),
      local_9,
      local_2,
      local_13,
      ...local_6.map(({ data: arg }) => arg),
    ),
  ]);
}
async function fn_896014b0(arg) {
  if (!arg.type.startsWith("audio/webm")) {
    return arg;
  }
  let local = fn_e07b6efc(new Uint8Array(await arg.arrayBuffer()));
  if (local) {
    return new Blob([local], {
      type: arg.type,
    });
  }
  return arg;
}
const local_0aafc966 = {
  title: "Ламбада",
  artist: "Дима Масленников и крабсбургер",
  close: "Закрыть",
  play: "Играть",
  pause: "Пауза",
  record: "Записать кавер",
  stopRecording: "Стоп",
  mute: "Отключить звук",
  unmute: "Включить звук",
  volume: "Громкость",
  seek: "Перемотка",
  listen: "Послушать запись",
  stopListening: "Остановить",
  save: "Сохранить запись",
  take: "Твой дубль",
  micDenied: "Микрофон не дали, поём без записи",
  micMissing: "Микрофон не нашёлся, поём без записи",
  fileName: "lambada-krabsburger",
};
const local_f06debfc_15 = 3500;
const local_f06debfc_16 = 96000;
const local_6a69bea6 = navigator.userAgent.includes("Firefox") ? 0.12 : 0.05;
function fn_715d1adb() {
  return (
    [
      {
        mimeType: "audio/webm;codecs=opus",
        extension: "webm",
      },
      {
        mimeType: "audio/mp4",
        extension: "m4a",
      },
      {
        mimeType: "audio/ogg;codecs=opus",
        extension: "ogg",
      },
    ].find((arg) => MediaRecorder.isTypeSupported(arg.mimeType)) ?? {
      mimeType: "",
      extension: "webm",
    }
  );
}
let local_657db3b7;
let local_657db3b7_2;
function fn_d2e691a5() {
  if (local_657db3b7) {
    return local_657db3b7;
  }
  let local = fn_7713826c();
  let local_2 = new Audio(local_746b6748);
  local_2.preload = "auto";
  let local_3 = local.createMediaElementSource(local_2);
  let local_4 = local.createGain();
  let local_5 = local.createAnalyser();
  local_5.fftSize = 256;
  let local_6 = local.createMediaStreamDestination();
  local_3.connect(local_4).connect(local.destination);
  local_3.connect(local_5);
  let local_7;
  let local_8 = async () => {
    let local = await fn_79c41880(local);
    local_3.connect(local.music);
    local.output.connect(local_6);
    return local;
  };
  local_657db3b7 = {
    context: local,
    track: local_2,
    gain: local_4,
    analyser: local_5,
    source: local_3,
    mix: local_6,
    mixdown: () => (local_7 ??= local_8()),
  };
  return local_657db3b7;
}
function fn_262a804f({ onClose: arg }) {
  let {
    context: local,
    track: local_2,
    gain: local_3,
    analyser: local_4,
    source: local_5,
    mix: local_6,
    mixdown: local_7,
  } = fn_d2e691a5();
  let local_8 = document.createElement("dialog");
  local_8.className = "ne-karaoke";
  local_8.setAttribute(
    "aria-label",
    `${local_0aafc966.title}. ${local_0aafc966.artist}`,
  );
  local_8.innerHTML = `
    <div class="ne-karaoke-backdrop" aria-hidden="true"><i></i><i></i></div>
    <header class="ne-karaoke-top">
      <img class="ne-karaoke-art" alt="">
      <span class="ne-karaoke-meta"><b></b><span></span></span>
    </header>
    <p class="ne-karaoke-toast" role="status"></p>
    <footer class="ne-karaoke-bottom">
      <div class="ne-karaoke-seek"><span data-time="now"></span><span data-time="total"></span></div>
      <div class="ne-karaoke-controls">
        <span class="ne-karaoke-side ne-karaoke-volume"></span>
        <span class="ne-karaoke-main"></span>
        <span class="ne-karaoke-side ne-karaoke-right">
          <span class="ne-karaoke-take" hidden><span class="ne-karaoke-take-label"></span></span>
        </span>
      </div>
    </footer>`;
  let local_9 = local_8.querySelector(".ne-karaoke-backdrop");
  local_9.style.setProperty("--art", `url("${local_2861d520}")`);
  local_8.querySelector(".ne-karaoke-art").src = local_2861d520;
  local_8.querySelector(".ne-karaoke-meta b").textContent =
    local_0aafc966.title;
  local_8.querySelector(".ne-karaoke-meta span").textContent =
    local_0aafc966.artist;
  let local_10 = local_8.querySelector(".ne-karaoke-toast");
  let local_11 = local_8.querySelector('[data-time="now"]');
  let local_12 = local_8.querySelector('[data-time="total"]');
  let local_13 = fn_c821720e((arg) => {
    if (local_35()) {
      return;
    }
    local_2.currentTime = arg - 0.5;
    if (local_2.paused) {
      fn_2().catch(() => fn_7());
    }
  });
  local_8.querySelector(".ne-karaoke-top").after(local_13.element);
  let local_14 = fn_7a3f490d(
    "ne-karaoke-close",
    local_0aafc966.close,
    local_8cee0d36.close,
  );
  let local_15 = document.createElement("span");
  let local_16 = document.createElement("span");
  local_16.className = "ne-karaoke-rec";
  local_16.append(local_15);
  local_8.querySelector(".ne-karaoke-top").append(local_16, local_14);
  let local_17 = fn_149a927a(
    "ne-karaoke-range ne-karaoke-scrub",
    local_0aafc966.seek,
    1,
  );
  local_11.after(local_17);
  let local_18 = fn_7a3f490d("", local_0aafc966.mute, local_8cee0d36.volume);
  let local_19 = fn_149a927a("ne-karaoke-range", local_0aafc966.volume, 1);
  local_8.querySelector(".ne-karaoke-volume").append(local_18, local_19);
  let local_20 = document.createElement("button");
  local_20.type = "button";
  local_20.className = "ne-karaoke-record";
  let local_21 = fn_7a3f490d(
    "ne-karaoke-play",
    local_0aafc966.play,
    local_8cee0d36.play,
  );
  local_8.querySelector(".ne-karaoke-main").append(local_21);
  local_8.querySelector(".ne-karaoke-right").append(local_20);
  let local_22 = local_8.querySelector(".ne-karaoke-take");
  local_22.querySelector(".ne-karaoke-take-label").textContent =
    local_0aafc966.take;
  let local_23 = fn_7a3f490d("", local_0aafc966.listen, local_8cee0d36.play);
  let local_24 = document.createElement("a");
  local_24.className = "ne-karaoke-icon";
  fn_23d06c40(local_24, local_0aafc966.save, local_8cee0d36.save);
  local_22.append(local_23, local_24);
  let local_25;
  let local_26;
  let local_27;
  let local_28 = 0;
  let local_29 = "";
  let local_30 = new Audio();
  let local_31 = 0;
  let local_32 = 0;
  let local_33 = 1;
  let local_34 = new Uint8Array(local_4.frequencyBinCount);
  let local_35 = () =>
    local_27?.state === "recording" || local_27?.state === "paused";
  let local_36;
  function fn(arg) {
    local_10.textContent = arg;
    local_10.toggleAttribute("data-open", Boolean(arg));
    clearTimeout(local_36);
    local_36 = setTimeout(
      () => local_10.removeAttribute("data-open"),
      local_f06debfc_15,
    );
  }
  async function fn_2() {
    local_30.pause();
    await local.resume();
    if (local_2.currentTime < local_10b1f87d() || local_2.ended) {
      local_2.currentTime = local_10b1f87d();
    }
    await local_2.play();
    if (local_27?.state === "paused") {
      local_27.resume();
    }
  }
  function fn_3() {
    local_2.pause();
    if (local_27?.state === "recording") {
      local_27.pause();
    }
  }
  function fn_4() {
    local_26?.disconnect();
    local_25?.getTracks().forEach((arg) => arg.stop());
    local_25 = undefined;
    local_26 = undefined;
  }
  let local_37 = false;
  async function fn_5() {
    if (local_37) {
      return;
    }
    local_37 = true;
    local_657db3b7_2 ??= local.outputLatency || local.baseLatency;
    fn("");
    try {
      local_25 = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: false,
        },
      });
    } catch (error) {
      let local =
        error instanceof DOMException && error.name === "NotAllowedError";
      fn(local ? local_0aafc966.micDenied : local_0aafc966.micMissing);
      await fn_2();
      return;
    } finally {
      local_37 = false;
    }
    let local = await local_7();
    local_26 = local.createMediaStreamSource(local_25);
    local_26.connect(local.voice);
    let local_2 = fn_715d1adb();
    let local_3 = [];
    let local_4 = new MediaRecorder(local_6.stream, {
      ...(local_2.mimeType && {
        mimeType: local_2.mimeType,
      }),
      audioBitsPerSecond: local_f06debfc_16,
    });
    local_27 = local_4;
    local_4.addEventListener("dataavailable", (arg) => local_3.push(arg.data));
    local_4.addEventListener("stop", async () => {
      let local = new Blob(local_3, {
        type: local_4.mimeType || local_2.mimeType,
      });
      URL.revokeObjectURL(local_29);
      local_29 = URL.createObjectURL(await fn_896014b0(local));
      local_30.src = local_29;
      local_24.href = local_29;
      local_24.download = `${local_0aafc966.fileName}.${local_2.extension}`;
      local_22.hidden = false;
      fn_7();
    });
    local_2.currentTime = 0;
    await fn_2();
    local.align(local_657db3b7_2 + local_6a69bea6);
    fn_7138492c(local_5, local_26).then(
      (arg) => arg && local_27 === local_4 && local.align(arg),
    );
    local_4.start(1000);
    local_28 = performance.now();
    fn_7();
  }
  function fn_6() {
    fn_3();
    fn_4();
    if (local_35()) {
      local_27.stop();
    }
    fn_7();
  }
  function fn_7() {
    let local = !local_2.paused;
    local_8.toggleAttribute("data-playing", local);
    local_8.toggleAttribute("data-recording", local_35());
    fn_23d06c40(
      local_21,
      local ? local_0aafc966.pause : local_0aafc966.play,
      local ? local_8cee0d36.pause : local_8cee0d36.play,
    );
    local_21.title += " (пробел)";
    let local_2 = local_35()
      ? local_0aafc966.stopRecording
      : local_0aafc966.record;
    local_20.innerHTML = `${local_7b950384(local_35() ? local_8cee0d36.stop : local_8cee0d36.mic)}<span>${local_2}</span>`;
    local_20.title = `${local_2} (R)`;
    let local_3 = !local_30.paused;
    fn_23d06c40(
      local_23,
      local_3 ? local_0aafc966.stopListening : local_0aafc966.listen,
      local_3 ? local_8cee0d36.pause : local_8cee0d36.play,
    );
    let local_4 = local_33 === 0;
    fn_23d06c40(
      local_18,
      local_4 ? local_0aafc966.unmute : local_0aafc966.mute,
      local_4 ? local_8cee0d36.muted : local_8cee0d36.volume,
    );
    local_18.title += " (M)";
    fn_142c49cb(local_19, local_33, 1);
    local_17.disabled = local_35();
  }
  function fn_8(arg) {
    local_33 = arg;
    local_3.gain.value = arg;
    fn_7();
  }
  function fn_9() {
    let local = local_2.currentTime;
    let local_2 = local_2.duration || 0;
    if (!local_38) {
      fn_142c49cb(local_17, local_2 ? local / local_2 : 0, 1);
    }
    local_11.textContent = fn_1560e7d5(local);
    local_12.textContent = fn_1560e7d5(local_2);
    if (local_35()) {
      local_15.textContent = fn_1560e7d5((performance.now() - local_28) / 1000);
    }
    local_13.update(local);
    local_4.getByteFrequencyData(local_34);
    let local_3 = 0;
    for (let local = 1; local < 9; local++) {
      local_3 += local_34[local];
    }
    local_32 = Math.max(local_3 / 2040, local_32 * 0.92);
    local_9.style.setProperty("--beat", local_32.toFixed(3));
    local_31 = requestAnimationFrame(fn_9);
  }
  local_21.addEventListener("click", () => {
    if (local_2.paused) {
      return void fn_2().catch(() => fn_7());
    }
    return fn_3();
  });
  local_20.addEventListener("click", () => {
    if (local_35()) {
      return fn_6();
    }
    fn_5();
  });
  local_18.addEventListener("click", () => fn_8(local_33 === 0 ? 1 : 0));
  local_19.addEventListener("input", () => fn_8(Number(local_19.value)));
  let local_38 = false;
  local_17.addEventListener("pointerdown", () => (local_38 = true));
  addEventListener("pointerup", () => (local_38 = false));
  local_17.addEventListener("input", () => {
    if (local_35()) {
      return;
    }
    if (local_2.duration) {
      local_2.currentTime = Number(local_17.value) * local_2.duration;
    }
    fn_142c49cb(local_17, Number(local_17.value), 1);
  });
  local_23.addEventListener("click", () => {
    if (local_30.paused) {
      fn_3();
      local_30.play().catch(() => {});
    } else {
      local_30.pause();
    }
  });
  for (let local of ["play", "pause"]) {
    local_2.addEventListener(local, fn_7);
    local_30.addEventListener(local, fn_7);
  }
  let local_39 = () => {
    if (local_35()) {
      return fn_6();
    }
    return fn_7();
  };
  local_2.addEventListener("ended", local_39);
  let local_40 = false;
  let local_41 = new AbortController();
  let local_42 = () => {
    if (local_40) {
      return;
    }
    local_40 = true;
    local_41.abort();
    local_8.removeAttribute("data-open");
    cancelAnimationFrame(local_31);
    local_2.removeEventListener("ended", local_39);
    for (let local of ["play", "pause"]) {
      local_2.removeEventListener(local, fn_7);
    }
    local_2.pause();
    local_30.pause();
    fn_4();
    if (local_35()) {
      local_27.stop();
    }
    setTimeout(() => {
      local_8.close();
      local_8.remove();
      document.documentElement.style.removeProperty("overflow");
      URL.revokeObjectURL(local_29);
      arg();
    }, 320);
  };
  local_14.addEventListener("click", local_42);
  let local_43 = 5;
  let local_44 = 0.1;
  let local_45 = () => {
    if (local_2.paused) {
      return void fn_2().catch(() => fn_7());
    }
    return fn_3();
  };
  let local_46 = {
    "./entry-21.js": local_45,
    k: local_45,
    ArrowLeft: () =>
      !local_35() &&
      (local_2.currentTime = Math.max(
        local_10b1f87d(),
        local_2.currentTime - local_43,
      )),
    ArrowRight: () =>
      !local_35() &&
      (local_2.currentTime = Math.min(
        local_2.duration || 0,
        local_2.currentTime + local_43,
      )),
    ArrowUp: () => fn_8(Math.min(1, local_33 + local_44)),
    ArrowDown: () => fn_8(Math.max(0, local_33 - local_44)),
    m: () => fn_8(local_33 === 0 ? 1 : 0),
    r: () => local_20.click(),
  };
  let local_47 = (arg) =>
    arg instanceof HTMLElement &&
    (arg.isContentEditable ||
      /^(TEXTAREA|SELECT)$/.test(arg.tagName) ||
      (arg instanceof HTMLInputElement && arg.type !== "range"));
  document.addEventListener(
    "keydown",
    (arg) => {
      if (arg.metaKey || arg.ctrlKey || arg.altKey || local_47(arg.target)) {
        return;
      }
      let local = {
        KeyK: "k",
        KeyM: "m",
        KeyR: "r",
      };
      let local_2 =
        local_46[arg.key] ??
        local_46[arg.key.toLowerCase()] ??
        local_46[local[arg.code] ?? ""];
      if (!local_2) {
        return;
      }
      arg.preventDefault();
      if (arg.repeat && !arg.key.startsWith("Arrow")) {
        return;
      }
      local_2();
      fn_10(arg.key === "./entry-21.js" ? local_21 : null);
    },
    {
      signal: local_41.signal,
    },
  );
  document.addEventListener(
    "keyup",
    (arg) =>
      arg.key === "./entry-21.js" &&
      !local_47(arg.target) &&
      arg.preventDefault(),
    {
      signal: local_41.signal,
    },
  );
  function fn_10(arg) {
    arg?.animate(
      [
        {
          transform: "scale(0.92)",
        },
        {
          transform: "none",
        },
      ],
      {
        duration: 180,
        easing: "ease-out",
      },
    );
  }
  local_8.addEventListener("cancel", (arg) => {
    arg.preventDefault();
    local_42();
  });
  document.body.append(local_8);
  document.documentElement.style.overflow = "hidden";
  local_8.showModal();
  document.activeElement?.blur();
  local_2.currentTime = local_10b1f87d();
  fn_8(local_33);
  fn_9();
  requestAnimationFrame(() => local_8.setAttribute("data-open", ""));
  fn_2().catch(() => fn_7());
}
const local_917587e1 = "./assets/oh-1.mp3";
const local_afa12f61 = "./assets/oh-2.mp3";
const local_77788157 = "./assets/crunch-1.mp3";
const local_acd7c89f = "./assets/crunch-2.mp3";
const local_6d9eb63d = "./assets/crunch-3.mp3";
const local_d46cde2b = "./assets/crunch-4.mp3";
const local_f06debfc_17 = 6;
const local_f06debfc_18 = 9;
const local_f06debfc_19 = 420;
const local_03fc307c = "Мем «бля, буду крабсбургером»";
const local_582a3b5a = matchMedia("(prefers-reduced-motion: reduce)");
function fn_f72e68e4(arg, arg_2, arg_3, arg_4, arg_5) {
  if (local_582a3b5a.matches) {
    return;
  }
  for (let local = 0; local < local_f06debfc_18; local++) {
    let local = document.createElement("i");
    local.className = "ne-crab-crumb";
    let local_2 = 3 + Math.random() * 6;
    local.style.width = `${local_2}px`;
    local.style.height = `${local_2 * (0.6 + Math.random() * 0.5)}px`;
    local.style.left = `${arg_2}px`;
    local.style.top = `${arg_3}px`;
    local.style.backgroundImage = `url("${local_2861d520}")`;
    local.style.backgroundPosition = `${(arg_5.x + (Math.random() - 0.5) * 0.2) * 100}% ${(arg_5.y + (Math.random() - 0.5) * 0.2) * 100}%`;
    arg.append(local);
    let local_3 = arg_4 + (Math.random() - 0.5) * 1.6;
    let local_4 = 24 + Math.random() * 60;
    let local_5 = Math.cos(local_3) * local_4;
    let local_6 = Math.sin(local_3) * local_4;
    let local_7 = (Math.random() - 0.5) * 540;
    local
      .animate(
        [
          {
            transform: "translate(-50%, -50%)",
            opacity: 1,
            easing: "ease-out",
          },
          {
            transform: `translate(calc(-50% + ${local_5}px), calc(-50% + ${local_6}px)) rotate(${local_7 / 2}deg)`,
            opacity: 1,
            offset: 0.45,
            easing: "ease-in",
          },
          {
            transform: `translate(calc(-50% + ${local_5 * 1.2}px), calc(-50% + ${local_6 + 70}px)) rotate(${local_7}deg)`,
            opacity: 0,
          },
        ],
        {
          duration: 650 + Math.random() * 350,
        },
      )
      .finished.then(() => local.remove());
  }
}
function fn_d6015c29(arg, arg_2) {
  arg.classList.remove(arg_2);
  arg.offsetWidth;
  arg.classList.add(arg_2);
}
function fn_dc586b34() {
  let local = document.createElement("button");
  local.type = "button";
  local.className = "ne-crab";
  local.setAttribute("aria-label", local_03fc307c);
  let local_2 = fn_ce75a53b(local_2861d520);
  local.append(local_2.canvas);
  let local_3 = document.createElement("div");
  local_3.className = "ne-crab-crumbs";
  document.body.append(local, local_3);
  requestAnimationFrame(() => local.setAttribute("data-shown", ""));
  if (local_582a3b5a.matches) {
    local.style.translate =
      "calc(100vw - 100% - 24px) calc(100vh - 100% - 24px)";
  }
  let local_4 = local_582a3b5a.matches
    ? undefined
    : fn_06e930fe(local, ({ corner: arg }) =>
        fn_d6015c29(local, arg ? "ne-crab-corner" : "ne-crab-hit"),
      );
  let local_5 = fn_d84cad71({
    ohFirst: local_917587e1,
    ohSecond: local_afa12f61,
    crunch1: local_77788157,
    crunch2: local_acd7c89f,
    crunch3: local_6d9eb63d,
    crunch4: local_d46cde2b,
  });
  local_5.load();
  fn_2cb14dec(() => void local_5.open());
  let local_6 = () => {
    local_5.open();
    local_5.hit(
      local_7 === 1 ? ["crunch1"] : ["crunch2", "crunch3", "crunch4"],
      {
        gain: 1,
      },
    );
    return local_5.hit([local_7 % 2 ? "ohFirst" : "ohSecond"], {
      gain: 0.8,
      isExact: true,
    });
  };
  let local_7 = 0;
  let local_8 = () => {
    local_7 = 0;
    local_2.reset();
    local.removeAttribute("data-eaten");
    local_4?.resume();
  };
  local.addEventListener("click", (arg) => {
    if (local_7 >= local_f06debfc_17) {
      return;
    }
    local_7 += 1;
    navigator.vibrate?.(12);
    let local = local_6() * 1000;
    let local_2 = local_2.bite(arg.clientX, arg.clientY, 0.85 + local_7 * 0.12);
    fn_f72e68e4(local_3, local_2.x, local_2.y, local_2.outward, local_2.from);
    fn_d6015c29(local, "ne-crab-chomp");
    if (local_7 < local_f06debfc_17) {
      return;
    }
    local.setAttribute("data-eaten", "");
    setTimeout(
      () => {
        local_4?.pause();
        fn_262a804f({
          onClose: local_8,
        });
        fn_31ee8fe6();
      },
      Math.max(local_f06debfc_19, local),
    );
  });
}
fn_dc586b34();
