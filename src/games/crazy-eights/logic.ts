import { other, type Options, type Outcome, type Seat, type TurnState } from "../types";

/** Cards are 0–51: thirteen of each suit in turn, ace to king. */
export const SUITS = ["hearts", "spades", "diamonds", "clubs"] as const;
export const suitOf = (card: number) => Math.floor(card / 13);
export const rankOf = (card: number) => (card % 13) + 1;
export const isEight = (card: number) => rankOf(card) === 8;

export interface EightsState extends TurnState {
  hands: [number[], number[]];
  /** Face down. The next card drawn is the last one. */
  stock: number[];
  /** Face up. The last one is on top. */
  pile: number[];
  /** The suit to match, which an eight can change. */
  suit: number;
  /** The current player has taken their card for this turn. */
  drawn: boolean;
  /** Turns in a row that ended because there was nothing to play and nothing to draw. */
  blocked: number;
  /** How many turns have finished. */
  turns: number;
  last: { seat: Seat; card: number | null; drew: boolean } | null;
}

export type EightsMove = { card: number; suit?: number } | "draw" | "pass";

function shuffle(cards: number[], random: () => number) {
  const mixed = [...cards];
  for (let i = mixed.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [mixed[i], mixed[j]] = [mixed[j], mixed[i]];
  }
  return mixed;
}

export function createEights(first: Seat, options: Options, random: () => number = Math.random): EightsState {
  const size = Number(options.cards);
  const deck = shuffle(Array.from({ length: 52 }, (_, i) => i), random);
  const hands: EightsState["hands"] = [deck.slice(0, size), deck.slice(size, size * 2)];
  const rest = deck.slice(size * 2);
  // Never start on an eight.
  const top = rest.splice(rest.findIndex((card) => !isEight(card)), 1)[0];
  return { hands, stock: rest, pile: [top], suit: suitOf(top), drawn: false, blocked: 0, turns: 0, last: null, turn: first, outcome: null };
}

export const topOf = (state: EightsState) => state.pile[state.pile.length - 1];
export const fits = (state: EightsState, card: number) => isEight(card) || suitOf(card) === state.suit || rankOf(card) === rankOf(topOf(state));
/** With the stock gone, the cards under the top one are shuffled back in. */
export const canDraw = (state: EightsState) => !state.outcome && !state.drawn && state.stock.length + state.pile.length > 1;
export const canPass = (state: EightsState) => !state.outcome && !canDraw(state);

export function playEights(state: EightsState, move: EightsMove, random: () => number = Math.random): EightsState {
  if (state.outcome) return state;
  const me = state.turn;
  const passOn = { drawn: false, turn: other(me), turns: state.turns + 1 };

  if (move === "draw") {
    if (!canDraw(state)) return state;
    const stock = state.stock.length ? [...state.stock] : shuffle(state.pile.slice(0, -1), random);
    const card = stock.pop()!;
    return {
      ...state,
      stock,
      pile: state.stock.length ? state.pile : [topOf(state)],
      hands: state.hands.with(me, [...state.hands[me], card]) as EightsState["hands"],
      drawn: true,
    };
  }

  if (move === "pass") {
    if (!canPass(state)) return state;
    const blocked = state.drawn || state.hands[me].some((card) => fits(state, card)) ? 0 : state.blocked + 1;
    let outcome: Outcome | null = null;
    if (blocked === 2) {
      const [a, b] = state.hands.map((h) => h.length);
      const reason = `Nobody can move, ${Math.min(a, b)} cards left against ${Math.max(a, b)}`;
      outcome = a === b ? { winner: null, reason: `Nobody can move, with ${a} cards each` } : { winner: a < b ? 0 : 1, reason };
    }
    return { ...state, ...passOn, blocked, last: { seat: me, card: null, drew: state.drawn }, outcome };
  }

  const { card } = move;
  const suit = isEight(card) ? move.suit : suitOf(card);
  if (!state.hands[me].includes(card) || !fits(state, card) || suit === undefined || !(suit in SUITS)) return state;
  const hand = state.hands[me].filter((c) => c !== card);
  const theirs = state.hands[other(me)].length;
  return {
    ...state,
    ...passOn,
    hands: state.hands.with(me, hand) as EightsState["hands"],
    pile: [...state.pile, card],
    suit,
    blocked: 0,
    last: { seat: me, card, drew: state.drawn },
    outcome: hand.length ? null : { winner: me, reason: `Out of cards, with ${theirs} still in the other hand`, close: theirs === 1 },
  };
}
