"use client";

import { createContext, use, useState } from "react";
import { play as playSound } from "@/lib/sound";
import type { GameInfo } from "@/games/registry";
import type { Options, Outcome, Seat, TurnState } from "@/games/types";

/** What the play screen shares with whichever board is on the table. */
export interface Table {
  info: GameInfo;
  options: Options;
  first: Seat;
  finish: (outcome: Outcome) => void;
  restart: () => void;
  rematch: () => void;
}

export const TableContext = createContext<Table | null>(null);

export function useTable() {
  const table = use(TableContext);
  if (!table) throw new Error("Game boards must be rendered inside a PlayScreen");
  return table;
}

/**
 * Runs a game: `create` deals it, `play` is its pure rules function.
 * `move` returns the new state, or null when the move was not allowed.
 */
export function useGame<S extends TurnState, M>(create: (first: Seat, options: Options) => S, play: (state: S, move: M) => S) {
  const { first, options, finish } = useTable();
  const [past, setPast] = useState<S[]>(() => [create(first, options)]);
  const state = past[past.length - 1];
  const underway = past.length > 1 && !state.outcome;

  return {
    state,
    underway,
    move(move: M): S | null {
      const next = play(state, move);
      if (next === state) return null;
      setPast([...past, next]);
      if (next.outcome) finish(next.outcome);
      return next;
    },
    undo() {
      if (!underway) return;
      playSound("undo");
      setPast(past.slice(0, -1));
    },
  };
}
