import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

type Store = typeof import("./room");
let store: Store;

beforeEach(async () => {
  vi.resetModules();
  // What a tablet on the home wifi sees: plain http has no crypto.randomUUID.
  vi.stubGlobal("crypto", {});
  store = await import("./room");
});
afterEach(() => vi.unstubAllGlobals());

describe("the room", () => {
  it("saves wins on a plain http address", () => {
    store.addResult("chess", { winner: 0, reason: "Checkmate" });
    store.addResult("chess", { winner: null, reason: "Stalemate" });
    const { results } = store.getRoom();
    expect(results.map((r) => [r.winner, r.reason])).toEqual([["p1", "Checkmate"], [null, "Stalemate"]]);
    expect(new Set(results.map((r) => r.id)).size).toBe(2);
  });

  it("doesn't pile up blank players when 'Someone new' is tapped repeatedly", () => {
    store.addMember(0);
    store.addMember(0);
    store.addMember(1);
    store.addMember(1);
    const { members, seats } = store.getRoom();
    expect(members).toHaveLength(4);
    expect(members.map((m) => m.id)).toEqual(expect.arrayContaining(["p1", "p2", ...seats]));
  });

  it("keeps a new player who has a name or has played", () => {
    store.addMember(0);
    const mum = store.getRoom().seats[0];
    store.editMember(mum, { name: "Mum" });
    store.addMember(0);
    const unnamed = store.getRoom().seats[0];
    store.addResult("nim", { winner: 0, reason: "Took the very last stick" });
    store.addMember(0);
    expect(store.getRoom().members.map((m) => m.id)).toEqual(expect.arrayContaining([mum, unnamed]));
  });
});
