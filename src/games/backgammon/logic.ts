import { other, type Seat, type TurnState } from "../types";

/** Places on the board, counted from each player's own side: 24 points to walk down, then off. */
export const OFF = 0;
export const BAR = 25;
export const CHECKERS = 15;
/** The same point as the other player counts it. */
export const flip = (point: number) => 25 - point;

const SETUP = [24, 24, 13, 13, 13, 13, 13, 8, 8, 8, 6, 6, 6, 6, 6];

export interface BackgammonState extends TurnState {
  /** Where each of a player's 15 checkers stands. */
  men: [number[], number[]];
  /** This turn's throw. Null until the current player rolls. */
  rolled: number[] | null;
  /** Numbers still to be played. A double gives four. */
  dice: number[];
  /** The latest step, so the board can talk about it. */
  hit: Seat | null;
}

export type BackgammonMove = { roll: number[] } | { from: number; die: number } | "done";
export interface Step { from: number; die: number; to: number }

export const createBackgammon = (first: Seat): BackgammonState => ({
  men: [[...SETUP], [...SETUP]],
  rolled: null,
  dice: [],
  hit: null,
  turn: first,
  outcome: null,
});

const count = (men: number[], point: number) => men.filter((m) => m === point).length;

/** Every single step one die allows, ignoring what it does to the other dice. */
function steps(men: BackgammonState["men"], seat: Seat, die: number): Step[] {
  const mine = men[seat];
  const furthest = Math.max(...mine);
  const starts = furthest === BAR ? [BAR] : [...new Set(mine)].filter((p) => p !== OFF);
  return starts.flatMap((from) => {
    const to = from - die;
    if (to > OFF) return count(men[other(seat)], flip(to)) < 2 ? [{ from, die, to }] : [];
    // Bearing off: everyone home, and an over-large number only for the checker furthest back.
    return furthest <= 6 && (to === OFF || from === furthest) ? [{ from, die, to: OFF }] : [];
  });
}

function walk(men: BackgammonState["men"], seat: Seat, { from, to }: Step): BackgammonState["men"] {
  const mine = men[seat].with(men[seat].lastIndexOf(from), to);
  const theirs = men[other(seat)].map((m) => (to !== OFF && m === flip(to) ? BAR : m));
  return seat === 0 ? [mine, theirs] : [theirs, mine];
}

const without = (dice: number[], die: number) => dice.toSpliced(dice.indexOf(die), 1);

/** The most dice that can still be used from here. */
function reach(men: BackgammonState["men"], seat: Seat, dice: number[]): number {
  if (men[seat].every((m) => m === OFF)) return dice.length; // Won, so nothing is left unplayed.
  let best = 0;
  for (const die of new Set(dice)) {
    for (const step of steps(men, seat, die)) {
      best = Math.max(best, 1 + reach(walk(men, seat, step), seat, without(dice, die)));
      if (best === dice.length) return best;
    }
  }
  return best;
}

/** Legal steps now. You must use as many dice as you can, and the larger if only one will go. */
export function legalSteps({ men, turn, dice, outcome }: BackgammonState): Step[] {
  if (outcome || !dice.length) return [];
  const most = reach(men, turn, dice);
  const open = [...new Set(dice)].flatMap((die) =>
    steps(men, turn, die).filter((step) => 1 + reach(walk(men, turn, step), turn, without(dice, die)) === most),
  );
  const largest = Math.max(...open.map((s) => s.die));
  return most === 1 && dice.length > 1 ? open.filter((s) => s.die === largest) : open;
}

export const pipsLeft = (men: number[]) => men.reduce((a, b) => a + b, 0);

export function playBackgammon(state: BackgammonState, move: BackgammonMove): BackgammonState {
  if (state.outcome) return state;
  const seat = state.turn;

  if (move === "done") {
    return state.rolled && !legalSteps(state).length ? { ...state, rolled: null, dice: [], hit: null, turn: other(seat) } : state;
  }
  if ("roll" in move) {
    const [a, b] = move.roll;
    if (state.rolled || move.roll.length !== 2 || ![a, b].every((n) => Number.isInteger(n) && n >= 1 && n <= 6)) return state;
    return { ...state, rolled: [a, b], dice: a === b ? [a, a, a, a] : [a, b], hit: null };
  }

  const step = legalSteps(state).find((s) => s.from === move.from && s.die === move.die);
  if (!step) return state;
  const men = walk(state.men, seat, step);
  const theirs = men[other(seat)];
  const next = { ...state, men, dice: without(state.dice, step.die), hit: count(theirs, BAR) > count(state.men[other(seat)], BAR) ? other(seat) : null };
  if (men[seat].some((m) => m !== OFF)) return next;

  const off = count(theirs, OFF);
  // A gammon is a win before the loser gets anyone off; a backgammon if some haven't even left the winner's home.
  const reason = off ? `15 checkers off to ${off}` : theirs.some((m) => m > 18) ? "A backgammon, the biggest win there is" : "A gammon! 15 checkers off to 0";
  return { ...next, outcome: { winner: seat, reason, close: off >= 13 } };
}
