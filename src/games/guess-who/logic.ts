import { other, type Options, type Seat, type TurnState } from "../types";
import { PEOPLE } from "./people";

export interface GuessWhoState extends TurnState {
  /** The person on each player's own card, which the rival is trying to name. */
  secrets: [number, number];
  /** Faces each player has turned down. */
  down: [number[], number[]];
}

export type GuessWhoMove = { flip: number } | { guess: number } | "done";

export function createGuessWho(first: Seat, _options?: Options, random: () => number = Math.random): GuessWhoState {
  const mine = Math.floor(random() * PEOPLE.length);
  const theirs = (mine + 1 + Math.floor(random() * (PEOPLE.length - 1))) % PEOPLE.length;
  return { secrets: [mine, theirs], down: [[], []], turn: first, outcome: null };
}

export function playGuessWho(state: GuessWhoState, move: GuessWhoMove): GuessWhoState {
  if (state.outcome) return state;
  const me = state.turn;
  if (move === "done") return { ...state, turn: other(me) };

  if ("flip" in move) {
    if (!PEOPLE[move.flip]) return state;
    const mine = state.down[me];
    const next = mine.includes(move.flip) ? mine.filter((n) => n !== move.flip) : [...mine, move.flip];
    return { ...state, down: state.down.with(me, next) as GuessWhoState["down"] };
  }

  if (!PEOPLE[move.guess]) return state;
  const answer = state.secrets[other(me)];
  const right = move.guess === answer;
  return {
    ...state,
    outcome: right
      ? { winner: me, reason: `It was ${PEOPLE[answer].name} all along` }
      : { winner: other(me), reason: `Not ${PEOPLE[move.guess].name}. It was ${PEOPLE[answer].name}`, close: true },
  };
}
