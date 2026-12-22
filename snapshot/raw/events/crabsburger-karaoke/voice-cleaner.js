import { transform } from "./fft.js";

const SIZE = 1024;
const HOP = 256;
const BINS = SIZE / 2 + 1;
const FRAME_SECONDS = HOP / sampleRate;

// The noise floor of a bin is its quietest moment over the last few seconds, long enough to outlast a held note.
const WINDOWS = 8;
const WINDOW_FRAMES = Math.round(0.75 / FRAME_SECONDS);
// A minimum sits well below the mean of the noise it came from.
const MINIMUM_BIAS = 2.2;
// Keeps the division by the noise finite on digital silence.
const NOISE_FLOOR = 1e-9;
const PRIOR_SMOOTHING = 0.96;
const BIN_FLOOR = 0.06;

const VOICE_BAND = [120, 4000];
const GATE_OPEN_SNR = 4;
const GATE_FLOOR = 0.12;
const GATE_HOLD_FRAMES = Math.round(0.18 / FRAME_SECONDS);

const ESS_BAND = [5000, 10500];
const ESS_SHARE = 0.3;
const ESS_FLOOR = 0.35;

// A mic that is muted or still starting gives digital silence, which says nothing about the room.
const SILENT_POWER = 1e-7;
const SETTLE_FRAMES = SIZE / HOP + 2;

const TARGET_RMS = 0.1;
const MIN_VOICE_RMS = 0.002;
const LEVEL_RANGE = [0.3, 10];

const smoothing = (seconds) => Math.exp(-FRAME_SECONDS / seconds);
const GATE_ATTACK = smoothing(0.006);
const GATE_RELEASE = smoothing(0.12);
const LEVEL_FAST = smoothing(0.15);
const LEVEL_SLOW = smoothing(1.2);
const POWER_SMOOTHING = smoothing(0.04);
const binOf = (hz) => Math.min(BINS - 1, Math.round((hz * SIZE) / sampleRate));

const hann = Float32Array.from({ length: SIZE }, (_, i) => Math.sqrt(0.5 - 0.5 * Math.cos((2 * Math.PI * i) / SIZE)));
// Four overlapping Hann windows add up to two.
const OVERLAP_GAIN = HOP / (SIZE / 2);

/** Takes the room out of a singing voice, softens its sibilants and keeps its loudness even. */
class VoiceCleaner extends AudioWorkletProcessor {
  input = new Float32Array(SIZE);
  output = new Float32Array(SIZE);
  ready = new Float32Array(HOP);
  position = 0;
  re = new Float32Array(SIZE);
  im = new Float32Array(SIZE);
  smooth = new Float32Array(BINS);
  minima = Array.from({ length: WINDOWS }, () => new Float32Array(BINS).fill(Infinity));
  noise = new Float32Array(BINS).fill(NOISE_FLOOR);
  prior = new Float32Array(BINS);
  gains = new Float32Array(BINS);
  frames = 0;
  settling = SETTLE_FRAMES;
  gate = 0;
  hold = 0;
  ess = 1;
  loudness = 0;
  level = 1;

  process([[channel] = []], [outputs]) {
    const out = outputs[0];
    for (let i = 0; i < out.length; i++) {
      this.input[SIZE - HOP + this.position] = channel ? channel[i] : 0;
      out[i] = this.ready[this.position];
      if (++this.position === HOP) {
        this.position = 0;
        this.frame();
      }
    }
    return true;
  }

  frame() {
    const { re, im, input, output } = this;
    for (let i = 0; i < SIZE; i++) re[i] = input[i] * hann[i];
    im.fill(0);
    transform(re, im);
    this.learnNoise();
    this.suppress();
    for (let k = 0; k < BINS; k++) {
      const gain = this.gains[k];
      re[k] *= gain;
      im[k] *= -gain;
      if (k > 0 && k < BINS - 1) {
        re[SIZE - k] = re[k];
        im[SIZE - k] = -im[k];
      }
    }
    transform(re, im);
    for (let i = 0; i < SIZE; i++) output[i] += (re[i] / SIZE) * hann[i] * OVERLAP_GAIN;
    this.ready.set(output.subarray(0, HOP));
    output.copyWithin(0, HOP);
    output.fill(0, SIZE - HOP);
    input.copyWithin(0, HOP);
  }

