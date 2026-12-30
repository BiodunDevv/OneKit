import { getAudioContext, playerGain, retainAudioContext } from '@/registry/lib/audio-context';

const DURATION = 0.016;
const MASTER_GAIN = 0.055;

const MODES = [
  { frequency: 980, decay: 0.0038, gain: 0.5, phase: 0 },
  { frequency: 1820, decay: 0.0024, gain: 0.3, phase: 0.65 },
  { frequency: 3160, decay: 0.00115, gain: 0.12, phase: 1.3 },
] as const;

const buffers = new WeakMap<AudioContext, AudioBuffer>();

function buildClickBuffer(context: AudioContext): AudioBuffer {
  const sampleRate = context.sampleRate;
  const length = Math.ceil(DURATION * sampleRate);
  const buffer = context.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  let peak = 0;
  let previousNoise = 0;
  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const attack = Math.min(1, t / 0.00012);
    const fadeOut = Math.min(1, (DURATION - t) / 0.001);
    let resonance = 0;
    for (const mode of MODES) {
      resonance +=
        Math.sin(2 * Math.PI * mode.frequency * t + mode.phase) *
        Math.exp(-t / mode.decay) *
        mode.gain;
    }

    const noise = Math.random() * 2 - 1;
    const transient = (noise - previousNoise) * Math.exp(-t / 0.00038) * 0.035;
    previousNoise = noise;

    data[i] = (resonance + transient) * attack * fadeOut;
    peak = Math.max(peak, Math.abs(data[i]!));
  }
  if (peak > 0) {
    const norm = 0.9 / peak;
    for (let i = 0; i < length; i++) data[i]! *= norm;
  }

  return buffer;
}

function prepareOutput() {
  const ctx = getAudioContext();
  if (!ctx) return null;
  let buffer = buffers.get(ctx);
  if (!buffer) {
    buffer = buildClickBuffer(ctx);
    buffers.set(ctx, buffer);
  }
  return { ctx, gain: playerGain(ctx, 'tick', MASTER_GAIN), buffer };
}

interface TickPlayer {
  prepare: () => void;
  play: (rate?: number) => void;
  dispose: () => void;
}

export function createTickPlayer(): TickPlayer {
  const release = retainAudioContext();
  let disposed = false;
  let activeSource: AudioBufferSourceNode | null = null;

  return {
    prepare() {
      if (disposed) return;
      prepareOutput();
    },
    play(rate = 1) {
      if (disposed) return;
      const ready = prepareOutput();
      if (!ready) return;
      const { ctx, gain, buffer } = ready;
      activeSource?.stop();
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.playbackRate.value = rate;
      source.connect(gain);
      source.onended = () => {
        source.disconnect();
        if (activeSource === source) activeSource = null;
      };
      activeSource = source;
      source.start();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      activeSource?.stop();
      activeSource = null;
      release();
    },
  };
}
