import { describe, expect, it } from "vitest";
import type { Seat } from "../types";
import { beats, createRps, HANDS, tally, throwHand, type Hand, type RpsState } from "./logic";

/** Plays whole rounds given as [player 1, player 2], whoever has to choose first. */
const play = (best: number, rounds: [Hand, Hand][], first: Seat = 0) =>
  rounds.reduce<RpsState>((s, hands) => {
    const one = throwHand(s, hands[s.turn]);
    return throwHand(throwHand(one, hands[one.turn]), "shoot");
  }, createRps(first, { best }));
const p1: [Hand, Hand] = ["rock", "scissors"];
const p2: [Hand, Hand] = ["rock", "paper"];
const tie: [Hand, Hand] = ["paper", "paper"];

describe("rock paper scissors", () => {
  it("knows what beats what", () => {
    expect(HANDS.flatMap((a) => HANDS.filter((b) => beats(a, b)).map((b) => `${a}>${b}`))).toEqual(["rock>scissors", "paper>rock", "scissors>paper"]);
  });
  it("credits the right player whoever chose first", () => {
    for (const first of [0, 1] as const) expect(tally(play(3, [p1], first).rounds)).toEqual([1, 0]);
  });
  it("swaps who chooses first each round", () => {
    expect(play(5, []).turn).toBe(0);
    expect(play(5, [p1]).turn).toBe(1);
    expect(play(5, [p1, p2]).turn).toBe(0);
  });
  it.each([[3, 2], [5, 3], [10, 6]])("best of %i needs %i rounds", (best, need) => {
    expect(play(best, Array(need - 1).fill(p2)).outcome).toBeNull();
    expect(play(best, Array(need).fill(p2)).outcome).toMatchObject({ winner: 1, reason: `${need} rounds to 0` });
  });
  it("replays drawn rounds, and best of 10 can end level", () => {
    expect(play(3, [tie, tie, tie, tie, p1]).outcome).toBeNull();
    expect(play(10, Array.from({ length: 10 }, (_, i) => (i % 2 ? p1 : p2))).outcome).toEqual({ winner: null, reason: "5 rounds to 5" });
  });
  it("won't show hands early or let anyone choose twice", () => {
    const s = createRps(0, { best: 3 });
    expect(throwHand(s, "shoot")).toBe(s);
    const one = throwHand(s, "rock");
    expect(throwHand(one, "shoot")).toBe(one);
    const both = throwHand(one, "paper");
    expect(throwHand(both, "scissors")).toBe(both);
  });
});
