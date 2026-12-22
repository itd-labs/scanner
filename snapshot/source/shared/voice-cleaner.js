import { transform as imported } from "./fft.js";
const local_f06debfc = 1024;
const local_f06debfc_2 = 256;
const local_c14841d2 = local_f06debfc / 2 + 1;
const local_8c31b8fb = local_f06debfc_2 / sampleRate;
const local_f06debfc_3 = 8;
const local_b6007b67 = Math.round(0.75 / local_8c31b8fb);
const local_f06debfc_4 = 2.2;
const local_0c734274 = 1e-9;
const local_f06debfc_5 = 0.96;
const local_f06debfc_6 = 0.06;
const local_15213d5c = [120, 4000];
const local_f06debfc_7 = 4;
const local_f06debfc_8 = 0.12;
const local_b6007b67_2 = Math.round(0.18 / local_8c31b8fb);
const local_15213d5c_2 = [5000, 10500];
const local_f06debfc_9 = 0.3;
const local_f06debfc_10 = 0.35;
const local_0c734274_2 = 1e-7;
const local_e14e4f83 = local_f06debfc / local_f06debfc_2 + 2;
const local_f06debfc_11 = 0.1;
const local_f06debfc_12 = 0.002;
const local_15213d5c_3 = [0.3, 10];
const local_feb733e9 = (arg) => Math.exp(-local_8c31b8fb / arg);
const local_8d11db7f = local_feb733e9(0.006);
const local_8d11db7f_2 = local_feb733e9(0.12);
const local_8d11db7f_3 = local_feb733e9(0.15);
const local_8d11db7f_4 = local_feb733e9(1.2);
const local_8d11db7f_5 = local_feb733e9(0.04);
const local_c72ecf6a = (arg) =>
  Math.min(local_c14841d2 - 1, Math.round((arg * local_f06debfc) / sampleRate));
