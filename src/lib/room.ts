"use client";

import { useSyncExternalStore } from "react";
import type { Outcome, Seat } from "@/games/types";

export const AVATARS = [
  "bear", "frog", "cat", "bunny", "fox", "panda", "chick", "pig", "koala", "penguin", "owl", "dog",
] as const;
export type AvatarId = (typeof AVATARS)[number];

export interface Member {
  id: string;
  name: string;
  avatar: AvatarId;
}

export interface Result {
  id: string;
  game: string;
  at: number;
  /** Member ids, by seat. */
  players: [string, string];
  /** Member id, or null for a draw. */
  winner: string | null;
  /** How it ended, e.g. "12 boxes to 4". Missing from games saved before this was kept. */
  reason?: string;
}

/** Everything we remember. Scores, streaks and trophies are all worked out from `results`. */
export interface Room {
  members: Member[];
  seats: [string, string];
  results: Result[];
  muted: boolean;
  dark: boolean;
}

export const STORAGE_KEY = "little-game-room";

const EMPTY_ROOM: Room = {
  members: [
    { id: "p1", name: "Player 1", avatar: "bear" },
    { id: "p2", name: "Player 2", avatar: "frog" },
  ],
  seats: ["p1", "p2"],
  results: [],
  muted: false,
  dark: false,
};

/** Saved data can be old, hand-edited or damaged, so keep only what still makes sense. */
export function parseRoom(raw: string | null): Room {
  try {
    const saved = JSON.parse(raw ?? "null") as Partial<Room> | null;
    if (!saved || !Array.isArray(saved.members)) return EMPTY_ROOM;
    const members = saved.members.filter(
      (m) => typeof m?.id === "string" && typeof m.name === "string" && AVATARS.includes(m.avatar),
    );
    if (members.length < 2) return EMPTY_ROOM;
    const known = (id: unknown) => members.some((m) => m.id === id);
    const seats = saved.seats;
    return {
      members,
      seats: seats && known(seats[0]) && known(seats[1]) && seats[0] !== seats[1] ? seats : [members[0].id, members[1].id],
      results: (Array.isArray(saved.results) ? saved.results : []).filter(
        (r) => typeof r?.game === "string" && typeof r.at === "number" && Array.isArray(r.players) && r.players.every(known) && ["string", "undefined"].includes(typeof r.reason),
      ),
      muted: saved.muted === true,
      dark: saved.dark === true,
    };
  } catch {
    return EMPTY_ROOM;
  }
}

let room: Room | null = null;
const listeners = new Set<() => void>();

export function getRoom(): Room {
  if (!room) {
    let raw: string | null = null;
    try {
      raw = localStorage.getItem(STORAGE_KEY);
    } catch {
      // Storage is blocked (some private modes): play on, just without memory.
    }
    room = parseRoom(raw);
  }
  return room;
}

function setRoom(change: (room: Room) => Partial<Room>) {
  const current = getRoom();
  room = { ...current, ...change(current) };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(room));
  } catch {
    // Blocked or full storage must never interrupt a game.
  }
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  // Keep a second open tab in step, so neither overwrites the other's scores.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== STORAGE_KEY && e.key !== null) return;
    room = null;
    notify();
  };
  listeners.add(notify);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", onStorage);
  };
}

export const useRoom = () => useSyncExternalStore(subscribe, getRoom, () => EMPTY_ROOM);

const noop = () => () => {};
/** False on the server and first paint, so clocks and dice never mismatch the HTML. */
export const useHydrated = () => useSyncExternalStore(noop, () => true, () => false);

export const memberOf = (room: Room, id: string) => room.members.find((m) => m.id === id);

export const seated = (room: Room): [Member, Member] => [
  memberOf(room, room.seats[0]) ?? room.members[0],
  memberOf(room, room.seats[1]) ?? room.members[1],
];

export const usePlayers = () => seated(useRoom());

export const toggleMuted = () => setRoom((r) => ({ muted: !r.muted }));

export function toggleDark() {
  setRoom((r) => ({ dark: !r.dark }));
  document.documentElement.dataset.theme = getRoom().dark ? "dark" : "light";
}

export const editMember = (id: string, change: Partial<Omit<Member, "id">>) =>
  setRoom((r) => ({ members: r.members.map((m) => (m.id === id ? { ...m, ...change } : m)) }));

/** Seats someone. If they are already across the table, the two swap places. */
export const seatMember = (seat: Seat, id: string) =>
  setRoom((r) => {
    const seats: [string, string] = [...r.seats];
    if (seats[1 - seat] === id) seats[1 - seat] = seats[seat];
    seats[seat] = id;
    return { seats };
  });

// Not crypto.randomUUID: browsers leave it out on plain http, which is how a tablet on the home wifi connects.
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2);

const NEW_NAME = "New player";

export function addMember(seat: Seat) {
  const id = newId();
  setRoom((r) => {
    // Whoever is being replaced leaves for good if they were never named and never played.
    const members = r.members.filter(
      (m) => m.id !== r.seats[seat] || m.name !== NEW_NAME || r.results.some((x) => x.players.includes(m.id)),
    );
    const avatar = AVATARS.find((a) => !members.some((m) => m.avatar === a)) ?? "bear";
    return { members: [...members, { id, name: NEW_NAME, avatar }] };
  });
  seatMember(seat, id);
}

export const addResult = (game: string, { winner, reason }: Outcome) =>
  setRoom((r) => ({
    results: [
      ...r.results,
      {
        id: newId(),
        game,
        at: Date.now(),
        players: r.seats,
        winner: winner === null ? null : r.seats[winner],
        reason,
      },
    ],
  }));

export const clearResults = () => setRoom(() => ({ results: [] }));
