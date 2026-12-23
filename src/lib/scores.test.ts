import { describe, expect, it } from "vitest";
import { parseRoom, type Result, type Room } from "./room";
import { champion, headToHead, standings, streaks } from "./scores";

const result = (winner: string | null, players: [string, string] = ["dad", "me"], game = "chess"): Result => ({
  id: String(Math.random()), game, at: 0, players, winner,
});
const room = (results: Result[]): Room => ({
  members: [
    { id: "dad", name: "Dad", avatar: "bear" },
    { id: "me", name: "Me", avatar: "frog" },
    { id: "mum", name: "Mum", avatar: "cat" },
  ],
  seats: ["dad", "me"], results, muted: false, dark: false,
});

describe("scores", () => {
  it("counts only games between the two people at the table, whichever seat they took", () => {
    const r = room([result("dad"), result("me", ["me", "dad"]), result(null), result("mum", ["mum", "dad"])]);
    expect(headToHead(r)).toMatchObject({ wins: [1, 1], draws: 1, played: 3 });
  });

  it("filters by game", () => {
    const r = room([result("dad"), result("me", ["dad", "me"], "connect-4")]);
    expect(headToHead(r, "connect-4").wins).toEqual([0, 1]);
  });

  it("tracks current and best streaks, and a draw breaks one", () => {
    const { current, best } = streaks(["dad", "dad", "dad", null, "me", "me"].map((w) => result(w)));
    expect(current).toEqual({ id: "me", count: 2 });
    expect(best).toEqual({ id: "dad", count: 3 });
    expect(streaks([])).toEqual({ current: null, best: null });
  });

  it("crowns a champion only when someone is clearly ahead", () => {
    expect(champion(room([]))).toBeNull();
    expect(champion(room([result(null)]))).toBeNull();
    expect(champion(room([result("dad"), result("me")]))).toBeNull();
    const r = room([result("mum", ["mum", "dad"]), result("mum", ["mum", "me"]), result("dad")]);
    expect(champion(r)?.name).toBe("Mum");
    expect(standings(r).map((s) => s.wins)).toEqual([2, 1, 0]);
  });
});

describe("saved data", () => {
  const good = room([result("dad")]);

  it("survives a round trip", () => expect(parseRoom(JSON.stringify(good))).toEqual(good));

  it.each([null, "", "{oops", "42", '{"members":[]}', '{"members":[null,{"id":1}]}'])("falls back safely on %j", (raw) => {
    expect(parseRoom(raw).members).toHaveLength(2);
  });

  it("repairs bad seats and drops broken results without losing good ones", () => {
    const saved = parseRoom(JSON.stringify({ ...good, seats: ["dad", "ghost"], results: [...good.results, { game: 3 }, null] }));
    expect(saved.seats).toEqual(["dad", "me"]);
    expect(saved.results).toHaveLength(1);
  });
});
