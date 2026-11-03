import { AmbientSoundType } from '../types';

let audioCtx: AudioContext | null = null;
let activeSourceNode: AudioNode | null = null;
let activeGainNode: GainNode | null = null;
let currentSound: AmbientSoundType = 'off';

const getAudioContext = (): AudioContext | null => {
  if (!audioCtx && typeof window !== 'undefined') {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
};

export const stopAmbientSound = () => {
  if (activeSourceNode) {
    try {
      (activeSourceNode as AudioBufferSourceNode).stop();
      activeSourceNode.disconnect();
    } catch {
      // Ignore
    }
    activeSourceNode = null;
  }
  currentSound = 'off';
};

export const getCurrentAmbientSound = () => currentSound;

export const playAmbientSound = (type: AmbientSoundType) => {
  stopAmbientSound();
  if (type === 'off') return;

  const ctx = getAudioContext();
  if (!ctx) return;

  currentSound = type;
  const bufferSize = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  if (type === 'rain') {
    // Pink-filtered rain noise
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      data[i] = (b0 + b1 + b2) * 0.18;
    }
  } else if (type === 'brown') {
    // Warm brown noise for ADHD focus
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 1.8;
    }
  } else if (type === 'waves') {
    // Ocean swells
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      const t = i / ctx.sampleRate;
      const swell = (Math.sin(t * Math.PI * 0.5) + 1) * 0.5;
      data[i] = white * 0.12 * swell;
    }
  } else if (type === 'zen') {
    // Warm singing bowl harmonic
    for (let i = 0; i < bufferSize; i++) {
      const t = i / ctx.sampleRate;
      data[i] = (Math.sin(2 * Math.PI * 216 * t) * 0.2 +
                 Math.sin(2 * Math.PI * 432 * t) * 0.1 +
                 Math.sin(2 * Math.PI * 648 * t) * 0.05) * 0.3;
    }
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  noise.loop = true;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.08, ctx.currentTime);

  noise.connect(gain);
  gain.connect(ctx.destination);

  noise.start();
  activeSourceNode = noise;
  activeGainNode = gain;
};
