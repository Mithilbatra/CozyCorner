/** Which side of the table: 0 = Player 1, 1 = Player 2. */
export type Seat = 0 | 1;

export const other = (seat: Seat): Seat => (seat === 0 ? 1 : 0);

export interface Outcome {
  winner: Seat | null;
  /** Shown on the game-over screen, e.g. "Checkmate" or "12 boxes to 4". */
  reason: string;
  /** True when it came down to the wire, so the cheer can say so. */
  close?: boolean;
}

/** The minimum every game's state must expose. `play` returns the same object for an illegal move. */
export interface TurnState {
  turn: Seat;
  outcome: Outcome | null;
}

export type Options = Record<string, string | number | number[]>;
