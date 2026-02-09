import * as Tone from "tone";

let audioInitialized = false;
let muted = false;

let padSynth: Tone.PolySynth | null = null;
let bassSynth: Tone.Synth | null = null;
let sfxSynth: Tone.PolySynth | null = null;
let noiseSynth: Tone.NoiseSynth | null = null;
let ambientInterval: ReturnType<typeof setInterval> | null = null;

const PAD_CHORDS = [
  ["C3", "E3", "G3", "B3"],
  ["A2", "C3", "E3", "G3"],
  ["F2", "A2", "C3", "E3"],
  ["G2", "B2", "D3", "F#3"],
  ["D3", "F#3", "A3", "C4"],
  ["E2", "G2", "B2", "D3"],
];
let chordIndex = 0;

const BASS_NOTES = ["C2", "A1", "F1", "G1", "D2", "E1"];

export async function initAudio(): Promise<void> {
  if (audioInitialized) return;

  try {
    await Tone.start();

    const reverb = new Tone.Reverb({ decay: 4, wet: 0.5 }).toDestination();
    await reverb.ready;

    const delay = new Tone.FeedbackDelay({ delayTime: "8n.", feedback: 0.2, wet: 0.15 }).connect(reverb);

    padSynth = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: "sine" },
      envelope: { attack: 1.5, decay: 0.5, sustain: 0.8, release: 3 },
      volume: -20,
    }).connect(delay);

    bassSynth = new Tone.Synth({
      oscillator: { type: "triangle" },
      envelope: { attack: 0.8, decay: 0.3, sustain: 0.6, release: 2 },
      volume: -26,
    }).connect(reverb);

    sfxSynth = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: "triangle" },
      envelope: { attack: 0.005, decay: 0.1, sustain: 0, release: 0.15 },
      volume: -10,
    }).toDestination();

    noiseSynth = new Tone.NoiseSynth({
      noise: { type: "brown" },
      envelope: { attack: 0.005, decay: 0.15, sustain: 0, release: 0.05 },
      volume: -16,
    }).toDestination();

    startAmbientLoop();

    audioInitialized = true;
  } catch (e) {
    console.error("Audio init failed:", e);
  }
}

function startAmbientLoop() {
  if (ambientInterval) clearInterval(ambientInterval);

  function playChord() {
    if (muted || !padSynth || !bassSynth) return;
    const chord = PAD_CHORDS[chordIndex % PAD_CHORDS.length];
    const bass = BASS_NOTES[chordIndex % BASS_NOTES.length];
    padSynth.triggerAttackRelease(chord, "2n");
    bassSynth.triggerAttackRelease(bass, "2n");
    chordIndex++;
  }

  playChord();
  ambientInterval = setInterval(playChord, 3500);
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
