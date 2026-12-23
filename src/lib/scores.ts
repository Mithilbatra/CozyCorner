import type { Member, Result, Room } from "./room";

export interface Streak {
  id: string;
  count: number;
}

/** Longest and current runs of wins. A draw ends a streak. */
export function streaks(results: Result[]): { current: Streak | null; best: Streak | null } {
  let current = null as Streak | null;
  let best = null as Streak | null;
  for (const { winner } of results) {
    const run: number = current?.id === winner ? current.count : 0;
    current = winner === null ? null : { id: winner, count: run + 1 };
    if (current && (!best || current.count > best.count)) best = current;
  }
  return { current, best };
}

/** The scoreboard for the two people sitting down right now. */
export function headToHead(room: Room, game?: string) {
  const results = room.results.filter(
    (r) => (!game || r.game === game) && r.players.includes(room.seats[0]) && r.players.includes(room.seats[1]),
  );
  const wins = room.seats.map((id) => results.filter((r) => r.winner === id).length) as [number, number];
  return { wins, draws: results.length - wins[0] - wins[1], played: results.length, ...streaks(results) };
}

/** Everyone who has played, most wins first. */
export const standings = (room: Room): { member: Member; wins: number; played: number }[] =>
  room.members
    .map((member) => ({
      member,
      wins: room.results.filter((r) => r.winner === member.id).length,
      played: room.results.filter((r) => r.players.includes(member.id)).length,
    }))
    .filter((s) => s.played > 0)
    .sort((a, b) => b.wins - a.wins);

/** The Family Champion, or null while the top spot is shared or empty. */
export function champion(room: Room): Member | null {
  const [top, next] = standings(room);
  return top && top.wins > 0 && top.wins !== next?.wins ? top.member : null;
}
