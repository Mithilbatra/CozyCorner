"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GameTable } from "@/components/play/GameTable";
import { useGame } from "@/components/play/table";
import { play } from "@/lib/sound";
import { createSos, points, writeLetter, type Letter } from "./logic";

export default function SosGame() {
  const { state, move, undo, underway } = useGame(createSos, writeLetter);
  const [letter, setLetter] = useState<Letter>("S");
  const { size, last, found, turn } = state;
  const score = points(state);
  /** Who has used this square in an SOS. It can be both. */
  const owners = (at: number) => new Set(found.filter((f) => f.cells.includes(at)).map((f) => f.seat));

  const write = (at: number) => {
    const next = move({ at, letter });
    if (next) play(next.found.length > found.length ? "match" : "scribble");
  };

  return (
    <GameTable state={state} underway={underway} undo={undo} prompt="write an S or an O"
      notes={[<Points key={0} n={score[0]} />, <Points key={1} n={score[1]} />]}>
      <div className="w-[min(calc(100vw-3rem),calc(var(--room)-5.5rem),600px)] max-w-full">
        <div className="relative aspect-square rounded-lg bg-cream p-[2.5%]">
          <div className="relative grid size-full" style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}>
            {state.cells.map((cell, at) => {
              const by = owners(at);
              return (
                <button key={at} disabled={cell !== null || !!state.outcome} onClick={() => write(at)}
                  aria-label={`Row ${Math.floor(at / size) + 1}, column ${(at % size) + 1}, ${cell ?? "empty"}`}
                  className={`group/box font-display @container relative grid aspect-square min-w-0 place-items-center border-lid-ink/20 font-bold text-lid-ink ${at % size ? "border-l-2" : ""} ${at >= size ? "border-t-2" : ""} ${last === at ? "bg-butter/50" : by.size === 2 ? "bg-lavender/45" : by.has(0) ? "bg-p1/20" : by.has(1) ? "bg-p2/20" : ""}`}>
                  {cell ? (
                    <motion.span className="pt-[0.12em] text-[62cqw] leading-none" initial={{ scale: 0.4, rotate: -14 }} animate={{ scale: 1, rotate: ((at * 7) % 9) - 4 }} transition={{ type: "spring", stiffness: 420, damping: 18 }}>{cell}</motion.span>
                  ) : (
                    <span className={`pt-[0.12em] text-[62cqw] leading-none opacity-0 group-enabled/box:group-hover/box:opacity-35 ${turn ? "text-p2-deep" : "text-p1-deep"}`}>{letter}</span>
                  )}
                </button>
              );
            })}
            <svg viewBox={`0 0 ${size} ${size}`} className="pointer-events-none absolute inset-0 size-full" aria-hidden>
              {found.map(({ cells: [from, , to], seat }) => (
                <motion.line key={`${from}-${to}`} x1={(from % size) + 0.5} y1={Math.floor(from / size) + 0.5} x2={(to % size) + 0.5} y2={Math.floor(to / size) + 0.5}
                  stroke={seat ? "var(--color-p2-deep)" : "var(--color-p1-deep)"} strokeWidth=".09" strokeLinecap="round" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.8 }} transition={{ duration: 0.4 }} />
              ))}
            </svg>
          </div>
        </div>
        <div role="group" aria-label="Letter to write" className="mt-3 flex justify-center gap-3">
          {(["S", "O"] as const).map((l) => (
            <button key={l} aria-pressed={letter === l} disabled={!!state.outcome} onClick={() => { setLetter(l); play("tap"); }}
              className={`font-display h-14 w-24 rounded-2xl border-3 bg-cream pt-1.5 text-3xl font-bold text-lid-ink transition-transform aria-pressed:-translate-y-1 aria-pressed:shadow-lift ${letter === l ? (turn ? "border-p2-deep bg-p2" : "border-p1-deep bg-p1") : "border-transparent opacity-75"}`}>{l}</button>
          ))}
        </div>
      </div>
    </GameTable>
  );
}

const Points = ({ n }: { n: number }) => <p className="font-display text-2xl leading-none font-bold tabular-nums">{n} <span className="text-base">{n === 1 ? "point" : "points"}</span></p>;
