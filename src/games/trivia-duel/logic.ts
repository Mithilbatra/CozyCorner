import { shuffle } from "../shuffle";
import { other, type Options, type Seat, type TurnState } from "../types";
import { BANK, type Question } from "./questions";

export interface Card {
  topic: string;
  question: string;
  options: string[];
  right: number;
}

export interface TriviaState extends TurnState {
  /** Two cards a round from the same topic, one for each player. */
  deck: Card[];
  at: number;
  /** The option just chosen, on show until someone moves on. */
  picked: number | null;
  /** Right or wrong, for each question a player has answered. */
  marks: [boolean[], boolean[]];
}

export type TriviaMove = { pick: number } | "next";

/** Questions not asked yet, so a rematch brings new ones. shortcut: forgotten on reload, save it if repeats annoy. */
const unused: Record<string, Question[]> = {};

function draw(topic: string, count: number, random: () => number): Card[] {
  if ((unused[topic]?.length ?? 0) < count) unused[topic] = shuffle(BANK[topic], random);
  return unused[topic].splice(0, count).map(([question, right, ...wrong]) => {
    const options = shuffle([right, ...wrong], random);
    return { topic, question, options, right: options.indexOf(right) };
  });
}

export function createTrivia(first: Seat, options: Options, random: () => number = Math.random): TriviaState {
  const rounds = Number(options.questions);
  const topics = options.topic === "all" ? shuffle(Object.keys(BANK), random) : [String(options.topic)];
  const each = Array.from({ length: rounds }, (_, i) => topics[i % topics.length]);
  const piles = Object.fromEntries([...new Set(each)].map((topic) => [topic, draw(topic, 2 * each.filter((t) => t === topic).length, random)]));
  return { deck: each.flatMap((topic) => piles[topic].splice(0, 2)), at: 0, picked: null, marks: [[], []], turn: first, outcome: null };
}

export const scoreOf = (marks: boolean[]) => marks.filter(Boolean).length;

export function playTrivia(state: TriviaState, move: TriviaMove): TriviaState {
  if (state.outcome) return state;
  const card = state.deck[state.at];

  if (move !== "next") {
    if (state.picked !== null || card.options[move.pick] === undefined) return state;
    const mine = [...state.marks[state.turn], move.pick === card.right];
    return { ...state, picked: move.pick, marks: state.marks.with(state.turn, mine) as TriviaState["marks"] };
  }

  if (state.picked === null) return state;
  if (state.at + 1 < state.deck.length) return { ...state, at: state.at + 1, picked: null, turn: other(state.turn) };
  const [a, b] = state.marks.map(scoreOf);
  const reason = `${Math.max(a, b)} right to ${Math.min(a, b)}`;
  return { ...state, outcome: a === b ? { winner: null, reason } : { winner: a > b ? 0 : 1, reason, close: Math.abs(a - b) === 1 } };
}
