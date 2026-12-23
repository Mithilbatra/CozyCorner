import { other, type Options, type Seat, type TurnState } from "../types";

export interface MemoryState extends TurnState {
  /** Which picture is on each card. */
  cards: number[];
  /** Who won each card, if anyone yet. */
  owners: (Seat | null)[];
  /** Face-up cards this turn. Two that differ stay up until "settle". */
  up: number[];
}

export type MemoryMove = number | "settle";

export function createMemory(first: Seat, options: Options, random: () => number = Math.random): MemoryState {
  const pairs = Number(options.pairs);
  const cards = Array.from({ length: pairs * 2 }, (_, i) => i % pairs);
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return { cards, owners: Array(pairs * 2).fill(null), up: [], turn: first, outcome: null };
}

export const pairsWon = (state: MemoryState): [number, number] => [
  state.owners.filter((o) => o === 0).length / 2,
  state.owners.filter((o) => o === 1).length / 2,
];

export function flipCard(state: MemoryState, move: MemoryMove): MemoryState {
  if (move === "settle") return state.up.length === 2 ? { ...state, up: [], turn: other(state.turn) } : state;
  if (state.outcome || state.up.length === 2 || state.owners[move] !== null || state.up.includes(move)) return state;
  if (state.up.length === 0) return { ...state, up: [move] };

  const [first] = state.up;
  if (state.cards[first] !== state.cards[move]) return { ...state, up: [first, move] };

  // A match keeps the turn.
  const next = { ...state, up: [], owners: state.owners.with(first, state.turn).with(move, state.turn) };
  if (next.owners.includes(null)) return next;
  const [a, b] = pairsWon(next);
  const reason = `${Math.max(a, b)} pairs to ${Math.min(a, b)}`;
  return { ...next, outcome: a === b ? { winner: null, reason } : { winner: a > b ? 0 : 1, reason, close: Math.abs(a - b) <= 2 } };
}
