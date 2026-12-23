import { other, type Options, type Seat, type TurnState } from "../types";

export const HANDS = ["rock", "paper", "scissors"] as const;
export type Hand = (typeof HANDS)[number];

export interface Round {
  hands: [Hand, Hand];
  winner: Seat | null;
}

export interface RpsState extends TurnState {
  first: Seat;
  /** Best of this many. */
  best: number;
  /** Hands chosen this round and not shown yet. */
  hands: [Hand | null, Hand | null];
  rounds: Round[];
}

/** Choose a hand, then "shoot" once both are in. */
export type RpsMove = Hand | "shoot";

export const createRps = (first: Seat, options: Options): RpsState => ({
  first,
  best: Number(options.best),
  hands: [null, null],
  rounds: [],
  turn: first,
  outcome: null,
});

/** Each hand beats the one before it, going round. */
export const beats = (a: Hand, b: Hand) => HANDS.indexOf(a) === (HANDS.indexOf(b) + 1) % 3;

export const tally = (rounds: Round[]): [number, number] => [
  rounds.filter((r) => r.winner === 0).length,
  rounds.filter((r) => r.winner === 1).length,
];

export function throwHand(state: RpsState, move: RpsMove): RpsState {
  if (state.outcome) return state;
  const [a, b] = state.hands;

  if (move !== "shoot") {
    if (state.hands[state.turn]) return state;
    return { ...state, hands: state.hands.with(state.turn, move) as RpsState["hands"], turn: other(state.turn) };
  }

  if (!a || !b) return state;
  const winner = a === b ? null : beats(a, b) ? 0 : 1;
  const rounds: Round[] = [...state.rounds, { hands: [a, b], winner }];
  const score = tally(rounds);
  const [high, low] = [Math.max(...score), Math.min(...score)];
  const reason = `${high} rounds to ${low}`;
  return {
    ...state,
    rounds,
    hands: [null, null],
    // Whoever chose second is holding the screen, so they start the next round.
    turn: ((state.first + rounds.length) % 2) as Seat,
    // Drawn rounds don't count, so an even match can end level.
    outcome:
      high > state.best / 2
        ? { winner: score[0] > score[1] ? 0 : 1, reason, close: high - low === 1 }
        : high + low === state.best
          ? { winner: null, reason }
          : null,
  };
}
