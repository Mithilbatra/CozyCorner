"use client";

import { motion } from "framer-motion";
import { Token } from "@/components/art/Token";
import { GameTable } from "@/components/play/GameTable";
import { SQUARE_BOARD, useGame } from "@/components/play/table";
import { usePlayers } from "@/lib/room";
import { play } from "@/lib/sound";
import { count, createReversi, placeDisc, validMoves } from "./logic";

const distance = (a: number, b: number) => Math.max(Math.abs((a % 8) - (b % 8)), Math.abs(Math.floor(a / 8) - Math.floor(b / 8)));

export default function ReversiGame() {
  const { state, move, undo, underway } = useGame(createReversi, placeDisc);
  const players = usePlayers();
  const moves = state.outcome ? [] : validMoves(state.cells, state.turn);
  const score = count(state.cells);

  return (
    <GameTable
      state={state}
      underway={underway}
      undo={undo}
      prompt={state.passed !== null ? `go again! ${players[state.passed].name} has no moves` : "place a disc on a dot"}
      notes={[<Score key={0} n={score[0]} />, <Score key={1} n={score[1]} />]}
    >
      <div className={`${SQUARE_BOARD} grid aspect-square grid-cols-8 gap-[3px] rounded-xl bg-[#577a4b] p-[3px]`}>
        {state.cells.map((seat, at) => {
          const open = moves.includes(at);
          return (
            <button key={at} disabled={!open} onClick={() => move(at) && play("flip")}
              aria-label={`Row ${Math.floor(at / 8) + 1}, column ${(at % 8) + 1}, ${seat === null ? (open ? "legal move" : "empty") : `player ${seat + 1}`}`}
              className={`group/cell relative aspect-square min-w-0 rounded-[4px] p-[7%] [perspective:300px] ${state.last === at ? "bg-[#a9c98f]" : "bg-[#86a877]"} enabled:hover:bg-[#9dbb8c]`}>
              {open && <span className={`absolute inset-[34%] rounded-full opacity-75 transition-all group-hover/cell:inset-[14%] ${state.turn ? "bg-p2" : "bg-p1"}`} />}
              {seat !== null && (
                <motion.span className="relative block size-full [transform-style:preserve-3d]"
                  initial={{ scale: state.last === at ? 0.4 : 1, rotateY: seat * 180 }}
                  animate={{ scale: 1, rotateY: seat * 180 }}
                  transition={{ duration: 0.45, delay: state.last !== null && state.last !== at ? distance(state.last, at) * 0.07 : 0 }}>
                  <Token seat={0} className="absolute inset-0 [backface-visibility:hidden]" />
                  <Token seat={1} className="absolute inset-0 [transform:rotateY(180deg)] [backface-visibility:hidden]" />
                </motion.span>
              )}
            </button>
          );
        })}
      </div>
    </GameTable>
  );
}

const Score = ({ n }: { n: number }) => <p className="font-display text-2xl leading-none font-bold tabular-nums">{n} <span className="text-base">discs</span></p>;
