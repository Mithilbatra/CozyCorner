import { describe, expect, it } from "vitest";
import { createPig, playPig, type PigMove, type PigState } from "./logic";

const play = (options: { dice: number; target: number }, ...moves: PigMove[]) =>
  moves.reduce<PigState>((s, m) => playPig(s, m), createPig(0, options));
const one = { dice: 1, target: 50 };
const two = { dice: 2, target: 50 };

describe("pig dice", () => {
  it("builds a pot and banks it on hold", () => {
    const s = play(one, { roll: [6] }, { roll: [4] });
    expect(s).toMatchObject({ pot: 10, scores: [0, 0], turn: 0 });
    expect(playPig(s, "hold")).toMatchObject({ pot: 0, scores: [10, 0], turn: 1 });
  });
  it("a one loses the pot but not the bank", () => {
    expect(play(one, { roll: [6] }, "hold", { roll: [2] }, "hold", { roll: [5] }, { roll: [1] })).toMatchObject({ pot: 0, scores: [6, 2], turn: 1, last: { lost: "pot" } });
  });
  it("with two dice, one 1 loses the pot and two lose everything", () => {
    const banked = play(two, { roll: [6, 6] }, "hold", { roll: [2, 3] }, "hold");
    expect(banked.scores).toEqual([12, 5]);
    expect(playPig(banked, { roll: [1, 5] })).toMatchObject({ scores: [12, 5], turn: 1, last: { lost: "pot" } });
    expect(playPig(banked, { roll: [1, 1] })).toMatchObject({ scores: [0, 5], turn: 1, last: { lost: "everything" } });
  });
  it("wins on reaching the target, but only once it's banked", () => {
    const rolls: PigMove[] = Array.from({ length: 9 }, () => ({ roll: [6] }));
    const s = play(one, ...rolls);
    expect(s).toMatchObject({ pot: 54, outcome: null });
    expect(playPig(s, "hold").outcome).toEqual({ winner: 0, reason: "54 points to 0", close: false });
    expect(play({ dice: 1, target: 12 }, { roll: [6] }, { roll: [6] }, "hold").outcome!.winner).toBe(0);
    expect(play({ dice: 1, target: 13 }, { roll: [6] }, { roll: [6] }, "hold").outcome).toBeNull();
  });
  it("refuses holding nothing, the wrong number of dice and impossible rolls", () => {
    const s = createPig(0, one);
    for (const move of ["hold", { roll: [2, 3] }, { roll: [] }, { roll: [7] }, { roll: [0] }] as PigMove[]) expect(playPig(s, move)).toBe(s);
  });
});
