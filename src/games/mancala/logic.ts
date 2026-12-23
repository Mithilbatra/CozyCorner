import { other, type Options, type Outcome, type Seat, type TurnState } from "../types";

export const PITS = 6;
/** Pits 0–5 are Player 1's and 6 is their store; 7–12 are Player 2's and 13 is theirs. Stones are sown in that order. */
export const storeOf = (seat: Seat) => seat * 7 + PITS;
export const isOwnPit = (seat: Seat, pit: number) => pit >= seat * 7 && pit < storeOf(seat);

export interface MancalaState extends TurnState {
  /** The stones in each pit, by id, so the board can follow every one of them. */
  pits: number[][];
  /** What the last turn did. `landed` is where the last stone fell, before any capture. */
  last: { seat: Seat; from: number; sown: number[]; landed: number; captured: number; again: boolean } | null;
}

export function createMancala(first: Seat, options: Options): MancalaState {
  const each = Number(options.stones);
  let id = 0;
  return {
    pits: Array.from({ length: 14 }, (_, pit) => (pit % 7 === PITS ? [] : Array.from({ length: each }, () => id++))),
    turn: first,
    last: null,
    outcome: null,
  };
}

export const banked = ({ pits }: MancalaState): [number, number] => [pits[storeOf(0)].length, pits[storeOf(1)].length];

const isBare = (pits: number[][], seat: Seat) => pits.every((stones, pit) => !isOwnPit(seat, pit) || !stones.length);

export function sow(state: MancalaState, from: number): MancalaState {
  const me = state.turn;
  if (state.outcome || !isOwnPit(me, from) || !state.pits[from].length) return state;

  const pits = state.pits.map((stones) => [...stones]);
  const sown = pits[from];
  pits[from] = [];
  let at = from;
  for (const stone of sown) {
    // Everyone gets a stone except the rival's store.
    do at = (at + 1) % 14; while (at === storeOf(other(me)));
    pits[at].push(stone);
  }

  const landed = at;
  const facing = 12 - landed;
  let captured = 0;
  if (isOwnPit(me, landed) && pits[landed].length === 1 && pits[facing].length) {
    captured = pits[facing].length + 1;
    pits[storeOf(me)].push(...pits[landed], ...pits[facing]);
    pits[landed] = [];
    pits[facing] = [];
  }

  const again = landed === storeOf(me);
  let outcome: Outcome | null = null;
  if (isBare(pits, 0) || isBare(pits, 1)) {
    // Once a side is bare, whatever is left belongs to the side it sits on.
    for (let pit = 0; pit < 14; pit++) {
      const mine: Seat = pit < 7 ? 0 : 1;
      if (pit === storeOf(mine)) continue;
      pits[storeOf(mine)].push(...pits[pit]);
      pits[pit] = [];
    }
    const [a, b] = [pits[storeOf(0)].length, pits[storeOf(1)].length];
    const reason = `${Math.max(a, b)} stones to ${Math.min(a, b)}`;
    outcome = a === b ? { winner: null, reason } : { winner: a > b ? 0 : 1, reason, close: Math.abs(a - b) <= 4 };
  }
  return { pits, last: { seat: me, from, sown, landed, captured, again }, turn: again ? me : other(me), outcome };
}
