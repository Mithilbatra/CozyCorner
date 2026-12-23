import { shuffle } from "../shuffle";
import { other, type Options, type Seat, type TurnState } from "../types";

/** Letters that every topic has a fair number of answers for. */
export const LETTERS = "ABCDEFGHIJKLMNOPRST";
const ALWAYS = ["An animal", "A country", "Food or drink", "A film or TV show", "Something in the house"];
const WILD = ["A job", "A city", "A first name", "A sport or hobby", "Something you’d pack for a holiday", "Something at a birthday party", "A song", "Something that smells", "A famous person", "Something in the sky"];
export const LONGEST = 40;

export interface CategoriesState extends TurnState {
  seconds: number;
  /** One letter and one set of topics per round. */
  letters: string[];
  topics: string[][];
  /** This round's answers. Null until that player has had their go. */
  answers: [string[] | null, string[] | null];
  /** Answers the table has ruled out. */
  struck: [boolean[], boolean[]];
  /** Points per finished round, for each player. */
  scores: [number[], number[]];
}

export type CategoriesMove = { answers: string[] } | { strike: Seat; topic: number } | "score";

const NONE: Pick<CategoriesState, "answers" | "struck"> = { answers: [null, null], struck: [Array(6).fill(false), Array(6).fill(false)] };

export function createCategories(first: Seat, options: Options, random: () => number = Math.random): CategoriesState {
  const rounds = Number(options.rounds);
  const wild = shuffle(WILD, random);
  return {
    ...NONE,
    seconds: Number(options.seconds),
    letters: shuffle([...LETTERS], random).slice(0, rounds),
    topics: Array.from({ length: rounds }, (_, i) => [...ALWAYS, wild[i]]),
    scores: [[], []],
    turn: first,
    outcome: null,
  };
}

export const roundOf = (state: CategoriesState) => state.scores[0].length;
export const isReview = ({ answers }: CategoriesState) => answers[0] !== null && answers[1] !== null;

const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
const bare = (text: string) => plain(text).replace(/^(the|an|a)\s+/, "");
/** "The Lion King" counts for both T and L, but "a bear" doesn't count for A. */
export const startsWith = (answer: string, letter: string) =>
  bare(answer).startsWith(letter.toLowerCase()) || (letter === "T" && plain(answer).startsWith("the "));
/** Ignores case, accents, "the", punctuation and a plural s. */
export const isSame = (a: string, b: string) => {
  const [x, y] = [a, b].map((text) => bare(text).replace(/[^\p{L}\p{N}]/gu, "").replace(/s$/, ""));
  return x === y;
};

/** Points for each topic this round: 10 for an answer nobody else had, 5 for a shared one. */
export function pointsFor(state: CategoriesState): [number[], number[]] {
  const letter = state.letters[Math.min(roundOf(state), state.letters.length - 1)];
  const good = ([0, 1] as const).map((seat) => (state.answers[seat] ?? []).map((answer, i) => startsWith(answer, letter) && !state.struck[seat][i]));
  return ([0, 1] as const).map((seat) =>
    good[seat].map((ok, i) => (!ok ? 0 : good[other(seat)][i] && isSame(state.answers[0]![i], state.answers[1]![i]) ? 5 : 10)),
  ) as [number[], number[]];
}

export const total = (points: number[]) => points.reduce((a, b) => a + b, 0);

export function playCategories(state: CategoriesState, move: CategoriesMove): CategoriesState {
  if (state.outcome) return state;

  if (move === "score") {
    if (!isReview(state)) return state;
    const points = pointsFor(state).map(total);
    const scores = state.scores.map((s, seat) => [...s, points[seat]]) as CategoriesState["scores"];
    // The turn is still with whoever answered second, so they answer first next time.
    if (scores[0].length < state.letters.length) return { ...state, ...NONE, scores };
    const [a, b] = scores.map(total);
    const reason = `${Math.max(a, b)} points to ${Math.min(a, b)}`;
    return { ...state, scores, outcome: a === b ? { winner: null, reason } : { winner: a > b ? 0 : 1, reason, close: Math.abs(a - b) <= 5 } };
  }

  if ("strike" in move) {
    const { strike, topic } = move;
    if (!isReview(state) || !state.answers[strike]![topic]) return state;
    return { ...state, struck: state.struck.with(strike, state.struck[strike].with(topic, !state.struck[strike][topic])) as CategoriesState["struck"] };
  }

  if (isReview(state)) return state;
  const mine = state.topics[roundOf(state)].map((_, i) => (move.answers[i] ?? "").trim().slice(0, LONGEST));
  const answers = state.answers.with(state.turn, mine) as CategoriesState["answers"];
  return { ...state, answers, turn: answers[other(state.turn)] ? state.turn : other(state.turn) };
}
