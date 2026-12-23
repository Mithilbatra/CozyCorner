"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Token } from "@/components/art/Token";
import { GameTable } from "@/components/play/GameTable";
import { SQUARE_BOARD, useGame } from "@/components/play/table";
import { play } from "@/lib/sound";
import { createCheckers, isDark, legalMoves, playCheckers } from "./logic";

export default function CheckersGame() {
  const { state, move, undo, underway } = useGame(createCheckers, playCheckers);
  const [picked, setPicked] = useState<number | null>(null);
  const moves = legalMoves(state);
  const selected = state.chain ?? picked;
  const targets = moves.filter((m) => m.id === selected);
  const mustCapture = moves.some((m) => m.jumped !== null);

  const tap = (at: number) => {
    const target = targets.find((m) => m.to === at);
    if (target) {
      const next = move(target);
      setPicked(null);
      if (next) play(target.jumped !== null ? "capture" : "move");
      return;
    }
    const piece = state.pieces.find((p) => p.at === at);
    const movable = piece && moves.some((m) => m.id === piece.id);
    setPicked(movable && piece.id !== picked ? piece.id : null);
    if (movable) play("tap");
  };

  const left = (seat: number) => state.pieces.filter((p) => p.seat === seat).length;

  return (
    <GameTable
      state={state}
      underway={underway}
      undo={() => { setPicked(null); undo(); }}
      prompt={state.chain !== null ? "keep jumping!" : mustCapture ? "you have to capture" : "move a piece"}
      notes={[<p key={0} className="font-bold">{left(0)} pieces left</p>, <p key={1} className="font-bold">{left(1)} pieces left</p>]}
    >
      <div className={`${SQUARE_BOARD} relative aspect-square overflow-hidden rounded-xl`}>
        <div className="grid size-full grid-cols-8">
          {Array.from({ length: 64 }, (_, at) => {
            if (!isDark(at)) return <span key={at} className="bg-[#f8ecd2]" />;
            const piece = state.pieces.find((p) => p.at === at);
            const target = targets.some((m) => m.to === at);
            const trail = state.last?.from === at || state.last?.to === at;
            return (
              <button key={at} onClick={() => tap(at)}
                aria-label={`Row ${Math.floor(at / 8) + 1}, column ${(at % 8) + 1}${piece ? `, player ${piece.seat + 1} ${piece.king ? "king" : "piece"}` : ""}${target ? ", legal move" : ""}`}
                className="relative bg-[#86a877] focus-visible:z-10 focus-visible:-outline-offset-4">
                {trail && <span className="absolute inset-0 bg-[#f4c542]/40" />}
                {target && <span className="absolute inset-[32%] rounded-full bg-cream shadow" />}
              </button>
            );
          })}
        </div>
        <div className="pointer-events-none absolute inset-0">
          <AnimatePresence initial={false}>
            {state.pieces.map((p) => {
              const spot = { x: `${(p.at % 8) * 100}%`, y: `${Math.floor(p.at / 8) * 100}%` };
              const ready = moves.some((m) => m.id === p.id);
              return (
                <motion.div key={p.id} className="absolute top-0 left-0 size-[12.5%] p-[1%]"
                  initial={{ ...spot, opacity: 0 }} animate={{ ...spot, opacity: 1, scale: selected === p.id ? 1.12 : 1 }} exit={{ opacity: 0, scale: 0.3 }}
                  transition={{ type: "spring", stiffness: 300, damping: 28 }}>
                  <Token seat={p.seat} king={p.king} className={`size-full rounded-full ${selected === p.id ? "outline-4 outline-cream" : ready ? "outline-3 outline-butter" : ""}`} />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </GameTable>
  );
}
