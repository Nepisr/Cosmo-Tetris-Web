import * as Tone from "tone";

let audioInitialized = false;
let muted = false;

let ambientSynth: Tone.FMSynth | null = null;
let ambientLoop: Tone.Loop | null = null;
let reverb: Tone.Reverb | null = null;
let sfxSynth: Tone.Synth | null = null;
let noiseSynth: Tone.NoiseSynth | null = null;

const AMBIENT_NOTES = ["C2", "E2", "G2", "B2", "D3", "F#2", "A2"];
let noteIndex = 0;

export async function initAudio(): Promise<void> {
  if (audioInitialized) return;

  await Tone.start();

  reverb = new Tone.Reverb({ decay: 6, wet: 0.7 }).toDestination();

  ambientSynth = new Tone.FMSynth({
    harmonicity: 2,
    modulationIndex: 3,
    oscillator: { type: "sine" },
    modulation: { type: "triangle" },
    envelope: { attack: 2, decay: 1, sustain: 0.6, release: 4 },
    modulationEnvelope: { attack: 0.5, decay: 0.3, sustain: 0.8, release: 2 },
    volume: -22,
  }).connect(reverb);

  sfxSynth = new Tone.Synth({
    oscillator: { type: "triangle" },
    envelope: { attack: 0.005, decay: 0.1, sustain: 0, release: 0.1 },
    volume: -12,
  }).toDestination();

  noiseSynth = new Tone.NoiseSynth({
    noise: { type: "brown" },
    envelope: { attack: 0.005, decay: 0.15, sustain: 0, release: 0.05 },
    volume: -18,
  }).toDestination();

  ambientLoop = new Tone.Loop((time) => {
    if (ambientSynth && !muted) {
      const note = AMBIENT_NOTES[noteIndex % AMBIENT_NOTES.length];
      ambientSynth.triggerAttackRelease(note, "4n", time);
      noteIndex++;
    }
  }, "2n");

  Tone.getTransport().bpm.value = 40;
  ambientLoop.start(0);
  Tone.getTransport().start();

  audioInitialized = true;
}

export function playMove(): void {
  if (muted || !sfxSynth) return;
  sfxSynth.triggerAttackRelease("C6", "32n", Tone.now(), 0.3);
}

export function playRotate(): void {
  if (muted || !sfxSynth) return;
  sfxSynth.triggerAttackRelease("E6", "32n", Tone.now(), 0.4);
}

export function playHardDrop(): void {
  if (muted || !noiseSynth) return;
  noiseSynth.triggerAttackRelease("16n", Tone.now(), 0.6);
}

export function playLineClear(lines: number): void {
  if (muted || !sfxSynth) return;
  const now = Tone.now();
  const notes = lines >= 4
    ? ["C5", "E5", "G5", "C6"]
    : lines >= 2
      ? ["E5", "G5", "B5"]
      : ["G5", "B5"];
  notes.forEach((note, i) => {
    sfxSynth!.triggerAttackRelease(note, "16n", now + i * 0.08, 0.5);
  });
}

export function playGameOver(): void {
  if (muted || !sfxSynth) return;
  const now = Tone.now();
  const notes = ["E4", "D4", "C4", "B3", "A3"];
  notes.forEach((note, i) => {
    sfxSynth!.triggerAttackRelease(note, "8n", now + i * 0.2, 0.4);
  });
}

export function playMenuSelect(): void {
  if (muted || !sfxSynth) return;
  sfxSynth.triggerAttackRelease("A5", "32n", Tone.now(), 0.35);
}

export function setMuted(value: boolean): void {
  muted = value;
  if (muted) {
    Tone.getDestination().volume.value = -Infinity;
  } else {
    Tone.getDestination().volume.value = 0;
  }
}

export function isMuted(): boolean {
  return muted;
}

export function isInitialized(): boolean {
  return audioInitialized;
}
