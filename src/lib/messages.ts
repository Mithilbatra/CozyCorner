export const pick = <T,>(items: readonly T[]): T => items[Math.floor(Math.random() * items.length)];

export const SETUP_LINES = [
  "Clearing the biscuit crumbs off the board…",
  "Phones down, sleeves up.",
  "Losers put the kettle on. House rules.",
  "New game, clean slate, same old rivalry.",
  "No sulking. We mean it this time.",
  "Switching games? Someone was losing.",
  "Loser picks the next one. Winner picks the music.",
  "Fresh board. The excuses can stay.",
  "Shuffling chairs. Yours is the comfy one.",
];

const DRAW_LINES = [
  "Nobody wins, nobody does the dishes.",
  "Perfectly matched. Suspiciously so.",
  "A draw! Shake hands and glare politely.",
];
const STREAK_LINES = [
  "Ohooo, someone’s getting competitive!",
  "Can somebody please stop {w}?",
  "{w} is on a roll. {l}, this is your villain origin story.",
];
const CLOSE_LINES = ["That was a close one!", "{l} could almost taste it.", "Right down to the wire!"];
const WIN_LINES = [
  "{w} will be talking about this at dinner.",
  "Take a bow, {w}. {l}, take a biscuit.",
  "Smooth. Very smooth, {w}.",
  "{l} demands a rematch. Probably.",
  "That’s one for the fridge door, {w}.",
];

export function overLine(result: { winner: string; loser: string; streak: number; close?: boolean } | null) {
  if (!result) return pick(DRAW_LINES);
  const lines = result.streak >= 3 ? STREAK_LINES : result.close ? CLOSE_LINES : WIN_LINES;
  return pick(lines).replaceAll("{w}", result.winner).replaceAll("{l}", result.loser);
}