  learnNoise() {
    const { re, im, smooth, minima, noise, frames } = this;
    let heard = 0;
    for (let k = 0; k < BINS; k++) heard += re[k] * re[k] + im[k] * im[k];
    this.settling = heard < SILENT_POWER ? SETTLE_FRAMES : Math.max(0, this.settling - 1);
    if (this.settling) return;
    const current = minima[Math.floor(frames / WINDOW_FRAMES) % WINDOWS];
    const isFreshWindow = frames % WINDOW_FRAMES === 0;
    for (let k = 0; k < BINS; k++) {
      const power = re[k] * re[k] + im[k] * im[k];
      smooth[k] = frames ? smooth[k] * POWER_SMOOTHING + power * (1 - POWER_SMOOTHING) : power;
      current[k] = isFreshWindow ? smooth[k] : Math.min(current[k], smooth[k]);
      let quietest = Infinity;
      for (const window of minima) quietest = Math.min(quietest, window[k]);
      noise[k] = quietest * MINIMUM_BIAS + NOISE_FLOOR;
    }
    this.frames++;
  }

  suppress() {
    const { re, im, noise, prior, gains } = this;
    const [voiceLow, voiceHigh] = VOICE_BAND.map(binOf);
    const [essLow, essHigh] = ESS_BAND.map(binOf);
    let voice = 0;
    let room = 0;
    let ess = 0;
    let total = 1e-12;
    for (let k = 0; k < BINS; k++) {
      const power = re[k] * re[k] + im[k] * im[k];
      const posterior = Math.min(power / noise[k], 1e4);
      const snr = PRIOR_SMOOTHING * prior[k] + (1 - PRIOR_SMOOTHING) * Math.max(posterior - 1, 0);
      const gain = Math.max(snr / (1 + snr), BIN_FLOOR);
      prior[k] = gain * gain * posterior;
      gains[k] = gain;
      const clean = power * gain * gain;
      total += clean;
      if (k >= essLow && k <= essHigh) ess += clean;
      if (k < voiceLow || k > voiceHigh) continue;
      voice += power;
      room += noise[k];
    }

    const isVoice = this.frames > 0 && !this.settling && voice > room * GATE_OPEN_SNR;
    this.hold = isVoice ? GATE_HOLD_FRAMES : Math.max(0, this.hold - 1);
    const gateTarget = this.hold ? 1 : GATE_FLOOR;
    const gatePace = gateTarget > this.gate ? GATE_ATTACK : GATE_RELEASE;
    this.gate = this.gate * gatePace + gateTarget * (1 - gatePace);

    // Parseval: the window carries half of the power, the mirrored bins the other half of the spectrum.
    if (isVoice) this.follow(Math.sqrt((4 * total) / SIZE) / Math.sqrt(SIZE));
    const essTarget = Math.max(ESS_FLOOR, Math.min(1, Math.sqrt((ESS_SHARE * total) / (ess + 1e-12))));
    this.ess += (essTarget - this.ess) * 0.5;

    const overall = this.gate * this.level;
    for (let k = 0; k < BINS; k++) gains[k] *= k >= essLow && k <= essHigh ? overall * this.ess : overall;
  }

  follow(rms) {
    this.loudness = this.loudness ? this.loudness * LEVEL_FAST + rms * (1 - LEVEL_FAST) : rms;
    if (this.loudness < MIN_VOICE_RMS) return;
    const target = Math.min(Math.max(TARGET_RMS / this.loudness, LEVEL_RANGE[0]), LEVEL_RANGE[1]);
    const pace = target < this.level ? LEVEL_FAST : LEVEL_SLOW;
    this.level = this.level * pace + target * (1 - pace);
  }
}

registerProcessor("ne-voice-cleaner", VoiceCleaner);

/** Hands the music and the raw microphone to the page side by side, to find how late the singer is heard. */
class EchoTap extends AudioWorkletProcessor {
  process([[music, mic] = []]) {
    if (music && mic) this.port.postMessage([music.slice(), mic.slice()]);
    return true;
  }
}

registerProcessor("ne-echo-tap", EchoTap);