const local_80455102 = Float32Array.from(
  {
    length: local_f06debfc,
  },
  (arg, arg_2) =>
    Math.sqrt(0.5 - 0.5 * Math.cos((2 * Math.PI * arg_2) / local_f06debfc)),
);
const local_27c8341c = local_f06debfc_2 / (local_f06debfc / 2);
class clazz_c3a63bf7 extends AudioWorkletProcessor {
  input = new Float32Array(local_f06debfc);
  output = new Float32Array(local_f06debfc);
  ready = new Float32Array(local_f06debfc_2);
  position = 0;
  re = new Float32Array(local_f06debfc);
  im = new Float32Array(local_f06debfc);
  smooth = new Float32Array(local_c14841d2);
  minima = Array.from(
    {
      length: local_f06debfc_3,
    },
    () => new Float32Array(local_c14841d2).fill(Infinity),
  );
  noise = new Float32Array(local_c14841d2).fill(local_0c734274);
  prior = new Float32Array(local_c14841d2);
  gains = new Float32Array(local_c14841d2);
  frames = 0;
  settling = local_e14e4f83;
  gate = 0;
  hold = 0;
  ess = 1;
  loudness = 0;
  level = 1;
  process([[arg] = []], [arg_2]) {
    const local = arg_2[0];
    for (let local = 0; local < local.length; local++) {
      this.input[local_f06debfc - local_f06debfc_2 + this.position] = arg
        ? arg[local]
        : 0;
      local[local] = this.ready[this.position];
      if (++this.position === local_f06debfc_2) {
        this.position = 0;
        this.frame();
      }
    }
    return true;
  }
  frame() {
    const { re: local, im: local_2, input: local_3, output: local_4 } = this;
    for (let local = 0; local < local_f06debfc; local++) {
      local[local] = local_3[local] * local_80455102[local];
    }
    local_2.fill(0);
    imported(local, local_2);
    this.learnNoise();
    this.suppress();
    for (let local = 0; local < local_c14841d2; local++) {
      const local = this.gains[local];
      local[local] *= local;
      local_2[local] *= -local;
      if (local > 0 && local < local_c14841d2 - 1) {
        local[local_f06debfc - local] = local[local];
        local_2[local_f06debfc - local] = -local_2[local];
      }
    }
    imported(local, local_2);
    for (let local = 0; local < local_f06debfc; local++) {
      local_4[local] +=
        (local[local] / local_f06debfc) *
        local_80455102[local] *
        local_27c8341c;
    }
    this.ready.set(local_4.subarray(0, local_f06debfc_2));
    local_4.copyWithin(0, local_f06debfc_2);
    local_4.fill(0, local_f06debfc - local_f06debfc_2);
    local_3.copyWithin(0, local_f06debfc_2);
  }
  learnNoise() {
    const {
      re: local,
      im: local_2,
      smooth: local_3,
      minima: local_4,
      noise: local_5,
      frames: local_6,
    } = this;
    let local_7 = 0;
    for (let local = 0; local < local_c14841d2; local++) {
      local_7 += local[local] * local[local] + local_2[local] * local_2[local];
    }
    this.settling =
      local_7 < local_0c734274_2
        ? local_e14e4f83
        : Math.max(0, this.settling - 1);
    if (this.settling) {
      return;
    }
    const local_8 =
      local_4[Math.floor(local_6 / local_b6007b67) % local_f06debfc_3];
    const local_9 = local_6 % local_b6007b67 === 0;
    for (let local = 0; local < local_c14841d2; local++) {
      const local =
        local[local] * local[local] + local_2[local] * local_2[local];
      local_3[local] = local_6
        ? local_3[local] * local_8d11db7f_5 + local * (1 - local_8d11db7f_5)
        : local;
      local_8[local] = local_9
        ? local_3[local]
        : Math.min(local_8[local], local_3[local]);
      let local_2 = Infinity;
      for (const local of local_4) {
        local_2 = Math.min(local_2, local[local]);
      }
      local_5[local] = local_2 * local_f06debfc_4 + local_0c734274;
    }
    this.frames++;
  }
  suppress() {
    const {
      re: local,
      im: local_2,
      noise: local_3,
      prior: local_4,
      gains: local_5,
    } = this;
    const [local_6, local_7] = local_15213d5c.map(local_c72ecf6a);
    const [local_8, local_9] = local_15213d5c_2.map(local_c72ecf6a);
    let local_10 = 0;
    let local_11 = 0;
    let local_12 = 0;
    let local_13 = 1e-12;
    for (let local = 0; local < local_c14841d2; local++) {
      const local =
        local[local] * local[local] + local_2[local] * local_2[local];
      const local_2 = Math.min(local / local_3[local], 10000);
      const local_3 =
        local_f06debfc_5 * local_4[local] +
        (1 - local_f06debfc_5) * Math.max(local_2 - 1, 0);
      const local_4 = Math.max(local_3 / (1 + local_3), local_f06debfc_6);
      local_4[local] = local_4 * local_4 * local_2;
      local_5[local] = local_4;
      const local_5 = local * local_4 * local_4;
      local_13 += local_5;
      if (local >= local_8 && local <= local_9) {
        local_12 += local_5;
      }
      if (local < local_6 || local > local_7) {
        continue;
      }
      local_10 += local;
      local_11 += local_3[local];
    }
    const local_14 =
      this.frames > 0 &&
      !this.settling &&
      local_10 > local_11 * local_f06debfc_7;
    this.hold = local_14 ? local_b6007b67_2 : Math.max(0, this.hold - 1);
    const local_15 = this.hold ? 1 : local_f06debfc_8;
    const local_16 = local_15 > this.gate ? local_8d11db7f : local_8d11db7f_2;
    this.gate = this.gate * local_16 + local_15 * (1 - local_16);
    if (local_14) {
      this.follow(
        Math.sqrt((4 * local_13) / local_f06debfc) / Math.sqrt(local_f06debfc),
      );
    }
    const local_17 = Math.max(
      local_f06debfc_10,
      Math.min(
        1,
        Math.sqrt((local_f06debfc_9 * local_13) / (local_12 + 1e-12)),
      ),
    );
    this.ess += (local_17 - this.ess) * 0.5;
    const local_18 = this.gate * this.level;
    for (let local = 0; local < local_c14841d2; local++) {
      local_5[local] *=
        local >= local_8 && local <= local_9 ? local_18 * this.ess : local_18;
    }
  }
  follow(arg) {
    this.loudness = this.loudness
      ? this.loudness * local_8d11db7f_3 + arg * (1 - local_8d11db7f_3)
      : arg;
    if (this.loudness < local_f06debfc_12) {
      return;
    }
    const local = Math.min(
      Math.max(local_f06debfc_11 / this.loudness, local_15213d5c_3[0]),
      local_15213d5c_3[1],
    );
    const local_2 = local < this.level ? local_8d11db7f_3 : local_8d11db7f_4;
    this.level = this.level * local_2 + local * (1 - local_2);
  }
}
registerProcessor("ne-voice-cleaner", clazz_c3a63bf7);
class clazz_b94f9b40 extends AudioWorkletProcessor {
  process([[arg, arg_2] = []]) {
    if (arg && arg_2) {
      this.port.postMessage([arg.slice(), arg_2.slice()]);
    }
    return true;
  }
}
registerProcessor("ne-echo-tap", clazz_b94f9b40);
