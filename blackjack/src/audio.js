/**
 * SALON 21 — a tiny, dependency-free Web Audio soundscape.
 *
 * Everything is synthesised in the browser: a low D-minor lounge pad, soft
 * rain against the windows, sparse Rhodes-like notes, and tactile card, chip
 * and win cues. No audio files to download and no autoplay: the context is
 * created from the first deliberate user gesture.
 */

const LOUNGE_NOTES = [293.66, 349.23, 392.0, 440.0, 523.25, 587.33, 698.46, 783.99, 880.0];
const PAD_VOICES = [
  { hz: 73.42, type: 'triangle', gain: 0.028 },
  { hz: 110.0, type: 'sine', gain: 0.022 },
  { hz: 174.61, type: 'triangle', gain: 0.013 },
  { hz: 261.63, type: 'sine', gain: 0.012 },
  { hz: 329.63, type: 'sine', gain: 0.008 },
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export class SalonAudio {
  constructor() {
    this.enabled = true;
    this.ctx = null;
    this.master = null;
    this.ambientBus = null;
    this.sfxBus = null;
    this.reverb = null;
    this.noiseCache = null;
    this._ambientStarted = false;
    this._noteTimer = null;
    this._firstNoteTimer = null;
    this._ambientLevel = 0.16;
  }

  /** Create the audio graph once and resume it from a user gesture. */
  async unlock() {
    if (!this.enabled) return;
    if (!this._ensure()) return;
    try {
      if (this.ctx.state === 'suspended') await this.ctx.resume();
      this._startAmbience();
    } catch {
      /* Audio is an enhancement; never break gameplay if the device refuses it. */
    }
  }

  _ensure() {
    if (this.ctx) return true;
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return false;
    try {
      const ctx = new AudioCtor();
      this.ctx = ctx;

      const master = ctx.createGain();
      master.gain.value = this.enabled ? 0.82 : 0;
      const limiter = ctx.createDynamicsCompressor();
      limiter.threshold.value = -16;
      limiter.knee.value = 18;
      limiter.ratio.value = 3;
      limiter.attack.value = 0.006;
      limiter.release.value = 0.25;
      master.connect(limiter).connect(ctx.destination);
      this.master = master;

      const ambientBus = ctx.createGain();
      ambientBus.gain.value = this._ambientLevel;
      ambientBus.connect(master);
      this.ambientBus = ambientBus;

      const sfxBus = ctx.createGain();
      sfxBus.gain.value = 0.85;
      sfxBus.connect(master);
      this.sfxBus = sfxBus;

      const convolver = ctx.createConvolver();
      convolver.buffer = this._makeImpulse(2.8, 2.8);
      const wet = ctx.createGain();
      wet.gain.value = 0.24;
      convolver.connect(wet).connect(master);
      this.reverb = convolver;

      document.addEventListener('visibilitychange', () => {
        if (!this.ctx || !this.ambientBus) return;
        this.ambientBus.gain.setTargetAtTime(
          document.hidden ? 0 : this._ambientLevel,
          this.ctx.currentTime,
          0.18,
        );
      });
      return true;
    } catch {
      this.ctx = null;
      return false;
    }
  }

  _makeNoise(seconds = 2.4) {
    const ctx = this.ctx;
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let brown = 0;
    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      brown = (brown + 0.035 * white) / 1.035;
      data[i] = white * 0.55 + brown * 2.8;
    }
    return buffer;
  }

  _makeImpulse(seconds = 2.4, decay = 2.4) {
    const ctx = this.ctx;
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let channel = 0; channel < 2; channel += 1) {
      const data = buffer.getChannelData(channel);
      for (let i = 0; i < length; i += 1) {
        const t = i / length;
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, decay) * (channel ? 0.86 : 1);
      }
    }
    return buffer;
  }

  _getNoiseBuffer() {
    if (!this.noiseCache) this.noiseCache = this._makeNoise(2.4);
    return this.noiseCache;
  }

  setEnabled(enabled) {
    this.enabled = Boolean(enabled);
    if (this.enabled) {
      this.unlock();
      return;
    }
    if (this.ctx && this.master) {
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(0, now, 0.035);
    }
  }

  _startAmbience() {
    if (this._ambientStarted || !this.ctx) return;
    this._ambientStarted = true;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    // Rain / room tone.
    const rain = ctx.createBufferSource();
    rain.buffer = this._getNoiseBuffer();
    rain.loop = true;
    const rainFilter = ctx.createBiquadFilter();
    rainFilter.type = 'bandpass';
    rainFilter.frequency.value = 1350;
    rainFilter.Q.value = 0.45;
    const rainGain = ctx.createGain();
    rainGain.gain.value = 0.022;
    rain.connect(rainFilter).connect(rainGain).connect(this.ambientBus);
    rain.start(now);
    const rainLfo = ctx.createOscillator();
    const rainLfoGain = ctx.createGain();
    rainLfo.frequency.value = 0.07;
    rainLfoGain.gain.value = 0.006;
    rainLfo.connect(rainLfoGain).connect(rainGain.gain);
    rainLfo.start(now);

    // Low, breathing lounge pad.
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.value = 560;
    padFilter.Q.value = 0.45;
    padFilter.connect(this.ambientBus);
    const filterLfo = ctx.createOscillator();
    const filterLfoGain = ctx.createGain();
    filterLfo.frequency.value = 0.045;
    filterLfoGain.gain.value = 170;
    filterLfo.connect(filterLfoGain).connect(padFilter.frequency);
    filterLfo.start(now);

    for (const voice of PAD_VOICES) {
      for (const detune of [-5, 6]) {
        const osc = ctx.createOscillator();
        osc.type = voice.type;
        osc.frequency.value = voice.hz;
        osc.detune.value = detune;
        const gain = ctx.createGain();
        gain.gain.value = voice.gain * 0.5;
        osc.connect(gain).connect(padFilter);
        osc.start(now);
      }
    }

    // Sub pulse — felt more than heard; keeps the room warm on laptop speakers.
    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.value = 36.71;
    const subGain = ctx.createGain();
    subGain.gain.value = 0.024;
    sub.connect(subGain).connect(this.ambientBus);
    sub.start(now);

    this._noteTimer = window.setInterval(() => this._loungePhrase(), 4100);
    this._firstNoteTimer = window.setTimeout(() => this._loungePhrase(), 850);
  }

  _loungePhrase() {
    if (!this.ctx || !this.enabled || document.hidden || this.ctx.state !== 'running') return;
    const count = Math.random() < 0.45 ? 2 : Math.random() < 0.7 ? 1 : 3;
    const start = Math.floor(Math.random() * (LOUNGE_NOTES.length - count - 1));
    const now = this.ctx.currentTime + 0.06;
    for (let i = 0; i < count; i += 1) {
      const hz = LOUNGE_NOTES[start + i];
      const delay = i * (0.24 + Math.random() * 0.1);
      const gain = 0.028 - i * 0.004;
      this._tone({
        freq: hz,
        type: 'sine',
        gain,
        start: now + delay,
        attack: 0.035,
        dur: 2.8,
        bus: 'ambient',
        reverb: 0.7,
        pan: -0.28 + (i % 2) * 0.5,
      });
      this._tone({
        freq: hz * 2.002,
        type: 'triangle',
        gain: gain * 0.2,
        start: now + delay,
        attack: 0.04,
        dur: 1.7,
        bus: 'ambient',
        reverb: 0.8,
      });
    }
  }

  _route(node, bus = 'sfx', reverb = 0, pan = 0) {
    let tail = node;
    if (pan && this.ctx.createStereoPanner) {
      const panner = this.ctx.createStereoPanner();
      panner.pan.value = Math.max(-1, Math.min(1, pan));
      tail.connect(panner);
      tail = panner;
    }
    tail.connect(bus === 'ambient' ? this.ambientBus : this.sfxBus);
    if (reverb > 0 && this.reverb) {
      const send = this.ctx.createGain();
      send.gain.value = reverb;
      tail.connect(send).connect(this.reverb);
    }
  }

  _tone({
    freq,
    type = 'sine',
    gain = 0.05,
    start = null,
    delay = 0,
    attack = 0.008,
    dur = 0.35,
    endFreq = null,
    bus = 'sfx',
    reverb = 0.12,
    pan = 0,
  }) {
    if (!this.ctx || !this.enabled) return;
    const ctx = this.ctx;
    const t0 = start ?? ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freq), t0);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + dur);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.linearRampToValueAtTime(Math.max(0.0001, gain), t0 + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(env);
    this._route(env, bus, reverb, pan);
    osc.start(t0);
    osc.stop(t0 + dur + 0.06);
  }

  _noise({
    gain = 0.05,
    start = null,
    delay = 0,
    dur = 0.1,
    type = 'bandpass',
    freq = 1800,
    endFreq = null,
    q = 0.8,
    reverb = 0.04,
    pan = 0,
    bus = 'sfx',
  }) {
    if (!this.ctx || !this.enabled) return;
    const ctx = this.ctx;
    const t0 = start ?? ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = this._getNoiseBuffer();
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.setValueAtTime(Math.max(20, freq), t0);
    if (endFreq) filter.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + dur);
    filter.Q.value = q;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.linearRampToValueAtTime(gain, t0 + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filter).connect(env);
    this._route(env, bus, reverb, pan);
    src.start(t0, Math.random() * 1.4, dur + 0.08);
  }

  ui() {
    this._tone({ freq: 660, endFreq: 720, type: 'sine', gain: 0.026, dur: 0.07, reverb: 0.04 });
  }

  card() {
    this._noise({ gain: 0.075, dur: 0.105, freq: 2600, endFreq: 900, q: 0.75, reverb: 0.08 });
    this._tone({ freq: 150, endFreq: 92, type: 'sine', gain: 0.028, dur: 0.08, reverb: 0.02 });
  }

  flip() {
    this._noise({ gain: 0.08, dur: 0.15, freq: 2100, endFreq: 780, q: 0.7, reverb: 0.1 });
  }

  chip(denomination = 25) {
    const base = { 5: 540, 25: 610, 100: 690, 500: 790, 1000: 890 }[denomination] || 640;
    const now = this.ctx ? this.ctx.currentTime : 0;
    for (const [i, dt] of [[0, 0], [1, 0.048]]) {
      this._noise({ gain: i ? 0.036 : 0.052, start: now + dt, dur: 0.028, type: 'highpass', freq: 1900, q: 0.5 });
      this._tone({ freq: base + i * 30, type: 'triangle', gain: 0.038, start: now + dt, dur: 0.075, reverb: 0.16 });
    }
  }

  doubleChip(denomination = 25) {
    this.chip(denomination);
    if (this.ctx) {
      const now = this.ctx.currentTime;
      this._noise({ gain: 0.043, start: now + 0.095, dur: 0.028, type: 'highpass', freq: 2200, q: 0.5 });
      this._tone({ freq: 860, type: 'triangle', gain: 0.034, start: now + 0.095, dur: 0.08 });
    }
  }

  shuffle() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    for (let i = 0; i < 6; i += 1) {
      this._noise({
        gain: 0.042 + (i % 2) * 0.014,
        start: now + i * 0.075,
        dur: 0.085,
        freq: 1900 - i * 130,
        endFreq: 1100,
        q: 0.8,
        pan: i % 2 ? 0.25 : -0.25,
        reverb: 0.1,
      });
    }
  }

  insurance() {
    this._tone({ freq: 587.33, type: 'triangle', gain: 0.036, dur: 0.18, reverb: 0.2 });
    this._tone({ freq: 739.99, type: 'triangle', gain: 0.03, delay: 0.11, dur: 0.22, reverb: 0.2 });
  }

  bust() {
    this._tone({ freq: 132, endFreq: 48, type: 'sine', gain: 0.14, dur: 0.34, reverb: 0.05 });
    this._tone({ freq: 293.66, endFreq: 220, type: 'triangle', gain: 0.04, delay: 0.05, dur: 0.28, reverb: 0.12 });
    this._noise({ gain: 0.07, dur: 0.13, type: 'lowpass', freq: 450, q: 0.5 });
  }

  lose() {
    this._tone({ freq: 196, endFreq: 155.56, type: 'sine', gain: 0.055, dur: 0.36, reverb: 0.16 });
    this._tone({ freq: 146.83, endFreq: 110, type: 'sine', gain: 0.045, delay: 0.16, dur: 0.5, reverb: 0.18 });
  }

  push() {
    this._tone({ freq: 349.23, type: 'sine', gain: 0.046, dur: 0.32, reverb: 0.16 });
    this._tone({ freq: 392.0, type: 'sine', gain: 0.036, delay: 0.11, dur: 0.38, reverb: 0.16 });
  }

  win(big = false) {
    const phrase = big
      ? [587.33, 739.99, 880.0, 1174.66, 1479.98, 1760.0]
      : [587.33, 739.99, 880.0, 1174.66];
    const step = big ? 0.075 : 0.09;
    phrase.forEach((hz, i) => {
      const delay = i * step;
      this._tone({ freq: hz, type: 'triangle', gain: big ? 0.058 : 0.05, delay, dur: 1.15, reverb: 0.52, pan: -0.22 + i * 0.09 });
      this._tone({ freq: hz * 2, type: 'sine', gain: 0.019, delay, dur: 0.8, reverb: 0.55, pan: 0.22 - i * 0.09 });
    });
    if (this.ctx) {
      const now = this.ctx.currentTime;
      for (let i = 0; i < (big ? 7 : 4); i += 1) {
        this._tone({
          freq: 1760 + i * 210,
          type: 'sine',
          gain: 0.015,
          start: now + 0.43 + i * 0.055,
          dur: 0.55,
          reverb: 0.6,
          pan: i % 2 ? 0.35 : -0.35,
        });
      }
    }
  }

  async playOutcome(result, big = false) {
    if (result === 'blackjack' || result === 'win') this.win(big || result === 'blackjack');
    else if (result === 'push') this.push();
    else if (result === 'bust') this.bust();
    else this.lose();
    if (big) {
      await sleep(180);
      this._noise({ gain: 0.038, dur: 0.85, type: 'highpass', freq: 5200, q: 0.4, reverb: 0.4 });
    }
  }
}
