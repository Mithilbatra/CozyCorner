import { other, type Seat, type TurnState } from "../types";

export const SIZE = 10;
export const SHIPS = [
  { name: "Carrier", size: 5 },
  { name: "Battleship", size: 4 },
  { name: "Cruiser", size: 3 },
  { name: "Submarine", size: 3 },
  { name: "Destroyer", size: 2 },
];

/** Cells covered by each ship, in SHIPS order. An empty list means not placed yet. */
export type Fleet = number[][];

export const emptyFleet = (): Fleet => SHIPS.map(() => []);
export const isReady = (fleet: Fleet) => fleet.every((cells) => cells.length > 0);

/** The cells a ship would cover, or null if it would hang off the board. */
export function shipCells(ship: number, at: number, upright: boolean): number[] | null {
  const { size } = SHIPS[ship];
  const start = upright ? Math.floor(at / SIZE) : at % SIZE;
  if (at < 0 || start + size > SIZE) return null;
  return Array.from({ length: size }, (_, i) => at + i * (upright ? SIZE : 1));
}

/** Places (or moves) a ship. Returns the same fleet if it doesn't fit there. */
export function placeShip(fleet: Fleet, ship: number, at: number, upright: boolean): Fleet {
  const cells = shipCells(ship, at, upright);
  const taken = fleet.filter((_, i) => i !== ship).flat();
  return cells && !cells.some((c) => taken.includes(c)) ? fleet.with(ship, cells) : fleet;
}

export function randomFleet(random: () => number = Math.random): Fleet {
  let fleet = emptyFleet();
  SHIPS.forEach((_, ship) => {
    while (fleet[ship].length === 0) {
      fleet = placeShip(fleet, ship, Math.floor(random() * SIZE * SIZE), random() < 0.5);
    }
  });
  return fleet;
}

export interface BattleState extends TurnState {
  /** Null until that player has hidden their ships. */
  fleets: [Fleet | null, Fleet | null];
  /** Cells each player has fired at, on the other player's waters. */
  shots: [number[], number[]];
  last: { by: Seat; at: number; hit: boolean; sunk: number | null } | null;
}

export type BattleMove = { fleet: Fleet } | { fire: number };

export const createBattle = (first: Seat): BattleState => ({
  fleets: [null, null],
  shots: [[], []],
  turn: first,
  last: null,
  outcome: null,
});

export const inBattle = (state: BattleState) => state.fleets[0] !== null && state.fleets[1] !== null;

/** Indexes of `seat`'s ships that are fully hit. */
export const sunkShips = (state: BattleState, seat: Seat): number[] =>
  (state.fleets[seat] ?? []).flatMap((cells, ship) => (cells.length && cells.every((c) => state.shots[other(seat)].includes(c)) ? [ship] : []));

export function playBattle(state: BattleState, move: BattleMove): BattleState {
  const me = state.turn;
  const rival = other(me);
  if (state.outcome) return state;

  if ("fleet" in move) {
    if (state.fleets[me] || !isReady(move.fleet)) return state;
    // Second fleet hidden means the turn is back with whoever starts the battle.
    return { ...state, fleets: state.fleets.with(me, move.fleet) as BattleState["fleets"], turn: rival };
  }

  const target = state.fleets[rival];
  if (!inBattle(state) || !target || state.shots[me].includes(move.fire) || move.fire < 0 || move.fire >= SIZE * SIZE) return state;
  const next = { ...state, shots: state.shots.with(me, [...state.shots[me], move.fire]) as BattleState["shots"] };
  const ship = target.findIndex((cells) => cells.includes(move.fire));
  const sunk = sunkShips(next, rival);
  const afloat = SHIPS.length - sunkShips(next, me).length;
  return {
    ...next,
    turn: rival,
    last: { by: me, at: move.fire, hit: ship >= 0, sunk: sunk.includes(ship) ? ship : null },
    outcome:
      sunk.length === SHIPS.length
        ? { winner: me, reason: `The whole fleet sunk in ${next.shots[me].length} shots`, close: afloat === 1 }
        : null,
  };
}
