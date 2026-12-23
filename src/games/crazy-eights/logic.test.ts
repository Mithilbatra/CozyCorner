import { describe, expect, it } from "vitest";
import type { Seat } from "../types";
import { canDraw, canPass, createEights, fits, isEight, playEights, suitOf, topOf, type EightsState } from "./logic";

const [HEARTS, SPADES, DIAMONDS] = [0, 1, 2];
const card = (suit: number, rank: number) => suit * 13 + rank - 1;
const table = (mine: number[], theirs: number[], pile: number[], stock: number[] = [], turn: Seat = 0): EightsState => ({
  hands: [mine, theirs], pile, stock, suit: suitOf(pile[pile.length - 1]), drawn: false, blocked: 0, turns: 0, last: null, turn, outcome: null,
});
const every = (s: EightsState) => [...s.hands.flat(), ...s.pile, ...s.stock].sort((a, b) => a - b);

describe("crazy eights", () => {
  it("deals fairly from a full deck and never turns up an eight", () => {
    for (let i = 0; i < 200; i++) {
      const s = createEights(0, { cards: 7 });
      expect(s.hands.map((h) => h.length)).toEqual([7, 7]);
      expect(every(s)).toEqual(Array.from({ length: 52 }, (_, n) => n));
      expect(isEight(topOf(s))).toBe(false);
    }
  });
  it("matches suit or rank, and eights always go", () => {
    const s = table([card(HEARTS, 3), card(SPADES, 5), card(SPADES, 9), card(DIAMONDS, 8)], [0], [card(HEARTS, 5)]);
    expect(s.hands[0].map((c) => fits(s, c))).toEqual([true, true, false, true]);
    expect(playEights(s, { card: card(SPADES, 9) })).toBe(s);
    expect(playEights(s, { card: card(SPADES, 5) })).toMatchObject({ turn: 1, suit: SPADES, turns: 1 });
  });
  it("an eight needs a suit, and that suit then rules", () => {
    const eight = card(HEARTS, 8);
    const s = table([eight, 0], [card(DIAMONDS, 2), card(HEARTS, 2)], [card(HEARTS, 5)]);
    expect(playEights(s, { card: eight })).toBe(s);
    expect(playEights(s, { card: eight, suit: 7 })).toBe(s);
    const next = playEights(s, { card: eight, suit: DIAMONDS });
    expect(fits(next, card(DIAMONDS, 2))).toBe(true);
    expect(fits(next, card(HEARTS, 2))).toBe(false);
  });
  it("draws one card a turn, which may be played, or the turn is passed", () => {
    const s = table([card(SPADES, 9)], [0], [card(HEARTS, 5)], [card(SPADES, 2), card(HEARTS, 9)]);
    expect(playEights(s, "pass")).toBe(s);
    const drew = playEights(s, "draw");
    expect(drew).toMatchObject({ turn: 0, drawn: true });
    expect(drew.hands[0]).toContain(card(HEARTS, 9));
    expect(playEights(drew, "draw")).toBe(drew);
    expect(playEights(drew, { card: card(HEARTS, 9) }).turn).toBe(1);
    expect(playEights(drew, "pass")).toMatchObject({ turn: 1, drawn: false, blocked: 0 });
  });
  it("turns the pile over when the stock runs out, keeping the top card", () => {
    const pile = [card(HEARTS, 2), card(HEARTS, 3), card(HEARTS, 5)];
    const s = table([card(SPADES, 9)], [0], pile);
    const drew = playEights(s, "draw");
    expect(drew.pile).toEqual([card(HEARTS, 5)]);
    expect(every(drew)).toEqual(every(s));
    expect(drew.stock).toHaveLength(1);
  });
  it("wins on the last card", () => {
    const s = playEights(table([card(HEARTS, 3)], [0, 1], [card(HEARTS, 5)]), { card: card(HEARTS, 3) });
    expect(s.outcome).toMatchObject({ winner: 0, close: false });
    expect(playEights(s, "draw")).toBe(s);
  });
  it("settles a game where nobody can play or draw by who holds fewer cards", () => {
    const stuck = table([card(SPADES, 9)], [card(SPADES, 2), card(SPADES, 3)], [card(HEARTS, 5)]);
    expect([canDraw(stuck), canPass(stuck)]).toEqual([false, true]);
    const once = playEights(stuck, "pass");
    expect(once.outcome).toBeNull();
    expect(playEights(once, "pass").outcome).toMatchObject({ winner: 0 });
    const level = table([card(SPADES, 9)], [card(SPADES, 2)], [card(HEARTS, 5)]);
    expect(playEights(playEights(level, "pass"), "pass").outcome!.winner).toBeNull();
  });
  it("always finishes and never loses a card when both players play what they can", () => {
    for (let i = 0; i < 60; i++) {
      let s = createEights(0, { cards: 7 });
      let steps = 0;
      while (!s.outcome && steps++ < 3000) {
        const open = s.hands[s.turn].find((c) => fits(s, c));
        s = open !== undefined ? playEights(s, { card: open, suit: isEight(open) ? steps % 4 : undefined }) : playEights(s, canDraw(s) ? "draw" : "pass");
        expect(s.hands.flat().length + s.pile.length + s.stock.length).toBe(52);
      }
      expect(s.outcome).not.toBeNull();
    }
  });
});
