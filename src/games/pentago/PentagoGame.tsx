"use client";

import { motion } from "framer-motion";
import { RotateCcw, RotateCw } from "lucide-react";
import { Token } from "@/components/art/Token";
import { GameTable } from "@/components/play/GameTable";
import { SQUARE_BOARD, useGame } from "@/components/play/table";
import { play } from "@/lib/sound";
import { createPentago, playPentago, positionOf, SIDE } from "./logic";

const NAMES = ["top left", "top right", "bottom left", "bottom right"];
/** Two buttons per block, on its outer edges: [block, clockwise, left %, top %]. */
const TWISTS: [number, boolean, number, number][] = [
  [0, true, 28, 5.5], [0, false, 5.5, 28], [1, false, 72, 5.5], [1, true, 94.5, 28],
  [2, false, 28, 94.5], [2, true, 5.5, 72], [3, true, 72, 94.5], [3, false, 94.5, 72],
];
const spin = { type: "spring", stiffness: 90, damping: 15 } as const;

export default function PentagoGame() {
  const { state, move, undo, underway } = useGame(createPentago, playPentago);
  const { twisting, turns, line, last, turn } = state;

  return (
    <GameTable state={state} underway={underway} undo={undo} prompt={twisting ? "now turn any block" : "place a marble"}>
      <div className={`${SQUARE_BOARD} relative aspect-square max-w-[640px] rounded-xl p-[11%]`}>
        {TWISTS.map(([block, clockwise, left, top]) => (
          <button key={`${block}${clockwise}`} disabled={!twisting} onClick={() => move({ twist: block, clockwise }) && play("drop")}
            aria-label={`Turn the ${NAMES[block]} block ${clockwise ? "clockwise" : "anticlockwise"}`} style={{ left: `${left}%`, top: `${top}%` }}
            className={`absolute grid size-[11%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 text-lid-ink transition-all enabled:shadow-lift enabled:hover:scale-115 disabled:border-transparent disabled:opacity-25 ${twisting ? (turn ? "border-p2-deep bg-p2" : "border-p1-deep bg-p1") : ""}`}>
            {clockwise ? <RotateCw className="size-3/5" strokeWidth={2.6} aria-hidden /> : <RotateCcw className="size-3/5" strokeWidth={2.6} aria-hidden />}
          </button>
        ))}
        <div className="grid size-full grid-cols-2 gap-[2.5%]">
          {state.blocks.map((cells, block) => (
            <motion.div key={block} initial={false} animate={{ rotate: turns[block] * 90 }} transition={spin}
              className="grid aspect-square grid-cols-3 gap-[4%] rounded-[12%] bg-[#8d7ab8] p-[5%] shadow-[inset_0_0_0_3px_#a896d1,0_3px_8px_rgb(60_35_20/0.35)]">
              {cells.map((seat, cell) => {
                const at = positionOf(turns, block, cell);
                return (
                  <button key={cell} disabled={seat !== null || twisting || !!state.outcome} onClick={() => move({ block, cell }) && play("move")}
                    aria-label={`Row ${Math.floor(at / SIDE) + 1}, column ${(at % SIDE) + 1}, ${seat === null ? "empty" : `player ${seat + 1}`}`}
                    className={`group/hole relative aspect-square min-w-0 rounded-full bg-[#6f5d9b] p-[7%] shadow-[inset_0_4px_8px_#4c3d73] ${line.includes(at) ? "outline-4 outline-[#ffd76a]" : last?.block === block && last.cell === cell ? "outline-3 outline-cream/70" : ""}`}>
                    <motion.span className="block size-full" initial={false} animate={{ rotate: turns[block] * -90 }} transition={spin}>
                      {seat === null ? (
                        <Token seat={turn} className="size-full opacity-0 group-enabled/hole:group-hover/hole:opacity-50" />
                      ) : (
                        <motion.span className="block size-full" initial={{ scale: 1.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.18 }}><Token seat={seat} className="size-full" /></motion.span>
                      )}
                    </motion.span>
                  </button>
                );
              })}
            </motion.div>
          ))}
        </div>
      </div>
    </GameTable>
  );
}
