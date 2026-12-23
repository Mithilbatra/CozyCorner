import { describe, expect, it } from "vitest";
import { GAMES } from "@/games/registry";
import { BOARDS } from "@/games/boards";
import { AVATARS, parseRoom, type Result, type Room } from "./room";
import { earnedTrophies } from "./trophies";

const noon = new Date(2026, 0, 1, 12).getTime();
const room = (results: Partial<Result>[]): Room => ({
  ...parseRoom(null),
  results: results.map((r, i) => ({ id: `${i}`, game: "nim", at: noon, players: ["p1", "p2"], winner: "p1", ...r })),
});
const ids = (r: Room) => earnedTrophies(r).map((t) => t.id);

describe("trophies", () => {
  it("starts empty and hands out the first straight away", () => {
    expect(ids(room([]))).toEqual([]);
    expect(ids(room([{}]))).toEqual(["first"]);
  });
  it("counts streaks, variety and draws", () => {
    expect(ids(room([{}, {}, {}]))).toContain("roll");
    expect(ids(room([{}, {}, { winner: null }, {}]))).not.toContain("roll");
    expect(ids(room([{ winner: null }]))).toContain("peace");
    expect(ids(room(GAMES.map((g) => ({ game: g.slug }))))).toEqual(expect.arrayContaining(["taster", "shelf"]));
  });
  it("only counts late nights as late nights", () => {
    expect(ids(room([{ at: new Date(2026, 0, 1, 23).getTime() }]))).toContain("owls");
    expect(ids(room([{ at: new Date(2026, 0, 1, 21, 59).getTime() }]))).not.toContain("owls");
  });
  it("needs a win, not just a game, for the game trophies", () => {
    expect(ids(room([{ game: "chess", winner: null }]))).not.toContain("chess");
    expect(ids(room([{ game: "chess" }]))).toContain("chess");
  });
});

describe("the shelf", () => {
  it("has a board for every game and enough faces for every memory deck", () => {
    expect(Object.keys(BOARDS).sort()).toEqual(GAMES.map((g) => g.slug).sort());
    const pairs = GAMES.find((g) => g.slug === "memory-match")!.options![0].choices!.map((c) => Number(c.value));
    expect(Math.max(...pairs)).toBeLessThanOrEqual(AVATARS.length);
  });
});
