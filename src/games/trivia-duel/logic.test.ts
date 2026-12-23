import { describe, expect, it, vi } from "vitest";
import { TRIVIA_TOPICS } from "../registry";
import { createTrivia, playTrivia, scoreOf, type TriviaState } from "./logic";
import { BANK } from "./questions";

const answer = (s: TriviaState, right: boolean) => playTrivia(playTrivia(s, { pick: right ? s.deck[s.at].right : (s.deck[s.at].right + 1) % 4 }), "next");

describe("the question bank", () => {
  it("has seven topics of 25, with four different answers each and no question twice", () => {
    expect(Object.keys(BANK)).toEqual(TRIVIA_TOPICS);
    const all = Object.values(BANK);
    expect(all.map((q) => q.length)).toEqual(Array(7).fill(25));
    expect(new Set(all.flat().map((q) => q[0])).size).toBe(175);
    all.flat().forEach(([question, ...options]) => expect(new Set(options.map((o) => o.toLowerCase())).size, question).toBe(4));
  });
});

describe("trivia duel", () => {
  it.each([5, 8, 10])("deals %i rounds of every topic as the very first game", async (questions) => {
    vi.resetModules(); // Forget which questions earlier tests used.
    const fresh = await import("./logic");
    expect(fresh.createTrivia(0, { topic: "all", questions }).deck).toHaveLength(questions * 2);
  });
  it("gives both players the same topic each round, and mixes the topics", () => {
    const { deck } = createTrivia(0, { topic: "all", questions: 8 });
    expect(deck).toHaveLength(16);
    for (let i = 0; i < 16; i += 2) expect(deck[i].topic).toBe(deck[i + 1].topic);
    expect(new Set(deck.map((c) => c.topic)).size).toBe(7);
  });
  it("points at the right answer after shuffling, and never repeats within a game", () => {
    for (let game = 0; game < 30; game++) {
      const { deck } = createTrivia(0, { topic: game % 2 ? "all" : "Science", questions: 10 });
      expect(new Set(deck.map((c) => c.question)).size).toBe(20);
      deck.forEach((c) => expect(c.options[c.right]).toBe(BANK[c.topic].find((q) => q[0] === c.question)![1]));
    }
  });
  it("brings new questions to a rematch", () => {
    const [a, b] = [1, 2].map(() => createTrivia(0, { topic: "History", questions: 5 }).deck.map((c) => c.question));
    expect(a.filter((q) => b.includes(q))).toEqual([]);
  });
  it("shows the answer before moving on, and takes one answer only", () => {
    const s = createTrivia(0, { topic: "all", questions: 5 });
    expect(playTrivia(s, "next")).toBe(s);
    expect(playTrivia(s, { pick: 4 })).toBe(s);
    const picked = playTrivia(s, { pick: 0 });
    expect(picked).toMatchObject({ turn: 0, picked: 0 });
    expect(playTrivia(picked, { pick: 1 })).toBe(picked);
    expect(playTrivia(picked, "next")).toMatchObject({ turn: 1, at: 1, picked: null });
  });
  it("counts up the right answers, and draws when level", () => {
    let s = createTrivia(1, { topic: "Sports", questions: 5 });
    for (let i = 0; i < 9; i++) s = answer(s, s.turn === 1 || i > 5);
    expect(s.outcome).toBeNull();
    s = answer(s, false);
    expect(s.marks.map(scoreOf)).toEqual([1, 5]);
    expect(s.outcome).toEqual({ winner: 1, reason: "5 right to 1", close: false });
    expect(playTrivia(s, "next")).toBe(s);
    let level = createTrivia(0, { topic: "Sports", questions: 5 });
    while (!level.outcome) level = answer(level, true);
    expect(level.outcome).toEqual({ winner: null, reason: "5 right to 5" });
  });
});
