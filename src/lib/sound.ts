"use client";

import { getRoom } from "./room";

/** Each sound is a handful of notes: [frequency, slide to, start, length, volume, waveform]. */
type Note = [from: number, to: number, start: number, length: number, volume: number, wave: OscillatorType];

const SOUNDS = {
  tap: [[520, 420, 0, 0.06, 0.12, "sine"]],
  move: [[260, 170, 0, 0.08, 0.3, "triangle"], [900, 500, 0, 0.02, 0.06, "square"]],
  capture: [[320, 110, 0, 0.14, 0.32, "triangle"], [1100, 300, 0, 0.03, 0.09, "square"], [180, 120, 0.07, 0.1, 0.22, "triangle"]],
  // A wooden clack, then two smaller bounces, in time with the falling disc.
  drop: [
    [240, 120, 0.26, 0.1, 0.42, "triangle"], [1400, 500, 0.26, 0.025, 0.1, "square"],
    [280, 150, 0.4, 0.07, 0.2, "triangle"], [310, 180, 0.48, 0.05, 0.1, "triangle"],
  ],
  flip: [[700, 380, 0, 0.05, 0.12, "triangle"], [420, 620, 0.05, 0.06, 0.08, "sine"]],
  match: [[660, 660, 0, 0.1, 0.18, "triangle"], [990, 990, 0.09, 0.2, 0.18, "triangle"]],
  scribble: [[480, 760, 0, 0.07, 0.08, "sawtooth"], [760, 520, 0.08, 0.07, 0.06, "sawtooth"]],
  splash: [[900, 160, 0, 0.18, 0.14, "sine"], [500, 90, 0.08, 0.24, 0.12, "sine"]],
  boom: [[170, 40, 0, 0.4, 0.5, "triangle"], [420, 60, 0, 0.14, 0.14, "sawtooth"], [90, 35, 0.1, 0.4, 0.35, "sine"]],
  // Dice clattering to a stop, in time with the tumbling cube.
  dice: [0, 0.09, 0.2, 0.33, 0.52].map((start, i): Note => [1500 - i * 130, 620, start, 0.035, 0.16 - i * 0.015, "square"]),
  bust: [[330, 300, 0, 0.16, 0.2, "triangle"], [247, 150, 0.15, 0.4, 0.2, "triangle"]],
  check: [[620, 620, 0, 0.12, 0.18, "triangle"], [830, 830, 0.11, 0.18, 0.18, "triangle"]],
  undo: [[380, 520, 0, 0.09, 0.14, "sine"]],
  toss: [[900, 1500, 0, 0.12, 0.12, "sine"], [1500, 900, 0.7, 0.1, 0.08, "sine"], [1250, 1250, 0.95, 0.25, 0.12, "triangle"]],
  win: [
    [523, 523, 0, 0.16, 0.2, "triangle"], [659, 659, 0.13, 0.16, 0.2, "triangle"],
    [784, 784, 0.26, 0.16, 0.2, "triangle"], [1047, 1047, 0.39, 0.5, 0.24, "triangle"], [659, 659, 0.39, 0.5, 0.12, "sine"],
  ],
  draw: [[440, 440, 0, 0.18, 0.16, "triangle"], [392, 392, 0.17, 0.18, 0.16, "triangle"], [440, 440, 0.34, 0.35, 0.16, "triangle"]],
} satisfies Record<string, Note[]>;

export type Sound = keyof typeof SOUNDS;

let context: AudioContext | null = null;

export function play(sound: Sound) {
  if (getRoom().muted) return;
  try {
    context ??= new AudioContext();
    void context.resume();
    const now = context.currentTime;
    for (const [from, to, start, length, volume, wave] of SOUNDS[sound] as Note[]) {
      const tone = context.createOscillator();
      const gain = context.createGain();
      tone.type = wave;
      tone.frequency.setValueAtTime(from, now + start);
      tone.frequency.exponentialRampToValueAtTime(to, now + start + length);
      gain.gain.setValueAtTime(volume, now + start);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + start + length);
      tone.connect(gain).connect(context.destination);
      tone.start(now + start);
      tone.stop(now + start + length);
    }
  } catch {
    // No audio device: a silent game is still a game.
  }
}
