"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Token } from "@/components/art/Token";
import { GameTable } from "@/components/play/GameTable";
import { useGame } from "@/components/play/table";
import { play } from "@/lib/sound";
import { COLS, createConnectFour, dropDisc, landing, ROWS } from "./logic";

const cellBox = { width: `${100 / COLS}%`, height: `${100 / ROWS}%` };

export default function ConnectFourGame() {
  const { state, move, undo, underway } = useGame(createConnectFour, dropDisc);
  const [aim, setAim] = useState<number | null>(null);

  const drop = (col: number) => {
    if (move(col)) play("drop");
  };

  return (
    <GameTable state={state} underway={underway} undo={undo} prompt="drop a disc in any column">
      <div className="w-[min(calc(100vw-3rem),calc((var(--room)-3.5rem)*1.16),720px)] max-w-full" onPointerLeave={() => setAim(null)}>
        <div className="relative h-0 pb-[14.28%]">
          {aim !== null && !state.outcome && landing(state.cells, aim) !== null && (
            <motion.div className="absolute top-0 left-0 w-[14.28%] p-[1.2%]" initial={false} animate={{ x: `${aim * 100}%` }} transition={{ type: "spring", stiffness: 500, damping: 34 }}>
              <Token seat={state.turn} />
            </motion.div>
          )}
        </div>
        <div className="relative rounded-2xl bg-[#c4933a] p-[1.6%] pb-[2.4%] shadow-[inset_0_-8px_0_#a87a2a]">
          <div className="relative aspect-[7/6] overflow-hidden rounded-xl bg-[#fff6df]">
            <AnimatePresence>
              {state.cells.map((seat, i) => {
                if (seat === null) return null;
                const row = Math.floor(i / COLS);
                const time = 0.26 + row * 0.03;
                return (
                  <motion.div
                    key={i}
                    className="absolute p-[1.2%]"
                    style={{ ...cellBox, left: `${((i % COLS) * 100) / COLS}%`, top: `${(row * 100) / ROWS}%` }}
                    initial={{ y: `${-(row + 1) * 100}%` }}
                    animate={{ y: ["", "0%", "-16%", "0%", "-5%", "0%"].map((y) => y || `${-(row + 1) * 100}%`) }}
                    exit={{ y: `${-(row + 1) * 100}%`, transition: { duration: 0.2 } }}
                    transition={{ duration: time * 1.9, times: [0, 0.5, 0.65, 0.8, 0.9, 1], ease: ["easeIn", "easeOut", "easeIn", "easeOut", "easeIn"] }}
                  >
                    <Token seat={seat} className="size-full" />
                  </motion.div>
                );
              })}
            </AnimatePresence>
            {/* The frame sits in front, so discs fall behind it */}
            <svg viewBox="0 0 700 600" className="pointer-events-none absolute inset-0 size-full" overflow="visible" aria-hidden>
              <defs>
                <mask id="holes" maskUnits="userSpaceOnUse" x="-9" y="-9" width="718" height="618">
                  <rect x="-9" y="-9" width="718" height="618" fill="#fff" />
                  {state.cells.map((_, i) => <circle key={i} cx={(i % COLS) * 100 + 50} cy={Math.floor(i / COLS) * 100 + 50} r="40" />)}
                </mask>
              </defs>
              <rect x="-9" y="-9" width="718" height="618" fill="#f4cf74" mask="url(#holes)" />
              {state.cells.map((_, i) => (
                <circle key={i} cx={(i % COLS) * 100 + 50} cy={Math.floor(i / COLS) * 100 + 50} r="41" fill="none" stroke="#d9a94a" strokeWidth="5" />
              ))}
              {state.line.map((i) => (
                <motion.circle key={i} cx={(i % COLS) * 100 + 50} cy={Math.floor(i / COLS) * 100 + 50} r="42" fill="none" stroke="#fffaf0" strokeWidth="11"
                  initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.45, 1] }} transition={{ delay: 0.6, duration: 1.1, repeat: Infinity, repeatType: "reverse" }} />
              ))}
            </svg>
            <div className="absolute inset-0 grid grid-cols-7">
              {Array.from({ length: COLS }, (_, col) => {
                const open = landing(state.cells, col) !== null;
                return (
                  <button
                    key={col}
                    onClick={() => drop(col)}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setAim(col)}
                    onFocus={() => setAim(col)}
                    disabled={!open || !!state.outcome}
                    aria-label={`Drop in column ${col + 1}${open ? "" : ", full"}`}
                    className="hover:bg-white/15 focus-visible:-outline-offset-4 disabled:hover:bg-transparent"
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </GameTable>
  );
}
