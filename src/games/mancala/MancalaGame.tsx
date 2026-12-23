"use client";

import { motion } from "framer-motion";
import { GameTable } from "@/components/play/GameTable";
import { useGame } from "@/components/play/table";
import { play } from "@/lib/sound";
import type { Seat } from "../types";
import { banked, createMancala, isOwnPit, PITS, sow } from "./logic";

/** Middle of each pit, as a percentage of the board. Player 1 sits along the bottom. */
const middle = (pit: number): [number, number] =>
  pit === 6 ? [93.5, 50] : pit === 13 ? [6.5, 50] : pit < 6 ? [20 + pit * 12, 70] : [80 - (pit - 7) * 12, 30];
const isStore = (pit: number) => pit % 7 === PITS;

/** Stones settle in a loose spiral, a little tighter as the pit fills. */
function spot(pit: number, i: number, count: number) {
  const [x, y] = middle(pit);
  const reach = Math.sqrt((i + 0.4) / Math.max(count, 7));
  const [wide, tall] = isStore(pit) ? [2.7, 27] : [2.7, 10.5];
  return { left: `${x + Math.cos(i * 2.4) * reach * wide}%`, top: `${y + Math.sin(i * 2.4) * reach * tall}%` };
}

const GLASS = [["#e58b7f", "#b9574f"], ["#7fafd6", "#3f7099"], ["#f4cf74", "#b98427"], ["#9dc087", "#5d7f4f"], ["#b7a5e0", "#6b57a3"]];
const STEP = 0.13;

export default function MancalaGame() {
  const { state, move, undo, underway } = useGame(createMancala, sow);
  const { last } = state;
  const score = banked(state);
  const settle = last ? last.sown.length * STEP + 0.2 : 0;

  const pick = (pit: number) => {
    const next = move(pit);
    if (next) play(next.last!.captured ? "capture" : next.last!.again ? "match" : "move");
  };

  // Drawn in the order they were made, not pit by pit, so React never remounts one mid-flight.
  const stones = state.pits.flatMap((ids, pit) => ids.map((id, i) => ({ id, pit, i, count: ids.length }))).sort((a, b) => a.id - b.id);

  return (
    <GameTable state={state} underway={underway} undo={undo}
      prompt={last?.again && !state.outcome ? "go again! That one landed in your store" : "pick a pit to sow"}
      notes={[<Banked key={0} n={score[0]} />, <Banked key={1} n={score[1]} />]}>
      <div className="relative aspect-[9/4] w-[min(calc(100vw-3rem),calc(var(--room)*2),820px)] max-w-full rounded-[7%/16%] bg-[#b98658] shadow-[inset_0_3px_0_#d3a679,inset_0_-5px_0_#946239]">
        {state.pits.map((ids, pit) => {
          const [x, y] = middle(pit);
          const seat: Seat = pit < 7 ? 0 : 1;
          const open = !state.outcome && isOwnPit(state.turn, pit) && ids.length > 0;
          const well = "absolute -translate-x-1/2 -translate-y-1/2 bg-[#8f5f39] shadow-[inset_0_6px_10px_#5f3a1f,0_2px_0_#d3a679]";
          const chip = `font-display absolute -translate-x-1/2 -translate-y-1/2 rounded-full pt-0.5 text-center font-bold tabular-nums text-lid-ink pointer-events-none z-20 ${seat ? "bg-p2" : "bg-p1"}`;
          return isStore(pit) ? (
            <div key={pit}>
              <div className={`${well} h-[74%] w-[10%] rounded-[50%/22%]`} style={{ left: `${x}%`, top: `${y}%` }} />
              <span className={`${chip} min-w-8 px-2 text-base sm:min-w-12 sm:text-2xl`} style={{ left: `${x}%`, top: "91%" }} aria-label={`Player ${seat + 1}’s store, ${ids.length} stones`}>{ids.length}</span>
            </div>
          ) : (
            <div key={pit}>
              <button disabled={!open} onClick={() => pick(pit)} aria-label={`Player ${seat + 1}, pit ${(pit % 7) + 1}, ${ids.length} ${ids.length === 1 ? "stone" : "stones"}`}
                className={`${well} h-[36%] w-[10.6%] rounded-[50%/44%] transition-[background,outline-color] enabled:outline-3 enabled:hover:bg-[#a5714a] ${seat ? "outline-p2" : "outline-p1"}`} style={{ left: `${x}%`, top: `${y}%` }} />
              <span aria-hidden className={`${chip} min-w-5 px-1 text-xs sm:min-w-7 sm:text-base ${ids.length ? "" : "opacity-55"}`} style={{ left: `${x}%`, top: seat ? "8%" : "92%" }}>{ids.length}</span>
            </div>
          );
        })}
        {stones.map(({ id, pit, i, count }) => {
          const place = spot(pit, i, count);
          const order = last?.sown.indexOf(id) ?? -1;
          // The stone that made a capture stops where it fell before going to the store with its catch.
          const paused = last?.captured && order === last.sown.length - 1 ? spot(last.landed, 0, 1) : null;
          return (
            <motion.span key={id} aria-hidden className="pointer-events-none absolute z-10 w-[3.2%] -translate-x-1/2 -translate-y-1/2" initial={false}
              animate={paused ? { left: [null, paused.left, paused.left, place.left], top: [null, paused.top, paused.top, place.top] } : place}
              transition={paused ? { delay: order * STEP, duration: 1, times: [0, 0.35, 0.6, 1] } : { delay: order < 0 ? settle : order * STEP, duration: 0.35, ease: "easeOut" }}>
              <svg viewBox="0 0 40 40" className="block w-full">
                <ellipse cx="20" cy="23" rx="18" ry="16" fill="#3b2212" opacity=".35" />
                <circle cx="20" cy="20" r="18" fill={GLASS[id % 5][1]} /> <circle cx="20" cy="18.5" r="16.5" fill={GLASS[id % 5][0]} />
                <path d="M9 17a11 11 0 0 1 9-9" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".75" />
              </svg>
            </motion.span>
          );
        })}
      </div>
    </GameTable>
  );
}

const Banked = ({ n }: { n: number }) => <p className="font-display text-2xl leading-none font-bold tabular-nums">{n} <span className="text-base">in store</span></p>;
