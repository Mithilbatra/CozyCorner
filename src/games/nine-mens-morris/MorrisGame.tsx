"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Token } from "@/components/art/Token";
import { GameTable } from "@/components/play/GameTable";
import { useGame } from "@/components/play/table";
import { play } from "@/lib/sound";
import { createMorris, MILLS, movesFrom, ownerOf, phaseOf, playMorris, removable, SPOTS } from "./logic";

/** Board positions sit on a 7 × 7 grid with a margin. */
const at = (n: number) => `${((n + 0.7) / 7.4) * 100}%`;
const PROMPTS = { placing: "place a piece on any dot", moving: "slide a piece along a line", flying: "fly a piece to any dot" };

export default function MorrisGame() {
  const { state, move, undo, underway } = useGame(createMorris, playMorris);
  const [picked, setPicked] = useState<number | null>(null);
  const { board, hand, removing, mill, last, turn, outcome } = state;
  const phase = phaseOf(state, turn);
  const takeable = removable(state);
  const from = picked !== null && movesFrom(state, picked).length ? picked : null;
  const targets = outcome || removing ? [] : phase === "placing" ? board.flatMap((p, i) => (p === null ? [i] : [])) : from !== null ? movesFrom(state, from) : [];

  const tap = (point: number) => {
    if (removing) {
      if (move({ remove: point })) play("capture");
    } else if (targets.includes(point)) {
      const next = move(phase === "placing" ? { to: point } : { from: from!, to: point });
      if (next) play(next.removing ? "match" : "move");
      setPicked(null);
    } else if (movesFrom(state, point).length) {
      setPicked(point === from ? null : point);
      play("tap");
    }
  };

  const left = ([0, 1] as const).map((seat) => hand[seat] + board.filter((p) => ownerOf(p) === seat).length);

  return (
    <GameTable state={state} underway={underway} undo={undo} prompt={removing ? "a mill! Take a rival piece" : from !== null ? "now tap a glowing dot" : PROMPTS[phase]}
      notes={left.map((n, seat) => (
        <div key={seat} className="font-bold"><p className="font-display text-xl leading-none">{n} <span className="text-base">pieces</span></p><p className="mt-1 text-sm">{hand[seat] ? `${hand[seat]} still to place` : n === 3 ? "Flying!" : "All placed"}</p></div>
      )) as [React.ReactNode, React.ReactNode]}>
      <div className="relative aspect-square w-[min(calc(100vw-3rem),var(--room),620px)] max-w-full rounded-xl bg-[#ecd0a4]">
        <svg viewBox="-0.7 -0.7 7.4 7.4" className="absolute inset-0 size-full" aria-hidden>
          <g fill="none" stroke="#7a5233" strokeWidth=".09" strokeLinecap="round" strokeLinejoin="round">
            {[0, 1, 2].map((r) => <rect key={r} x={r} y={r} width={6 - 2 * r} height={6 - 2 * r} rx=".08" />)}
            <path d="M3 0v2M3 4v2M0 3h2M4 3h2" />
          </g>
          {(removing || outcome) && MILLS.filter((m) => m.every((p) => mill.includes(p) && board[p] !== null)).map((m) => (
            <path key={m.join()} d={`M${SPOTS[m[0]].join(" ")}L${SPOTS[m[2]].join(" ")}`} stroke="#e8a92f" strokeWidth=".3" strokeLinecap="round" />
          ))}
          <path d="M3 2.72l.09.19.2.02-.15.14.04.21-.18-.11-.18.11.04-.21-.15-.14.2-.02z" fill="#7a5233" opacity=".45" />
          {SPOTS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r=".14" fill="#7a5233" />)}
        </svg>
        {SPOTS.map(([x, y], point) => {
          const owner = ownerOf(board[point]);
          const canTake = takeable.includes(point);
          const can = canTake || targets.includes(point) || movesFrom(state, point).length > 0;
          return (
            <button key={point} disabled={!can} onClick={() => tap(point)} aria-pressed={from === point}
              aria-label={`Row ${y + 1}, column ${x + 1}, ${owner === null ? "empty" : `player ${owner + 1}`}${canTake ? ", can be taken" : ""}`}
              className="group/dot absolute z-20 grid size-[13%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full" style={{ left: at(x), top: at(y) }}>
              {canTake && <span className="absolute inset-0 animate-pulse rounded-full border-4 border-berry" />}
              {targets.includes(point) && (phase === "placing"
                ? <Token seat={turn} className="size-[85%] opacity-0 group-hover/dot:opacity-50" />
                : <span className="size-[55%] animate-pulse rounded-full border-3 border-[#b98427] bg-[#ffd76a]" />)}
            </button>
          );
        })}
        <AnimatePresence>
          {board.flatMap((piece, point) => {
            if (piece === null) return [];
            const [x, y] = SPOTS[point];
            const seat = ownerOf(piece)!;
            const free = !outcome && !removing && movesFrom(state, point).length > 0;
            return [
              <motion.span key={piece} className="pointer-events-none absolute z-10 w-[11.5%] -translate-x-1/2 -translate-y-1/2" initial={{ left: at(x), top: at(y), scale: 1.7, opacity: 0 }}
                animate={{ left: at(x), top: at(y), scale: from === point ? 1.15 : 1, opacity: 1 }} exit={{ scale: 0, rotate: 90, opacity: 0 }} transition={{ type: "spring", stiffness: 220, damping: 22 }}>
                <Token seat={seat} className={`w-full rounded-full drop-shadow-[0_3px_2px_rgb(60_35_20/0.4)] ${from === point ? "outline-4 outline-[#ffd76a]" : free && from === null ? "outline-2 outline-[#e8a92f]" : last === point ? "outline-3 outline-cream" : ""}`} />
              </motion.span>,
            ];
          })}
        </AnimatePresence>
      </div>
    </GameTable>
  );
}
