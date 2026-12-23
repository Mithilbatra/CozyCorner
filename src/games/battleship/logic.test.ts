import { describe, expect, it } from "vitest";
import { createBattle, emptyFleet, isReady, placeShip, playBattle, randomFleet, SHIPS, shipCells, sunkShips } from "./logic";

const rows = SHIPS.reduce((fleet, _, ship) => placeShip(fleet, ship, ship * 10, false), emptyFleet());
const ready = () => playBattle(playBattle(createBattle(0), { fleet: rows }), { fleet: rows });

describe("battleship", () => {
  it("keeps ships on the board and apart", () => {
    expect(shipCells(0, 6, false)).toBeNull();
    expect(shipCells(0, 60, true)).toBeNull();
    expect(shipCells(0, 5, false)).toEqual([5, 6, 7, 8, 9]);
    const one = placeShip(emptyFleet(), 0, 0, false);
    expect(placeShip(one, 1, 2, true)).toBe(one);
    expect(placeShip(one, 0, 1, false)[0]).toEqual([1, 2, 3, 4, 5]);
  });

  it("deals random fleets that are always legal", () => {
    for (let i = 0; i < 200; i++) {
      const fleet = randomFleet();
      expect(isReady(fleet)).toBe(true);
      expect(new Set(fleet.flat()).size).toBe(17);
    }
  });

  it("collects both fleets before any shot, and starts with the first player", () => {
    const start = createBattle(1);
    expect(playBattle(start, { fire: 0 })).toBe(start);
    expect(playBattle(start, { fleet: emptyFleet() })).toBe(start);
    const half = playBattle(start, { fleet: rows });
    expect(playBattle(half, { fire: 0 })).toBe(half);
    expect(playBattle(half, { fleet: rows }).turn).toBe(1);
  });

  it("alternates after hits and misses, and rejects repeat shots", () => {
    const hit = playBattle(ready(), { fire: 0 });
    expect(hit).toMatchObject({ turn: 1, last: { hit: true, sunk: null } });
    const miss = playBattle(hit, { fire: 99 });
    expect(miss).toMatchObject({ turn: 0, last: { hit: false } });
    expect(playBattle(miss, { fire: 0 })).toBe(miss);
  });

  it("reports a sinking once and wins when all five are down", () => {
    let s = ready();
    const targets = rows.toReversed().flat();
    targets.forEach((fire, i) => {
      s = playBattle(s, { fire });
      if (i === 1) expect(s.last?.sunk).toBe(4);
      if (!s.outcome) s = playBattle(s, { fire: 99 - i });
    });
    expect(sunkShips(s, 1)).toHaveLength(5);
    expect(s.outcome).toMatchObject({ winner: 0, reason: expect.stringContaining("17 shots") });
    expect(playBattle(s, { fire: 50 })).toBe(s);
  });
});
