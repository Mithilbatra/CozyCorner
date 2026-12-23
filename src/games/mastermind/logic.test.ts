import { describe, expect, it } from "vitest";
import { createMastermind, feedback, playPegs } from "./logic";

const game = (repeats = "yes", guesses = 3) => createMastermind(0, { guesses, repeats });

describe("mastermind", () => {
  it.each([
    [[0, 1, 2, 3], [0, 1, 2, 3], 4, 0],
    [[0, 1, 2, 3], [3, 2, 1, 0], 0, 4],
    [[0, 0, 1, 1], [0, 2, 0, 0], 1, 1],
    [[0, 0, 1, 1], [1, 1, 0, 0], 0, 4],
    [[0, 1, 1, 1], [1, 0, 0, 0], 0, 2],
    [[0, 1, 2, 3], [4, 4, 5, 5], 0, 0],
    [[2, 2, 2, 3], [2, 2, 3, 2], 2, 2],
  ])("scores code %j against %j", (code, guess, exact, near) => {
    expect(feedback(code, guess)).toEqual({ exact, near });
  });
  it("sets the code first, then the other player guesses", () => {
    const s = playPegs(game(), [0, 1, 2, 3]);
    expect(s).toMatchObject({ turn: 1, guesses: [], code: [0, 1, 2, 3] });
    expect(playPegs(s, [4, 4, 4, 4]).turn).toBe(1);
  });
  it("bans repeated colours in the code only when asked, never in guesses", () => {
    const strict = game("no");
    expect(playPegs(strict, [0, 0, 1, 2])).toBe(strict);
    const set = playPegs(strict, [0, 1, 2, 3]);
    expect(playPegs(set, [0, 0, 1, 1]).guesses).toHaveLength(1);
  });
  it("rejects incomplete rows and unknown colours", () => {
    const s = game();
    expect(playPegs(s, [0, 1, 2])).toBe(s);
    expect(playPegs(s, [0, 1, 2, 6])).toBe(s);
    expect(playPegs(s, [0, 1, 2, -1])).toBe(s);
  });
  it("rewards the breaker, even on the last guess, or the maker when guesses run out", () => {
    const miss = playPegs(playPegs(playPegs(game(), [0, 1, 2, 3]), [4, 4, 4, 4]), [4, 4, 4, 4]);
    expect(playPegs(miss, [0, 1, 2, 3]).outcome).toMatchObject({ winner: 1, close: true });
    expect(playPegs(miss, [5, 5, 5, 5]).outcome).toMatchObject({ winner: 0 });
  });
});
